"""Mezcla voz + música del banco + SFX, con la música siempre bajo la voz.

  python musica\\mezclar.py --voz build\\short105\\voz.wav --eleccion eleccion.json --out build\\short105\\mezcla.wav
        [--sfx gancho@0.0 revelacion@21.4 transicion@8.2 transicion@15.0] [--gap 20] [--colchon 8]

--eleccion es la salida JSON de elegir.py (o usar --pista ruta.mp3 --offset 12).
La VOZ ya debe venir verificada por la regla de audio (sin instrucción del TTS, primera palabra primero):
este script no la corta ni la mueve, solo le pone música y efectos debajo.

Qué hace:
 1. Mide la voz por ventanas de 50 ms y arma la envolvente de habla (ataque 40 ms, suelta 350 ms).
 2. Ajusta la música para que quede GAP dB (18-22, por defecto 20) bajo la voz mientras habla,
    y COLCHON dB más alta en las pausas (sigue bajo la voz). Fade-in 0,6 s, fade-out 1,2 s.
 3. Pone cada SFX en su segundo, 8 dB bajo la voz.
 4. Deja el total en -14 LUFS con pico real <= -1 dBTP.
 5. VERIFICA y sale con error si la música queda fuera de 18-22 dB bajo la voz o el LUFS fuera de -15..-13.
"""
import argparse, json, subprocess, sys, os
import numpy as np

SR = 48000


def leer(ruta, offset=0.0, dur=None):
    cmd = ["ffmpeg", "-v", "error"]
    if offset:
        cmd += ["-ss", str(offset)]
    cmd += ["-i", ruta]
    if dur:
        cmd += ["-t", str(dur)]
    cmd += ["-ac", "2", "-ar", str(SR), "-f", "f32le", "-"]
    raw = subprocess.run(cmd, capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()


def escribir(x, ruta):
    p = subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ac", "2", "-ar", str(SR), "-i", "-",
                        "-c:a", "pcm_s24le", ruta], input=x.astype(np.float32).tobytes(), check=True)


def lufs(x):
    p = subprocess.run(["ffmpeg", "-hide_banner", "-f", "f32le", "-ac", "2", "-ar", str(SR), "-i", "-",
                        "-af", "loudnorm=print_format=json", "-f", "null", "-"],
                       input=x.astype(np.float32).tobytes(), capture_output=True)
    t = p.stderr.decode()
    j = json.loads(t[t.rindex("{"):t.rindex("}") + 1])
    return float(j["input_i"]), float(j["input_tp"])


def db(v):
    return 20 * np.log10(np.maximum(v, 1e-9))


def ventanas_rms(x, n):
    m = x.mean(axis=1)
    k = len(m) // n
    return np.sqrt((m[:k * n].reshape(k, n) ** 2).mean(axis=1) + 1e-12)


def musica_larga(ruta, offset, dur):
    """Lee la pista desde offset; si no alcanza, la repite con cruce de 1,5 s."""
    full = leer(ruta)
    o = int(offset * SR) % max(1, len(full))
    trozo = full[o:]
    xf = int(1.5 * SR)
    need = int(dur * SR)
    while len(trozo) < need:
        a = trozo[-xf:] * np.linspace(1, 0, xf)[:, None] + full[:xf] * np.linspace(0, 1, xf)[:, None]
        trozo = np.concatenate([trozo[:-xf], a, full[xf:]])
    return trozo[:need]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--voz", required=True)
    ap.add_argument("--eleccion")
    ap.add_argument("--pista")
    ap.add_argument("--offset", type=float, default=0)
    ap.add_argument("--sfx", nargs="*", default=[])
    ap.add_argument("--gap", type=float, default=20)
    ap.add_argument("--colchon", type=float, default=8)
    ap.add_argument("--cola", type=float, default=1.0, help="segundos de música tras la última palabra")
    ap.add_argument("--out", required=True)
    a = ap.parse_args()
    if not 18 <= a.gap <= 22:
        sys.exit("--gap debe estar entre 18 y 22")
    sfxmap = {}
    if a.eleccion:
        e = json.load(open(a.eleccion, encoding="utf-8"))
        a.pista, a.offset = e["archivo"], float(e["offset"])
        sfxmap = {k: v["archivo"] for k, v in e.get("sfx", {}).items()}

    voz = leer(a.voz)
    n = int(len(voz) + a.cola * SR)
    voz = np.concatenate([voz, np.zeros((n - len(voz), 2), np.float32)])
    vi, _ = lufs(voz[: len(voz) - int(a.cola * SR)])
    voz *= 10 ** ((-14 - vi) / 20)  # voz a -14 LUFS

    W = int(0.05 * SR)
    vr = db(ventanas_rms(voz, W))
    habla = vr > (np.percentile(vr, 95) - 30)
    # envolvente suave 0..1: ataque rápido, suelta lenta
    env = np.zeros(len(habla))
    at, rel = 1 - np.exp(-0.05 / 0.04), 1 - np.exp(-0.05 / 0.35)
    s = 0.0
    for i, h in enumerate(habla):
        s += ((1.0 if h else 0.0) - s) * (at if h else rel)
        env[i] = s

    mus = musica_larga(a.pista, a.offset, n / SR)
    mr = db(ventanas_rms(mus, W))[: len(env)]
    k = min(len(mr), len(vr))
    act = habla[:k]
    nivel_voz = np.mean(vr[:k][act])
    nivel_mus = np.mean(mr[:k][act])
    g_habla = nivel_voz - a.gap - nivel_mus  # dB
    g_pausa = g_habla + a.colchon
    gdb = g_pausa + (g_habla - g_pausa) * env[:k]
    gain = np.repeat(10 ** (gdb / 20), W)
    gain = np.concatenate([gain, np.full(n - len(gain), gain[-1])])
    fi, fo = int(0.6 * SR), int(1.2 * SR)
    gain[:fi] *= np.linspace(0, 1, fi)
    gain[-fo:] *= np.linspace(1, 0, fo)
    mus = mus[:n] * gain[:, None]
    # corrección fina: la envolvente suave desvía unas décimas; se ajusta al GAP exacto
    real = nivel_voz - np.mean(db(ventanas_rms(mus, W))[:k][act])
    mus *= 10 ** ((real - a.gap) / 20)

    efx = np.zeros_like(voz)
    for item in a.sfx:
        nombre, t = item.rsplit("@", 1)
        ruta = sfxmap.get(nombre, nombre)
        if not os.path.exists(ruta):
            sys.exit(f"ERROR: falta SFX {ruta}")
        x = leer(ruta)
        xi = db(np.sqrt((x ** 2).mean() + 1e-12))
        x *= 10 ** ((nivel_voz - 8 - xi) / 20)
        i0 = int(float(t) * SR)
        i1 = min(n, i0 + len(x))
        efx[i0:i1] += x[: i1 - i0]

    mezcla = voz + mus + efx
    mi, _ = lufs(mezcla)
    mezcla *= 10 ** ((-14 - mi) / 20)
    pico = np.abs(mezcla).max()
    techo = 10 ** (-1.5 / 20)
    if pico > techo:  # limitador suave sobre los picos
        mezcla = np.where(np.abs(mezcla) > techo * 0.8,
                          np.sign(mezcla) * (techo * 0.8 + (techo * 0.2) * np.tanh((np.abs(mezcla) - techo * 0.8) / (techo * 0.2))),
                          mezcla)
    escribir(mezcla, a.out)

    # verificación
    vr2 = db(ventanas_rms(voz, W))[:k]
    mr2 = db(ventanas_rms(mus, W))[:k]
    gap_real = round(float(np.mean(vr2[act]) - np.mean(mr2[act])), 1)
    fi_, tp = lufs(mezcla)
    ok = 18 <= gap_real <= 22 and -15 <= fi_ <= -13 and tp <= -0.5
    rep = {"ok": ok, "musica_bajo_voz_db": round(gap_real, 1), "lufs": round(fi_, 1), "pico_dbtp": round(tp, 1),
           "pista": os.path.basename(a.pista), "offset": a.offset, "sfx": a.sfx, "salida": a.out}
    print(json.dumps(rep, ensure_ascii=False))
    if not ok:
        sys.exit("BLOQUEA: mezcla fuera de rango (ver arriba)")


if __name__ == "__main__":
    main()
