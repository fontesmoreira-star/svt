"""La base sur Mars (5e, missions 5, 6 et 10) : infirmerie, muscle et vaisseau, terrain, dômes, éolienne, fusée, astronaute, rover.
   base_mars.py DOSSIER IMAGE [IMAGE…]   (RES=40 : essai rapide). Images : dictionnaire IMG, en bas."""
import elevage as E
from elevage import *

# ---------------------------------------------------------------- formes simples
def membre(P, R, k=20, n=40):
    """membre arrondi aux deux bouts : courbe P, rayons R (interpolés)"""
    C = spline(P, n); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(C, axis=0), axis=1))]; r = np.interp(L / L[-1], np.linspace(0, 1, len(R)), R); a, b = r[0], r[-1]; T0 = (C[0] - C[1]) / np.linalg.norm(C[0] - C[1]); T1 = (C[-1] - C[-2]) / np.linalg.norm(C[-1] - C[-2]); q = np.linspace(np.pi / 2 - .02, .12, 7)
    A = np.array([C[0] + T0 * a * np.sin(x) for x in q]); B = np.array([C[-1] + T1 * b * np.sin(x) for x in q[::-1]]); return tube(np.vstack([A, C, B]), np.r_[a * np.cos(q), r, b * np.cos(q[::-1])], k, cap=False)
def boite(x0, x1, y0, y1, z0, z1, m, bev=.1, seg=4, parent=None):
    v = [(x, y, z) for x in (x0, x1) for y in (y0, y1) for z in (z0, z1)]; o = obj("b", v, [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)], m, smooth=True, parent=parent)
    if bev: b = o.modifiers.new("b", "BEVEL"); b.width = bev; b.segments = seg; b.harden_normals = True
    return o
def boule(c, r, m, col=None, n=(48, 32), parent=None, p=1): v, f = sphere(*n); v = np.sign(v) * np.abs(v) ** p; return obj("s", v * r + np.asarray(c, float), f, m, None if col is None else np.broadcast_to(col, (len(v), 3)), parent=parent)
def cyl(a, b, r, m, k=40, parent=None, r2=None): return obj("c", *tube([a, tuple((np.array(a) + np.array(b)) / 2), b], [r, r if r2 is None else (r + r2) / 2, r if r2 is None else r2], k), m, parent=parent, smooth=True)
def P_(h, rough=.5, **k): return pbr(f"p{h}{rough}{sorted(k.items())}", tuple(lin(h)), rough, **k)
def lumineux(h, f=3): return pbr(f"e{h}{f}", tuple(lin(h)), emit=f)
def lisse(o): o.data.shade_smooth(); return o

# ---------------------------------------------------------------- paysage martien (image peinte, pour les hublots)
def mars_peint(w, h, path, seed=2, base=True):
    from PIL import Image, ImageDraw, ImageFilter
    im = Image.new("RGB", (w, h)); d = ImageDraw.Draw(im)
    for y in range(h): t = min(1, y / h / .72); d.line([0, y, w, y], fill=tuple(int(a + (b - a) * t) for a, b in zip((196, 112, 70), (250, 210, 158))))
    d.ellipse([w * .68, h * .16, w * .68 + h * .13, h * .29], fill="#fff4d8")
    for q, (hh, col) in enumerate([(.40, "#c9744a"), (.30, "#b25632"), (.20, "#8f3c20"), (.10, "#6e2a15")]): d.polygon([(x, h * (1 - hh * (.75 + .3 * math.sin(x / w * (6 + 4 * q) + q * 2 + seed) + .14 * math.sin(x / w * 21 + q)))) for x in range(0, w + 40, 12)] + [(w, h), (0, h)], fill=col)
    if base: d.pieslice([w * .16, h * .60, w * .38, h * .60 + w * .22], 180, 360, fill="#ece6d8"); d.pieslice([w * .34, h * .68, w * .46, h * .68 + w * .12], 180, 360, fill="#d8cfbc"); d.rectangle([w * .25, h * .66, w * .29, h * .60 + w * .11], fill="#5d7a7c")
    im.filter(ImageFilter.GaussianBlur(h * .006)).save(path)

# ---------------------------------------------------------------- l'infirmerie
def tete(o0, haut, face, peau, chev, ferme=1):
    """tête simple : o0 centre, haut et face : directions du sommet du crâne et du visage"""
    h = np.array(haut, float); h /= np.linalg.norm(h); f = np.array(face, float); f -= h * (f @ h); f /= np.linalg.norm(f); s = np.cross(f, h); R = np.c_[s, -f, h]; pl = lambda v: np.asarray(v, float) @ R.T + np.asarray(o0, float)
    mp = pbr("peau", rough=.45, sss=.3, sssr=(.6, .25, .15), sc=.35, vcol=True); v, F = sphere(80, 60); q = v * [1.42, 1.5, 1.8]; q[:, 0] *= 1 - .16 * smooth(-.1, -1, v[:, 2]); q[:, 1] -= .12 * smooth(-.2, -.9, v[:, 2]); jo = sum(np.exp(-(((q[:, 0] - a * .72) / .42) ** 2 + ((q[:, 2] + .55) / .35) ** 2)) for a in (-1, 1)) * (v[:, 1] < 0); c = np.array(peau) * (1 - .10 * jo[:, None] * [0, .8, .7]); obj("tete", pl(q), F, mp, c)
    boule(pl([0, -1.52, -.12]), .20, mp, np.array(peau) * .96); [boule(pl([a * 1.40, .05, -.10]), [.20, .22, .30], mp, np.array(peau) * .93) for a in (-1, 1)]
    n = pbr("trait", tuple(lin("#3a2418")), .6); y = lambda x, z: -1.5 * math.sqrt(max(0, 1 - (x / 1.42) ** 2 - (z / 1.8) ** 2)) - .02
    for a in (-1, 1):
        obj("oeil", *tube(spline([pl([a * (.55 + t * .24), y(.55 + t * .24, .12 - .10 * (1 - t * t)) - .01, .14 - .11 * (1 - t * t)]) for t in np.linspace(-1, 1, 7)], 20), .06, 8), n); obj("sourcil", *tube(spline([pl([a * (.55 + t * .30), y(.55, .62) - .03, .60 + .07 * (1 - t * t) - a * 0 + .10 * (-t if ferme else 0)]) for t in np.linspace(-1, 1, 5)], 16), np.interp(np.linspace(0, 1, 16), [0, .5, 1], [.05, .10, .05]), 8), pbr("chv", tuple(lin(chev)), .7))
    obj("bouche", *tube(spline([pl([t * .30, y(.2, -.75) + .02, -.74 - .06 * t * t]) for t in np.linspace(-1, 1, 5)], 16), np.interp(np.linspace(0, 1, 16), [0, .5, 1], [.03, .07, .03]), 8), pbr("levre", tuple(lin("#b06a5c")), .5))
    # cheveux : calotte de mèches
    v, F = sphere(120, 80); q = v * [1.56, 1.62, 1.95]; m = (v[:, 2] > .30 + .28 * (v[:, 1] < 0) * smooth(0, -.8, v[:, 1])) | ((v[:, 1] > .1) & (v[:, 2] > -.35)); an = np.arctan2(v[:, 0], v[:, 1] + .3); q = q * (1 + .035 * np.sin(an * 22 + v[:, 2] * 5) + .03 * bruit(v, 5, 4))[:, None]; F = [g for g in F if all(m[i] for i in g)]; o = obj("chev", pl(q), F, pbr("chv2", tuple(lin(chev)), .55, sheen=.4)); o.modifiers.new("s", "SOLIDIFY").thickness = .1
    return pl
def salle(vit=1):
    """murs, sol, hublot rond, étagère"""
    mur = P_("#cfe3df", .6); cl = P_("#eef5f1", .5); sol_ = P_("#5f8f92", .35); al = P_("#dfe7e6", .3, coat=.4)
    for i in range(-5, 7): boite(i * 5.2 - 2.55, i * 5.2 + 2.55, 14, 14.8, 1.4, 44, cl if i % 2 else mur, .22)
    boite(-40, 50, 13.6, 14.8, 0, 1.2, P_("#2f6a70", .5), .1); obj("sol", [(-60, -40, 0), (60, -40, 0), (60, 15, 0), (-60, 15, 0)], [(0, 1, 2, 3)], sol_, smooth=False); boite(-40, 50, 13.5, 13.9, 9.2, 9.7, P_("#ea7259", .5), .05)
    if vit:
        mars_peint(900, 700, E.OUTD / "mars.png"); cx, cz, r = vit; me = ecran(E.OUTD / "mars.png", cx - r * 1.3, cx + r * 1.3, 13.55, cz - r, cz + r, 1.0)
        # disque découpé par l'anneau : on masque avec une plaque percée
        w = np.arange(96) * 2 * np.pi / 96; q = np.vstack([np.c_[cx + np.cos(w) * R_, np.full(96, y), cz + np.sin(w) * R_] for R_, y in ((r * .96, 13.5), (r * 1.02, 13.1), (r * 1.14, 13.0), (r * 1.2, 13.45), (r * 1.62, 13.5))]); obj("hub", q, [(i * 96 + j, i * 96 + (j + 1) % 96, (i + 1) * 96 + (j + 1) % 96, (i + 1) * 96 + j) for i in range(3) for j in range(96)], al); obj("hubp", q, [(3 * 96 + j, 3 * 96 + (j + 1) % 96, 4 * 96 + (j + 1) % 96, 4 * 96 + j) for j in range(96)], cl)
        for i in range(12): a = i * math.pi / 6; boule((cx + math.cos(a) * r * 1.08, 13.0, cz + math.sin(a) * r * 1.08), .16, P_("#8fa3a6", .3), n=(16, 10))
def lit(x0=-12, x1=9):
    bl, gr, al = P_("#f4f7f5", .7), P_("#9fb6b8", .4), P_("#d5dedd", .25, coat=.5)
    boite(x0, x1, -4.2, 4.2, 4.0, 4.7, gr, .2); boite(x0 + .3, x1 - .3, -4, 4, 4.6, 6.0, bl, .5, 6)
    for x in (x0 + 1.2, x1 - 1.2):
        for y in (-3.6, 3.6): cyl((x, y, .9), (x, y, 4.2), .28, al); v, f = sphere(32, 20); obj("roue", v * [.75, .3, .75] + [x, y, .75], f, P_("#26383c", .5))
    cyl((x1, -4, 7.4), (x1, 4, 7.4), .25, al); [cyl((x1, y, 4), (x1, y, 7.4), .25, al) for y in (-3.8, 3.8)]
    # dossier relevé et oreiller
    o = boite(-4.5, 4.3, -3.8, 3.8, -.6, .6, bl, .3, 6); o.matrix_world = Matrix.Translation((x0 + 3.55, 0, 7.55)) @ Matrix.Rotation(math.radians(32), 4, "Y"); v, f = sphere(64, 44); q = np.sign(v) * np.abs(v) ** .62 * [1.9, 3.1, .85]; q[:, 2] *= 1 + .05 * bruit(q, 1.5, 3); o = obj("oreiller", q, f, P_("#ffffff", .8, sheen=.3)); o.matrix_world = Matrix.Translation((x0 + 2.35, 0, 9.35)) @ Matrix.Rotation(math.radians(38), 4, "Y")
def i_inf(w=1500, h=900, loc=(1.6, -44, 15.5), cible=(1.6, 0, 9.4), mm=50, nom="inf", vit=(-1.9, 16.9, 3.1), ecrx=(5.7, 16.2), ecrz=(9.9, 18.4)):
    sc = reset(w, h, 80); cadre(sc, .1, (.75, .85, .9), .55); salle(vit); lit(); peau = lin("#eebf9c"); mp = pbr("peau", rough=.45, sss=.3, sssr=(.6, .25, .15), sc=.35, vcol=True)
    X = -8.9; pl = tete((X, -.4, 11.2), (-.80, .05, .62), (.42, -.74, .55), peau, "#5a3520"); R = np.random.default_rng(2); go = pbr("goutte", (.85, .93, 1), .08, spec=1, coat=1, alpha=.75)
    for x, z in ((-.62, 1.02), (.10, 1.12), (.66, .92), (.95, .2), (-1.0, .25), (.3, .86)): y = -1.5 * math.sqrt(max(0, 1 - (x / 1.42) ** 2 - (z / 1.8) ** 2)) - .03; boule(pl([x, y, z]), [.075, .075, .11], go, n=(18, 12))
    # torse et couverture
    tee = P_("#e8efec", .75, sheen=.3); obj("cou", *membre([(X + .9, -.2, 10.2), (X + 1.9, -.1, 9.4)], [.72, .8]), mp, np.broadcast_to(peau * .95, (20 * 54, 3))); v, f = sphere(80, 50); q = np.sign(v) * np.abs(v) ** .85 * [3.0, 2.7, 1.45]; o = obj("torse", q, f, tee); o.matrix_world = Matrix.Translation((X + 4.2, 0, 8.2)) @ Matrix.Rotation(math.radians(27), 4, "Y")
    n, m = 260, 170; Xg, Yg, F = grille(n, m, X + 5.0, 8.7, -5.6, 5.0); u = (Xg - (X + 5.0)) / (13.7 - 0); co = 6.28 + (1.75 * (1 - smooth(.0, .55, u)) + .95) * np.exp(-(Yg / 2.5) ** 4) * (1 - .55 * smooth(.92, 1, u)) + .75 * np.exp(-((Xg - 7.2) / .75) ** 2) * (np.exp(-((Yg - .9) / .7) ** 2) + np.exp(-((Yg + .9) / .7) ** 2)); co += .10 * bruit(np.c_[Xg * .5, Yg], 1.6, 5, 4) + .06 * bruit(np.c_[Xg, Yg * .4], 3, 8, 3); bord = np.maximum(0, -4.1 - Yg); Z = np.where(bord > 0, co - 3.2 * smooth(0, 1.5, bord) - bord * .9, co); Yy = np.where(bord > 0, -4.1 - .55 * smooth(0, .8, bord) - .12 * np.sin(Xg * 2.2) * smooth(.3, 1.4, bord), Yg)
    rev = smooth(.075, .07, u)[:, None]; col = lin("#ea7259") * (1 - rev) + lin("#f7efe4") * rev; o = obj("couv", np.c_[Xg, Yy, Z], F, pbr("laine", rough=.85, sss=.05, vcol=True, sheen=.5, bump=(30, .3, .03)), col); s = o.modifiers.new("s", "SOLIDIFY"); s.thickness = .22
    # bras posé sur la couverture, oxymètre au doigt, électrodes
    ep, co_, ma = np.array([X + 3.6, -2.5, 9.0]), np.array([X + 6.1, -3.9, 7.55]), np.array([X + 9.1, -3.25, 8.0]); obj("manche", *membre([ep, ep * .45 + co_ * .55 + [0, -.15, .15]], [.98, .92]), tee); v, f = membre([ep, co_, ma], [.72, .66, .46]); obj("bras", v, f, mp, np.broadcast_to(peau, v.shape)); boule(ma + [.55, 0, .02], [.72, .56, .34], mp, peau)
    dg = []; 
    for i, y in enumerate((-.42, -.14, .14, .40)): a = ma + [1.05, y, .04]; b = ma + [1.95 - abs(i - 1.4) * .12, y * 1.25, -.05]; v, f = membre([a, (a + b) / 2 + [0, 0, .07], b], [.17, .16, .13]); obj("doigt", v, f, mp, np.broadcast_to(peau, v.shape)); dg.append(b)
    v, f = membre([ma + [.35, -.45, .05], ma + [.95, -.85, .05]], [.19, .15]); obj("pouce", v, f, mp, np.broadcast_to(peau, v.shape)); ox = dg[1]; o = boite(ox[0] - .55, ox[0] + .5, ox[1] - .27, ox[1] + .27, ox[2] - .26, ox[2] + .30, P_("#2f6fd6", .35, coat=.5), .12); boite(ox[0] - .25, ox[0] + .2, ox[1] - .15, ox[1] + .15, ox[2] + .28, ox[2] + .33, lumineux("#ff3b2f", 2.5), .02)
    el = P_("#f7f3e8", .5); cab = P_("#3d4f55", .5); T0 = np.array([X + 4.4, -1.4, 9.55]); EL = [np.array([X + 3.6, -1.75, 9.72]), np.array([X + 4.2, .2, 9.9])]
    for p in EL: boule(p, [.36, .36, .14], el); boule(p + [0, 0, .12], .13, P_("#c9c9c9", .25), n=(16, 12))
    # moniteur sur son bras, câbles
    al, no = P_("#e9efec", .35, coat=.4), P_("#0d2229", .22, coat=.8); (x0, x1), (z0, z1) = ecrx, ecrz; ym = 1.0; boite(x0 - .55, x1 + .55, ym, ym + 1.3, z0 - .55, z1 + .55, al, .5, 6); boite(x0, x1, ym - .06, ym + .2, z0, z1, no, .12); cyl(((x0 + x1) / 2, ym + 1.2, (z0 + z1) / 2), ((x0 + x1) / 2, 13, (z0 + z1) / 2 + 1), .45, al); xm = (x0 + x1) / 2
    for a, b, s in ((EL[0], 0, 1), (EL[1], .8, -1), (ox, 1.6, 1)): p = np.array(a) + [0, 0, .15]; obj("cable", *tube(spline([p, p + [1.8, -.9 * s, -.5], (p + [x0, -1, z0]) / 2 + [0, -2.4, -2.2 + b * .5], (x0 + 1.2 + b, -.2, z0 - 1.6), (x0 + 1.2 + b, ym + .5, z0 - .3)], 90), .085, 10), cab)
    # lecteur de glycémie et thermomètre sur la tablette
    boite(9.9, 19.4, -3.4, 1.4, 5.9, 6.35, P_("#dfe7e6", .3, coat=.4), .15); cyl((18.6, 0, .3), (18.6, 0, 6.0), .35, al); boite(16.6, 20.6, -2.4, 2, 0, .5, gr0 := P_("#9fb6b8", .4), .2); o = boite(-1.0, 1.0, -.35, .35, -1.5, 1.5, P_("#ffb03a", .35, coat=.5), .22, 5); e2 = boite(-.68, .68, -.40, -.3, .0, 1.05, P_("#0d2229", .2, coat=.8), .05, parent=o); o.matrix_world = Matrix.Translation((11.8, -2.2, 7.5)) @ Matrix.Rotation(math.radians(-22), 4, "X") @ Matrix.Rotation(math.radians(-10), 4, "Z")
    cyl((14.6, -2.6, 6.55), (17.9, -1.9, 6.55), .20, P_("#fafafa", .3, coat=.5)); cyl((14.0, -2.73, 6.55), (14.7, -2.58, 6.55), .13, P_("#c9d0d0", .2))
    # étagère, flacons
    boite(-19.5, -12.8, 11.6, 13.6, 14.4, 14.8, al, .1); boite(-19.5, -12.8, 11.6, 13.6, 18.9, 19.3, al, .1)
    for i, (x, hh, c) in enumerate([(-18.8, 2.2, "#ea7259"), (-17.4, 1.6, "#f4f0e2"), (-16.1, 2.6, "#4e8f8a"), (-14.8, 1.9, "#ffb03a"), (-13.6, 2.3, "#f4f0e2")]): cyl((x, 12.6, 14.8), (x, 12.6, 14.8 + hh), .52, P_(c, .3, coat=.5)); cyl((x, 12.6, 14.8 + hh), (x, 12.6, 15.2 + hh), .34, P_("#2b3d41", .4))
    for x, c in ((-18.3, "#d9e4e1"), (-15.4, "#cfe0dc")): boite(x - 1.2, x + 1.2, 11.8, 13.4, 19.3, 21.6, P_(c, .5), .15); boite(x - .16, x + .16, 11.7, 11.82, 19.9, 21.0, P_("#d62828", .5), .02); boite(x - .55, x + .55, 11.7, 11.82, 20.3, 20.6, P_("#d62828", .5), .02)
    area((-16, -20, 30), 14, 13500, (1, .96, .9)); area((24, -18, 24), 12, 5200, (.84, .94, 1)); area((2, 6, 32), 16, 6500, (1, 1, 1)); area((vit[0], 11, vit[1]), 5, 900, (1, .72, .45), (vit[0], -10, 6))
    c = cam(loc, cible, mm); noter(nom, sc, c, {"front": pl([0, -1.5, .9]), "tete": (X, -.4, 11.2), "doigt": ox, "coeur": EL[0], "thorax": (X + 4.8, -1.6, 9.2), "lecteur": (11.8, -2.6, 7.6), "thermo": (15.8, -2.5, 6.6), "e00": (x0, ym - .1, z1), "e10": (x1, ym - .1, z1), "e01": (x0, ym - .1, z0), "e11": (x1, ym - .1, z0)}); fini(nom)
def i_infp(): i_inf(900, 1080, (-1.3, -46, 15.5), (-1.3, 0, 9.0), 46, "infp", (-9.6, 19.4, 3.0), (-1.8, 9.2), (12.6, 21.6))

# ---------------------------------------------------------------- muscle et vaisseau
def muscle(nom, gonfle):
    sc = reset(1400, 800, 72); cadre(sc, .1, (.95, .86, .8), .5); rng = np.random.default_rng(4); k1 = 1 + .13 * gonfle; rf = .95
    ch = pbr("fibre", rough=.36, sss=.35, sssr=(.6, .15, .1), sc=.4, coat=.45, vcol=True, bump=(10, .15, .03)); L = []; hexa = [(q + (r % 2) * .5, r * .87) for r in range(-2, 3) for q in range(-3, 4) if abs(q + (r % 2) * .5) < 3.2 - abs(r) * .55]
    for i, (a, b) in enumerate(hexa):                          # fibres : faisceau en fuseau, coupé à droite
        n, k = 240, 26; x = np.linspace(-9.4, 10.2 - .5 * abs(b), n); f = .62 + .38 * np.sin(np.pi * np.clip((x + 13.5) / 27, 0, 1)); f = f * (1 + (k1 - 1) * np.exp(-(x / 7) ** 2)); C = np.c_[x, a * 1.72 * rf * f * .72 + .05 * np.sin(x + i), b * 1.62 * rf * f + 5.2 + .06 * np.cos(x * .8 + i * 2)]; r = rf * f * (1 + .012 * np.sin(x * 9)); v, F = tube(C, r, k); st = (.5 + .5 * np.sin(x * 15 + i))[:, None]; c = lin("#c4423c") * (1 - .30 * st) + lin("#f08a7a") * .30 * st; c = np.vstack([np.repeat(c * rng.uniform(.9, 1.08), k, 0), lin("#8a2020")[None], lin("#e88f80")[None]]); L.append((v, F, c))
    v, F, c = join(L); obj("fibres", v, F, ch, c)
    for i, (a, b) in enumerate(hexa):                          # tranche : bout des fibres
        x = 10.2 - .5 * abs(b); f = .62 + .38 * np.sin(np.pi * np.clip((x + 13.5) / 27, 0, 1)); boule((x, a * 1.72 * rf * f * .72 + .05 * np.sin(x + i), b * 1.62 * rf * f + 5.2 + .06 * np.cos(x * .8 + i * 2)), [.12, rf * f * .97, rf * f * .97], P_("#e07a6c", .4, sss=.3, sssr=(.6, .15, .1), sc=.3), n=(28, 18))
    v, F = [], []; x = np.linspace(-14.5, -7.0, 90); f = .62 + .38 * np.sin(np.pi * np.clip((x + 13.5) / 27, 0, 1)); w = np.arange(80) * 2 * np.pi / 80; R1 = np.interp(x, [-14.5, -12.5, -10, -7], [1.1, 2.3, 4.0, 5.05]) * k1 ** .6; V = np.vstack([np.c_[np.full(80, x[i] + 0), np.cos(w) * R1[i] * .86, np.sin(w) * R1[i] * 1.02 + 5.2] for i in range(90)]); V[:, 0] += .35 * np.repeat(np.ones(90), 80) * np.sin(np.tile(w, 90) * 6) * np.repeat(smooth(.5, 1, np.linspace(0, 1, 90)), 80); st = (.5 + .5 * np.sin(np.tile(w, 90) * 34))[:, None]; obj("tendon", V, [(i * 80 + j, i * 80 + (j + 1) % 80, (i + 1) * 80 + (j + 1) % 80, (i + 1) * 80 + j) for i in range(89) for j in range(80)], pbr("tendon", rough=.4, sss=.3, sssr=(.4, .3, .2), sc=.3, coat=.4, vcol=True), lin("#f6e6cf") * (1 - .16 * st))
    # grand vaisseau ouvert sur le devant, et capillaires qui montent dans le muscle
    pa = pbr("paroi", rough=.35, sss=.3, sssr=(.6, .1, .08), sc=.25, coat=.6, vcol=True); n, k = 180, 60; x = np.linspace(-17, 17, n); w = np.linspace(-.12, 1.62, k) * np.pi; zc = -2.3 + .25 * np.sin(x * .25); V = np.vstack([np.c_[np.full(k, x[i]), .3 + np.cos(w - np.pi / 2 * 0) * 0 + np.sin(w - .75 * np.pi + np.pi / 2) * 2.0, zc[i] + np.cos(w - .75 * np.pi + np.pi / 2 + np.pi) * 2.0] for i in range(n)]); o = obj("vaisseau", V, [(i * k + j, i * k + j + 1, (i + 1) * k + j + 1, (i + 1) * k + j) for i in range(n - 1) for j in range(k - 1)], pa, np.broadcast_to(lin("#d63a36"), V.shape)); s = o.modifiers.new("s", "SOLIDIFY"); s.thickness = .30; s.offset = 1
    cp = pbr("capi", tuple(lin("#d8302e")), .3, sss=.3, sssr=(.6, .1, .08), sc=.2, coat=.6); K = {}
    for i, (x0, x1) in enumerate([(-8.6, -5.6), (-3.2, -.6), (2.2, 3.6), (7.0, 6.4)]):
        y = -3.55 * k1 ** .5; P = [(x0, .3, -.6), (x0 + .2, -1.6, .4), (x0 + .5, y * .85, 1.9), ((x0 + x1) / 2 + .4, y, 3.8), (x1 + .5, y * .98, 5.3), (x1 + .1, y * .80, 7.3), (x1 - .6, y * .45, 9.0)]; C = spline(P, 90); obj("cap", *tube(C, np.interp(np.linspace(0, 1, 90), [0, .15, 1], [.50, .34, .16]), 18), cp)
        for q, dx in ((30, 2.6), (42, -2.5), (55, 2.2), (66, -1.8)): p = C[q]; obj("cap", *tube(spline([p, p + [dx * .35, -.10, .35], p + [dx * .75, .02, .25], p + [dx, .25, .5]], 30), np.linspace(.17, .08, 30), 12), cp)
        for j in range(7): K[f"c{i}{j}"] = tuple(C[int(j * 13)])
    # globules rouges dans le vaisseau
    v0, f0 = sphere(32, 20); q0 = v0 * [1, 1, .34]; rr = np.hypot(v0[:, 0], v0[:, 1]); q0[:, 2] *= 1 - .62 * np.exp(-(rr / .55) ** 2); E_ = []
    for i in range(70): q = q0 * .42 @ rot(rng).T; x = rng.uniform(-16.5, 16.5); a, d = rng.uniform(0, 6.28), 1.45 * math.sqrt(rng.uniform(0, 1)); E_.append((q + [x, .55 + math.cos(a) * d * .8, -2.3 + .25 * math.sin(x * .25) + math.sin(a) * d - .1], f0))
    obj("gr", *join(E_), pbr("gr", tuple(lin("#b51d22")), .35, sss=.4, sssr=(.5, .05, .04), sc=.2, coat=.4))
    sol(tuple(lin("#f7dcc8")), z=-26); fd = obj("fd", [(-90, 40, -50), (90, 40, -50), (90, 40, 60), (-90, 40, 60)], [(0, 1, 2, 3)], pbr("fdm", tuple(lin("#f3c9b0")), .9), smooth=False)
    area((-14, -20, 24), 12, 11500, (1, .96, .9)); area((20, -16, 10), 12, 4200, (.9, .95, 1)); area((0, 12, 20), 12, 5200, (1, .9, .85)); c = cam((0, -44, 9), (0, 0, 2.7), 50); K.update({"g": (-17, -1, -2.3), "d": (17, -1, -2.3), "h": (0, -1, -.4), "b": (0, -1, -4.2), "m": (0, -3.5, 5.2), "mg": (-9, -3, 5.2), "md": (9.5, -3, 5.2), "mh": (0, -2, 9.6)}); noter(nom, sc, c, K); fini(nom)
def i_mus0(): muscle("mus0", 0)
def i_mus1(): muscle("mus1", 1)

# ---------------------------------------------------------------- dehors : ciels peints, terrains, dômes, éolienne, astronaute
def fbm(w, h, seed, base=4, oct=6, etire=1.0):
    """nuages : bruit lisse 0-1 (somme de grilles agrandies)"""
    from PIL import Image
    r = np.random.default_rng(seed); s = np.zeros((h, w)); a = 1; tot = 0
    for o in range(oct): n = base * 2 ** o; g = Image.fromarray((r.random((max(2, round(n * h / w * etire)) + 1, n + 1)) * 255).astype("uint8")).resize((w, h), Image.BICUBIC); s += a * np.asarray(g, float) / 255; tot += a; a *= .52
    s /= tot; return np.clip((s - s.min()) / (s.max() - s.min()), 0, 1)
def peindre(path, w, h, haut, bas, nuage=None, k=0, seuil=.45, seed=1, etire=2.0, bas2=None):
    from PIL import Image
    t = np.linspace(0, 1, h)[:, None, None]; im = np.array(haut)[None, None] * (1 - t) + np.array(bas)[None, None] * t; im = np.broadcast_to(im, (h, w, 3)).copy()
    if k: m = np.clip((fbm(w, h, seed, etire=etire) - seuil) / (1 - seuil) * 1.8, 0, 1)[..., None] * k; im = im * (1 - m) + np.array(nuage)[None, None] * m
    if bas2: n = fbm(w, h, seed + 7, 5, 6, 1.2)[..., None]; q = np.clip((t - .30 - .32 * (n - .5)) / .22, 0, 1); im = im * (1 - q) + (np.array(bas2)[None, None] * (.78 + .5 * n)) * q
    Image.fromarray(np.clip(im, 0, 255).astype("uint8")).save(path)
def ciel(path, y=95, z0=-14, z1=62, x=95, rz=0, k=1.0):
    o = ecran(path, -x, x, y, z0, z1, k); o.matrix_world = Matrix.Rotation(math.radians(rz), 4, "Z"); o.visible_diffuse = o.visible_glossy = o.visible_shadow = False; return o
def terrain(genre, dir_=(0, 1), plat=16, n=420, seed=3, fond=95):
    """sol en relief, plat au centre ; la couleur part vers celle de l'horizon avec la distance (dir_ : direction du regard)"""
    X, Y, F = grille(n, n, -110, 110, -60, 110); d = np.array(dir_, float); d /= np.linalg.norm(d); u = X * d[0] + Y * d[1]; P = np.c_[X, Y]; r = np.hypot(X, Y); m = smooth(plat, plat * 2.6, r); Z = m * (2.6 * bruit(P, .045, seed, 3) + 1.1 * bruit(P, .16, seed + 1, 3)) + .10 * bruit(P, .9, seed + 2, 3) + smooth(38, 85, u) * (9 + 7 * bruit(P, .055, seed + 3, 4)); q = bruit(P, .35, seed + 4, 5)[:, None]; f = (smooth(18, 92, u) * .82)[:, None]
    if genre == "mars": c = lin("#b36a45") * (1 + .26 * q); c = c * (1 - .25 * smooth(.2, .7, bruit(P, .12, seed + 6, 4))[:, None]); h = lin("#dda27a")
    else: c = lin("#6f9a45") * (1 + .25 * q); c = c + (lin("#a9a753") - c) * (.6 * smooth(.1, .8, bruit(P, .10, seed + 6, 4)))[:, None]; h = lin("#b9d3dc")
    c = np.clip(c * (1 - f) + h * f, 0, 1); obj("terrain", np.c_[X, Y, Z], F, pbr("terre" + genre, rough=.95, vcol=True, bump=(3.0, .55, .18)), c)
    def alt(x, y): i = np.argmin((X - x) ** 2 + (Y - y) ** 2); return Z[i]
    return alt
def rochers(alt, n, zones, seed=5, r=(.15, .9), coul="#8d4526", vide=((2, 0, 9.5),)):
    rng = np.random.default_rng(seed); E_ = []; v0, f0 = sphere(26, 18)
    for i in range(n):
        x0, x1, y0, y1 = zones[i % len(zones)]; x, y = rng.uniform(x0, x1), rng.uniform(y0, y1)
        if any(math.hypot(x - a, y - b) < c for a, b, c in vide): continue
        s = r[0] + (r[1] - r[0]) * rng.uniform(0, 1) ** 3; q = v0 * (1 + .30 * bruit(v0, 1.8, 100 + i, 3))[:, None] * [1.2, 1, .75] * s; E_.append((q @ np.array(Matrix.Rotation(rng.uniform(0, 6.28), 3, "Z")).T + [x, y, alt(x, y) + s * .28], f0, np.clip(lin(coul) * rng.uniform(.75, 1.35), 0, 1)))
    v, f, c = join(E_); obj("roches", v, f, pbr("roche" + coul, rough=.9, vcol=True, bump=(5, .5, .08)), c)
def dome(x, y, z, r, rz=0, lum_=1, porte=1):
    """dôme pressurisé : coque à panneaux, hublots, sas"""
    bl = P_("#ece7da", .42, coat=.25); ner = P_("#c9c2b2", .4); vt = lumineux("#ffd79a", 2.2 * lum_) if lum_ else P_("#22343a", .15); T = Matrix.Translation((x, y, z)) @ Matrix.Rotation(math.radians(rz), 4, "Z"); L = []
    pr = [(r * math.cos(a), r * .86 * math.sin(a)) for a in np.linspace(0, math.pi / 2 - .01, 40)]; L.append(obj("dome", *tour([(r * 1.02, -1.2), (r * 1.02, 0)] + pr, 96), bl)); L.append(obj("base", *tour([(r * 1.09, -1.2), (r * 1.09, r * .10), (r * 1.0, r * .12)], 96), P_("#7e8f92", .45)))
    for i in range(12): a = i * math.pi / 6; L.append(obj("nerv", *tube([(p * 1.004 * math.cos(a), p * 1.004 * math.sin(a), q * 1.004) for p, q in pr], np.full(40, r * .012), 8), ner))
    for h in (.32, .66): w = np.linspace(0, 2 * np.pi, 97); a = math.asin(h); L.append(obj("cercle", *tube(np.c_[np.cos(w) * r * 1.004 * math.cos(a), np.sin(w) * r * 1.004 * math.cos(a), np.full(97, r * .86 * h)], np.full(97, r * .012), 8), ner))
    for i in range(12):
        a = (i + .5) * math.pi / 6; e = .50; n = np.array([math.cos(a) * math.cos(e), math.sin(a) * math.cos(e), math.sin(e)]); c = n * [r, r, r * .86]; o = obj("hub", *tour([(0, .06 * r), (r * .085, .05 * r), (r * .095, 0)], 32), vt); o2 = obj("hubc", *tour([(r * .088, .05 * r), (r * .098, .075 * r), (r * .125, .06 * r), (r * .13, -.03 * r)], 32), P_("#5f7376", .35)); M_ = Matrix.Translation(c * .985) @ Vector(n).to_track_quat("Z", "Y").to_matrix().to_4x4()
        for q in (o, o2): q.matrix_world = M_; L.append(q)
    if porte:
        k = r * .26; L.append(obj("sas", *tube([(r * .7, 0, k * .9), (r * 1.2, 0, k * .9), (r * 1.42, 0, k * .9)], [k, k, k], 48), bl)); L.append(obj("sasc", *tube([(r * 1.36, 0, k * .9), (r * 1.46, 0, k * .9)], [k * 1.12, k * 1.12], 48), P_("#ea7259", .45))); b = boite(r * 1.44, r * 1.49, -k * .55, k * .55, k * .12, k * 1.55, P_("#33484d", .35), k * .2); L.append(b); L.append(boite(r * 1.485, r * 1.50, -k * .28, k * .28, k * .95, k * 1.35, vt, k * .1))
    for o in L: o.matrix_world = T @ o.matrix_world
def panneau(x, y, z, s=1, rz=0, sable=.6, seed=1):
    """panneau solaire incliné, plus ou moins recouvert de sable"""
    T = Matrix.Translation((x, y, z)) @ Matrix.Rotation(math.radians(rz), 4, "Z") @ Matrix.Scale(s, 4); al = P_("#b9c2c4", .3, coat=.3); pie = cyl((0, 0, -.6), (0, 0, 1.6), .14, al); X, Y, F = grille(150, 90, -2.6, 2.6, -1.5, 1.5); g = (np.abs((X * 1.55) % 1 - .5) > .46) | (np.abs((Y * 1.67 + .5) % 1 - .5) > .46); c = np.where(g[:, None], lin("#b7c6d6"), lin("#16335f")); b = smooth(.02, .5, bruit(np.c_[X, Y], .9, seed, 4) + (sable - .5) * 1.7 - Y * .25)[:, None]; c = c * (1 - b) + lin("#b9623a") * b; o = obj("pv", np.c_[X, Y, .08 + .10 * b[:, 0] * (1 + .4 * bruit(np.c_[X, Y], 3, 2))], F, pbr("pv", rough=.4, vcol=True, coat=.15), c); bo = boite(-2.68, 2.68, -1.58, 1.58, -.06, .06, al, .04); I = Matrix.Translation((0, 0, 1.75)) @ Matrix.Rotation(math.radians(32), 4, "X")
    for q in (o, bo): q.matrix_world = T @ I
    pie.matrix_world = T
def rotor(L, x=0, z=0, ang=0, ep=1.0):
    """rotor à trois pales profilées, axe x"""
    m = pbr("pale", rough=.32, coat=.35, vcol=True); E_ = []; n, k = 60, 26; w = np.arange(k) * 2 * np.pi / k
    for q in range(3):
        a = math.radians(ang + 120 * q); u, t = np.array([0, math.sin(a), math.cos(a)]), np.array([0, math.cos(a), -math.sin(a)]); s = np.linspace(.03, 1, n); ch = L * np.interp(s, [.03, .08, .22, .6, .95, 1], [.045, .05, .135, .080, .040, .012]); th_ = np.interp(s, [.03, .10, .22, 1], [1, .8, .26, .14]); tw = np.radians(np.interp(s, [0, .2, 1], [26, 20, 3])); V = []
        for i in range(n): e = np.cos(w) * ch[i] / 2 + ch[i] * .16 * smooth(.1, .22, s[i]); f = np.sin(w) * ch[i] / 2 * th_[i] * np.where(np.cos(w) > 0, 1 - .45 * np.cos(w) * smooth(.1, .22, s[i]), 1); V.append(u * s[i] * L + np.outer(e * np.cos(tw[i]) - f * np.sin(tw[i]), t) + np.outer(e * np.sin(tw[i]) + f * np.cos(tw[i]), [1, 0, 0]))
        c = np.repeat(np.where(((s > .80) & (s < .88))[:, None], lin("#e4572e"), lin("#f6f7f5")), k, 0); E_.append((np.vstack(V), [(i * k + j, i * k + (j + 1) % k, (i + 1) * k + (j + 1) % k, (i + 1) * k + j) for i in range(n - 1) for j in range(k)] + [tuple(range((n - 1) * k, n * k))], c))
    v, f, c = join(E_); obj("pales", v + [x, 0, z], f, m, c); v, f = sphere(48, 32); obj("moyeu", v * [L * .085, L * .062, L * .062] + [x, 0, z], f, P_("#e9ecea", .3, coat=.4))
def mat_eol(H, L, lampe=1):
    """mât, nacelle, socle ; lampe témoin reliée par un câble ; renvoie les objets"""
    bl, gr = P_("#f3f5f3", .35, coat=.35), P_("#8b999c", .4); r0, r1_ = L * .085, L * .048; O = [cyl((0, 0, 0), (0, 0, H - L * .05), r0, bl, 56, r2=r1_), cyl((0, 0, -.4), (0, 0, L * .05), L * .20, P_("#9aa3a4", .7), 56, r2=L * .17)]
    O.append(boite(-L * .09, L * .30, -L * .072, L * .072, H - L * .075, H + L * .085, bl, L * .045, 6)); O.append(boite(L * .302, L * .312, -L * .045, L * .045, H - L * .04, H + L * .05, P_("#4e6165", .5), L * .01)); O.append(cyl((-L * .17, 0, H), (-L * .08, 0, H), L * .045, gr)); O.append(cyl((L * .20, 0, H + L * .08), (L * .20, 0, H + L * .17), L * .006, gr)); O.append(boule((L * .20, 0, H + L * .17), L * .016, P_("#d8402c", .3), n=(16, 10)))
    O.append(cyl((0, 0, H * .10), (0, 0, H * .13), r0 * .99, P_("#e4572e", .4), 56, r2=r0 * .975)); return O
def lampe(x, y, r=1.0, z=0, allume=0):
    """ampoule sur un socle, avec son câble"""
    O = [cyl((x, y, z), (x, y, z + r * .5), r * 1.15, P_("#3d5055", .4), 48, r2=r * 1.0), cyl((x, y, z + r * .5), (x, y, z + r * 1.35), r * .46, P_("#c2a25a", .28, metal=.8), 40)]
    pr = [(r * .44, 0), (r * .5, r * .2), (r * .78, r * .62), (r * 1.0, r * 1.15), (r * .96, r * 1.6), (r * .66, r * 2.0), (r * .02, r * 2.14)]; C = spline([(a, 0, b) for a, b in pr], 40)[:, [0, 2]]; v, f = tour(C, 56); O.append(obj("amp", v + [x, y, z + r * 1.3], f, lumineux("#ffd76a", 5) if allume else verre("ampv", (.97, .97, .93), .06)))
    if not allume: O.append(obj("ampf", v * .97 + [x, y, z + r * 1.33], f, pbr("ampi", (.9, .9, .84), .5, alpha=.30)))
    O.append(obj("fil", *tube(spline([(x - r * .25, y, z + r * 1.3), (x - r * .25, y, z + r * 2.2), (x - r * .12, y, z + r * 2.5), (x, y, z + r * 2.3), (x + r * .12, y, z + r * 2.5), (x + r * .25, y, z + r * 2.2), (x + r * .25, y, z + r * 1.3)], 50), np.full(50, r * .035), 8), P_("#5b4a2a", .4))); return O
def cable(P, r=.12, c="#2b3a3e"): return obj("cab", *tube(spline(P, 60), np.full(60, r), 12), P_(c, .5))
def astronaute(x, y, z, s=1, rz=0, bras=0, comb="#f3f1ea", acc="#ea7259"):
    """combinaison martienne ; bras=1 : montre du doigt vers la droite (+x) et le haut"""
    T = Matrix.Translation((x, y, z)) @ Matrix.Rotation(math.radians(rz), 4, "Z") @ Matrix.Scale(s, 4); bl, ac, gr, no = P_(comb, .75, sheen=.3), P_(acc, .6), P_("#8d9b9d", .4, coat=.3), P_("#2b3a3e", .5); O = []; A = O.append
    for a in (-1, 1):
        A(obj("jambe", *membre([(a * .42, 0, 3.0), (a * .50, -.08, 1.75), (a * .52, .05, .55)], [.50, .44, .40]), bl)); A(boule((a * .54, -.18, .26), [.40, .66, .32], ac, n=(32, 20), p=.8)); A(boule((a * .50, -.12, 1.72), [.42, .44, .36], ac, n=(32, 20)))
        A(obj("anneau", *tube([(a * .52, .04, .62), (a * .52, .04, .82)], [.45, .45], 32), gr))
    A(boule((0, 0, 3.95), [.98, .68, 1.18], bl, p=.82)); A(boite(-.86, .86, .42, 1.35, 3.0, 5.35, P_("#dfe3df", .5, coat=.2), .22)); A(boite(-.44, .44, -.86, -.55, 3.9, 4.55, gr, .1)); [A(boule((q, -.88, 4.32), .075, lumineux(c, 2), n=(12, 8))) for q, c in ((-.22, "#ff5b45"), (0, "#ffd15a"), (.22, "#6fe39a"))]; A(boite(-.3, .3, -.9, -.82, 4.0, 4.14, no, .03)); A(obj("cein", *tube([(0, 0, 3.0), (0, 0, 3.22)], [.94, .94], 40), ac)); O[-1].matrix_world = Matrix.Diagonal((1, .74, 1, 1))
    B = {0: ([(-.92, 0, 4.7), (-1.42, -.12, 3.75), (-1.28, -.55, 2.95)], [(.92, 0, 4.7), (1.42, -.12, 3.75), (1.28, -.55, 2.95)]), 1: ([(-.92, 0, 4.7), (-1.45, .0, 3.8), (-1.15, -.5, 3.15)], [(.88, 0, 4.72), (1.75, -.15, 5.10), (2.55, -.2, 5.85)])}[bras]
    for P in B: A(obj("bras", *membre(P, [.42, .36, .32]), bl)); e = np.array(P[-1]) - np.array(P[1]); e /= np.linalg.norm(e); q = np.array(P[-1]); A(obj("poignet", *tube([tuple(q - e * .05), tuple(q + e * .14)], [.37, .37], 28), gr)); A(boule(q + e * .42, .32, ac, n=(28, 18))); A(boule(np.array(P[1]), .39, ac, n=(28, 18)))
    if bras: q, e = np.array(B[1][-1]), np.array(B[1][-1]) - np.array(B[1][1]); e /= np.linalg.norm(e); A(obj("doigt", *membre([q + e * .5, q + e * .8, q + e * 1.05], [.12, .11, .10]), ac))
    A(obj("col", *tube([(0, 0, 5.02), (0, 0, 5.24)], [.72, .70], 48), gr)); A(boule((0, .02, 6.02), [.98, .98, 1.0], bl)); v, f = sphere(64, 44); m = v[:, 1] < -.30; g = [h for h in f if all(m[i] and abs(v[i, 2] + .02) < .62 for i in h)]; vi = obj("visiere", v * [.93, 1.05, 1.0] + [0, 0, 6.02], g, pbr("vis", tuple(lin("#d98b2b")), .08, metal=.75, coat=1)); A(vi); [A(cyl((a * .92, 0, 6.0), (a * 1.08, 0, 6.0), .22, ac)) for a in (-1, 1)]; A(boite(-.62, .62, -.3, .2, 6.92, 7.08, gr, .06))
    for o in O: o.matrix_world = T @ o.matrix_world
VENT = {f"v{i}{j}": (x, y, z) for i, (y, z) in enumerate([(-6, 3.5), (5, 5), (-5, 8), (3, 10.5), (-2, 13), (5, 16), (-4, 18), (1, 21), (-6, 23.5)]) for j, x in enumerate((-26, -13, 0, 13, 26))}
HE, LE, LX = 15.5, 6.6, (7.5, 1.2)                                           # hauteur du moyeu, longueur des pales : communs à la soufflerie, à la Terre et à Mars
def vue_eol(sc, nom, mm, cible=(0, 0, 10.6), d=52, z=14.5, extra=None):
    c = cam((d * math.cos(math.radians(-52)), d * math.sin(math.radians(-52)), z), cible, mm); x = -LE * .17; noter(nom, sc, c, {"pied": (0, 0, 0), "h": (x, 0, HE), "hy": (x, LE, HE), "hz": (x, 0, HE + LE), "lamp": (*LX, 3.6), "lh": (*LX, 5.6), **VENT, **(extra or {})}); return c
def seul(nom, objets, res=None):
    """rend seulement ces objets, détourés, même cadrage"""
    sc = bpy.context.scene; T = set(objets); cach = [o for o in sc.objects if o.type == "MESH" and o not in T and not o.hide_render]
    for o in cach: o.hide_render = True
    for o in T: o.visible_camera = True
    f = sc.render.film_transparent; m = sc.render.image_settings.color_mode; sc.render.film_transparent = True; sc.render.image_settings.color_mode = "RGBA"; fini(nom); sc.render.film_transparent = f; sc.render.image_settings.color_mode = m
    for o in cach: o.hide_render = False
def i_souf():
    sc = reset(1500, 940, 72); cadre(sc, .1, (.8, .9, .95), .55); X0, X1, Y = -19, 40, 13; mu, cl, al, no = P_("#d5e6e4", .55), P_("#f0f6f3", .5), P_("#dfe7e6", .3, coat=.4), P_("#20363c", .4)
    for i in range(-3, 13): boite(X0 + i * 5 + .06, X0 + i * 5 + 4.94, Y, Y + .8, 1.6, 44, cl if i % 2 else mu, .18)
    boite(X0, 60, Y - .5, Y + .8, 0, 1.5, P_("#2f6a70", .5), .1); boite(X0, 60, Y - .35, Y, 11.4, 12.0, P_("#ea7259", .5), .05); obj("sol", [(-60, -70, 0), (90, -70, 0), (90, 20, 0), (-60, 20, 0)], [(0, 1, 2, 3)], P_("#6d9ba0", .35), smooth=False)
    for i in range(-6, 12): boite(i * 5 - .05, i * 5 + .05, -40, Y - .5, -.05, .03, P_("#4c7a80", .5), 0)
    for i in range(3): boite(-8 + i * 14, -1 + i * 14, Y - .3, Y + .1, 24, 26.4, lumineux("#eafcff", 2.2), .2)
    # souffleur : bloc percé d'un conduit rond, à gauche
    R_, zc, w = 10.2, 12.0, np.arange(128) * 2 * np.pi / 128; car = lambda a: np.minimum(1 / np.maximum(1e-6, np.abs(np.cos(a))), 1 / np.maximum(1e-6, np.abs(np.sin(a)))) * 12.0; Q = [(np.full(128, X0 + 5), car(w)), (np.full(128, X0 + 5), np.full(128, R_ * 1.06)), (np.full(128, X0 + 4.6), np.full(128, R_)), (np.full(128, X0 - 3), np.full(128, R_ * .98))]; V = np.vstack([np.c_[a, np.cos(w) * b, np.sin(w) * b + zc] for a, b in Q]); fa = lambda i: [(i * 128 + j, (i + 1) * 128 + j, (i + 1) * 128 + (j + 1) % 128, i * 128 + (j + 1) % 128) for j in range(128)]; obj("face", V, fa(0), P_("#eef4f1", .45, coat=.2), smooth=False); obj("conduit", V, fa(1) + fa(2), P_("#5d8186", .4, coat=.3)); boite(X0 - 6, X0 + 4.95, -12, 12, 24, 24.6, al, .2); boite(X0 - 6, X0 + 4.95, -12.4, -12, .0, 24.6, al, .2); obj("fond", *tour([(0, 0), (R_, 0)], 96), no); bpy.context.collection.objects["fond"].matrix_world = Matrix.Translation((X0 - 2.6, 0, zc)) @ Matrix.Rotation(math.pi / 2, 4, "Y")
    GR = []
    for r in (.36, .68, 1.0): a = np.linspace(0, 2 * np.pi, 129); GR.append(obj("grille", *tube(np.c_[np.full(129, X0 + 5.15), np.cos(a) * R_ * r, np.sin(a) * R_ * r + zc], np.full(129, .14 if r < 1 else .42), 10), al))
    for i in range(8): a = i * math.pi / 4 + .39; GR.append(cyl((X0 + 5.15, 0, zc), (X0 + 5.15, math.cos(a) * R_, math.sin(a) * R_ + zc), .13, al))
    GR.append(boule((X0 + 5.1, 0, zc), [.5, 1.5, 1.5], al))
    # plateau, pupitre
    obj("plateau", *tour([(0, .5), (8.6, .5), (8.9, .35), (9.0, 0)], 128), P_("#e4ece9", .4, coat=.3)); obj("bande", *tour([(8.2, .52), (8.45, .52)], 128), P_("#ea7259", .5)); O = mat_eol(HE, LE); O += lampe(*LX, 1.2, .5); cable([(.8, -.8, .62), (2.6, -2.0, .62), (4.8, -.9, .62), (6.6, .8, .7)], .13)
    for o in O + GR: o.visible_camera = False
    area((-6, -30, 40), 18, 24000, (1, .97, .92)); area((34, -34, 26), 16, 9000, (.86, .95, 1)); area((8, 2, 36), 16, 6000)
    c = vue_eol(sc, "souf", 41, (.8, 0, 10.9), extra={"f": (X0 + 3.2, 0, zc), "fy": (X0 + 3.2, R_, zc), "fz": (X0 + 3.2, 0, zc + R_), "l": (X0 + 5, 0, zc), "ly": (X0 + 5, R_, zc), "lz": (X0 + 5, 0, zc + R_)}); fini("souf"); seul("mat", O); [setattr(o, "visible_camera", False) for o in O]; seul("grille", GR)
def frontal(nom, L, fab):
    """élément tournant vu de face, détouré : carré de côté 2,08 L"""
    sc = reset(760, 760, 72, True); cadre(sc, .1, force=.55); fab(); area((14, -8, 14), 8, 2600 * (L / 6.6) ** 2, (1, .97, .92)); area((10, 12, 2), 10, 900 * (L / 6.6) ** 2, (.85, .94, 1)); c = camera(L * 2.08, (40, 0, 0)); viser(c, (0, 0, 0)); fini(nom)
def i_rotor(): frontal("rotor", LE, lambda: rotor(LE))
def ventilo():
    m = pbr("vp", rough=.35, coat=.4, vcol=True); L = 9.6; E_ = []
    for q in range(7):
        a = q * 2 * math.pi / 7; X, Y, F = grille(24, 30, -.5, .5, .20, 1); w = .34 * (1 + .35 * np.sin(np.pi * Y)); an = a + X * w * 1.5 / np.maximum(.35, Y) * .75 + .30 * (Y - .2); E_.append((np.c_[X * 3.2 * (1.2 - .6 * Y), np.sin(an) * Y * L, np.cos(an) * Y * L], F, lin("#3f7f86") * (1.15 - .4 * (X[:, None] + .5))))
    v, f, c = join(E_); obj("vp", v, f, m, c).modifiers.new("s", "SOLIDIFY").thickness = .2; boule((0, 0, 0), [1.6, 2.2, 2.2], P_("#e8efec", .3, coat=.5))
def i_ventilo(): frontal("ventilo", 9.8, ventilo)
def dehors(genre):
    sc = reset(1100, 1000, 72); v = (-math.cos(math.radians(-52)), -math.sin(math.radians(-52))); rz = math.degrees(math.atan2(v[1], v[0])) - 90
    if genre == "mars": cadre(sc, .1, (.95, .62, .42), .55); peindre(E.OUTD / "cmars.png", 1400, 700, (214, 158, 118), (240, 196, 150), (196, 128, 88), .75, .35, 3, 2.4, (188, 104, 62)); soleil = (1, .80, .60)
    else: cadre(sc, .1, (.62, .80, 1), .7); peindre(E.OUTD / "cterre.png", 1400, 700, (92, 160, 216), (206, 232, 242), (255, 255, 255), .95, .52, 9, 2.6); soleil = (1, .95, .86)
    ciel(E.OUTD / f"c{genre}.png", 100, -20, 66, 92, rz); alt = terrain(genre, v, 20, seed=3 if genre == "mars" else 12); O = mat_eol(HE, LE) + lampe(*LX, 1.2, .0); cable([(.8, -.8, .12), (2.6, -2.0, .14), (4.8, -.9, .12), (6.6, .8, .2)], .13)
    for o in O: o.visible_camera = False
    if genre == "mars":
        dome(-34, 18, alt(-34, 18) - .3, 9, -40, .8); dome(-20, 34, alt(-20, 34) - .3, 6, -60, .8); [panneau(x, y, alt(x, y), 1.5, 25, .75, i) for i, (x, y) in enumerate([(-14, 9), (-6, 15), (2, 21)])]; rochers(alt, 260, [(-30, 25, -25, 25), (-45, 10, 5, 50), (0, 30, -20, 10)], r=(.12, 1.1)); area((-40, -50, 60), 14, 90000, soleil); area((60, -30, 30), 30, 16000, (1, .7, .5))
    else:
        rng = np.random.default_rng(6); fe = pbr("feuille", rough=.8, vcol=True, bump=(6, .8, .25), sheen=.2); E_ = []; v0, f0 = sphere(40, 28)
        for i in range(34):
            x, y = rng.uniform(-62, 0), rng.uniform(10, 66)
            if x * v[0] + y * v[1] < 20 or abs(x * -v[1] + y * v[0]) > 38: continue
            z = alt(x, y); h = rng.uniform(1.8, 3.4); cyl((x, y, z - .3), (x, y, z + h), .28, P_("#6b4a30", .9), 12)
            for k in range(4): q = v0 * (1 + .22 * bruit(v0, 3, i * 9 + k, 3))[:, None] * rng.uniform(1.3, 2.2); E_.append((q + [x + rng.normal(0, .8), y + rng.normal(0, .8), z + h + .9 + k * .55], f0, lin("#4e8238") * rng.uniform(.8, 1.3)))
        w, f, c = join(E_); obj("arbres", w, f, fe, np.clip(c, 0, 1)); rochers(alt, 60, [(-30, 25, -25, 25)], r=(.1, .5), coul="#8f8f86"); X = rng.uniform(-24, 28, 2600); Y = rng.uniform(-30, 26, 2600); H = []
        for x, y in zip(X, Y): a = rng.uniform(0, 6.28); h = rng.uniform(.25, .7); z = alt(x, y) if math.hypot(x, y) > 20 else 0; H.append((np.array([[x - .05 * math.cos(a), y - .05 * math.sin(a), z], [x + .05 * math.cos(a), y + .05 * math.sin(a), z], [x + rng.normal(.1, .1), y + rng.normal(0, .1), z + h]]), [(0, 1, 2)], lin("#7fae4a") * rng.uniform(.7, 1.35)))
        w, f, c = join(H); obj("herbe", w, f, pbr("herbe", rough=.8, vcol=True), np.clip(c, 0, 1)); area((-40, -50, 60), 14, 95000, soleil); area((60, -30, 30), 30, 14000, (.8, .9, 1))
    vue_eol(sc, genre, 50, (1.2, 0, 10.4)); fini(genre); seul("mat" + genre[0], O)
def i_terre(): dehors("terre")
def i_mars(): dehors("mars")
def tempete(w, h, loc, cible, mm, nom, eo, ast, dz=(0, 0)):
    """accueil : la base dans la tempête de poussière"""
    sc = reset(w, h, 80); cadre(sc, .1, (.95, .60, .40), .5); peindre(E.OUTD / "chero.png", 1700, 800, (150, 84, 54), (236, 178, 128), (112, 56, 34), .8, .40, 14, 2.2, (158, 82, 46)); ciel(E.OUTD / "chero.png", 100, -16, 72, 105); alt = terrain("mars", (0, 1), 20, seed=21); dome(-15 + dz[0], 34, alt(-15, 34) - .4, 10, -70, 1.2); dome(4 + dz[0], 44, alt(4, 44) - .4, 7, -100, 1.2, 0); dome(-34 + dz[0], 46, alt(-34, 46) - .4, 7.5, -80, 1.2)
    for i, (x, y) in enumerate([(-13, 7), (-6, 13.5), (2, 19), (-22, 13)]): panneau(x + dz[1], y, alt(x, y), 1.7, 14, .62 + .1 * (i % 3), i + 3)
    ex, ey = eo; O = mat_eol(HE, LE); rotor(LE, -LE * .17, HE, 18); O += [o for o in bpy.context.scene.objects if o.name.startswith(("pales", "moyeu"))]; T = Matrix.Translation((ex, ey, alt(ex, ey))) @ Matrix.Rotation(math.radians(62), 4, "Z")
    for o in O: o.matrix_world = T @ o.matrix_world
    astronaute(*ast, alt(ast[0], ast[1]) + .02, 1.05, -22, 1); rochers(alt, 240, [(-40, 40, -22, 20), (-30, 40, -20, 4)], 8, (.12, 1.0), vide=((ex, ey, 4), (ast[0], ast[1], 3))); area((-45, -30, 50), 12, 76000, (1, .78, .55)); area((50, -30, 26), 24, 15000, (1, .66, .46)); area((10, 70, 40), 20, 30000, (1, .75, .5), (0, 20, 5)); c = cam(loc, cible, mm); noter(nom, sc, c, {"dome": (-15 + dz[0], 34, 8), "pv": (-13 + dz[1], 7, 3), "moy": (ex, ey, HE + alt(ex, ey)), "ast": (ast[0], ast[1], 5)}); fini(nom)
def i_eher(): tempete(1700, 895, (0, -46, 9.0), (0, 0, 10.6), 37, "eher", (15.5, 5), (7.0, -9))
def i_eherp(): tempete(900, 1130, (0, -46, 10), (0, 0, 5.6), 45, "eherp", (6.5, 6), (-5.0, -6), (4, 6))

IMG = {k[2:]: v for k, v in list(globals().items()) if k.startswith("i_") and v.__module__ == __name__}
if __name__ == "__main__":
    E.OUTD = pathlib.Path(sys.argv[1]); E.OUTD.mkdir(parents=True, exist_ok=True)
    for n in sys.argv[2:]: IMG[n]()
