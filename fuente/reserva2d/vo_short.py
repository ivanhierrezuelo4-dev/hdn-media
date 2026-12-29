"""Voz Gemini de un Short SIN whisper (nube): una petición para todo el guion, alineado con Parakeet (scripts/asr.py) y
cortado por escena con vo_long.align (nada antes de la 1.ª palabra del guion). Llena el caché de make.py
(out/<id>/vo.json + vo_<clave>.wav) para que `make.py <id> build` no pida voz ni use whisper.
Uso: python scripts/vo_short.py short08   (luego: make.py short08 build audio contact)"""
import hashlib, json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import synth
from make import read_wav, write_wav
from synth import SR
from vo_long import align, gemini

sid = sys.argv[1]
d = json.load(open(f"shorts/{sid}.json", encoding="utf-8"))
assert d["voice"].startswith("gemini:")
texts = [sc["vo"] for sc in d["scenes"]]
whole = hashlib.md5("|".join([d["voice"], d.get("style", "")] + texts).encode()).hexdigest()[:6]  # misma clave que make.build
os.makedirs(f"out/{sid}", exist_ok=True)
raw = f"out/{sid}/vo_full_{whole}.wav"
if not os.path.exists(raw):
    gemini("\n\n".join(texts), d["voice"][7:], raw)
res, extra, ok, heard = align(raw, texts)
# la 1.ª palabra mal oída ("Intente" por "Intenta") no debe quedar fuera del corte
import difflib, re
a0, b0, ws0 = res[0]
want = re.findall(r"\w+", texts[0])[0].lower()
prev = [(s, w) for s, e, w in heard if a0 - 1.2 < s < a0 - 0.05 and difflib.SequenceMatcher(None, re.sub(r"\W", "", w.lower()), want).ratio() > 0.6]
if prev:
    a = prev[-1][0] - 0.04
    d_ = a0 - a
    ws0 = [[w[0] + d_, w[1], w[2]] for w in ws0]
    ws0[0] = [0.04, ws0[1][0] - 0.04, ws0[0][2]]
    res[0] = (a, b0, ws0)
    print("1.ª palabra recuperada:", prev[-1][1])
x = read_wav(raw)
cpath = f"out/{sid}/vo.json"
cache = json.load(open(cpath, encoding="utf-8")) if os.path.exists(cpath) else {}
for i, (a, b, ws) in enumerate(res):
    key = f"{whole}{i:02d}"
    write_wav(f"out/{sid}/vo_{key}.wav", synth.fade(x[int(a * SR): int(b * SR)], 0.004, 0.03))
    cache[key] = ws
json.dump(cache, open(cpath, "w", encoding="utf-8"), ensure_ascii=False)
pre = [w for s, e, w in heard if s < res[0][0] + 0.05]
print(f"{ok:.0%} palabras reconocidas; antes de la 1.ª palabra (descartado): {pre or 'nada'}; extras: {extra[:12]}")
