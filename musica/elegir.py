"""Elige la pista de música y los SFX de un video, sin repetir pista en los últimos 5 videos.

Uso (desde la carpeta del proyecto, C:\\Users\\ivanj\\video solo claude code):
  python musica\\elegir.py short105 --tipo pruebalo_en_ti      -> elige y anota en musica\\uso.csv
  python musica\\elegir.py short105 --animo calma               -> ánimo directo (curioso|energia|calma)
  python musica\\elegir.py short105 --tipo quiz --probar        -> muestra sin anotar
  python musica\\elegir.py --reclamo cur03 "Content ID de X en short107"  -> retira pista y pone la reserva
  python musica\\elegir.py --estado                             -> usos por pista

Salida: JSON con pista, archivo, offset (s) y sfx por rol. Si el video ya tiene pista anotada,
devuelve la misma (repetir el render no gasta rotación).
"""
import csv, json, hashlib, sys, os, datetime, subprocess

AQUI = os.path.dirname(os.path.abspath(__file__))
BANCO = os.path.join(AQUI, "banco.json")
USO = os.path.join(AQUI, "uso.csv")
ANIMOS = ("curioso", "energia", "calma")


def cargar():
    with open(BANCO, encoding="utf-8") as f:
        return json.load(f)


def guardar(b):
    with open(BANCO, "w", encoding="utf-8") as f:
        json.dump(b, f, ensure_ascii=False, indent=1)


def usos():
    if not os.path.exists(USO):
        return []
    with open(USO, encoding="utf-8", newline="") as f:
        return list(csv.DictReader(f))


def anotar(fila):
    nuevo = not os.path.exists(USO)
    with open(USO, "a", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=["fecha", "video", "pista", "animo", "offset", "sfx"])
        if nuevo:
            w.writeheader()
        w.writerow(fila)


def semilla(video, extra=""):
    return int(hashlib.sha1((video + extra).encode()).hexdigest(), 16)


def dur_seg(p):
    ruta = os.path.join(AQUI, p["archivo"])
    if os.path.exists(ruta):
        try:
            out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                                  "-of", "csv=p=0", ruta], capture_output=True, text=True).stdout
            return float(out.strip())
        except Exception:
            pass
    m, s = p["duracion"].split(":")
    return int(m) * 60 + int(s)


def elegir(b, video, animo):
    hist = usos()
    previo = [h for h in hist if h["video"] == video]
    if previo:
        h = previo[-1]
        return json.loads(h["sfx"]) | {"_previo": True}, h
    n = b["reglas"]["no_repetir_en"]
    bloqueadas = {h["pista"] for h in hist[-n:]}
    cuenta = {}
    ultimo = {}
    for i, h in enumerate(hist):
        cuenta[h["pista"]] = cuenta.get(h["pista"], 0) + 1
        ultimo[h["pista"]] = i
    activas = [p for p in b["pistas"] if p["estado"] == "activa"]
    cands = [p for p in activas if p["animo"] == animo and p["id"] not in bloqueadas]
    if not cands:  # todo el ánimo bloqueado: otra del banco que no esté bloqueada
        cands = [p for p in activas if p["id"] not in bloqueadas]
    if not cands:
        sys.exit("ERROR: no hay pista libre (banco muy chico para la regla de 5).")
    cands.sort(key=lambda p: (cuenta.get(p["id"], 0), ultimo.get(p["id"], -1), semilla(video, p["id"])))
    p = cands[0]
    d = dur_seg(p)
    # arranque distinto cada vez: múltiplo de 2 s dentro de la primera mitad de la pista
    offset = (semilla(video, "off") % max(1, int(d / 2) // 2)) * 2
    sfx = {}
    for rol in ("gancho", "revelacion", "transicion"):
        lista = [s for s in b["sfx"] if s["rol"] == rol and s["estado"] == "activa"]
        lista.sort(key=lambda s: s["id"])
        if lista:
            s = lista[semilla(video, rol) % len(lista)]
            sfx[rol] = {"id": s["id"], "archivo": os.path.join(AQUI, s["archivo"])}
    res = {"video": video, "pista": p["id"], "titulo": p["titulo"], "animo": p["animo"],
           "archivo": os.path.join(AQUI, p["archivo"]), "offset": offset, "sfx": sfx}
    return res, None


def main(a):
    b = cargar()
    if a and a[0] == "--estado":
        c = {}
        for h in usos():
            c[h["pista"]] = c.get(h["pista"], 0) + 1
        for p in b["pistas"]:
            print(f'{p["id"]:6} {p["estado"]:9} {p["animo"]:8} usos={c.get(p["id"], 0):3}  {p["titulo"]}')
        return
    if a and a[0] == "--reclamo":
        pid, motivo = a[1], " ".join(a[2:]) or "reclamo"
        for p in b["pistas"] + b["sfx"]:
            if p["id"] == pid:
                p["estado"] = "retirada"
                p["reclamos"].append({"fecha": str(datetime.date.today()), "motivo": motivo})
                animo = p.get("animo")
        res = [p for p in b["pistas"] if p["estado"] == "reserva"]
        res.sort(key=lambda p: p.get("animo") != animo)
        if res:
            res[0]["estado"] = "activa"
            if animo:
                res[0]["animo"] = animo
            print(f'{pid} retirada; entra {res[0]["id"]} ({res[0]["titulo"]}) como {res[0]["animo"]}')
        else:
            print(f"{pid} retirada; NO quedan reservas: buscar otra sin escudo Content ID en Pixabay")
        guardar(b)
        return
    video = a[0]
    animo = None
    if "--animo" in a:
        animo = a[a.index("--animo") + 1]
    if "--tipo" in a:
        animo = b["tipos"].get(a[a.index("--tipo") + 1], "curioso")
    animo = animo if animo in ANIMOS else "curioso"
    res, previo = elegir(b, video, animo)
    if previo is None and "--probar" not in a:
        if not os.path.exists(res["archivo"]):
            sys.exit(f"ERROR: falta el archivo {res['archivo']} (descargarlo, ver LICENCIAS.md)")
        anotar({"fecha": str(datetime.date.today()), "video": video, "pista": res["pista"],
                "animo": res["animo"], "offset": res["offset"], "sfx": json.dumps(res, ensure_ascii=False)})
    print(json.dumps(res, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main(sys.argv[1:])
