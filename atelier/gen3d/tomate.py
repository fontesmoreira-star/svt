"""Plants de tomate en 3D (unité : dm). tomate.py MODE [échantillons] SORTIE
   essai · pousse (soleil et ombre, 8 stades chacun, détourés) · ports (plant grand tuteuré, plant buissonnant)"""
from outils3d import *
FEU, FEU2, TIGE = lin("#4f8f35"), lin("#2f6a26"), lin("#6f9a45")

def foliole(L, l, rng):
    """foliole dentée, pliée le long de la nervure : grille (u le long, v en travers), x = longueur"""
    nu, nv = 22, 9; u = np.linspace(0, 1, nu); v = np.linspace(-1, 1, nv); U, V = np.meshgrid(u, v, indexing="ij")
    larg = l * np.sin(np.pi * np.clip(U, 0, 1) ** .72) ** .85 * (1 + .20 * np.abs(((U * 5.5 + .15) % 1) - .5) * 2 - .1); ph = rng.uniform(0, 6)
    x = U * L + np.abs(V) * -.06 * L; y = V * larg; z = .22 * np.abs(y) + .035 * L * np.sin(U * 15 + ph + V * 2) * np.abs(V) - .30 * L * U ** 2
    P = np.stack([x, y, z], -1).reshape(-1, 3); F = [(i * nv + j, (i + 1) * nv + j, (i + 1) * nv + j + 1, i * nv + j + 1) for i in range(nu - 1) for j in range(nv - 1)]
    nerv = np.exp(-(V / .10) ** 2) * .55 + .28 * np.exp(-((((U * 5.5 - np.abs(V) * .9) % 1) - .5) / .11) ** 2); c = FEU2 + (FEU - FEU2) * (.45 + .55 * rng.uniform()) ; C = c * (1 + .9 * nerv.reshape(-1, 1)); return P, F, C

def feuille(L, rng):
    """feuille composée : rachis arqué le long de x, folioles par paires et foliole terminale"""
    M = []; C = spline([(0, 0, 0), (L * .33, 0, L * .10), (L * .68, 0, -L * .02), (L * .95, 0, -L * .34)], 26); v, f = tube(C, np.linspace(.032, .012, 26) * min(1.3, L / 2.2), 7); M.append((v, f, TIGE * .8))
    def pose(P, a, i, s=0): R = np.array(Matrix.Rotation(a, 3, "Z") @ Matrix.Rotation(rng.uniform(-.35, .35) - s * .30, 3, "X")); return P @ R.T + C[i]
    for q, k in ((.34, .62), (.52, .30), (.62, .85), (.80, .34), (.86, .80)):
        for s in (-1, 1): P, F, c = foliole(L * .50 * k * rng.uniform(.9, 1.1), L * .165 * k, rng); M.append((pose(P, s * rng.uniform(.95, 1.25), int(q * 25), s), F, c))
    P, F, c = foliole(L * .46, L * .165, rng); M.append((pose(P, 0, 25), F, c)); return join(M)

def fruit(r, rng, mur):
    v, f = sphere(40, 26); th = np.arctan2(v[:, 1], v[:, 0]); q = v * [1, 1, .84] * (1 + .025 * np.cos(5 * th) * np.abs(v[:, 2]))[:, None]; q[:, 2] -= .16 * np.exp(-((v[:, 0] ** 2 + v[:, 1] ** 2) / .05)) * (v[:, 2] > 0); c = lin("#cf2a1a") * mur + lin("#8fae3c") * (1 - mur)
    M = [(q * r, f, c)]
    for i in range(5): a = i * 1.2566 + .3; t = np.linspace(0, 1, 6)[:, None]; C = np.array([0, 0, r * .74]) + t * r * .8 * np.array([np.cos(a), np.sin(a), 0]) + t ** 2 * np.array([0, 0, -r * .12]) + np.array([0, 0, .02 * r]); v2, f2 = tube(C, np.linspace(.11, .01, 6) * r, 6); M.append((v2, f2, TIGE * .7))
    return join(M)

def plante(h, seed, stade=1., fruits=True, bush=False, dens=1., tuteur=False, feu=1.):
    """h = hauteur (dm). Tige principale (ou plusieurs si buissonnant), une feuille composée par nœud, bouquets de fruits"""
    rng = np.random.default_rng(seed); M, FR = [], []; tiges = []
    if bush:
        for i in range(7): a = i * 2.4 + rng.uniform(-.2, .2); e = (0 if i == 0 else rng.uniform(.30, .62)) * h; H = h * (1 if i == 0 else rng.uniform(.62, .9)); tiges.append((spline([(0, 0, 0), (np.cos(a) * e * .45, np.sin(a) * e * .45, H * .4), (np.cos(a) * e, np.sin(a) * e, H * .86)], 60), H))
    else: s = np.linspace(0, 1, 6); P = np.stack([.10 * np.sin(s * 9 + seed) * s * min(1, h / 4), .08 * np.cos(s * 8 + seed) * s * min(1, h / 4), s * h * .93], -1); tiges.append((spline(P, 120), h))
    nn = 0
    for C, H in tiges:
        v, f = tube(C, np.linspace(.085, .035, len(C)) * (.55 + .45 * min(1, h / 8)), 10); M.append((v, f, TIGE)); n = max(3, int(round((H / .78) * dens))) if not bush else 7; ang = rng.uniform(0, 6)
        for i in range(1, n + 1):
            q = (i / n) ** .95; j = min(len(C) - 1, int(q * (len(C) - 1))); ang += 2.4; base = 3.0 if not bush else 2.3; L = base * min(1, .35 + h / 9) * (1 - .62 * smooth(.62, 1, q)) * (.62 + .38 * smooth(0, .3, q)) * rng.uniform(.88, 1.1)
            v, f, c = feuille(max(.35, L), rng); R = np.array(Matrix.Rotation(ang, 3, "Z") @ Matrix.Rotation(-.30 - .55 * smooth(.7, 1, q), 3, "Y")); M.append((v @ R.T + C[j], f, c * feu)); nn += 1
            if fruits and .16 < q < .82 and (i % 3 == 1 if not bush else i in (3, 5)):
                a = ang + 1.4; d = np.array([np.cos(a), np.sin(a), 0]); B = spline([C[j], C[j] + d * .45 + [0, 0, .08], C[j] + d * .75 + [0, 0, -.35], C[j] + d * .8 + [0, 0, -.85]], 20); v, f = tube(B, .028, 7); M.append((v, f, TIGE))
                for k in range(5 if not bush else 4): p = B[6 + k * 3] + np.array([rng.uniform(-.12, .12), rng.uniform(-.12, .12), -.24]) + d * (.16 if k % 2 else -.12); v, f, c = fruit(rng.uniform(.25, .32), rng, float(np.clip(1.25 - q - .12 * k + rng.uniform(-.1, .1), 0, 1) > .35)); FR.append((v + p, f, c))
    e = empty(); fe = pbr("feuille", rough=.48, sss=.12, sssr=(.1, .25, .03), sc=.08, vcol=True, spec=.4); obj("vert", *join(M)[:2], fe, join(M)[2], parent=e)
    if FR: v, f, c = join(FR); obj("fruits", v, f, pbr("fruit", rough=.18, sss=.15, sssr=(.4, .08, .03), sc=.08, coat=.5, vcol=True), c, parent=e)
    if tuteur: v, f = tube(np.array([(.16, .12, -.2), (.16, .12, h + 1.0)]), .075, 14); obj("tut", v, f, pbr("bois", tuple(lin("#b98d55")), .7, bump=(9, .5, .03)), parent=e); 
    return e

def pot(r=1.0, H=1.6, z=0):
    n = 64; pr = [(0, -H), (r * .74, -H), (r * .97, -.32), (r * 1.08, -.30), (r * 1.10, 0), (r * 1.0, .01), (r * .97, -.14), (0, -.14)]; V, F = [], []
    for a in np.arange(n) * 2 * np.pi / n: V += [(np.cos(a) * x, np.sin(a) * x, y + z) for x, y in pr]
    k = len(pr); F = [(i * k + j, ((i + 1) % n) * k + j, ((i + 1) % n) * k + j + 1, i * k + j + 1) for i in range(n) for j in range(k - 1)]; o = obj("pot", V, F, pbr("terre", tuple(lin("#b8623a")), .75, bump=(14, .3, .02)))
    v, f = sphere(60, 30); obj("terreau", v * [r * .97, r * .97, .14] + [0, 0, z - .14], f, pbr("terreau", tuple(lin("#3a271a")), .95, bump=(16, 1, .08))); return o

def lum(sc, h): cadre(sc, .25, (.80, .90, 1), .75, "AgX - Medium High Contrast"); area((-9, -10, h + 7), 4, 3600, (1, .95, .84), (0, 0, h * .45)); area((9, -8, h * .6), 6, 800, (.86, .94, 1), (0, 0, h * .4)); area((0, 9, h + 4), 5, 900, (1, 1, .9), (0, 0, h * .5))
def vue(H, w, zb): a = math.radians(14); c = (0, 0, zb + H / 2); return camera(max(H, w), (0, -40 * math.cos(a), c[2] + 40 * math.sin(a)), (math.pi / 2 - a, 0, 0))

if __name__ == "__main__":
    mode = sys.argv[1]; spp = int(sys.argv[2]) if len(sys.argv) > 3 else 32; out = pathlib.Path(sys.argv[-1]); out.mkdir(parents=True, exist_ok=True)
    # cadre commun des plants en pot : 8,4 × 19 dm (sol du pot à 1,9 dm du bas) → hauteur 15 dm = 1,50 m à l'échelle
    def seul(objet, nom, px=640): sc = reset(int(px * 8.4 / 19), px, spp, True); objet(); lum(sc, 8); vue(19, 8.4, -1.9); render(out / nom)
    if mode == "essai": seul(lambda: (plante(15, 4, dens=1.15), pot()), "tom-essai.png")
    if mode == "pousse":                                               # plante et pot séparés : l'app agrandit la plante entre deux stades
        seul(pot, "tom-pot.png")
        for i in range(8): p = (i + 1) / 8; seul(lambda: plante(15 * p, 4, fruits=p > .55, dens=1.15), f"tom-s{i}.png"); seul(lambda: plante(7 * p, 9, fruits=False, dens=.9, feu=.8), f"tom-o{i}.png")
    if mode == "ports":
        for nom, h, s, k in (("grand", 17, 4, dict(tuteur=True, dens=1.2)), ("buis", 6.6, 21, dict(bush=True))): sc = reset(440 if nom == "grand" else 560, 1000 if nom == "grand" else 480, spp, True); plante(h, s, **k); lum(sc, h * .7); vue(19.4 if nom == "grand" else 8.0, 0 if nom == "grand" else 9.33, -.4); render(out / f"tom-{nom}.png")
