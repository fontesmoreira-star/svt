#!/usr/bin/env python3
"""Construit les « séances animées » (4e) : une page = gabarit seance/moteur.html + contenu + animations.

Usage :
    python3 seance.py                 # reconstruit toutes les séances
    python3 seance.py reproduction    # seulement celles dont le nom contient « reproduction »

Chaque séance a deux sources dans seance/ :
- <src>_contenu.js : MISSION, TITRE_BILAN, TITRE_COURT, TITRE_CAHIER, FICHIER, STEPS (étapes → blocs H / A / Q), CAHIER ;
- <src>_anims.js   : fonctions d'aide propres à l'app et ANIMS.<nom> = (box, api) => {…}.
Le gabarit fournit le mini-langage des questions (M, X, W, F, N, O, R, C, Q, H, A), le moteur
(évaluation, coups de pouce, cartes), les outils d'animation (stage, ctl, live, note, loop, tween,
chart, player, G, piece, slider, seq) et les vues (accueil, étapes, minuteur de 45 min, bilan).
La page est ensuite adaptée pour GitHub Pages par outils/adapter.py (signature, téléchargement .txt).
"""
import pathlib, subprocess, sys, tempfile

AT = pathlib.Path(__file__).resolve().parent
SVT = AT.parent

APPS = {
    "devenir-adulte": dict(
        root="4e/corps-sante/puberte-reproduction", src="puberte4", key="puberte-4e-v1",
        titre="Devenir adulte", h1="Devenir adulte : la puberté",
        eyebrow="4e SVT · Le corps humain et la santé · 45 minutes",
        contenu_titre="Devenir adulte : la puberté (4e)", anims_titre="Devenir adulte"),
    "maitriser-reproduction": dict(
        root="4e/corps-sante/puberte-reproduction", src="repro4", key="reproduction-4e-v1",
        titre="Maîtriser la reproduction", h1="Maîtriser la reproduction, se protéger",
        eyebrow="4e SVT · Le corps humain et la santé · 45 minutes",
        contenu_titre="Maîtriser la reproduction, se protéger (4e)", anims_titre="Maîtriser la reproduction"),
}


def page(cfg):
    t = (AT / "seance" / "moteur.html").read_text(encoding="utf-8")
    rd = lambda suf: (AT / "seance" / f"{cfg['src']}_{suf}.js").read_text(encoding="utf-8").rstrip("\n")
    rep = {"TITRE": cfg["titre"], "EYEBROW": cfg["eyebrow"], "H1": cfg["h1"], "KEY": cfg["key"],
           "CONTENU_TITRE": cfg["contenu_titre"], "ANIMS_TITRE": cfg["anims_titre"],
           "CONTENU": rd("contenu"), "ANIMS": rd("anims")}
    for k, v in rep.items():
        if "{{" + k + "}}" not in t:
            sys.exit(f"repère {{{{{k}}}}} absent du gabarit")
        t = t.replace("{{" + k + "}}", v)
    return t


def build(slug, cfg):
    with tempfile.NamedTemporaryFile("w", suffix=".html", delete=False, encoding="utf-8") as f:
        f.write(page(cfg))
    dest = SVT / cfg["root"] / f"{slug}.html"
    out = subprocess.check_output([sys.executable, str(SVT / "outils" / "adapter.py"), f.name, str(dest)], text=True)
    print(out.strip())


if __name__ == "__main__":
    flt = sys.argv[1] if len(sys.argv) > 1 else ""
    todo = [s for s in APPS if flt in s]
    if not todo:
        sys.exit("aucune séance ne correspond")
    for s in todo:
        build(s, APPS[s])
