#!/usr/bin/env python3
"""Assemble les pages de physique-chimie du Cours Miya (habillage « la rue des électrons »).

    python3 atelier/pc.py                 # toutes les pages
    python3 atelier/pc.py memo qcm        # seulement celles-là

Chaque page = titre + CSS commun (pc/ui.css, police des titres) + images utiles (pc_img.js) + pc/ui.js + données + moteur,
puis outils/adapter.py (doctype, icône, téléchargement du bilan, signature). Images : gen3d/electrons.py puis gen3d/ranger.py pc DOSSIER.
"""
import base64, json, pathlib, re, subprocess, sys, tempfile
A = pathlib.Path(__file__).parent; SVT = A.parent; P = A / "pc"
CH = "cours-miya/physique-chimie/ch4-tableau-periodique"
E18 = [f"el{z}" for z in range(1, 19)]; NUIT = ["nll0", "nll1", "nlp0", "nlp1"]; SOIR = ["srl0", "srl1", "srp0", "srp1"]
GOL = ["gNa", "gCl", "gMg", "gO", "gAr", "gC", "gtete"]
# page : (fichier, titre, moment de la journée, sous-titre du bandeau, scripts, images)
PAGES = {
 "memo": ("seance-5-memo-anime", "Séance 5 PC Mémo animé", "nuit", "2nde · Séance 5 · Mémo animé", ["els", "s5_memo"], NUIT + E18 + ["imm", "be0", "be1", "ne0", "ne1", "cl2", "pas", "bal", "lam"]),
 "rush": ("seance-5-electron-rush", "Séance 5 PC Électron Rush", "nuit", "2nde · Séance 5 · La révision en jeu", ["els", "s5_rush_data", "entrainement"], NUIT + E18 + GOL),
 "qcm": ("seance-5-qcm", "Séance 5 PC QCM", "soir", "2nde · Séance 5 · QCM", ["els", "s5_qcm_data", "qcm"], SOIR),
 "devoir": ("seance-5-devoir", "Séance 5 PC Devoir", "soir", "2nde · Séance 5 · Devoir maison", ["els", "s5_devoir_data", "entrainement"], SOIR + E18),
}
img = (A / "pc_img.js").read_text()
IMG = json.loads(re.search(r"const MIMG = (\{.*\});\n", img).group(1)); PT = json.loads(re.search(r"const MPT = (\{.*\});", img).group(1))
POLICE = '@font-face{font-family:"Titres SVT";src:url(data:font/woff2;base64,' + base64.b64encode((SVT / "outils/police/titres.woff2").read_bytes()).decode() + ') format("woff2");font-weight:800;font-display:swap}\n'


def page(cle):
    f, titre, moment, sous, scripts, images = PAGES[cle]
    manque = [k for k in images if k not in IMG]
    if manque: print("  images absentes :", " ".join(manque))
    ims = {k: IMG[k] for k in images if k in IMG}; pts = PT
    js = [f"const MIMG={json.dumps(ims, separators=(',', ':'))};", f"const MPT={json.dumps(pts, separators=(',', ':'))};", (P / "ui.js").read_text()] + [(P / f"{s}.js").read_text() for s in scripts]
    ici = {"memo": "Mémo animé", "rush": "Électron Rush", "qcm": "QCM", "devoir": "Devoir maison"}[cle]
    html = f"""<title>{titre}</title>
<style>
{POLICE}{(P / 'ui.css').read_text()}</style>
<script>document.documentElement.setAttribute("data-moment","{moment}")</script>
<header class="top"><div class="wrap">
<nav class="crumbs" aria-label="Fil d'Ariane"><a href="../../../">Accueil</a><span aria-hidden="true">/</span><a href="../../">Cours Miya</a><span aria-hidden="true">/</span><a href="./">Chapitre 4</a><span class="ici" aria-hidden="true">/</span><span class="ici" aria-current="page">{ici}</span></nav>
<div class="subject"><b>PHYSIQUE-CHIMIE</b> <span>{sous}</span></div>
<div class="tools" role="group" aria-label="Affichage">
<button class="tool" id="fsMinus" type="button" aria-label="Texte plus petit">A−</button>
<button class="tool" id="fsPlus" type="button" aria-label="Texte plus grand">A+</button>
<button class="tool" id="hc" type="button" aria-pressed="false">Contraste +</button>
<button class="tool" id="theme" type="button">Thème : auto</button>
</div></div></header>
<main><div id="hero"></div><div class="wrap" id="app"></div></main>
<script>
""" + "\n".join(js) + "\n</script>\n"
    dst = SVT / CH / f"{f}.html"
    with tempfile.NamedTemporaryFile("w", suffix=".html", delete=False, encoding="utf-8") as t: t.write(html)
    subprocess.run([sys.executable, str(SVT / "outils/adapter.py"), t.name, str(dst)], check=True); pathlib.Path(t.name).unlink()
    s = dst.read_text()                      # pages de Miya : hors des moteurs de recherche, comme generer_pages.py
    if 'name="robots"' not in s: dst.write_text(s.replace('<meta charset="utf-8">\n', '<meta charset="utf-8">\n<meta name="robots" content="noindex, nofollow">\n', 1))


for c in sys.argv[1:] or PAGES: page(c)
