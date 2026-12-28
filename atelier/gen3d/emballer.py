#!/usr/bin/env python3
"""Range les images calculées dans grg_img.js : emballer.py DOSSIER → GIMG = { clé : [largeur, hauteur, image WebP] }"""
import base64, io, json, pathlib, sys
from PIL import Image
D = pathlib.Path(sys.argv[1]); A = pathlib.Path(__file__).parent.parent; G = {}; T = {}
def met(cle, im, q=82, larg=None):
    if larg and im.width > larg: im = im.resize((larg, round(im.height * larg / im.width)), Image.LANCZOS)
    b = io.BytesIO(); im.save(b, "WEBP", quality=q, method=6, alpha_quality=85); T[cle] = len(b.getvalue()); G[cle] = [im.width, im.height, "data:image/webp;base64," + base64.b64encode(b.getvalue()).decode()]
o = lambda n: Image.open(D / f"{n}.png")
clair = lambda im: im.convert("RGB").point(lambda v: min(255, round(v * 1.09)))
def planche(k):
    s = Image.new("RGB", (480 * 6, 372 * 4))
    for i in range(24): s.paste(clair(o(f"tour-{k}-{i:02d}")), (i % 6 * 480, i // 6 * 372))
    return s
if (D / "tour-l-23.png").exists(): met("tl", planche("l"), 82)
if (D / "tour-v-23.png").exists(): met("tv", planche("v"), 82)
for cle, n, q, larg in [("pupe", "pupe", 82, None), ("duo", "duo", 84, None), ("dl", "dos-l", 80, 820), ("dv", "dos-v", 78, 420), ("tissu", "tissu", 82, None), ("noyau", "noyau", 82, None), ("adn", "adn", 82, None), ("ovule", "ovule", 80, 150), ("sperm", "sperm", 80, 150), ("pollen", "pollen", 80, 150), ("tpot", "tom-pot", 78, None), ("tg", "tom-grand", 80, None), ("tb", "tom-buis", 80, None)] + [(f"t{c}{i}", f"tom-{c}{i}", 74, None) for c in "so" for i in range(8)]:
    try: im = o(n)
    except FileNotFoundError: print("manque", n); im = Image.new("RGBA", (120, 86), (200, 200, 200, 90))
    met(cle, im if im.mode == "RGBA" else clair(im) if cle in ("pupe", "duo", "adn", "noyau", "tissu") else im.convert("RGB"), q, larg)
for p in sorted(D.glob("ch-*.png")): n = p.stem[3:]; met(n, Image.open(p), 82 if n in ("b2", "o2") else 78)
(A / "grg_img.js").write_text("/* Images de la grande révision de génétique, calculées avec Blender (gen3d/) à partir de modèles originaux */\nconst GIMG = " + json.dumps(G) + ";\n")
print(sum(T.values()) // 1024, "Ko :", ", ".join(f"{k} {v // 1024}" for k, v in sorted(T.items(), key=lambda e: -e[1])[:24]))
