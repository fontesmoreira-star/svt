#!/usr/bin/env python3
"""Range les images 3D d'une page dans xxx_img.js : ranger.py PAGE DOSSIER → MIMG = { clé : [largeur, hauteur, WebP] }, MPT = repères (points.json)
   PAGE : une clé de PAGES. Une image absente du dossier est signalée et laissée de côté."""
import base64, io, json, pathlib, sys
from PIL import Image, ImageEnhance, ImageFilter
# clé : (fichier, largeur finale, qualité, 1 : détourer au plus près, 2 : flou, 3 : détourer et noter le cadre (x0, y0, x1, y1) dans MPT[clé], 4 : éclaircir (petites vignettes)[, qualité de la transparence])
PAGES = {
 "mch": ("élevage de mouches", "elevage", dict(dos=("dos", 420, 80, 1), pro=("profil", 460, 80, 1), vol=("vol", 420, 80, 1), cou=("couple", 460, 80, 1), l0=("larve0", 300, 80, 1), l1=("larve1", 290, 80, 1), l2=("larve2", 310, 80, 1),
         pu=("pupe", 260, 80, 1), pb=("pupeb", 260, 80, 1), pv=("vide", 240, 80, 1), po=("ponte", 300, 80, 1), of=("ourf", 300, 78, 1), om=("ourm", 300, 78, 1),
         ga=("ga", 820, 76, 0), gb=("gb", 820, 76, 0), gc=("gc", 820, 76, 0), gd=("gd", 820, 76, 0), te=("terra", 1400, 74, 0), tp=("terrap", 820, 74, 0), ai=("air", 1000, 72, 0),
         a0=("acca", 1000, 76, 0), a1=("accb", 1000, 76, 0), a2=("accc", 1000, 76, 0), he=("hero", 1700, 70, 0), hp=("herop", 860, 70, 0), **{f"b{j}{r}": (f"b{j}{r}", 340, 82, 0) for j in (1, 2, 3) for r in (0, 1)})),
 "mal": ("infirmerie et muscle", "base_mars", dict(he=("inf", 1500, 88, 0), hp=("infp", 900, 86, 0), m0=("mus0", 1300, 86, 0), m1=("mus1", 1300, 86, 0))),
 "eol": ("éolienne, soufflerie et base sur Mars", "base_mars", dict(he=("eher", 1700, 70, 0), hp=("eherp", 900, 70, 0), so=("souf", 1400, 74, 0), te=("terre", 1000, 74, 0), ma=("mars", 1000, 74, 0), gr=("grille", 1500, 80, 0), ms=("mat", 1500, 80, 0), mt=("matt", 1100, 80, 0), mm=("matm", 1100, 80, 0), ro=("rotor", 640, 82, 0), ve=("ventilo", 460, 78, 0))),
 "fus": ("fusée, pièces de minifusée et pas de tir", "base_mars", dict(he=("fhe", 1700, 72, 0), hp=("fhep", 900, 72, 0), cp=("coupe", 640, 84, 0), pt=("padt", 1000, 76, 0), pm=("padm", 1000, 76, 0), fm=("fmini", 300, 82, 1), pa=("para", 420, 82, 1),
         **{k: (f, 270, 84, 0) for k, f in dict(c0="co0", c1="co1", c2="co2", no="coif", pl="plat", ai="ailr", tu="tuy", e1="cha1", e2="cha2").items()})),
 "mic": ("micro-organismes, cheveu, globule rouge et scènes à la loupe", "microbes", dict(he=("hero", 1800, 70, 0), hm=("herom", 1150, 72, 0), hp=("herop", 900, 70, 0), heb=("hero", 320, 60, 2), hmb=("herom", 260, 60, 2), hpb=("herop", 220, 60, 2), ze=("zec", 1200, 80, 0), g0=("zg0", 230, 80, 0), g1=("zg1", 230, 80, 0), ch=("che", 300, 78, 0),
         **{k: (f, 400, 76, 0) for k, f in dict(lp="lpain", ly="lyaourt", li="lintestin", lm="lmare", lg="lgrippe", la="langine").items()}, **{f"ec{i}": (f"ec{i}", 560, 76, 0) for i in range(10)}, **{f"pa{i}": (f"pa{i}", 460, 58, 0, 60) for i in range(18)}, **{f"le{i}": (f"le{i}", 340, 76, 0) for i in range(16)},
         **{f"gr{i}": (f"gr{i}", 340, 72, 0) for i in range(8)}, **{f"vi{i}": (f"vi{i}", 340, 72, 0) for i in range(8)})),
 "inf": ("peau blessée, bacille, fibres de muscle, cellules et virus de l'herpès", "plaie", dict(he=("hero", 1800, 72, 0), hm=("herom", 1150, 74, 0), hp=("herop", 900, 72, 0), peau0=("peau0", 1300, 74, 0), peau1=("peau1", 1300, 74, 0), fm0=("fm0", 360, 76, 0), fm1=("fm1", 360, 76, 0),
         **{k: (k, 640, 78, 0, 70) for k in ("cl0", "clm", "cl2")}, **{k: (k, 180, 76, 0) for k in ("gl0", "gl1")}, bm=("bm", 400, 74, 0, 60), **{f"bd{i}": (f"bd{i}", 440, 70, 0, 60) for i in range(14)}, **{f"hv{i}": (f"hv{i}", 220, 72, 0, 70) for i in range(8)})),
 "bar": ("mannequin ouvert, muqueuse des bronches, muqueuse de l'intestin, bactéries", "remparts", dict(he=("hero", 1800, 72, 0), hec=("heroc", 1800, 72, 0), hm=("herom", 1150, 74, 0), hmc=("heromc", 1150, 74, 0), hp=("herop", 900, 72, 0), hpc=("heropc", 900, 72, 0), corps=("corps", 900, 82, 0, 80),
         **{f"z_{z}": (f"z_{z}", 600, 10, 0, 85) for z in ("peau", "nez", "bouche", "bronches", "estomac", "intestin", "rectum")}, muq=("muq", 1400, 74, 0), mucus=("mucusr", 930, 74, 0, 80), cir=("cir", 465, 70, 0, 70), **{f"ci{i}": (f"ci{i}", 465, 66, 0, 65) for i in range(10)},
         intestin=("intestin", 1400, 72, 0), **{f"am{i}": (f"am{i}", 260, 74, 0, 70) for i in range(4)}, **{f"me{i}": (f"me{i}", 340, 72, 0, 70) for i in range(6)}, **{f"mi{i}": (f"mi{i}", 150, 78, 0, 75) for i in range(3)}, lp=("lpeau", 460, 76, 0), ai=("aiguille", 760, 74, 0), et=("eternue", 760, 74, 0))),
 "pc": ("rue des électrons, immeuble, 18 éléments, Golem, verrerie, enseigne au néon", "electrons", dict(**{f"{k}{f}{e}": (f"{k}{f}{e}", 1700 if f == "l" else 980, 78, 0) for k in ("nl", "sr") for f in "lp" for e in "01"}, imm=("imm", 1050, 80, 0), **{f"el{z}": (f"el{z}", 210, 82, 4) for z in range(1, 19)},
         be0=("bec0", 1000, 80, 0), be1=("bec1", 1000, 80, 0), ne0=("neon0", 900, 76, 0), ne1=("neon1", 900, 80, 0), cl2=("cl2", 420, 82, 0), pas=("pastille", 130, 78, 1), bal=("ballon", 150, 74, 0), lam=("lampe", 150, 74, 0), **{f"g{n}": (f"g_{n}", 760, 78, 3) for n in ("Na", "Cl", "Mg", "O", "Ar", "C", "tete")})),
 "mou": ("rover martien et sa piste", "base_mars", dict(rv=("rover", 560, 84, 0), pi=("piste", 1500, 74, 0), fm=("fmini", 260, 82, 1))),
}
T = {}; G = {}; CADRES = {}; nom, src, L = PAGES[sys.argv[1]]; D = pathlib.Path(sys.argv[2]); A = pathlib.Path(__file__).parent.parent
for k, (f, w, q, det, *qa) in L.items():
    p = D / f"{f}.png"
    if not p.exists(): print("manque", f); continue
    im = Image.open(p)
    if det == 1: im = im.crop(im.getchannel("A").point(lambda v: 255 if v > 6 else 0).getbbox())
    if det == 3: c = im.getchannel("A").point(lambda v: 255 if v > 6 else 0).getbbox(); CADRES[k] = [round(c[0] / im.width, 4), round(c[1] / im.height, 4), round(c[2] / im.width, 4), round(c[3] / im.height, 4)]; im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS) if im.width > w else im; im = im.crop([round(q * im.width) for q in CADRES[k]])
    if det == 2: im = ImageEnhance.Brightness(ImageEnhance.Color(im.convert("RGB")).enhance(.80)).enhance(.85).filter(ImageFilter.GaussianBlur(im.width * .017))      # version floue et sombre
    if det == 4: im = ImageEnhance.Brightness(im.convert("RGB")).enhance(1.45)
    if im.width > w: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    b = io.BytesIO(); (im if im.mode == "RGBA" else im.convert("RGB")).save(b, "WEBP", quality=q, method=6, alpha_quality=qa[0] if qa else 88); T[k] = len(b.getvalue()); G[k] = [im.width, im.height, "data:image/webp;base64," + base64.b64encode(b.getvalue()).decode()]
P = json.loads((D / "points.json").read_text()) | CADRES
(A / f"{sys.argv[1]}_img.js").write_text(f"/* Images 3D ({nom}), calculées avec Blender (gen3d/{src}.py) à partir de modèles originaux ; ne pas modifier à la main */\nconst MIMG = " + json.dumps(G) + ";\nconst MPT = " + json.dumps(P) + ";\n")
print(sum(T.values()) // 1024, "Ko :", ", ".join(f"{k} {v // 1024}" for k, v in sorted(T.items(), key=lambda e: -e[1])))
