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

# ---------------------------------------------------------------- la fusée : pièces, coupe, pas de tir ; le rover
def arc(P, a0, a1, k=90):
    """surface de révolution ouverte : du profil P, entre les angles a0 et a1 (degrés)"""
    w = np.radians(np.linspace(a0, a1, k)); P = np.asarray(P, float); V = np.vstack([np.c_[np.cos(w) * r, np.sin(w) * r, np.full(k, z)] for r, z in P]); return V, [(i * k + j, i * k + j + 1, (i + 1) * k + j + 1, (i + 1) * k + j) for i in range(len(P) - 1) for j in range(k - 1)]
def ogive(r, h, n=40): t = np.linspace(0, 1, n); return [(r * math.sqrt(max(0, 1 - u ** 1.75)), h * u) for u in t]
def aileron(r, h0, h1, l, ep=.12, m=None, ang=0, z=0, fl=.0):
    """aile trapézoïdale collée au corps ; ang : autour de l'axe"""
    pts = [(r * .96, h0), (r * .96, h1), (r + l, h0 + (h1 - h0) * .22), (r + l, h0 - (h1 - h0) * .22)]; v = [(x, y, a) for y in (-ep, ep) for x, a in pts]; o = obj("ail", v, [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)], m, smooth=True); b = o.modifiers.new("b", "BEVEL"); b.width = ep * .8; b.segments = 3; b.harden_normals = True; o.matrix_world = Matrix.Translation((0, 0, z)) @ Matrix.Rotation(math.radians(ang), 4, "Z"); return o
def tuyere(r, h, m, z=0):
    t = np.linspace(0, 1, 30); P = [(r * (.36 + .64 * u ** .62), -h * u) for u in t]; o = obj("tuy", *tour(P + [(r * .93, -h)] + [(a * .93, b) for a, b in P[::-1]], 72), m); o.matrix_world = Matrix.Translation((0, 0, z)); return o
FB, FO = "#f6f5f0", "#ea7259"
def piece(nom, fab):
    """pièce de minifusée, vue de face sans perspective ; cadre commun : 6,4 × 16 unités, axe au milieu, z de -2,4 à 13,6"""
    sc = reset(480, 1200, 64, True); cadre(sc, .1, force=.5); fab(); area((-9, -14, 16), 7, 3600, (1, .97, .92)); area((11, -9, 5), 7, 900, (.85, .93, 1)); area((3, 12, 14), 7, 1500); c = camera(16, (0, -40, 5.6)); viser(c, (0, 0, 5.6)); fini(nom)
def corps_mini(L):
    bl, og, bu = P_(FB, .32, coat=.45), P_(FO, .35, coat=.4), P_("#1f6f86", .35, coat=.4); obj("c", *tour([(0, 0), (.9, 0), (1, .1), (1, L)], 80), bl)
    for a, b, m in ((.9, 1.5, og), (L - 1.15, L - .65, bu)): obj("bd", *tour([(1.0, a), (1.012, a + .02), (1.012, b - .02), (1.0, b)], 80), m)
    for z in (1.75, L - .4): obj("jt", *tour([(1.0, z), (1.03, z + .03), (1.03, z + .07), (1.0, z + .1)], 80), P_("#b9c2c4", .3, coat=.3))
    obj("et", [(math.sin(a) * 1.02 * 0 + (.42 if i % 2 == 0 else .18) * math.sin(a), -1.03 + .06 * abs(math.sin(a)), L * .5 + (.42 if i % 2 == 0 else .18) * math.cos(a)) for i, a in enumerate(np.arange(10) * math.pi / 5)] + [(0, -1.05, L * .5)], [(i, (i + 1) % 10, 10) for i in range(10)], og, smooth=False)
def i_co0(): piece("co0", lambda: corps_mini(4.8))
def i_co1(): piece("co1", lambda: corps_mini(7.4))
def i_co2(): piece("co2", lambda: corps_mini(10.0))
def i_coif(): piece("coif", lambda: (obj("n", *tour(ogive(1.0, 2.9), 80), P_(FO, .3, coat=.5)), obj("nj", *tour([(1.0, -.02), (1.04, 0), (1.04, .12), (1.0, .16)], 80), P_("#b9c2c4", .3, coat=.3))))
def i_plat(): piece("plat", lambda: obj("n", *tour([(1.0, -.05), (1.06, 0), (1.06, .26), (1.0, .32), (0, .32)], 80), P_("#8b999c", .4, coat=.3)))
def i_ailr(): piece("ailr", lambda: [aileron(1.0, .15, 2.9, 1.5, .11, P_(FO, .35, coat=.4), a) for a in (0, 180, -90)])
def i_tuy(): piece("tuy", lambda: tuyere(.78, 1.15, P_("#4a5960", .35, metal=.6)))
def i_para():
    def f():
        k, n = 96, 26; w = np.arange(k) * 2 * np.pi / k; t = np.linspace(0, 1, n); V = np.vstack([np.c_[np.cos(w) * 2.7 * math.sin(u * 1.62) * (1 - .05 * np.abs(np.sin(w * 6)) * u), np.sin(w) * 2.7 * math.sin(u * 1.62) * (1 - .05 * np.abs(np.sin(w * 6)) * u), np.full(k, 10.0 + 2.3 * math.cos(u * 1.62)) - .22 * u * np.abs(np.sin(w * 6))] for u in t]); c = np.where((np.floor(np.tile(w, n) / (2 * np.pi) * 12) % 2 == 0)[:, None], lin(FO), lin("#fbf7ee")); obj("pa", V, [(i * k + j, i * k + (j + 1) % k, (i + 1) * k + (j + 1) % k, (i + 1) * k + j) for i in range(n - 1) for j in range(k)], pbr("toile", rough=.7, vcol=True, sheen=.3, sss=.15, sssr=(.4, .3, .2), sc=.3), c)
        for i in range(12): a = i * math.pi / 6; cyl((math.cos(a) * 2.68, math.sin(a) * 2.68, 9.86), (0, 0, 5.2), .022, P_("#5b6a6c", .6), 6)
    piece("para", f)
def hublot(quoi):
    al = P_("#b9c2c4", .25, coat=.4); T = Matrix.Translation((0, -.92, 0)) @ Matrix.Rotation(math.pi / 2, 4, "X"); O = [obj("h", *tour([(.62, -.1), (.62, .16), (.70, .22), (.80, .18), (.82, -.1)], 60), al), obj("f", *tour([(0, -.05), (.63, -.05)], 60), P_("#17343b", .6))]
    if quoi == 1: v, f = sphere(48, 32); q = v * [.36, .36, .46]; q[:, 0] *= 1 - .14 * v[:, 2]; o = obj("oe", q, f, P_("#f7e6c8", .45, sss=.2)); o.matrix_world = Matrix.Translation((0, -1.0, 0)); boite(-.42, .42, -1.12, -.9, -.56, -.36, P_("#a9743c", .8), .05)
    else: boite(-.44, .44, -1.2, -.92, -.30, .26, P_("#242b31", .35, coat=.3), .06); cyl((0, -1.35, -.02), (0, -1.1, -.02), .22, P_("#11161a", .2, coat=.8)); cyl((0, -1.37, -.02), (0, -1.3, -.02), .14, P_("#4c7fb8", .1, coat=1)); boite(.20, .38, -1.22, -1.18, .10, .20, lumineux("#ff5b45", 2), .01)
    for o in O: o.matrix_world = T
def i_cha1(): piece("cha1", lambda: hublot(1))
def i_cha2(): piece("cha2", lambda: hublot(2))
def i_fmini(): piece("fmini", lambda: (corps_mini(7.4), [aileron(1.0, .15, 2.9, 1.5, .11, P_(FO, .35, coat=.4), a) for a in (0, 180, -90)], tuyere(.78, 1.15, P_("#4a5960", .35, metal=.6)), [setattr(obj("n", *tour(ogive(1.0, 2.9), 80), P_(FO, .3, coat=.5)), "location", (0, 0, 7.4))]))
def i_coupe():
    """vraie fusée, paroi ouverte sur le devant"""
    sc = reset(700, 1435, 80, True); cadre(sc, .1, force=.5); R_, H = 3.0, 15.5; bl, og, ga = P_(FB, .35, coat=.4), P_(FO, .35, coat=.4), P_("#cdd8d8", .5); a0, a1 = -90 + 62, 270 - 62
    def ouvert(P, m, ep=.26): o = obj("o", *arc(P, a0, a1), m); s_ = o.modifiers.new("s", "SOLIDIFY"); s_.thickness = ep; s_.offset = -1; return o
    ouvert([(R_, z) for z in np.linspace(0, H, 24)], bl); ouvert([(R_ * 1.012, 12.6), (R_ * 1.012, 13.8)], og, .05); ouvert([(R_ * 1.012, 1.0), (R_ * 1.012, 1.7)], og, .05); o = ouvert([(a, b + H) for a, b in ogive(R_, 7.2)], og); [ouvert([(R_ * .97, z), (R_ * .3, z)], ga, .16) for z in (.35, 5.2, H - .1)]
    for z in (3.0, 7.4, 9.8, 12.0): ouvert([(R_ * .985, z), (R_ * .90, z + .02), (R_ * .90, z + .2), (R_ * .985, z + .22)], P_("#9fb0b2", .4), .04)
    # réservoir
    zb, zh, r = 6.3, 14.4, 2.25; e = np.linspace(0, math.pi / 2, 16); P = [(r * math.sin(x), zb + 1.1 - 1.1 * math.cos(x)) for x in e] + [(r * math.sin(x), zh - 1.1 + 1.1 * math.cos(x)) for x in e[::-1]]; obj("res", *tour(P, 96), P_("#3f8fd0", .25, coat=.7)); [obj("cer", *tour([(r, z), (r * 1.03, z + .03), (r * 1.03, z + .27), (r, z + .3)], 96), P_("#d9e4ea", .25, coat=.5)) for z in (7.9, 10.2, 12.5)]
    # tuyauterie, chambre, tuyère
    cu = P_("#c98a4b", .28, metal=.75); [obj("tu", *tube(spline([(x, y, 6.5), (x * 1.2, y, 5.6), (x * 1.1, y, 4.7), (x * .55, y * .6, 4.1)], 40), np.full(40, .22), 16), P_("#b9c2c4", .25, coat=.5)) for x, y in ((-1.1, -.6), (1.1, -.6), (0, .8))]
    obj("ch", *tour([(0, 4.35), (.9, 4.3), (1.42, 3.9), (1.55, 3.2), (1.5, 2.2), (1.2, 1.4), (.78, .75), (.70, .2)], 96), cu); [obj("ans", *tour([(q, z), (q * 1.07, z + .04), (q * 1.07, z + .2), (q, z + .24)], 96), P_("#8d5a2d", .3, metal=.6)) for z, q in ((2.35, 1.51), (3.2, 1.55))]; [boule((math.sin(a) * 1.5, -math.cos(a) * 1.5, 2.85), .10, lumineux("#ff9a3c", 4), n=(12, 8)) for a in np.linspace(-.9, .9, 5)]
    tuyere(1.95, 3.9, P_("#5d6d74", .3, metal=.7), .35); [obj("ner", *tour([(1.95 * (.36 + .64 * u ** .62) * 1.005, .35 - 3.9 * u), (1.95 * (.36 + .64 * u ** .62) * 1.05, .35 - 3.9 * u - .05), (1.95 * (.36 + .64 * u ** .62) * 1.01, .35 - 3.9 * u - .12)], 80), P_("#93a2a8", .3, metal=.5)) for u in (.3, .55, .8, .985)]
    # satellite sous la coiffe
    boite(-.75, .75, -.55, .75, H + .6, H + 2.3, P_("#e2b45c", .25, metal=.55), .1); [boite(s * 1.0 - .22, s * 1.0 + .22, -.2, .0, H + .5, H + 2.5, P_("#1f4f8f", .25, coat=.6), .02) for s in (-1, 1)]; obj("ant", *tour([(0, 0), (.5, .12), (.8, .4)], 48), P_("#f4f4f0", .4)).matrix_world = Matrix.Translation((0, .1, H + 2.5)); cyl((0, .1, H + 2.5), (0, .1, H + 3.3), .05, P_("#8b999c", .4), 10); cyl((0, .1, H), (0, .1, H + .7), .7, ga, 40, r2=.5)
    [aileron(R_, -.6, 4.6, 2.35, .20, og, a) for a in (0, 180)]
    area((-14, -26, 26), 12, 13500, (1, .97, .92)); area((18, -20, 6), 12, 4200, (.85, .93, 1)); area((0, -16, -6), 8, 1200, (1, .8, .6), (0, 0, 2)); c = cam((1.5, -74, 13.0), (.0, 0, 9.35), 84); noter("coupe", sc, c, {"p1": (.2, -2.4, H + 5.6), "p2": (.4, -2.2, 10.9), "p3": (2.92, -1.0, 9.2), "p4": (.5, -1.5, 2.6), "p5": (.8, -1.7, -2.2), "p6": (4.6, -.2, 1.6), "h": (0, 0, H + 7.2), "b": (0, 0, -3.6)}); fini("coupe")
def arbres(alt, zones, n=40, seed=6, evite=lambda x, y: False):
    rng = np.random.default_rng(seed); E_ = []; v0, f0 = sphere(40, 28)
    for i in range(n):
        a, b, c, d = zones[i % len(zones)]; x, y = rng.uniform(a, b), rng.uniform(c, d)
        if evite(x, y): continue
        z = alt(x, y); h = rng.uniform(1.8, 3.4); cyl((x, y, z - .3), (x, y, z + h), .28, P_("#6b4a30", .9), 12)
        for k in range(4): q = v0 * (1 + .22 * bruit(v0, 3, i * 9 + k, 3))[:, None] * rng.uniform(1.3, 2.2); E_.append((q + [x + rng.normal(0, .8), y + rng.normal(0, .8), z + h + .9 + k * .55], f0, lin("#4e8238") * rng.uniform(.8, 1.3)))
    w, f, c = join(E_); obj("arbres", w, f, pbr("feuille", rough=.8, vcol=True, bump=(6, .8, .25), sheen=.2), np.clip(c, 0, 1))
def rampe_():
    """rampe de lancement de minifusée : socle, trépied, rail, câble et boîtier de mise à feu"""
    al, no, og = P_("#c5cfd1", .3, coat=.4), P_("#33454a", .4), P_(FO, .4); obj("so", *tour([(0, .55), (2.3, .55), (2.5, .4), (2.5, 0)], 72), al); obj("sb", *tour([(1.9, .56), (2.1, .56)], 72), og); [obj("pied", *membre([(0, 0, .5), (math.cos(a) * 2.2, math.sin(a) * 2.2, .3), (math.cos(a) * 3.6, math.sin(a) * 3.6, 0)], [.16, .16, .16]), no) for a in (.5, 2.6, 4.7)]
    boite(-1.62, -1.38, .1, .4, .5, 11.5, al, .04); [boite(-1.5, -1.0, .15, .35, z, z + .22, og, .04) for z in (2.6, 7.2)]; cable([(1.4, -1.4, .4), (3.4, -2.8, .12), (5.6, -2.6, .1), (7.4, -3.0, .3)], .09, "#d8402c"); boite(6.8, 8.6, -3.7, -2.5, 0, 1.0, P_("#ffb03a", .4, coat=.3), .15); boule((7.7, -3.1, 1.05), [.32, .32, .22], P_("#d62828", .3, coat=.6), n=(24, 16))
def padt(genre):
    sc = reset(1100, 1100, 72)
    if genre == "t":
        cadre(sc, .1, (.62, .80, 1), .7); peindre(E.OUTD / "cpt.png", 1300, 1100, (52, 116, 184), (212, 236, 244), (255, 255, 255), .95, .55, 23, 2.4); ciel(E.OUTD / "cpt.png", 100, -12, 88, 62); alt = terrain("terre", (0, 1), 22, seed=12); arbres(alt, [(-46, -9, 18, 60), (9, 46, 18, 60)], 46, 4); so_ = (1, .95, .86)
        rng = np.random.default_rng(3); H = []
        for x, y in zip(rng.uniform(-26, 26, 2600), rng.uniform(-24, 26, 2600)):
            if math.hypot(x, y) < 4: continue
            a = rng.uniform(0, 6.28); h = rng.uniform(.25, .7); z = alt(x, y); H.append((np.array([[x - .05 * math.cos(a), y - .05 * math.sin(a), z], [x + .05 * math.cos(a), y + .05 * math.sin(a), z], [x + rng.normal(.1, .1), y + rng.normal(0, .1), z + h]]), [(0, 1, 2)], lin("#7fae4a") * rng.uniform(.7, 1.35)))
        w, f, c = join(H); obj("herbe", w, f, pbr("herbe", rough=.8, vcol=True), np.clip(c, 0, 1))
        # tente du poste de lancement, manche à air
        to = P_("#f4efe2", .8, sheen=.3); obj("tente", [(-16, 9, 0), (-9, 9, 0), (-9, 15, 0), (-16, 15, 0), (-16, 9, 3), (-9, 9, 3), (-9, 15, 3), (-16, 15, 3), (-12.5, 9, 5), (-12.5, 15, 5)], [(4, 5, 8), (6, 7, 9), (5, 6, 9, 8), (7, 4, 8, 9), (1, 2, 6, 5), (3, 0, 4, 7), (2, 3, 7, 6)], to, smooth=False); obj("fr", [(-16, 8.9, 2.7), (-9, 8.9, 2.7), (-9, 8.9, 3.1), (-16, 8.9, 3.1)], [(0, 1, 2, 3)], P_(FO, .6)); boite(-14.8, -10.2, 9.6, 10.8, 0, 1.6, P_("#8a6a45", .7), .06); boite(-13.6, -12.0, 9.9, 10.1, 1.7, 2.6, P_("#1b3036", .3), .05)
        cyl((13.5, 12, 0), (13.5, 12, 8.5), .12, P_("#e9ecea", .4)); [obj("ma", *tube([(13.6 + i * 1.0, 12, 8.2 - i * .12), (14.6 + i * 1.0, 12, 8.08 - i * .12)], [.75 - i * .11, .64 - i * .11], 28, cap=False), P_(FO if i % 2 == 0 else "#fbf7ee", .7)) for i in range(4)]
    else:
        cadre(sc, .1, (.95, .62, .42), .55); peindre(E.OUTD / "cpm.png", 1300, 1100, (170, 104, 72), (246, 208, 164), (214, 158, 118), .35, .45, 6, 2.6); ciel(E.OUTD / "cpm.png", 100, -12, 88, 62); alt = terrain("mars", (0, 1), 22, seed=5); dome(-19, 30, alt(-19, 30) - .3, 8, -60, 1); dome(19, 38, alt(19, 38) - .3, 9.5, -110, 1); [panneau(x, y, alt(x, y), 1.4, 10, .2, i) for i, (x, y) in enumerate([(9, 17), (17, 20)])]; rochers(alt, 220, [(-30, 30, -20, 16), (-40, 40, 10, 40)], 9, (.12, .9), vide=((0, 0, 4.5), (6, -3, 4))); so_ = (1, .82, .62)
    rampe_(); area((-45, -45, 60), 14, 95000, so_); area((60, -30, 30), 30, 14000, (.8, .9, 1) if genre == "t" else (1, .7, .5)); c = cam((0, -46, 11.5), (0, 0, 13.6), 44); noter("pad" + genre, sc, c, {"r": (0, 0, .55), "r1": (0, 0, 10.55), "sol": (0, 0, 0)}); fini("pad" + genre)
def i_padt(): padt("t")
def i_padm(): padt("m")
def fhe(p=False):
    """bandeau d'accueil : la grande fusée sur son pas de tir, au lever du jour ; p : cadrage en hauteur"""
    sc = reset(900, 1000, 72) if p else reset(1700, 760, 80); cadre(sc, .1, (.75, .72, .85), .5); peindre(E.OUTD / "cfh.png", 1700, 800, (38, 78, 124), (250, 196, 146), (255, 226, 200), .8, .5, 31, 3.2); ciel(E.OUTD / "cfh.png", 100, -10, 76, 105); alt = terrain("terre", (0, 1), 30, seed=8); arbres(alt, [(-70, -20, 30, 70), (24, 70, 30, 70)], 40, 9); be, ac, og, bl, gr = P_("#c9c4b8", .7), P_("#b9c2c4", .35, metal=.3), P_(FO, .35, coat=.4), P_(FB, .3, coat=.45), P_("#4a5960", .4)
    boite(-9, 25, -7, 11, -.5, .35, be, .1); boite(4.6, 15.4, -4, 7, .3, 2.6, P_("#a9a498", .7), .2); X = 10.0; T = lambda o: setattr(o, "matrix_world", Matrix.Translation((X, 1.5, 5.2)) @ o.matrix_world)
    for o in [obj("c", *tour([(0, 0), (1.9, 0), (2.0, .15), (2.0, 15.5)], 96), bl), obj("n", *tour([(a, b + 15.5) for a, b in ogive(2.0, 5.2)], 96), og), obj("b1", *tour([(2.0, 10.2), (2.02, 10.25), (2.02, 11.3), (2.0, 11.35)], 96), P_("#1f6f86", .35, coat=.4)), obj("b2", *tour([(2.0, 3.0), (2.02, 3.05), (2.02, 3.7), (2.0, 3.75)], 96), og), tuyere(1.5, 2.2, P_("#5d6d74", .3, metal=.7))] + [aileron(2.0, .1, 4.6, 1.9, .16, og, a) for a in (0, 180, -90)] + [obj("j", *tour([(2.0, z), (2.04, z + .04), (2.04, z + .14), (2.0, z + .18)], 96), ac) for z in (1.6, 6.2, 9.0, 13.2, 15.4)]: T(o)
    for i, z in enumerate((17.6, 14.0)): o = obj("hb", *tour([(0, .02), (.38, .02), (.40, .10), (.55, .06), (.56, -.1)], 40), lumineux("#ffe2a6", 1.6) if i == 0 else P_("#26444c", .15, coat=.8)); o.matrix_world = Matrix.Translation((X, 1.5 - 1.96, z)) @ Matrix.Rotation(math.pi / 2, 4, "X")
    # tour de service en treillis
    tx, ty, w_, ht = 17.6, 2.5, 1.5, 26; ro = P_("#d8553a", .5); [boite(tx + a * w_ - .16, tx + a * w_ + .16, ty + b * w_ - .16, ty + b * w_ + .16, .3, ht, ro, .03) for a in (-1, 1) for b in (-1, 1)]
    for i in range(10):
        z = .8 + i * 2.55; [cyl((tx - w_, ty + b * w_, z), (tx + w_, ty + b * w_, z), .10, ro, 10) for b in (-1, 1)]; [cyl((tx + a * w_, ty - w_, z), (tx + a * w_, ty + w_, z), .10, ro, 10) for a in (-1, 1)]; [cyl((tx - w_ * (1 if i % 2 else -1), ty + b * w_, z), (tx + w_ * (1 if i % 2 else -1), ty + b * w_, z + 2.55), .08, ro, 10) for b in (-1, 1) if i < 9]; cyl((tx - w_, ty - w_, z), (tx - w_, ty + w_, z + 2.4), .08, ro, 10)
    for z in (9.4, 16.2, 21.0): boite(X + 2.0, tx - w_, 1.0, 2.2, z, z + .5, ac, .05); boite(X + 1.95, X + 2.6, .8, 2.4, z - .3, z + .9, ro, .08)
    cyl((tx, ty, ht), (tx, ty, ht + 5), .08, ac, 10); boule((tx, ty, ht + 5), .22, lumineux("#ff5b45", 6), n=(16, 10))
    for x in (-24, -4, 30): cyl((x, 24, alt(x, 24) - .5), (x, 24, 19), .22, ac, 12, r2=.10); boule((x, 24, 19), .28, lumineux("#ffe2a6", 6), n=(16, 10))
    # vapeur
    rng = np.random.default_rng(5); E_ = []; v0, f0 = sphere(44, 30)
    for i in range(46): a = rng.uniform(-1, 1); x = X + np.sign(a) * (3.2 + abs(a) * 9); r = rng.uniform(.8, 2.0) * (1.25 - .55 * abs(a)); E_.append((v0 * (1 + .14 * bruit(v0, 3, i, 3))[:, None] * [r * 1.2, r, r * .85] + [x, rng.uniform(-3.5, 3), 1.2 + r * .5 + rng.uniform(0, 1.6) * (1 - abs(a))], f0))
    obj("vap", *join(E_), pbr("vap", tuple(lin("#fbf3ea")), 1, sss=.6, sssr=(1, .9, .8), sc=1.2)); boite(-8, -2.4, -2, 3.5, .3, 3.4, P_("#e9e2d2", .6), .2); boite(-7.4, -3.0, -2.15, -1.95, 1.7, 2.8, lumineux("#ffd79a", 1.8), .05); astronaute(2.2, -9.5, .35, .95, -16, 1)
    area((-60, -30, 34), 16, 78000, (1, .80, .62)); area((50, -50, 40), 30, 22000, (.72, .82, 1)); area((0, 60, 40), 30, 22000, (1, .75, .55), (0, 10, 5)); c = cam((5, -60, 9.5), (8.8, 0, 10.2), 52) if p else cam((-2, -62, 9.5), (-2, 0, 13.0), 40); n = "fhep" if p else "fhe"; noter(n, sc, c, {"f": (X, 0, 14)}); fini(n)
def i_fhe(): fhe()
def i_fhep(): fhe(True)
def rover():
    """rover martien, de profil, roule vers la droite (+x) ; roues au sol en z = 0"""
    bl, og, ga, no, al = P_("#f3f1ea", .4, coat=.35), P_(FO, .4, coat=.3), P_("#8b999c", .4), P_("#2b3438", .75), P_("#c5cfd1", .3, metal=.4)
    for x in (-3.2, 0, 3.2):
        for y in (-1.75, 1.75):
            o = obj("pn", *tour([(.35, -.42), (.95, -.42), (1.05, -.3), (1.05, .3), (.95, .42), (.35, .42)], 72), no); ja = obj("ja", *tour([(0, -.46), (.34, -.46), (.52, -.40), (.62, -.43), (.62, -.2)], 48), al); M_ = Matrix.Translation((x, y, 1.05)) @ Matrix.Rotation(math.pi / 2 * (1 if y > 0 else -1) * -1, 4, "X"); o.matrix_world = M_; ja.matrix_world = M_
            for i in range(18): a = i * math.pi / 9; c = boite(-.07, .07, -.40, .40, -.05, .07, no, .02); c.matrix_world = Matrix.Translation((x + math.cos(a) * 1.07, y, 1.05 + math.sin(a) * 1.07)) @ Matrix.Rotation(-a + math.pi / 2, 4, "Y")
    for y in (-1.75, 1.75): s_ = -1 if y < 0 else 1; [obj("br", *membre(P, [.13, .13]), al) for P in ([(-3.2, y * .82, 1.05), (-1.6, y * .74, 2.05), (0, y * .82, 1.05)], [(-1.6, y * .74, 2.05), (1.2, y * .66, 2.35), (3.2, y * .82, 1.05)])]
    boite(-3.6, 3.3, -1.25, 1.25, 1.95, 3.15, bl, .22); boite(-3.65, 3.35, -1.28, 1.28, 2.25, 2.55, og, .06); boite(-3.4, .9, -1.35, 1.35, 3.15, 3.30, P_("#173a63", .22, coat=.7), .03); [boite(-3.4 + i * .72, -3.36 + i * .72, -1.36, 1.36, 3.29, 3.32, al, 0) for i in range(7)]
    boite(-4.5, -3.6, -.7, .7, 2.2, 3.0, ga, .12); [boite(-4.55 + i * .2, -4.5 + i * .2, -.78, .78, 2.1, 3.1, ga, .02) for i in range(5)]; cyl((2.3, 0, 3.1), (2.3, 0, 5.0), .16, al); boite(1.75, 2.95, -.55, .55, 5.0, 5.85, bl, .16); [cyl((2.9, y, 5.42), (3.12, y, 5.42), .22, no) for y in (-.27, .27)]; [cyl((3.1, y, 5.42), (3.16, y, 5.42), .15, P_("#4c9fd8", .08, coat=1)) for y in (-.27, .27)]; o = obj("par", *tour([(0, 0), (.55, .10), (.95, .36)], 48), bl); o.matrix_world = Matrix.Translation((-1.7, 0, 4.25)) @ Matrix.Rotation(math.radians(-28), 4, "Y"); cyl((-1.7, 0, 3.2), (-1.7, 0, 4.3), .09, al); cyl((-3.1, .8, 3.2), (-3.3, .8, 5.6), .035, al, 8); [cyl((3.3, y, 2.7), (3.42, y, 2.7), .17, lumineux("#ffe9b0", 3)) for y in (-.8, .8)]
def i_rover(): sc = reset(700, 480, 72, True); cadre(sc, .1, force=.55); rover(); area((-8, -14, 16), 7, 3800, (1, .95, .88)); area((12, -10, 6), 7, 1200, (.85, .93, 1)); area((2, 14, 12), 7, 1500, (1, .85, .7)); c = camera(10.4, (4, -40, 11)); viser(c, (-.3, 0, 2.75)); noter("rover", sc, c, {f"r{i}": (x, -2.2, 1.05) for i, x in enumerate((-3.2, 0, 3.2))} | {"j": (0, -2.2, 1.65), "sol": (0, -1.75, 0)}); fini("rover")
def i_piste():
    """sol martien pour la piste du rover : bande large, horizon bas"""
    sc = reset(1600, 520, 64); cadre(sc, .1, (.95, .62, .42), .55); peindre(E.OUTD / "cpi.png", 1600, 600, (214, 146, 104), (250, 214, 170), (228, 172, 130), .4, .45, 12, 3); ciel(E.OUTD / "cpi.png", 100, -10, 40, 105); alt = terrain("mars", (0, 1), 26, seed=33); dome(-34, 40, alt(-34, 40) - .3, 8, -60, 1); dome(-20, 50, alt(-20, 50) - .3, 6, -90, 1, 0); rochers(alt, 200, [(-50, 50, 6, 26), (-40, 40, -18, -9)], 4, (.12, .9), vide=()); area((-45, -45, 60), 14, 95000, (1, .82, .62)); area((60, -30, 30), 30, 14000, (1, .7, .5)); c = cam((0, -40, 11), (0, 0, 5.6), 34); noter("piste", sc, c, {"a": (-15, -3, 0), "b": (15, -3, 0)}); fini("piste")

IMG = {k[2:]: v for k, v in list(globals().items()) if k.startswith("i_") and v.__module__ == __name__}
if __name__ == "__main__":
    E.OUTD = pathlib.Path(sys.argv[1]); E.OUTD.mkdir(parents=True, exist_ok=True)
    for n in sys.argv[2:]: IMG[n]()
