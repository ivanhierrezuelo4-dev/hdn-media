"""Voz del video largo: Gemini en varios trozos (uno por bloque de capítulos), alineado con ASR local (scripts/asr.py)
y cortado en un wav por escena. Todo lo que el TTS diga ANTES de la primera palabra del guion (p. ej. la instrucción
de estilo leída en voz alta) queda fuera por construcción, y además se comprueba: ver check().
Uso: python scripts/vo_long.py largo01 [--only N]   -> out/largo01/vo/sNN.wav + out/largo01/vo/words.json"""
import base64, difflib, hashlib, json, os, re, sys, unicodedata, urllib.error, urllib.request
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
import asr, synth
from make import write_wav, read_wav
from synth import SR

STYLE = ("Lee el siguiente texto en voz alta. No leas esta instrucción. Voz en español latino, tono curioso y cercano, "
         "ritmo ágil de divulgación, como quien cuenta un secreto fascinante; pausa breve entre párrafos:")
norm = lambda s: "".join(c for c in unicodedata.normalize("NFD", s.lower()) if c.isalnum())


def gemini(text, voice, out_wav):
    body = {"contents": [{"parts": [{"text": os.environ.get("TTS_STYLE", STYLE) + "\n\n" + text}]}],
            "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}}}}
    import gkeys; key = ""  # relevo de claves Gemini
    for model in ["gemini-3.8-flash-tts", "gemini-3.8-flash-lite-tts"]:
        req = urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent",
                                     json.dumps(body).encode(), {"x-goog-api-key": key, "Content-Type": "application/json"})
        try:
            r = gkeys.load(req, timeout=600)
            pcm = np.frombuffer(base64.b64decode(r["candidates"][0]["content"]["parts"][0]["inlineData"]["data"]), np.int16) / 32768
            x = np.interp(np.arange(0, len(pcm) - 1, 24000 / SR), np.arange(len(pcm)), pcm)
            write_wav(out_wav, x)
            print(f"  {model}: {len(x) / SR:.1f} s")
            return model
        except urllib.error.HTTPError as e:
            print(f"  {model}: HTTP {e.code} {e.read().decode()[:300]}")
    sys.exit("Gemini no respondió")


def quiet_before(rms, t, lo):
    """Último instante en silencio antes de t (sin pasar de lo): así no se come la primera consonante."""
    thr = 0.03 * rms.max()
    k, run, stop = int(t * 100), 0, max(int(lo * 100), int(t * 100) - 80)
    while k > stop:  # 100 ms seguidos de silencio: una micro-pausa dentro de la palabra ("Re… sultado") no cuenta
        run = run + 1 if rms[min(k, len(rms) - 1)] < thr else 0
        if run >= 10:
            return max(lo, (k + 9) / 100 - 0.03)
        k -= 1
    return max(lo, k / 100 - 0.03)


def quiet_after(rms, t, hi):
    """Fin real de la voz: primer tramo de 150 ms en silencio después de t (corta ruidos y chasquidos que el TTS deja al final)."""
    thr, k, run = 0.03 * rms.max(), int(t * 100), 0
    while k < min(len(rms), int(hi * 100)):
        run = run + 1 if rms[k] < thr else 0
        if run >= 15:
            return (k - 14) / 100 + 0.06
        k += 1
    return hi


def _n2w(w):  # el ASR escribe '5'; el guion dice 'cinco'
    import num_es
    d = re.sub(r'\W', '', w)
    return num_es.num(d) if d.isdigit() else w


def align(wav, scenes):
    """Devuelve por escena (a, b, palabras[[t, d, w]]) relativas al trozo, y la lista de palabras oídas fuera del guion."""
    heard = asr.words(wav)
    want = [(i, w) for i, vo in enumerate(scenes) for w in re.findall(r"\w+", vo)]
    t = [None] * len(want); te = [None] * len(want); used = set()
    for a, b, n in difflib.SequenceMatcher(None, [norm(w) for _, w in want], [norm(_n2w(h[2])) for h in heard], autojunk=False).get_matching_blocks():
        for k in range(n):
            t[a + k], te[a + k] = heard[b + k][0], heard[b + k][1]
            used.add(b + k)
    known = [k for k in range(len(want)) if t[k] is not None]
    ok = len(known) / len(want)
    t = list(np.interp(range(len(want)), known, [t[k] for k in known]))
    extra = [(round(h[0], 2), h[2]) for j, h in enumerate(heard) if j not in used]
    x = read_wav(wav)
    total = len(x) / SR
    hop = SR // 100
    rms = np.sqrt((x[: len(x) // hop * hop].reshape(-1, hop) ** 2).mean(1))
    res, n0 = [], 0
    for i in range(len(scenes)):
        n1 = n0 + sum(1 for j, _ in want if j == i)
        prev_end = max([h[1] for h in heard if h[1] <= t[n0] + 0.01], default=0.0)
        a = quiet_before(rms, t[n0], prev_end if i else max(prev_end, t[n0] - 0.5))  # escena 1: NADA antes de la 1.a palabra del guion
        b = t[n1] if n1 < len(want) else total
        last = max([h[1] for h in heard if h[0] < b - 0.01], default=b)
        ws = [[t[k] - a, 0.2, want[k][1]] for k in range(n0, n1)]
        for k in range(len(ws) - 1):
            ws[k][1] = max(0.05, ws[k + 1][0] - ws[k][0])
        ws[-1][1] = max(0.05, min(last, b) - a - ws[-1][0])
        end = quiet_after(rms, max(ws[-1][0] + a, min(b, last) - 0.3), min(b, last + 0.4))  # ASR da a la última palabra el silencio previo: buscar el final cerca de su fin
        ws[-1][1] = max(0.05, end - 0.06 - a - ws[-1][0])
        res.append((a, end, ws))
        n0 = n1
    return res, extra, ok, heard


def main():
    sid = sys.argv[1]
    only = int(sys.argv[sys.argv.index("--only") + 1]) if "--only" in sys.argv else None
    os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    sys.path.insert(0, "scripts")
    g = __import__(f"{sid}_guion")
    voice = "Orus"
    blocks = [[0, 1, 2], [3, 4], [5, 6], [7, 8]]
    d = f"out/{sid}/vo"; os.makedirs(d, exist_ok=True)
    meta = json.load(open(f"{d}/words.json")) if os.path.exists(f"{d}/words.json") else {}
    report = []
    for bi, chs in enumerate(blocks):
        if only is not None and bi != only:
            continue
        idx = [i for i, s in enumerate(g.S) if s[0] in chs]
        texts = [g.S[i][1] for i in idx]
        h = hashlib.md5((voice + STYLE + "|".join(texts)).encode()).hexdigest()[:8]
        raw = f"{d}/raw_{bi}_{h}.wav"
        if not os.path.exists(raw):
            print(f"bloque {bi}: pidiendo voz ({sum(len(t.split()) for t in texts)} palabras)")
            gemini("\n\n".join(texts), voice, raw)
        res, extra, ok, heard = align(raw, texts)
        x = read_wav(raw)
        pre = [w for (s, e, w) in heard if s < res[0][0] + 0.05]
        report.append(f"bloque {bi}: {ok:.0%} palabras reconocidas; antes de la 1.ª palabra: {pre or 'nada'}; extras: {extra[:12]}")
        for i, (a, b, ws) in zip(idx, res):
            write_wav(f"{d}/s{i:02d}.wav", synth.fade(x[int(a * SR): int(b * SR)], 0.004, 0.03))
            meta[str(i)] = {"words": ws, "raw": raw}
    json.dump(meta, open(f"{d}/words.json", "w"), ensure_ascii=False)
    print("\n".join(report))


if __name__ == "__main__":
    main()
