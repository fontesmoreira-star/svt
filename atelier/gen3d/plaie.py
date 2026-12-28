"""« Une bactérie, puis des milliers » (3e, le monde microbien) : coupe de peau blessée par un clou rouillé, bacille qui se divise,
   fibres de muscle, cellules de la muqueuse et virus de l'herpès. Modèles originaux, couleurs choisies.
   plaie.py DOSSIER IMAGE [IMAGE…]   (RES=40 : essai rapide). Images : dictionnaire IMG, en bas. Rangement dans inf_img.js : ranger.py inf DOSSIER"""
import elevage as E
from elevage import *
from base_mars import membre
from microbes import voile, studio, seul, boucle, flou, semis, dresse, poussieres, globule

# ---------------------------------------------------------------- la peau en coupe : face avant y = 0, surface vers z = 0 ; unité : environ 0,5 mm
XW, PR = -2.6, 4.7                                            # plaie : abscisse, profondeur
TILT = math.radians(9)                                        # inclinaison du clou
def _trou(x, y):
    """profondeur du trou de la plaie en (x, y)"""
    d = np.hypot((x - XW) * .92, y * .92); w = .92 + .10 * np.sin(5 * np.arctan2(y, x - XW) + 1); return PR * (1 - smooth(.30, 1.0, d / w)) ** .8
def _surf(x, y): P = np.c_[x, y]; d = np.hypot(x - XW, y); return .16 * bruit(P, .5, 3, 3) + .05 * bruit(P, 3.2, 7, 3) + .34 * np.exp(-((d - 1.5) / .65) ** 2)
def _teinte(x, z, zs):
    """couleur de la coupe : couche cornée, épiderme, derme, tissu graisseux"""
    d = zs - z; P = np.c_[x, z]; b = bruit(P, 1.4, 5, 4); f = bruit(np.c_[x * .55 + z * .3, z * 2.6], 2.0, 8, 4); pap = 1.25 + .26 * np.sin(x * 3.1 + 1.2 * np.sin(x * .7)) + .10 * b; hy = 5.7 + .5 * np.sin(x * .8 + 1) + .3 * b
    c = np.zeros((len(x), 3)) + lin("#dba476") * (1 + .18 * np.sin(d * 46 + 3 * b))[:, None]; k = smooth(.26, .34, d)[:, None]; c = c * (1 - k) + k * lin("#c9705f") * (1 + .16 * bruit(P, 9, 6, 2))[:, None]
    k = smooth(pap - .10, pap + .04, d)[:, None]; c = c * (1 - k) + k * (lin("#eda595") * (1 + .24 * f)[:, None]); k = smooth(hy - .12, hy + .12, d)[:, None]; c = c * (1 - k) + k * lin("#dd9a3a") * (1 + .15 * b)[:, None]; return c
def peau(clou_=1, terre=1, x0=-12, x1=12, prof=9.4, fond=7.5):
    n, m = 620, 230; X = np.linspace(x0, x1, n); sk = pbr("peauC", rough=.42, sss=.45, sssr=(.5, .18, .10), sc=.28, coat=.28, vcol=True, bump=(11, .35, .02))
    # face coupée
    zs = _surf(X, np.zeros(n)); h = zs - _trou(X, np.zeros(n)); T = np.linspace(0, 1, m); Z = np.stack([-prof + (h + prof) * t for t in T]); XX = np.broadcast_to(X, (m, n)); x, z = XX.ravel(), Z.ravel(); zz = np.broadcast_to(zs, (m, n)).ravel(); c = _teinte(x, z, zz); dt = np.hypot((x - XW) * .9, np.minimum(0, z + PR - .3)); mur = np.exp(-(np.maximum(0, dt - .75 * (1 - smooth(-PR - .4, 0, z) * 0)) / .75) ** 2) * smooth(-PR - 1.6, -PR + .4, z); c = c * (1 - .72 * mur[:, None]) + lin("#a3201c") * .72 * mur[:, None]
    P = np.c_[x, z]; y = .07 * bruit(P, 2.6, 9, 4) * smooth(0, .5, zz - z); V = np.c_[x, y, z]; f = [(j * n + i, j * n + i + 1, (j + 1) * n + i + 1, (j + 1) * n + i) for j in range(m - 1) for i in range(n - 1)]; obj("coupe", V, f, sk, np.clip(c, 0, 1))
    # surface et trou
    ny = 260; Y = np.linspace(0, 1, ny) ** 1.5 * fond; XX, YY = np.meshgrid(X, Y); x, y = XX.ravel(), YY.ravel(); s = _surf(x, y); t = _trou(x, y); q = t / PR; b = bruit(np.c_[x, y], 1.2, 2, 3); d = np.hypot(x - XW, y); c = lin("#d08e66") * (1 + .13 * b)[:, None]; r = np.exp(-((d - 1.0) / 1.5) ** 2)[:, None] * .75; c = c * (1 - r) + lin("#c8503f") * r; k = smooth(.02, .30, q)[:, None]; c = c * (1 - k) + k * lin("#8f1714") * (1.15 - .5 * q)[:, None]
    obj("surf", np.c_[x, y, s - t], [(j * n + i, j * n + i + 1, (j + 1) * n + i + 1, (j + 1) * n + i) for j in range(ny - 1) for i in range(n - 1)], sk, np.clip(c, 0, 1))
    rng = np.random.default_rng(4); v, g = sphere(36, 26); G = []                                  # lobules graisseux
    for i in range(330):
        u, w = rng.uniform(x0, x1), rng.uniform(-prof, -5.9); zh = -(6.05 + .5 * math.sin(u * .8 + 1)); r_ = rng.uniform(.30, .56)
        if w + r_ > zh: continue
        G.append((v * [r_, r_ * .55, r_] * rng.uniform(.9, 1.1, 3) + [u, -.02, w], g, lin("#f6ad3e") * rng.uniform(.82, 1.12)))
    V, F, C = join(G); obj("gras", V, F, pbr("gras", rough=.30, sss=.35, sssr=(.5, .22, .08), sc=.18, coat=.5, vcol=True), np.clip(C, 0, 1))
    H = [];                                                                                        # fibres du derme
    for i in range(170):
        u, w = rng.uniform(x0, x1), rng.uniform(-5.4, -1.7)
        if abs(u - XW) < 1.7 or (u > -.6 and -5.0 < w < -1.9): continue
        L = rng.uniform(.8, 2.2); a = rng.normal(0, .28); t = np.linspace(-1, 1, 14)[:, None]; H.append(tube(np.stack([u + t[:, 0] * L * math.cos(a), np.full(14, -.015), w + t[:, 0] * L * math.sin(a) + .10 * np.sin(t[:, 0] * 5 + i)], 1), .026 * (1 - .7 * t[:, 0] ** 2), 6))
    obj("fib", *join(H), pbr("fib", tuple(lin("#eeb3a0")), .45, sss=.5))
    vaisseau(np.array([(x1 + .5, 0, -3.1), (7.4, 0, -3.5), (4.6, 0, -3.15), (2.2, 0, -3.75), (.55, 0, -3.35)]), 1.02)
    H = [hair((u, w, float(_surf(np.array([u]), np.array([w]))[0]) - .05), (.35, -.1, 1), rng.uniform(1.4, 2.6), .045, (.5, -.1, -.3), 10, 6) for u, w in ((-9.4, 1.2), (-6.4, 3.4), (1.6, 2.2), (4.4, .9), (6.7, 3.0), (9.3, 1.6), (-8.0, 5.0), (3.2, 5.0), (.2, 4.4))]; obj("poils", *join(H), pbr("poilP", tuple(lin("#4a2c1c")), .4, coat=.3))
    if terre:
        K = []; v, g = sphere(14, 10)
        for i in range(150):
            a, d = rng.uniform(0, math.pi), abs(rng.normal(0, 1.0)) + 1.0; u, w = XW + math.cos(a) * d, math.sin(a) * d; r_ = rng.uniform(.03, .13); zz = float((_surf(np.array([u]), np.array([w])) - _trou(np.array([u]), np.array([w])))[0]); K.append((v * r_ * rng.uniform(.6, 1.2, 3) + [u, w, zz + r_ * .4], g, lin("#4b3320") * rng.uniform(.6, 1.5)))
        V, F, C = join(K); obj("terre", V, F, pbr("terre", rough=.95, vcol=True, bump=(30, .6, .02)), np.clip(C, 0, 1))
    if clou_: clou()
def vaisseau(P, R, n=90):
    """vaisseau coupé dans la longueur : gouttière creuse, paroi, globules rouges"""
    C = spline(P, n); T = np.gradient(C, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; N = np.stack([-T[:, 2], 0 * T[:, 0], T[:, 0]], 1); r = R * (1 + .05 * np.sin(np.linspace(0, 9, n))) * np.r_[np.linspace(1, 1, n - 14), np.cos(np.linspace(0, 1.45, 14))]; w = np.linspace(0, math.pi, 34); V = np.vstack([c + np.cos(w)[:, None] * nn * q + np.sin(w)[:, None] * np.array([0, 1, 0]) * q * .85 for c, nn, q in zip(C, N, r)]); k = 34
    f = [(i * k + j, i * k + j + 1, (i + 1) * k + j + 1, (i + 1) * k + j) for i in range(n - 1) for j in range(k - 1)]; V[:, 1] -= .10; obj("vais", V, f, pbr("vaisC", tuple(lin("#8e1f22")), .35, sss=.4, sssr=(.5, .08, .06), sc=.2, coat=.4))
    b = np.vstack([C + N * r[:, None], (C - N * r[:, None])[::-1]]); b[:, 1] -= .16; obj("paroi", *tube(b, .15, 12), pbr("paroiV", tuple(lin("#e0675c")), .35, sss=.45, sssr=(.5, .15, .1), sc=.2, coat=.4)); rng = np.random.default_rng(12)
    pl = obj("plas", np.vstack([c + e * nn * q for c, nn, q in zip(C, N, r) for e in (-1, 1)]) + [0, -.13, 0], [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(n - 1)], pbr("plasma", tuple(lin("#8f1d1c")), .22, sss=.3, sssr=(.5, .1, .06), sc=.2, coat=.7)); L = []
    for _ in range(4000):
        i = rng.integers(3, n - 12); e = rng.uniform(-.66, .66); p = C[i] + N[i] * r[i] * e; p[1] = rng.uniform(-.34, -.24)
        if all((p[0] - q[0]) ** 2 + (p[2] - q[2]) ** 2 > .40 ** 2 for q in L): L.append(p)
        if len(L) > 62: break
    for p in L: pose(globule(), tuple(p), rng.uniform(0, 360), .27, rng.uniform(20, 80), rng.uniform(-40, 40))
def clou():
    """clou rouillé, pointe au fond de la plaie"""
    e = empty(); L = 8.6; n, k = 520, 80; z = np.linspace(0, L, n); a = np.arange(k) * 2 * np.pi / k; Z, A = np.meshgrid(z, a, indexing="ij"); r0 = .47 * np.clip(Z / 1.35, .02, 1) ** .85; P = np.stack([np.cos(A) * 1.5, np.sin(A) * 1.5, Z], -1).reshape(-1, 3); b = bruit(P, 1.7, 3, 5); d = bruit(P, 7, 5, 3); r = r0.ravel() * (1 + .055 * b + .03 * d); V = np.c_[np.cos(A.ravel()) * r, np.sin(A.ravel()) * r, Z.ravel()]
    q = np.clip(.5 + .75 * b + .25 * d, 0, 1)[:, None]; c = lin("#5a2a14") * (1 - q) + lin("#c4662a") * q; g = np.clip((bruit(P, 1.1, 9, 3) - .35) * 3, 0, 1)[:, None]; c = c * (1 - g) + lin("#8b8f8c") * g; ru = pbr("rouille", rough=.72, vcol=True, bump=(14, .8, .03), metal=.25); f = [(i * k + j, i * k + (j + 1) % k, (i + 1) * k + (j + 1) % k, (i + 1) * k + j) for i in range(n - 1) for j in range(k)]; obj("clou", V, f, ru, np.clip(c, 0, 1), parent=e)
    v, f = tour([(0, L - .05), (1.10, L - .02), (1.20, L + .06), (1.20, L + .24), (1.10, L + .32), (0, L + .36)], 80); b = bruit(v, 2.2, 4, 4); q = np.clip(.5 + .8 * b, 0, 1)[:, None]; obj("tetec", v * (1 + .012 * b)[:, None], f, ru, lin("#5a2a14") * (1 - q) + lin("#c4662a") * q, parent=e)
    e.matrix_world = Matrix.Translation((XW - .04, .06, -PR + .55)) @ Matrix.Rotation(TILT, 4, "Y")
def eclaire(k=1.0): area((-9, -13, 14), 5, 5200 * k, (1, .95, .86)); area((13, -12, 5), 7, 1700 * k, (.72, .92, 1)); area((5, 11, 12), 7, 4200 * k, (.70, .95, 1)); area((0, -16, -9), 8, 900 * k, (1, .80, .62))
def scene_peau(nom, w, h, mm, loc, cib, fs=None, clou_=1, ec=(-26, 26, 16, -16, 18), spp=72, extra=None):
    sc = reset(w, h, spp); cadre(sc, .08, (.42, .62, .66), .32); flou(1500, 1000, E.OUTD / f"fl-{nom}.png", "#0d4552", "#0a2f3b", ("#1f7f86", "#2f9a94", "#7fd6c4", "#e9a35c"), 5, 40, 6, (.03, .16)); ecran(E.OUTD / f"fl-{nom}.png", *ec, .8); peau(clou_); eclaire(); c = cam(loc, cib, mm, fs)
    noter(nom, sc, c, {"haut": (XW, 0, 0), "fond": (XW, 0, -PR + .3), "bg": (XW - 1.0, 0, -.6), "bd": (XW + 1.0, 0, -.6), "sang": (4.6, 0, -3.2), "sang0": (1.2, 0, -3.5), "sang1": (8.6, 0, -3.3), "epi": (8, 0, -.7), "derme": (8, 0, -4.9), "gras": (8, 0, -7.4)}); fini(nom)
LOC, CIB = (.6, -30, 7.4), (.6, 0, -1.75)
def i_peau0(): scene_peau("peau0", 1400, 900, 53, LOC, CIB, clou_=1)
def i_peau1(): scene_peau("peau1", 1400, 900, 53, LOC, CIB, clou_=0)
def i_hero(): scene_peau("hero", 1800, 680, 46, (-3.2, -27, 5.2), (1.2, 0, -1.75), .5)
def i_herom(): scene_peau("herom", 1150, 780, 58, (-3.0, -28, 6.6), (.2, 0, .1), .5)
def i_herop(): scene_peau("herop", 900, 1050, 84, (-3.4, -31, 7.0), (-.9, 0, .3), .5)

# ---------------------------------------------------------------- bacille qui se divise : boucle bd0 (une cellule) à bd13 (deux cellules qui se touchent)
RB, L0 = .30, .66                                             # rayon, demi-longueur d'une jeune cellule ; juste avant la séparation : 2 × L0
def _caps(x, L): u = np.clip((np.abs(x) - (L - RB)) / RB, 0, 1); return RB * np.sqrt(np.clip(1 - u ** 2, 0, 1))
def bacille(t, col="#3b82d6", seed=1):
    L = L0 * (1 + smooth(0, .80, t)); n, k = 260, 72; s = -np.cos(np.linspace(0, np.pi, n // 2)); x = np.r_[(s - 1) / 2, (s + 1) / 2] * L; one = _caps(x, L); deux = _caps(np.abs(x) - L / 2, L / 2); c = smooth(.42, 1, t); R = np.maximum(one * (1 - c) + np.minimum(one, deux) * c, .0005 if t < 1 else 0); a = np.arange(k) * 2 * np.pi / k
    V = np.vstack([np.c_[np.full(k, u), np.cos(a) * r, np.sin(a) * r] for u, r in zip(x, R)]); f = [(i * k + j, i * k + (j + 1) % k, (i + 1) * k + (j + 1) % k, (i + 1) * k + j) for i in range(n - 1) for j in range(k)]; C = lin(col); b = bruit(np.c_[V[:, 0] * (L0 / L) * 1.0, V[:, 1:]], 6.5, seed, 4); an = np.exp(-(V[:, 0] / .10) ** 2) * smooth(.30, .7, t) * .5; K = C * (1 + .30 * b)[:, None] * (1 - an)[:, None] + lin("#bfe3ff") * an[:, None]
    obj("bac", V, f, pbr("bacT", rough=.36, sss=.5, sssr=(.25, .35, .5), sc=.2, coat=.4, vcol=True, bump=(22, .5, .018)), np.clip(K, 0, 1)); rng = np.random.default_rng(seed); H = []
    for i in range(150):
        u = rng.uniform(-.97, .97) * L; w = rng.uniform(0, 6.283); r = float(np.interp(u, x, R))
        if r < .06: continue
        H.append(hair((u, math.cos(w) * r, math.sin(w) * r), (0, math.cos(w), math.sin(w)), rng.uniform(.06, .14), .008, (rng.uniform(-.2, .2), 0, 0), 5, 5))
    obj("pil", *join(H), pbr("pilT", tuple(C * .5 + .42), .45, sss=.3))
def mort():
    """bacille mort : vidé, fripé, gris"""
    V, f = tube(np.c_[np.linspace(-L0, L0, 160), np.zeros(160), np.zeros(160)], np.maximum(_caps(np.linspace(-L0, L0, 160), L0), .002), 64, cap=False); b = bruit(V, 5.5, 3, 4); q = V * [1, .86, .80] * (1 + .13 * b)[:, None]; q[:, 2] += .05 * np.sin(V[:, 0] * 4) - .05; obj("bac", q, f, pbr("bacM", rough=.75, sss=.2, vcol=True, bump=(9, .7, .04)), np.clip(lin("#9aa3a0") * (1 + .5 * b)[:, None], 0, 1))
ND = 14
def i_division():
    seul("bm", 520, 160, 3.05, mort, None, spp=32)
    for j, rx in enumerate((-64, -14)): seul(f"gl{j}", 240, 240, 2.2, lambda: pose(globule(), (0, 0, 0), 0, 1, rx), None, spp=32)
    for i in range(ND): t = i / (ND - 1); seul(f"bd{i}", 520, 160, 3.05, lambda: bacille(t), {"g": (-1, 0, 0), "d": (1, 0, 0)}, spp=32)

# ---------------------------------------------------------------- fibres de muscle, au repos et contractées
def muscle(nom, ct):
    sc = reset(520, 520, 48); cadre(sc, .10, (.8, .8, .8), .40); area((-6, -9, 9), 4, 1500, (1, .96, .88)); area((9, -6, 2), 6, 420, (.80, .93, 1)); rng = np.random.default_rng(3); m = pbr("fibM", rough=.36, sss=.45, sssr=(.5, .12, .08), sc=.25, coat=.45, vcol=True); obj("fd", [(-9, 3, -9), (9, 3, -9), (9, 3, 9), (-9, 3, 9)], [(0, 1, 2, 3)], pbr("fdM", tuple(lin("#6d1a1c")), .6))
    e = empty(); pas = .34 * (1 - .42 * ct)
    for r in range(3):
        for i in range(9):
            n, k = 700, 26; x = np.linspace(-5, 5, n); R = .56 * (1 + ct * .20 * np.exp(-(x / 2.6) ** 2)); y0 = (i - 4) * 1.02 + (r % 2) * .5; ph = rng.uniform(0, 1); st = .5 + .5 * np.sin(2 * np.pi * (x / pas + ph)); C = np.c_[x, np.full(n, r * .75 + .1 * np.sin(i * 2.1)), y0 * (1 + ct * .06) + .10 * np.sin(x * .8 + i)]; v, f = tube(C, R * (1 + .018 * st), k, cap=False); c = (lin("#c8443c") * (1 - st)[:, None] + lin("#f09a86") * st[:, None]) * rng.uniform(.85, 1.12); obj("f", v, f, m, np.clip(np.repeat(c, k, 0), 0, 1), parent=e)
    H = [tube(np.c_[np.linspace(-5, 5, 60), np.full(60, -.42), z + .2 * np.sin(np.linspace(0, 7, 60) + z)], .07, 8) for z in (-2.45, 1.6)]; obj("cap", *join(H), pbr("capM", tuple(lin("#8c1518")), .3, coat=.5), parent=e); e.rotation_euler = (0, math.radians(-24), 0); c = cam((0, -16, 0), (0, 0, 0), 84); fini(nom)
def i_muscle(): muscle("fm0", 0); muscle("fm1", 1)

# ---------------------------------------------------------------- cellule de la muqueuse et virus de l'herpès
def _bloc(n=(120, 80), p=.40, s=(1.5, .95, 1.22), seed=3, amp=.035):
    v, f = sphere(*n); q = np.sign(v) * np.abs(v) ** p; q /= np.max(np.abs(q), axis=0); return q * s * (1 + amp * bruit(v, 2.2, seed, 3))[:, None], f, v
def cellule(quoi="tout", mort=0):
    q, f, v = _bloc((420, 280) if mort else (120, 80)); C = lin("#f2a48f") if not mort else lin("#cf9f86")
    if mort:                                                 # affaissée, membrane déchirée sur le dessus
        q = q * [1, 1, .80] * (1 + .10 * bruit(v, 3.0, 8, 4))[:, None]; q[:, 2] -= .26; ho = q[:, 2] > .16 + .34 * smooth(-.3, .5, v[:, 1]) + .30 * bruit(np.c_[v[:, 0] * 1.6, v[:, 1]], 3.4, 4, 4) + .30 * np.abs(v[:, 0]); f = [g for g in f if not any(ho[i] for i in g)]
    if quoi != "fond": obj("mem", q, f, voile("mem0", C, .05, .92, .3, (7, .4, .03), .35) if not mort else pbr("mem1", tuple(C), .62, sss=.4, sssr=(.4, .2, .14), sc=.2, bump=(6, .7, .05)))
    if quoi == "membrane": return
    if not mort: obj("cyt", q * .93 * [1, .6, 1] + [0, .30, 0], f, voile(f"cyt{mort}", C * .9, .62, .9, .5, (5, .6, .06), .4))
    w, g = sphere(64, 44)
    if not mort: b = bruit(w, 3.4, 4, 4); obj("noy", w * .50 * (1 + .03 * b)[:, None] + [.0, -.12, -.42], g, pbr("noyC", rough=.42, sss=.5, sssr=(.35, .15, .3), sc=.15, coat=.3, vcol=True), np.clip(lin("#8a4a86") * (1 + .4 * b)[:, None], 0, 1)); obj("nuc", w * .15 + [.14, -.55, -.30], g, pbr("nucC", tuple(lin("#5b2a63")), .5, sss=.3))
    else: b = bruit(w, 3.4, 4, 4); obj("noy", w * [.40, .3, .24] * (1 + .16 * b)[:, None] + [-.2, .15, -.10], g, pbr("noyM", rough=.6, sss=.3, vcol=True), np.clip(lin("#7d6a72") * (1 + .4 * b)[:, None], 0, 1))
    rng = np.random.default_rng(6); K = []
    for i in range(16 if not mort else 9):                   # mitochondries
        x, z = rng.uniform(-1.15, 1.15), rng.uniform(-.95, .9 if not mort else -.2); a = rng.uniform(0, 3.14)
        if math.hypot(x, z + .42) < .66: continue
        t = np.linspace(-1, 1, 12); K.append((tube(np.stack([x + t * .15 * math.cos(a), np.full(12, -.30), z + t * .15 * math.sin(a)], 1), .062 * np.sqrt(np.clip(1.02 - t ** 4, 0, 1)), 12)))
    if not mort: obj("mito", *join(K), pbr(f"mito{mort}", tuple(lin("#e0733f") if not mort else lin("#8c7a68")), .4, sss=.4, coat=.3))
def i_cellule():
    seul("cl0", 640, 540, 3.5, lambda: cellule("fond"), {"g": (-1.5, 0, 0), "d": (1.5, 0, 0)}, 48); seul("clm", 640, 540, 3.5, lambda: cellule("membrane"), None, 40); seul("cl2", 640, 540, 3.5, lambda: cellule("tout", 1), None, 48)
def herpes(tour_=0, parent=None, col="#8cc63f", seed=5):
    e = empty(); e.parent = parent; e.rotation_euler = (0, 0, math.radians(tour_)); R = .80; C = lin(col); v, f = sphere(80, 56); a = np.arctan2(v[:, 1], v[:, 0]); s = np.hypot(v[:, 0], v[:, 1]); b = bruit(np.c_[np.cos(6 * a) * s, np.sin(6 * a) * s, v[:, 2] * 2.4], 3.0, 4, 3); obj("env", v * R * (1 + .03 * b)[:, None], f, voile("envH", C, .30, .98, .3, (9, .5, .03), .3), parent=e)
    t = (1 + 5 ** .5) / 2; S = np.array([(0, i, j * t) for i in (-1, 1) for j in (-1, 1)] + [(i, j * t, 0) for i in (-1, 1) for j in (-1, 1)] + [(j * t, 0, i) for i in (-1, 1) for j in (-1, 1)]); S /= np.linalg.norm(S[0]); w, g = sphere(12, 8); K = []; D = np.linalg.norm(S[:, None] - S[None], axis=2)      # capside à vingt faces : petites boules
    for i in range(12):
        for j in range(i + 1, 12):
            for l in range(j + 1, 12):
                if max(D[i, j], D[j, l], D[i, l]) < 1.1:
                    for p in range(6):
                        for q in range(6 - p): z = (S[i] * p + S[j] * q + S[l] * (5 - p - q)) / 5; K.append((w * .062 + z * .50, g))
    obj("cap", *join(K), pbr("capH", tuple(lin("#f3b13a")), .4, sss=.4, sssr=(.4, .3, .1), sc=.08, coat=.3), parent=e); obj("cap0", v * .40, f, pbr("cap0", tuple(lin("#a8651a")), .5), parent=e)
    P, po = semis(24, 6, seed); sp = join([tube(np.array([[0, 0, z] for z in (-.02, .08, .15, .19)]), [.017, .013, .015, .030], 8), (sphere(12, 8)[0] * [.040, .040, .032] + [0, 0, .20], sphere(12, 8)[1])]); obj("spi", *join([(dresse(sp[0], d, d * R), sp[1]) for q in P for d in q] + [(dresse(sp[0], d, d * R), sp[1]) for d in po]), pbr("spiH", tuple(np.clip(C * .5 + [.32, .42, .12], 0, 1)), .42, sss=.4, coat=.25), parent=e); return e
def _hv(t): p = empty(); p.rotation_euler = (math.radians(-24), 0, 0); herpes(60 * t, p)
def i_herpes(): boucle("hv", 8, 360, 360, 2.12, _hv, 32)

IMG = {k[2:]: v for k, v in list(globals().items()) if k.startswith("i_") and v.__module__ == __name__}
if __name__ == "__main__":
    E.OUTD = pathlib.Path(sys.argv[1]); E.OUTD.mkdir(parents=True, exist_ok=True)
    for n in sys.argv[2:]: IMG[n]()
