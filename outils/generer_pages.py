#!/usr/bin/env python3
"""Génère les pages de navigation du site à partir de outils/catalogue.json.

    python3 outils/generer_pages.py

Pages produites (les apps elles-mêmes ne sont pas touchées) :
- index.html                              accueil : une carte par niveau
- <niveau>/index.html                     page du niveau : thèmes, chapitres, activités
- <niveau>/<thème>/index.html             page d'un thème (s'il contient des activités)
- <niveau>/<thème>/<chapitre>/index.html  page d'un chapitre (s'il contient des activités)
- pages de redirection pour les anciennes adresses (clé « redirections »)

Emplacement d'une activité : <niveau>/[<thème>/[<chapitre>/]]<fichier>.
Une activité peut aussi pointer vers une app rangée ailleurs sur le site, sans la copier :
clé « chemin » (chemin depuis la racine du site, par exemple « 2nde/theme-1/metabolisme/tp-elodee.html »).
Le script s'arrête si un fichier annoncé dans le catalogue est absent.

Habillage : l'accueil est une coupe géologique (une couche par classe, voir ROCHES). Une nouvelle classe
sans entrée dans ROCHES reçoit une couche par défaut, au sommet. Titres : outils/police/titres.woff2 (licence OFL),
intégrée dans chaque page.

Sections repliables : sur la page d'un niveau, chaque chapitre (avec activités) se replie.
Par défaut, seul le chapitre en cours est ouvert (badge « En cours »).
Chapitre en cours : clé « en_cours » du niveau (identifiant du chapitre, ex. "en_cours": "ch2-diversite-evolution"),
sinon le dernier chapitre qui contient des activités. Ce que l'élève ouvre ou ferme est mémorisé sur son appareil
(localStorage « portail-svt-plis-v1 ») et oublié dès que le chapitre en cours change.
"""
import base64, html, json, os, sys
from urllib.parse import quote

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
CAT = json.load(open(os.path.join(ROOT, "outils", "catalogue.json"), encoding="utf-8"))
E = lambda s: html.escape(s, quote=True)

FAVICON = ("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E"
           "%3Crect width='64' height='64' rx='14' fill='%23123d2a'/%3E"
           "%3Cpath d='M20 12c0 14 24 26 24 40M44 12c0 14-24 26-24 40' stroke='%236fcf97' stroke-width='5' fill='none' stroke-linecap='round'/%3E"
           "%3Cpath d='M23 22h18M23 42h18M27 32h10' stroke='%23eaf5ee' stroke-width='4' stroke-linecap='round'/%3E%3C/svg%3E")

POLICE = base64.b64encode(open(os.path.join(ROOT, "outils", "police", "titres.woff2"), "rb").read()).decode()

# ---------------------------------------------------------------- couches (accueil) et couleur de chaque classe
# etage : position dans la coupe (0 = base). Les classes « secondaire » du catalogue (remplacements, cours ponctuels)
# ne sont pas des couches : elles sont rangées sous la coupe, dans « Autres cours ».
# clair / sombre : couleur de la roche, d'après les teintes de l'échelle internationale des temps géologiques.
# motif : figuré de roche ; objet : dessin du programme pris dans la couche.
ROCHES = {
    "5e":            {"etage": 0, "clair": "#ea7259", "sombre": "#6b2418", "motif": "gres", "objet": "fusee"},
    "4e":            {"etage": 1, "clair": "#bd8acb", "sombre": "#4c2558", "motif": "dolomie", "objet": "volcan"},
    "3e":            {"etage": 2, "clair": "#55b9ce", "sombre": "#0f4a58", "motif": "calcaire", "objet": "adn"},
    "2nde":          {"etage": 3, "clair": "#94c95a", "sombre": "#33521a", "motif": "argile", "objet": "cellule"},
    "terminale":     {"etage": 4, "clair": "#fba45c", "sombre": "#70400f", "motif": "marne", "objet": "foraminifere"},
    "terminale-spe": {"etage": 4, "clair": "#fdc288", "sombre": "#855522", "motif": "conglomerat", "objet": "mitochondrie"},
    "prepasup":      {"etage": 5, "clair": "#fbe05a", "sombre": "#5f5208", "motif": "limon", "objet": "pousse"},
    "cours-miya":    {"etage": 6, "clair": "#94c95a", "sombre": "#33521a", "motif": "argile", "objet": "cellule"},
    "pc":            {"etage": 6, "clair": "#8fb6f2", "sombre": "#1c3f7a", "motif": "dolomie", "objet": "atome"},
    "defaut":        {"etage": 6, "clair": "#b9d3a4", "sombre": "#3a4f2c", "motif": "limon", "objet": "pousse"},
}
FIGURES = {  # (largeur, hauteur, dessin)
    "gres": (46, 38, "<g fill='C' stroke='none'><circle cx='7' cy='8' r='2.2'/><circle cx='30' cy='5' r='1.6'/><circle cx='19' cy='19' r='2.4'/><circle cx='41' cy='20' r='1.8'/><circle cx='8' cy='30' r='1.6'/><circle cx='31' cy='32' r='2.3'/></g>"),
    "dolomie": (72, 44, "<path d='M0 1H72M0 23H72M22 1L14 23M58 23L50 45'/>"),
    "calcaire": (72, 44, "<path d='M0 1H72M0 23H72M18 1V23M54 23V45'/>"),
    "argile": (64, 30, "<path d='M4 6H26M38 6H60M20 21H46'/>"),
    "marne": (76, 36, "<path d='M4 8H26M44 26H68M42 8q6-6 12 0t12 0M4 26q6-6 12 0t12 0'/>"),
    "conglomerat": (74, 52, "<ellipse cx='17' cy='14' rx='11' ry='7'/><ellipse cx='53' cy='11' rx='7' ry='5'/><ellipse cx='42' cy='36' rx='13' ry='8'/><ellipse cx='9' cy='40' rx='5' ry='4'/><circle cx='67' cy='32' r='3'/>"),
    "limon": (60, 40, "<path d='M8 8v6M34 5v6M50 24v6M20 27v6'/><g fill='C' stroke='none'><circle cx='22' cy='11' r='1.5'/><circle cx='38' cy='30' r='1.5'/><circle cx='53' cy='11' r='1.5'/></g>"),
    "granite": (54, 54, "<path d='M13 7v12M7 13h12M40 34v12M34 40h12'/>"),
}
OBJETS = {  # dessins au trait, 120 × 84
    "fusee": '<g transform="rotate(58 60 42)"><path class="p" d="M60 2c15 13 18 31 14 52H46C42 33 45 15 60 2Z"/><path class="p" d="M46 38 33 57l12-2M74 38l13 19-12-2"/><circle cx="60" cy="26" r="6.5"/><path d="M52 60l3 14 5-7 5 7 3-14"/></g>',
    "atome": '<g transform="translate(60 42)"><ellipse rx="46" ry="16"/><ellipse rx="46" ry="16" transform="rotate(60)"/><ellipse rx="46" ry="16" transform="rotate(120)"/><circle class="n" r="6"/></g>',
    "volcan": '<path class="p" d="M44 32c-12 2-20-7-14-15 2-9 14-12 20-6 5-9 22-9 26 0 9-5 20 1 18 10 5 8-5 15-15 12"/><path class="p" d="M2 80C24 74 36 58 46 36c5 5 23 5 28 0 10 22 22 38 44 44Z"/><path class="n" d="M47 38c4 4 22 4 26 0 1 9 5 12 4 19-1 6-7 5-8-1-1-5-4-4-4 1 0 8 3 12-1 16-4 3-7-1-6-7 1-7-3-8-5-3-2 6-8 4-8-2 0-8 2-14 2-23Z"/><path d="M30 70c4-3 8-7 11-12M91 70c-4-3-7-6-10-10"/>',
    "adn": '<path d="M22.500 21v42M12 30v24M33 30v24M61.500 21v42M51 30v24M72 30v24M100.500 21v42M90 30v24M111 30v24"/><path class="n0" d="M3 42C14 12 31 12 42 42S70 72 81 42 109 12 120 42"/><path class="n0" d="M3 42C14 72 31 72 42 42S70 12 81 42 109 72 120 42"/>',
    "cellule": '<rect class="p" x="5" y="8" width="110" height="68" rx="9"/><rect x="24" y="25" width="62" height="34" rx="13"/><circle class="n" cx="99" cy="27" r="8"/><g class="n"><ellipse cx="19" cy="17" rx="7" ry="4"/><ellipse cx="46" cy="16" rx="7" ry="4"/><ellipse cx="73" cy="17" rx="7" ry="4"/><ellipse cx="14" cy="44" rx="4" ry="7"/><ellipse cx="33" cy="67" rx="7" ry="4"/><ellipse cx="61" cy="68" rx="7" ry="4"/><ellipse cx="90" cy="66" rx="7" ry="4"/><ellipse cx="103" cy="51" rx="4" ry="7"/></g>',
    "foraminifere": '<g class="p"><circle cx="76" cy="48" r="29"/><circle cx="43" cy="55" r="22"/><circle cx="33" cy="30" r="15"/><circle cx="51" cy="18" r="11"/><circle cx="62" cy="31" r="8"/></g><g class="n s"><circle cx="82" cy="40" r="2"/><circle cx="92" cy="52" r="2"/><circle cx="74" cy="62" r="2"/><circle cx="68" cy="49" r="2"/><circle cx="40" cy="60" r="2"/><circle cx="31" cy="53" r="2"/><circle cx="29" cy="28" r="2"/></g>',
    "mitochondrie": '<rect class="p" x="3" y="12" width="114" height="60" rx="30"/><path d="M34 20h8v27c0 6 8 6 8 0V20h16v27c0 6 8 6 8 0V20h12c13 0 23 9 23 22s-10 22-23 22h-4V37c0-6-8-6-8 0v27H58V37c0-6-8-6-8 0v27H34c-13 0-23-9-23-22s10-22 23-22Z"/>',
    "pousse": '<path d="M60 82V34M60 82c-8-2-12-6-20-6M60 82c8-2 12-6 20-6"/><path class="p" d="M60 48C40 50 27 40 24 22c20-2 34 8 36 26Z"/><path class="p" d="M60 36C60 18 72 7 94 6c1 19-12 31-34 30Z"/>',
}
VAGUES = ("M0 16C130 3 280 2 430 13S760 27 930 17 1120 5 1200 9",
          "M0 8C160 20 300 26 470 17S770 2 940 8 1130 22 1200 18",
          "M0 19C110 22 230 8 400 7S720 23 880 22 1090 6 1200 12")


def uri(svg):
    return 'url("data:image/svg+xml,' + quote(svg, safe=" =:/'<>()") + '")'


def figure(nom, encre, opacite):
    w, h, d = FIGURES[nom]
    d = d.replace("'C'", f"'{encre}'")
    return uri(f"<svg xmlns='http://www.w3.org/2000/svg' width='{w}' height='{h}'><g opacity='{opacite}' fill='none' stroke='{encre}' stroke-width='2' stroke-linecap='round'>{d}</g></svg>")


def melange(c, fond, part):
    a, b = ([int(x[i:i + 2], 16) for i in (1, 3, 5)] for x in (c, fond))
    return "#" + "".join(f"{round(x * part + y * (1 - part)):02x}" for x, y in zip(a, b))


def roche_id(n):
    return n["id"] if n["id"] in ROCHES else "defaut"


def roches_css(ids):
    """Variables de couleur des seules roches utiles à la page."""
    clair, sombre = [], []
    for i in ids:
        r = ROCHES[i]
        clair.append(f'.r-{i}{{--r:{r["clair"]};--rs:{melange(r["clair"], "#ffffff", .26)};--rp:{melange(r["clair"], "#ffffff", .45)};--motif:{figure(r["motif"], "#10261c", .2)}}}')
        sombre.append(f':root:not([data-theme="light"]) .r-{i}{{--r:{r["sombre"]};--rs:{melange(r["sombre"], "#0d1713", .42)};--rp:{melange(r["sombre"], "#ffffff", .8)};--motif:{figure(r["motif"], "#ffffff", .13)}}}')
    return "\n".join(clair) + "\n@media (prefers-color-scheme: dark){" + "\n".join(sombre) + "}\n"


def vague(i):
    """Contact ondulé en haut d'une couche : trait visible + classe du masque correspondant."""
    d = VAGUES[i % 3]
    return f'<svg class="contact" viewBox="0 0 1200 28" preserveAspectRatio="none" aria-hidden="true"><path d="{d}"/></svg>'


def objet(nom):
    return f'<svg class="objet" viewBox="0 0 120 84" aria-hidden="true">{OBJETS[nom]}</svg>'


VAGUES_CSS = "\n".join(
    f".v{i}{{--vague:" + uri(f"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 28' preserveAspectRatio='none'><path d='{d}V28H0Z'/></svg>") + "}"
    for i, d in enumerate(VAGUES))

CSS = '@font-face{font-family:"Titres SVT";src:url(data:font/woff2;base64,' + POLICE + ') format("woff2");font-weight:800;font-display:swap}' + """
:root{
  --bg:#ffffff; --ink:#10261c; --muted:#4a5f55; --line:#cdd8d1;
  --svt-band:#123d2a; --eist-band:#0a3a45; --es-band:#0c3c48; --pc-band:#0f2a5c;
  --band-ink:#f2f8f4; --band-muted:#c3dace; --colline:#2c6a47;
  --socle:#1d2b25; --socle-ink:#eef4f0; --pc:#1d4f9c; --techno:#8a4b0f; --svt:#1f6b45; --focus:#10261c;
  --titres:"Titres SVT","Avenir Next","Segoe UI",system-ui,sans-serif;
  --texte:system-ui,-apple-system,"Segoe UI","Helvetica Neue",Arial,sans-serif;
  --bord:max(18px,calc((100vw - 1120px)/2),env(safe-area-inset-left,0px),env(safe-area-inset-right,0px));
  --fs:20px; color-scheme:light;
}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){
  --bg:#0d1713; --ink:#edf4ef; --muted:#a9bdb2; --line:#33463d;
  --svt-band:#0b2a1c; --eist-band:#06262e; --es-band:#072a33; --pc-band:#0a1b3a; --band-muted:#a5c4b3; --colline:#1a4a31;
  --socle:#060c09; --pc:#8ab4f5; --techno:#f0a35c; --svt:#7fd3a0; --focus:#ffffff; color-scheme:dark;
}}
*{box-sizing:border-box}
html{font-size:var(--fs);-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--ink);font-family:var(--texte);font-size:1rem;line-height:1.45;overflow-x:hidden;overflow-x:clip}
h1,h2,h3,h4,p{margin:0}
h1,h2,.nom,.cnum{font-family:var(--titres);font-weight:800;line-height:1.08;text-wrap:balance}
a{color:inherit}
:focus-visible{outline:4px solid var(--focus);outline-offset:3px}
.c-svt{--band:var(--svt-band)}.c-eist{--band:var(--eist-band)}.c-es{--band:var(--es-band)}.c-pc{--band:var(--pc-band)}

/* ---- bandeau : la surface ---- */
header.top{position:relative;background:var(--band);color:var(--band-ink);padding:calc(16px + env(safe-area-inset-top,0px)) var(--bord) 46px}
header.top :focus-visible{outline-color:#fff}
.tete{position:relative;z-index:1;display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:14px 24px}
.brand{flex:1 1 340px;min-width:0}
.crumbs{display:flex;flex-wrap:wrap;gap:0 10px;margin:-8px 0 4px;color:var(--band-muted)}
.crumbs a{display:inline-flex;align-items:center;min-height:48px;color:var(--band-ink);text-underline-offset:4px}
.crumbs span{align-self:center}
h1{font-size:clamp(1.75rem,5.4vw,2.7rem)}
.sous-titre{margin-top:8px;color:var(--band-muted);max-width:60ch}
.tools{display:flex;gap:8px}
.tbtn{min-width:52px;min-height:52px;padding:0 14px;border:2px solid var(--band-muted);border-radius:6px;background:transparent;color:var(--band-ink);font:700 1rem var(--texte);cursor:pointer}
.msg:empty{display:none}
.msg{position:relative;z-index:1;margin-top:10px;color:var(--band-ink);overflow-wrap:anywhere}
.collines{position:absolute;right:0;bottom:0;width:min(760px,70vw);height:96px;color:var(--colline)}

/* ---- couches ---- */
.etage{position:relative;margin-top:-27px;display:grid;
  -webkit-mask:var(--vague) 0 0/100% 28px no-repeat,linear-gradient(#000,#000) 0 100%/100% calc(100% - 27px) no-repeat;
  mask:var(--vague) 0 0/100% 28px no-repeat,linear-gradient(#000,#000) 0 100%/100% calc(100% - 27px) no-repeat}
.contact{position:absolute;z-index:2;left:0;top:0;width:100%;height:28px;pointer-events:none;overflow:visible}
.contact path{fill:none;stroke:var(--ink);stroke-width:5;vector-effect:non-scaling-stroke}
.couche{position:relative;color:var(--ink);background-color:var(--r);background-image:linear-gradient(90deg,var(--r) 22%,transparent 62%),var(--motif)}
a.couche{background-image:linear-gradient(90deg,var(--r) 22%,transparent 60%,transparent calc(100% - var(--bord) - 210px),var(--r) calc(100% - var(--bord) - 130px)),var(--motif);display:grid;grid-template-columns:minmax(0,1fr) auto 8.2rem;align-items:center;gap:4px 28px;text-decoration:none;
  min-height:calc(96px + var(--n)*1.7px);padding:28px var(--bord) 36px}
a.couche:focus-visible{outline-offset:-10px}
.nom{display:block;font-size:clamp(1.55rem,4.4vw,2.15rem)}
a.couche .sous{display:block;margin-top:4px;max-width:46ch;line-height:1.3}
.nb{text-align:right}
@media (hover:hover){a.couche:hover .nom{text-decoration:underline;text-decoration-thickness:4px;text-underline-offset:6px}}
a.couche:active{background-image:none}
.objet{width:132px;height:92px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;overflow:visible}
.objet .p{fill:var(--rp)}.objet .n{fill:currentColor}.objet .s{stroke:none}.objet .n0{stroke-width:4.5}
@media (max-width:759px){.collines{display:none}a.couche{background-image:linear-gradient(90deg,var(--r) 45%,transparent),var(--motif)}}
@media (max-width:620px){
  a.couche{grid-template-columns:minmax(0,1fr) auto;min-height:0}
  .nb{grid-column:1;text-align:left;font-weight:700}
  .objet{width:92px;height:64px;grid-column:2;grid-row:1/3}
}
/* bande de couche sous le titre d'une classe */
.bande{display:flex;align-items:center;justify-content:space-between;gap:20px;min-height:92px;padding:30px var(--bord) 12px;font-weight:700}
.bande .objet{flex:0 0 auto;width:112px;height:78px;margin:-14px 0 -2px}

/* ---- contenu ---- */
main{padding:34px var(--bord) 70px}
main h2{font-size:clamp(1.3rem,3vw,1.6rem)}
.theme{margin-top:46px}
.thead{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:0 24px;margin-bottom:12px}
.thead h2{flex:1 1 340px}
.thead h2 span{display:block;margin-bottom:4px;font:600 1rem var(--texte);color:var(--muted)}
.lien{display:inline-flex;align-items:center;min-height:48px;font-weight:600;text-underline-offset:4px}
.actes{list-style:none;margin:0;padding:0}
.actes>li{border-bottom:2px solid var(--line)}
.actes>li:last-child{border-bottom:0}
a.act{display:grid;grid-template-columns:10.5rem minmax(0,1fr) 28px;gap:4px 22px;padding:18px 10px 20px;text-decoration:none}
a.act h4{font-size:1.12rem;line-height:1.25;font-weight:700}
a.act p{margin-top:4px;color:var(--muted);max-width:68ch}
.tag{line-height:1.3;color:var(--muted)}
.tag b{display:block;font-weight:700;color:var(--ink)}
.tag.note b{display:inline-block;padding:3px 10px;margin:-3px 0 3px;background:var(--ink);color:var(--bg)}
.fl{width:28px;height:28px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
a.act .fl{align-self:center}
@media (hover:hover){a.act:hover{background:var(--rs)}a.act:hover h4{text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:4px}}
a.act:active{background:var(--rs)}
@media (max-width:720px){a.act{grid-template-columns:minmax(0,1fr) 28px;padding:16px 4px 18px}a.act .tag,a.act .corps{grid-column:1}a.act .fl{grid-column:2;grid-row:1/3}.tag b,.tag span{display:inline}.tag b::after{content:" "}.tag.note b{margin-right:8px}}
.annee h2{margin-bottom:8px}
.annee .actes{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:0 28px;border-block:2px solid var(--line)}
.annee .actes>li{border:0}
.annee a.act{grid-template-columns:minmax(0,1fr) 28px;grid-template-rows:auto 1fr;height:100%}
.annee a.act .tag,.annee a.act .corps{grid-column:1}.annee a.act .fl{grid-column:2;grid-row:1/3}
.annee .tag b,.annee .tag span{display:inline}.annee .tag b::after{content:" "}
.annee a.act p{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}

/* ---- chapitres : des bancs superposés ---- */
.chaps{list-style:none;margin:0;padding:0;border-top:3px solid var(--ink)}
.chaps>li{border-bottom:3px solid var(--ink)}
.chap{display:grid;grid-template-columns:3.4rem minmax(0,1fr) 32px;align-items:center;gap:0 16px;min-height:76px;padding:12px 16px 12px 10px}
details.ch>summary{list-style:none;cursor:pointer;background-color:var(--rs)}
details.ch>summary::-webkit-details-marker{display:none}
details.ch[open]>summary{background-color:var(--r);background-image:linear-gradient(90deg,var(--r) 40%,transparent 85%),var(--motif)}
details.ch>summary:focus-visible{outline-offset:-7px}
@media (hover:hover){details.ch>summary:hover{background-color:var(--r)}}
.cnum{font-size:1.75rem;text-align:center}
.cnum.long{font-size:1.25rem}
.chap h3{font-size:1.16rem;line-height:1.25;font-weight:700}
.chap .meta{display:flex;flex-wrap:wrap;align-items:center;gap:4px 12px;margin-top:5px}
.encours{padding:2px 10px;background:var(--ink);color:var(--bg);font-weight:700}
.disc{font-weight:700;color:var(--pc)}.disc.techno{color:var(--techno)}.disc.svt{color:var(--svt)}
details.ch[open] .disc{color:inherit}
details.ch .fl{transition:transform .18s}
details.ch[open]>summary .fl{transform:rotate(90deg)}
.dedans{padding:2px 6px 10px}
.vide{color:var(--muted)}
.vide .chap{min-height:60px;padding-block:8px}
.vide h3{font-weight:500}
.vide .cnum{font-size:1.25rem}
.theme.vide{margin-top:46px;padding:14px 10px;border-block:2px dashed var(--line)}
.theme.vide+.theme.vide{margin-top:0;border-top:0}
.theme.vide h2{font:500 1.05rem/1.35 var(--texte)}
.plis{display:flex;flex-wrap:wrap;gap:10px;margin-top:34px}
.plis+.theme{margin-top:26px}.plis+.chaps,.plis+.pour{margin-top:24px}main>.plis:first-child,main>.theme:first-child{margin-top:0}
.pbtn{min-height:48px;padding:0 18px;border:2px solid var(--ink);border-radius:6px;background:var(--bg);color:var(--ink);font:700 1rem var(--texte);cursor:pointer}
.pour{margin:0 0 26px}
.pour h2{font-size:1.2rem;margin-bottom:4px}
.pager{display:flex;flex-wrap:wrap;gap:0 40px;justify-content:space-between;margin-top:30px;border-top:3px solid var(--ink)}
.pager a{flex:1 1 280px;padding:16px 0;text-underline-offset:4px}
.pager a span{display:block;color:var(--muted)}
.pager a.next{text-align:right}

/* ---- le socle ---- */
footer{position:relative;color:var(--socle-ink)}
footer .couche{color:inherit;background-color:var(--socle);background-image:linear-gradient(90deg,var(--socle) 40%,transparent 95%),var(--granite);padding:48px var(--bord) calc(30px + env(safe-area-inset-bottom,0px))}
footer .contact path{stroke:var(--socle)}
footer h2{font-size:1.3rem;margin-bottom:6px}
footer p{max-width:66ch}
footer p+p,footer h2+p+p{margin-top:12px}
main+footer .etage{margin-top:0}
/* autres cours : des enclaves dans le socle */
.autres{list-style:none;margin:14px 0 40px;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:16px}
.enclave{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:1fr auto;gap:10px 12px;height:100%;padding:20px 24px 18px;color:var(--ink);text-decoration:none;
  background:linear-gradient(100deg,var(--r) 45%,transparent 110%),var(--motif),var(--r);clip-path:polygon(2% 5%,34% 0,71% 3%,98% 0,100% 46%,98% 96%,63% 100%,29% 97%,1% 100%,0 52%)}
.enclave .nom{font-size:1.35rem}
.enclave .sous{display:block;margin-top:4px;line-height:1.3}
.enclave>span:first-child{grid-column:1/3}
.enclave .nb{grid-column:1;grid-row:2;align-self:end;text-align:left;font-weight:700}
.enclave .objet{width:76px;height:53px;grid-column:2;grid-row:2}
.enclave:focus-visible{outline-offset:-10px}
@media (hover:hover){.enclave:hover .nom{text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:5px}}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}
""" + ":root{--granite:" + figure("granite", "#ffffff", .16) + "}\n" + VAGUES_CSS + "\n"

JS = """
(function(){
  var KEY="portail-svt-v1", st={fs:20};
  try{var raw=localStorage.getItem(KEY);if(raw){var o=JSON.parse(raw);if(o&&o.fs)st.fs=o.fs;}}catch(e){}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(st));}catch(e){}}
  function applyFs(){document.documentElement.style.setProperty("--fs",st.fs+"px");}
  var p=document.getElementById("fsp"),m=document.getElementById("fsm"),c=document.getElementById("cpy"),msg=document.getElementById("msg");
  if(p)p.onclick=function(){st.fs=Math.min(30,st.fs+2);applyFs();save();};
  if(m)m.onclick=function(){st.fs=Math.max(18,st.fs-2);applyFs();save();};
  if(c)c.onclick=function(){
    var u=location.href.split("#")[0];
    var done=function(){msg.textContent="Lien copié : "+u;};
    var fail=function(){msg.textContent="Lien de cette page : "+u;};
    try{navigator.clipboard.writeText(u).then(done,fail);}catch(e){fail();}
  };
  /* sections repliables : état mémorisé par page, remis à zéro quand le chapitre en cours change */
  var PK="portail-svt-plis-v1",pg=document.body.getAttribute("data-page")||location.pathname,cur=document.body.getAttribute("data-en-cours")||"",plis={};
  try{var all=JSON.parse(localStorage.getItem(PK)||"{}");if(all[pg]&&all[pg].cur===cur)plis=all[pg].etat||{};}catch(e){}
  function savePlis(){try{var all=JSON.parse(localStorage.getItem(PK)||"{}");all[pg]={cur:cur,etat:plis};localStorage.setItem(PK,JSON.stringify(all));}catch(e){}}
  var ds=document.querySelectorAll("details[data-k]");
  for(var i=0;i<ds.length;i++){(function(d){var k=d.getAttribute("data-k");
    if(Object.prototype.hasOwnProperty.call(plis,k))d.open=!!plis[k];
    d.addEventListener("toggle",function(){plis[k]=d.open;savePlis();});})(ds[i]);}
  function setAll(v){for(var i=0;i<ds.length;i++)ds[i].open=v;}
  var bo=document.getElementById("ouvrir"),bf=document.getElementById("fermer");
  if(bo)bo.onclick=function(){setAll(true);};
  if(bf)bf.onclick=function(){setAll(false);};
  function openHash(){try{var id=decodeURIComponent(location.hash.slice(1));if(!id)return;var el=document.getElementById(id);if(!el)return;
    var inner=el.tagName==="LI"?el.querySelector("details.ch"):null;if(inner)inner.open=true;
    for(var d=el;d;d=d.parentElement){if(d.tagName==="DETAILS"&&!d.open)d.open=true;}
    el.scrollIntoView();}catch(e){}}
  window.addEventListener("hashchange",openHash);openHash();
  applyFs();
})();
"""


def virgules(t):
    return t.replace(" · ", ", ")


# Chapitre illustré (facultatif) : clé « illustration » du chapitre dans le catalogue = { "ciel": couleur du haut de l'image, "large": image, "haut": image pour téléphone, "alt": texte },
# et clé « image » de ses activités = vignette. Chemins relatifs au dossier du chapitre. Ce CSS n'est ajouté qu'aux pages illustrées.
ILLUS_CSS = """
header.top.ciel{background:var(--ciel);padding-bottom:0;--band-muted:#b9c9e6}
.ciel .tete{z-index:2}
.vue{position:relative;display:block;margin:-6px calc(-1*var(--bord)) 0;overflow:hidden}
.vue img{display:block;width:100%;max-width:1480px;height:auto;margin:0 auto}
.vue::before,.vue::after{content:"";position:absolute;z-index:1;inset:0;pointer-events:none;background:linear-gradient(var(--ciel),transparent 24%)}
.vue::after{display:none}
@media (min-width:1480px){.vue::after{display:block;inset:0 calc(50% - 740px);background:linear-gradient(90deg,var(--ciel),transparent 9%,transparent 91%,var(--ciel))}}
a.act.im{grid-template-columns:13rem minmax(0,1fr) 28px;grid-template-rows:auto 1fr;gap:4px 24px}
.im .vg{grid-row:1/3;width:100%;height:auto;aspect-ratio:3/2;object-fit:cover;border-radius:10px;background:var(--ciel)}
.im .tag,.im .corps{grid-column:2}.im .fl{grid-column:3;grid-row:1/3}
.im .tag{align-self:end}.im .tag b,.im .tag span{display:inline}.im .tag b::after{content:" "}
@media (hover:hover){.im .vg{transition:filter .15s}a.act.im:hover .vg{filter:brightness(1.18)}}
@media (max-width:720px){a.act.im{grid-template-columns:minmax(0,1fr) 28px;grid-template-rows:auto}.im .vg{grid-row:1;grid-column:1/3;aspect-ratio:5/2;margin-bottom:8px}a.act.im .tag,a.act.im .corps{grid-column:1}a.act.im .fl{grid-column:2;grid-row:2/4}}
"""


COLLINES = ('<svg class="collines" viewBox="0 0 760 96" preserveAspectRatio="xMaxYMax slice" aria-hidden="true"><g fill="currentColor">'
            '<path d="M0 96C120 88 210 62 330 60S560 78 760 40V96Z"/>'
            '<path d="M398 66v-14h5v14ZM400 14c10 12 16 24 16 32a16 14 0 0 1-32 0c0-8 6-20 16-32Z"/>'
            '<path d="M455 70V58h4v12ZM457 32c8 9 12 17 12 23a12 11 0 0 1-24 0c0-6 4-14 12-23Z"/>'
            '<path d="M640 66V46h6v20ZM643 4a24 22 0 1 1 0 46 24 22 0 1 1 0-46Z"/>'
            '<path d="M690 60V46h4v14ZM692 20a15 14 0 1 1 0 29 15 14 0 1 1 0-29Z"/></g></svg>')


def page(title, desc, depth, couleur, crumbs, sous, h1, body, cache=False, plis=None, roche=None, bande="", roches=(), coupe="", socle="", illus=None):
    """illus : image du chapitre (voir ILLUS_CSS) ; coupe : couches de l'accueil ; bande : texte de la couche affichée sous le titre d'une classe."""
    crumb_html = ""
    if crumbs:
        parts = [f'<a href="{href}">{E(label)}</a>' for label, href in crumbs]
        crumb_html = f'<nav class="crumbs" aria-label="Fil d\'Ariane">{"<span aria-hidden=true>/</span>".join(parts)}</nav>'
    if roche:
        coupe = (f'<div class="etage v0"><div class="couche bande">{vague(0)}<span>{E(bande)}</span>{objet(ROCHES[roche]["objet"])}</div></div>')
    vue = (f'<picture class="vue"><source media="(max-width:700px)" srcset="{E(illus["haut"])}"><img src="{E(illus["large"])}" alt="{E(illus["alt"])}"></picture>') if illus else ""
    css_plus = f'{ILLUS_CSS}:root{{--ciel:{illus["ciel"]}}}' if illus else ""
    return f"""<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{E(title)}</title>
<meta name="description" content="{E(desc)}">{ROBOTS if cache else ""}
<link rel="icon" href="{FAVICON}">
<style>{CSS}{roches_css(sorted(set(roches) | ({roche} if roche else set())))}{css_plus}</style>
</head>
<body class="c-{couleur}{f" r-{roche}" if roche else ""}"{plis_attr(plis)}>
<header class="top{" ciel" if illus else ""}">
  <div class="tete">
    <div class="brand">
      {crumb_html}
      <h1>{E(h1)}</h1>
      <p class="sous-titre">{E(sous)}</p>
    </div>
    <div class="tools">
      <button class="tbtn" id="fsm" type="button" aria-label="Réduire le texte">A−</button>
      <button class="tbtn" id="fsp" type="button" aria-label="Agrandir le texte">A+</button>
      <button class="tbtn" id="cpy" type="button">Copier le lien</button>
    </div>
  </div>
  <p class="msg" id="msg" role="status" aria-live="polite"></p>
  {COLLINES if not roche else vue}
</header>
{coupe}
{f"<main>{body}</main>" if body else ""}
<footer><div class="etage v1"><div class="couche">{vague(1)}{socle}<p>Aucun compte, aucune collecte de données : la progression reste sur l'appareil de l'élève. Les données simulées sont signalées dans chaque activité.</p><p data-signature><b>Mr Moreira, Vauban Luxembourg</b></p></div></div></footer>
<script>{JS}</script>
</body>
</html>
"""


ROBOTS = '\n<meta name="robots" content="noindex, nofollow">'


def plis_attr(plis):
    """plis = (identifiant de page, chapitre en cours) pour la mémoire des sections repliables."""
    return f' data-page="{E(plis[0])}" data-en-cours="{E(plis[1] or "")}"' if plis else ""


def chap_en_cours(n, themes=None):
    """Chapitre ouvert par défaut : clé « en_cours » du niveau (identifiant de chapitre),
    sinon le dernier chapitre qui contient des activités (dans l'ordre du catalogue)."""
    themes = n["themes"] if themes is None else themes
    ids = [c["id"] for t in themes for c in t["chapitres"] if chap_count(c)]
    if n.get("en_cours") in ids:
        return n["en_cours"]
    return ids[-1] if ids else None


BOUTONS_PLIS = ('<div class="plis"><button class="pbtn" id="ouvrir" type="button">Tout déplier</button>'
                '<button class="pbtn" id="fermer" type="button">Tout replier</button></div>')


FLECHE = '<svg class="fl" viewBox="0 0 28 28" aria-hidden="true"><path d="M10 5l9 9-9 9"/></svg>'


def card(a, href, vignette=False):
    """Une activité sur une ligne : type à gauche, titre et description à droite. « noté » dans l'étiquette = pastille pleine."""
    lang = f' hreflang="{a["lang"]}"' if a.get("lang") else ""
    tl = f' lang="{a["lang"]}"' if a.get("lang") else ""
    type_, _, detail = a["tag"].partition(" · ")
    note = " note" if "noté" in type_.lower() else ""
    detail = f'<span>{E(virgules(detail)[:1].upper() + virgules(detail)[1:])}</span>' if detail else ""
    im = f'<img class="vg" src="{E(a["image"])}" alt="" loading="lazy">' if vignette and a.get("image") else ""
    return (f'<li><a class="act{" im" if im else ""}" href="{href}"{lang}>{im}<div class="tag{note}"><b>{E(type_.replace("sur ", "sur\u00a0"))}</b>{detail}</div>'
            f'<div class="corps"><h4{tl}>{E(a["titre"])}</h4><p>{E(a["desc"])}</p></div>{FLECHE}</a></li>')


def actes(lignes):
    return '<ul class="actes">' + "".join(lignes) + "</ul>"


def href(a, local, depth):
    """local : lien relatif habituel ; depth : profondeur de la page courante depuis la racine du site."""
    return "../" * depth + a["chemin"] if a.get("chemin") else local


def where(a, folder):
    return a["chemin"] if a.get("chemin") else f'{folder}/{a["fichier"]}'


def chap_count(c):
    return len(c.get("activites", []))


def theme_count(t):
    return len(t.get("activites", [])) + sum(chap_count(c) for c in t["chapitres"])


def level_count(n):
    return len(n.get("transversal", [])) + sum(theme_count(t) for t in n["themes"])


def check(path):
    if not os.path.isfile(os.path.join(ROOT, path)):
        sys.exit(f"Fichier manquant : {path}")


def write(path, content):
    full = os.path.join(ROOT, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, "w", encoding="utf-8") as f:
        f.write(content)
    return path


import re

DISC = [("Physique-chimie", "Physique-chimie", "pc"), ("Technologie", "Technologie", "techno"), ("SVT", "SVT", "svt")]


def theme_label(n, t):
    """(mot, numéro, nom) : « Thème 1 · La Terre… » → ("Thème", "1", "La Terre…")."""
    m = re.match(r"^(Thème|Mission)\s+(\d+)\s*(?:·\s*)?(.*)$", t["titre"])
    if m:
        nom = m.group(3).strip()
        if not nom and t["chapitres"]:
            noms = [re.sub(r"^(Physique-chimie|Technologie|SVT) · ", "", c["titre"]) for c in t["chapitres"][:2]]
            nom = " · ".join(noms) + (" …" if len(t["chapitres"]) > 2 else "")
        return m.group(1), t.get("num", m.group(2)), nom
    return n.get("mot_theme", "Thème"), str(t.get("num", n["themes"].index(t) + 1)), t["titre"]


def chap_label(n, t, c):
    """(numéro, nom, discipline) : « Chapitre 2 · … », « 1.2 … », sinon numéro dans le thème."""
    titre = c["titre"]
    m = re.match(r"^Chapitre\s+(\d+)\s*·\s*(.*)$", titre) or re.match(r"^(\d+\.\d+)\s+(.*)$", titre)
    if m:
        num, nom = m.group(1), m.group(2)
    else:
        num, nom = str(t["chapitres"].index(c) + 1), titre
    disc = None
    for full, short, cls in DISC:
        if nom.startswith(full + " · "):
            disc, nom = (short, cls), nom[len(full) + 3:]
    return str(c.get("num", num)), nom, disc


def plural(k, mot):
    return f'{k} {mot}{"s" if k > 1 else ""}'


def theme_title(n, t):
    mot, num, nom = theme_label(n, t)
    return f"{mot} {num}" + (f" · {nom}" if nom else "")


def chap_title(n, t, c):
    num, nom, _ = chap_label(n, t, c)
    mot = n.get("mot_chapitre", "Chapitre")
    return (f"{num} · {nom}" if "." in num else f"{mot} {num} · {nom}")


def disc_html(disc):
    return f'<span class="disc {disc[1]}">{E(disc[0])}</span>' if disc else ""


def chapters_list(n, t, rel_theme, depth, cur=None):
    out = ['<ol class="chaps">']
    for c in t["chapitres"]:
        num, nom, disc = chap_label(n, t, c)
        k = chap_count(c)
        rc = f'{rel_theme}{c["id"]}/'
        cn = f'<span class="cnum{" long" if len(num) > 2 else ""}" aria-hidden="true">{E(num)}</span>'
        if k:
            ec = c["id"] == cur
            badge = '<span class="encours">En cours</span>' if ec else ""
            out.append(f'<li id="{c["id"]}"><details class="ch" data-k="{c["id"]}"{" open" if ec else ""}><summary class="chap">{cn}'
                       f'<div><h3>{E(nom)}</h3><div class="meta">{badge}{disc_html(disc)}<span>{plural(k, "activité")}</span></div></div>{FLECHE}</summary>'
                       f'<div class="dedans">')
            out.append(actes(card(a, href(a, f'{rc}{a.get("fichier", "")}', depth)) for a in c["activites"]))
            out.append(f'<a class="lien" href="{rc}">Ouvrir la page du chapitre seul</a></div></details>')
        else:
            out.append(f'<li id="{c["id"]}" class="vide"><div class="chap">{cn}<div><h3>{E(nom)}</h3>'
                       f'<div class="meta">{disc_html(disc)}<span>À venir</span></div></div></div>')
        out.append("</li>")
    out.append("</ol>")
    return "\n".join(out)


def theme_inner(n, t, rel_theme, depth, cur=None):
    out = []
    if t.get("activites"):
        mot = theme_label(n, t)[0]
        out.append(f'<div class="pour"><h2>Pour {"toute la" if mot == "Mission" else "tout le"} {E(mot.lower())}</h2>'
                   + actes(card(a, href(a, f'{rel_theme}{a.get("fichier", "")}', depth)) for a in t["activites"]) + "</div>")
    if any(chap_count(c) for c in t["chapitres"]) or not t.get("activites"):
        out.append(chapters_list(n, t, rel_theme, depth, cur))
    return "\n".join(out)


def theme_roche(n, t):
    return t["couleur"] if t.get("couleur") in ROCHES else roche_id(n)


def theme_block(n, t, rel_theme, depth=1, cur=None):
    """Un thème sur la page du niveau. Sans activité : une seule ligne."""
    mot, num, nom = theme_label(n, t)
    if not theme_count(t):
        return (f'<section class="theme vide" id="{t["id"]}"><h2>{E(mot)} {E(num)}{" : " + E(virgules(nom)) if nom else ""}</h2><p>Activités à venir</p></section>')
    return "\n".join([
        f'<section class="theme r-{theme_roche(n, t)}" id="{t["id"]}"><div class="thead"><h2><span>{E(mot)} {E(num)}</span>{E(nom or mot + " " + num)}</h2>'
        f'<a class="lien" href="{rel_theme}">Ouvrir {"cette mission" if mot == "Mission" else "ce thème"} à part</a></div>',
        theme_inner(n, t, rel_theme, depth, cur), "</section>"])


SITE = "https://fontesmoreira-star.github.io/svt/"


TOUTE_ANNEE = "Toute l'année"  # titre par défaut de la section « transversal » d'une rubrique (« titre_transversal » le remplace)


def readme_plan():
    """Plan Thème / Chapitre de chaque niveau, réécrit dans README.md entre deux balises."""
    L = ["<!-- plan:debut (généré par outils/generer_pages.py, ne pas modifier à la main) -->", "## Plan du site", ""]
    for n in CAT["niveaux"]:
        if n.get("cache"):
            continue
        lid = n["id"]
        L += [f'### [{n["titre"]}]({SITE}{lid}/) · {plural(level_count(n), "activité")}', ""]
        for a in n.get("transversal", []):
            L.append(f'- 📌 **{n.get("titre_transversal") or TOUTE_ANNEE}** · [{a["titre"]}]({SITE}{where(a, lid)})')
        for t in n["themes"]:
            k = theme_count(t)
            tt = theme_title(n, t)
            L.append(f'- {"📂" if k else "▫️"} **{tt}**' + (f' · [page]({SITE}{lid}/{t["id"]}/)' if k else " · à venir"))
            for a in t.get("activites", []):
                L.append(f'  - 📌 [{a["titre"]}]({SITE}{where(a, lid + "/" + t["id"])})')
            for c in t["chapitres"]:
                ct = chap_title(n, t, c)
                if not chap_count(c):
                    L.append(f'  - ▫️ {ct} · à venir')
                    continue
                L.append(f'  - 📁 **{ct}**')
                for a in c["activites"]:
                    L.append(f'    - [{a["titre"]}]({SITE}{where(a, lid + "/" + t["id"] + "/" + c["id"])})' + (f' · {a["tag"]}' if a.get("tag") else ""))
        L.append("")
    L.append("<!-- plan:fin -->")
    plan = "\n".join(L)
    path = os.path.join(ROOT, "README.md")
    txt = open(path, encoding="utf-8").read()
    if "<!-- plan:debut" in txt:
        txt = re.sub(r"<!-- plan:debut.*?<!-- plan:fin -->", lambda m: plan, txt, flags=re.S)
    else:
        txt = txt.rstrip() + "\n\n" + plan + "\n"
    open(path, "w", encoding="utf-8").write(txt)


def main():
    written = []
    niveaux = CAT["niveaux"]
    home = "Accueil"

    # ---------- accueil : une couche par classe, la plus jeune classe à la base ----------
    visibles = [n for n in niveaux if not n.get("cache")]
    prim = sorted((n for n in visibles if not n.get("secondaire")), key=lambda n: -ROCHES[roche_id(n)]["etage"])
    sec = [n for n in visibles if n.get("secondaire")]

    def classe(n, cls):
        r, k = roche_id(n), level_count(n)
        return (f'<a class="{cls} r-{r}" style="--n:{k}" href="{n["id"]}/"><span><span class="nom">{E(n.get("court", n["titre"]))}</span>'
                f'<span class="sous">{E(virgules(n["sous"]))}</span></span>'
                + (f'{objet(ROCHES[r]["objet"])}<span class="nb">{plural(k, "activité")}</span>' if cls == "couche"
                   else f'<span class="nb">{plural(k, "activité")}</span>{objet(ROCHES[r]["objet"])}') + "</a>")

    coupe = ['<nav class="coupe" aria-label="Classes">']
    coupe += [f'<div class="etage v{v % 3}">{vague(v)}{classe(n, "couche")}</div>' for v, n in enumerate(prim)]
    coupe.append("</nav>")
    autres = ('<nav aria-labelledby="autres"><h2 id="autres">Autres cours</h2><ul class="autres">'
              + "".join(f'<li>{classe(n, "enclave")}</li>' for n in sec) + "</ul></nav>") if sec else ""
    socle = (autres + '<h2>Ta progression</h2><p>Elle reste enregistrée sur cet appareil, dans Safari. Rien n\'est envoyé. Pour rendre ton bilan, utilise les boutons '
             '« Télécharger », « Copier » ou « Montrer au professeur » de l\'activité.</p>')
    written.append(write("index.html", page("Activités SVT, EIST et ES", "Activités interactives par classe.", 0, "svt", [],
                                            "Une couche par classe : la 5e à la base, la Terminale au sommet.", "Choisis ta classe", "",
                                            roches=[roche_id(n) for n in visibles], coupe="\n".join(coupe), socle=socle)))

    # ---------- niveaux ----------
    for n in niveaux:
        lid, col = n["id"], n["couleur"]
        for a in n.get("transversal", []):
            check(where(a, lid))
        for t in n["themes"]:
            for a in t.get("activites", []):
                check(where(a, f'{lid}/{t["id"]}'))
            for c in t["chapitres"]:
                for a in c.get("activites", []):
                    check(where(a, f'{lid}/{t["id"]}/{c["id"]}'))

        body = []
        if n.get("transversal"):
            body.append(f'<section class="annee"><h2>{E(n["titre_transversal"]) if n.get("titre_transversal") else TOUTE_ANNEE}</h2>'
                        + actes(card(a, href(a, a.get("fichier", ""), 1)) for a in n["transversal"]) + "</section>")
        pleins = [t for t in n["themes"] if theme_count(t)]
        cur = chap_en_cours(n)
        if sum(1 for t in pleins for c in t["chapitres"] if chap_count(c)) > 1:
            body.append(BOUTONS_PLIS)
        body += [theme_block(n, t, f'{t["id"]}/', 1, cur) for t in n["themes"]]
        if not pleins and not n.get("transversal"):
            body.insert(0, "<p><b>Les activités arrivent bientôt.</b></p>")
        cache = bool(n.get("cache"))
        nr = roche_id(n)
        written.append(write(f"{lid}/index.html", page(n["titre"], n["sous"], 1, col, [(home, "../")],
                                                        virgules(n["sous"]), n["titre"].replace(" · ", " "), "\n".join(body), cache,
                                                        (lid, cur), nr, plural(level_count(n), "activité"),
                                                        [theme_roche(n, t) for t in pleins])))

        # ---------- thèmes et chapitres ----------
        court = n.get("court", n["titre"])
        for t in pleins:
            tdir = f'{lid}/{t["id"]}'
            mot, num, nom = theme_label(n, t)
            tcol = t.get("couleur", col)
            tcur = chap_en_cours(n, [t])
            written.append(write(f"{tdir}/index.html", page(f'{theme_title(n, t)} · {court}', n["sous"], 2, tcol,
                                                             [(home, "../../"), (court, "../")],
                                                             f"{mot} {num}" if nom else court, nom or f"{mot} {num}",
                                                             (BOUTONS_PLIS if len([c for c in t["chapitres"] if chap_count(c)]) > 1 else "")
                                                             + theme_inner(n, t, "", 2, tcur), cache, (tdir, tcur),
                                                             theme_roche(n, t), plural(theme_count(t), "activité"))))
            ouverts = [c for c in t["chapitres"] if chap_count(c)]
            for i, c in enumerate(ouverts):
                cdir = f'{tdir}/{c["id"]}'
                cnum, cnom, disc = chap_label(n, t, c)
                clab = cnum if "." in cnum else f'{n.get("mot_chapitre", "Chapitre")} {cnum}'
                body = actes(card(a, href(a, a.get("fichier", ""), 3), True) for a in c["activites"])
                nav = []
                if i > 0:
                    p_ = ouverts[i - 1]
                    nav.append(f'<a class="prev" href="../{p_["id"]}/"><span>Chapitre précédent</span>{E(chap_title(n, t, p_))}</a>')
                if i < len(ouverts) - 1:
                    q_ = ouverts[i + 1]
                    nav.append(f'<a class="next" href="../{q_["id"]}/"><span>Chapitre suivant</span>{E(chap_title(n, t, q_))}</a>')
                if nav:
                    body += '<nav class="pager" aria-label="Autres chapitres du thème">' + "".join(nav) + "</nav>"
                written.append(write(f"{cdir}/index.html", page(f'{cnom} · {court}', theme_title(n, t), 3, tcol,
                                                                 [(home, "../../../"), (court, "../../"), (f"{mot} {num}", "../")],
                                                                 clab + (f", {disc[0].lower() if disc[0] != 'SVT' else 'SVT'}" if disc else ""),
                                                                 cnom, body, cache, None, theme_roche(n, t), plural(chap_count(c), "activité"), illus=c.get("illustration"))))

    # ---------- redirections ----------
    for old, new in CAT.get("redirections", {}).items():
        depth = old.count("/")
        target = "../" * depth + new
        if not new.endswith("/"):
            check(new)
        written.append(write(old, f"""<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Cette activité a déménagé</title><meta http-equiv="refresh" content="0; url={target}">
<link rel="canonical" href="{target}"><script>location.replace("{target}"+location.search+location.hash);</script></head>
<body style="font:20px system-ui;padding:24px"><p>Cette activité a changé d'adresse : <a href="{target}">ouvrir la nouvelle page</a>.</p></body></html>
"""))

    # ---------- contrôle : fichiers .html non référencés ----------
    known = set(written)
    for n in niveaux:
        lid = n["id"]
        known |= {where(a, lid) for a in n.get("transversal", [])}
        for t in n["themes"]:
            known |= {where(a, f'{lid}/{t["id"]}') for a in t.get("activites", [])}
            for c in t["chapitres"]:
                known |= {where(a, f'{lid}/{t["id"]}/{c["id"]}') for a in c.get("activites", [])}
    orphans = []
    for d, _, files in os.walk(ROOT):
        if "/.git" in d or d.endswith("/outils") or os.path.relpath(d, ROOT).split(os.sep)[0] == "atelier":
            continue
        for f in files:
            if f.endswith(".html"):
                rel = os.path.relpath(os.path.join(d, f), ROOT)
                if rel not in known:
                    orphans.append(rel)
    readme_plan()
    print(f"{len(written)} pages écrites (+ plan dans README.md).")
    if orphans:
        print("Fichiers HTML absents du catalogue :", *orphans, sep="\n  ")


if __name__ == "__main__":
    main()
