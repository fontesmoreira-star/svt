#!/usr/bin/env python3
"""Range les images calculées dans des fichiers JS : emballer.py DOSSIER → foram_img.js, foram_champs.js, foram_champs_note.js"""
import base64, io, json, pathlib, sys
from PIL import Image
D = pathlib.Path(sys.argv[1]); A = pathlib.Path(__file__).parent.parent
def uri(im, q):
    b = io.BytesIO(); im.convert("RGB").save(b, "WEBP", quality=q, method=6); print(f"  {im.size} {len(b.getvalue()) // 1024} Ko"); return "data:image/webp;base64," + base64.b64encode(b.getvalue()).decode()
def tour(g):
    o = Image.new("RGB", (1800, 1200))
    for k in range(24): o.paste(Image.open(D / f"tour-{g}-{k:02d}.png").convert("RGB"), (k % 6 * 300, k // 6 * 300))
    return uri(o, 84)
def champs(noms, sortie):
    o = {}
    for cle, n in noms:
        j = json.load(open(D / f"champ-{n}.json")); o[cle] = dict(fov=j["fov"], f=j["f"], img=uri(Image.open(D / f"champ-{n}.png"), 86))
    (A / sortie).write_text("/* Champs de la loupe binoculaire (foram3d/champs.py) : [groupe, x, y, rayon] sur 1000, taille en mm */\nconst FCH = " + json.dumps(o) + ";\n")
im = dict(tour={g: tour(g) for g in ("glt", "het", "gbg")}, doc1=uri(Image.open(D / "doc1.png"), 86), macro=uri(Image.open(D / "macro.png"), 88))
(A / "foram_img.js").write_text("/* Images des foraminifères, calculées avec Blender (foram3d/) à partir de modèles originaux */\nconst FIMG = " + json.dumps(im) + ";\n")
champs([("M", "A"), ("D", "B")], "foram_champs.js"); champs([("M", "NA"), ("D", "NB")], "foram_champs_note.js")
with open(A / "foram_champs_note.js", "a") as f: f.write("FIMG.mesure = " + json.dumps(uri(Image.open(D / "mesure.png"), 86)) + ";\n")
