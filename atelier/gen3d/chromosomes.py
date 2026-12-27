"""Chromosomes en 3D : une fibre enroulée autour d'un axe, un resserrement (centromère), des bandes sombres.
chromosomes.py SORTIE [noms…] → ch-NOM.png détouré au ras du chromosome (vertical). Longueur du plus grand = 1."""
from outils3d import *
BLEU, ORANGE, VIOLET, GRIS, ROSE = "#2f7fb8", "#e08a2c", "#7d5fc2", "#4d7182", "#b8487c"
# nom : (longueur, demi-largeur, centromère, bandes, courbure, couleur, hauteur en pixels)
DR = {"X": (.72, .068, .10, [.35, .55, .8], .02), "Y": (.50, .068, .30, [.6], .03), "2": (.86, .068, .5, [.12, .3, .7], .015), "3": (1, .068, .5, [.2, .62, .72, .88], -.02), "4": (.20, .062, .5, [], 0)}
GROS = {"X": (.80, .082, .12, [.4, .56, .78], .012), "2": (.92, .084, .5, [.12, .32, .74], .010), "3": (1.02, .084, .5, [.18, .62, .74, .9], -.012), "4": (.52, .098, .5, [.2], .004)}
C = {f"v{k}": (*v, VIOLET, 330) for k, v in DR.items()}
for k, v in GROS.items(): C[f"b{k}"] = (*v, BLEU, 900 if k == "2" else 460); C[f"o{k}"] = (*v, ORANGE, 900 if k == "2" else 460)
# caryotypes : longueurs relatives et position du centromère de l'espèce humaine ; bandes simplifiées
HL = [249, 243, 198, 191, 181, 171, 159, 146, 141, 135, 135, 133, 115, 107, 102, 90, 81, 78, 59, 63, 48, 51]; HC = [.5, .39, .46, .27, .27, .36, .38, .32, .35, .30, .40, .27, .17, .17, .19, .41, .30, .23, .45, .44, .28, .30]
R0 = np.random.default_rng(11)
for i, (l, c) in enumerate(zip(HL, HC)):
    n = max(1, round(l / 36)); C[f"h{i + 1}"] = (.30 + .70 * l / 249, .062, c, sorted(np.clip((np.arange(n) + .5) / n + R0.uniform(-.28, .28, n) / n, .05, .95)), R0.uniform(-.025, .025), GRIS, 210)
C["hX"] = (.74, .062, .39, [.2, .62, .8], .01, ROSE, 210); C["hY"] = (.44, .062, .22, [.75], -.01, ROSE, 210)
for i, (l, c) in enumerate([(.62, .5), (.56, .36), (.5, .44), (.44, .3)]): C[f"t{i + 1}"] = (l, .070, c, [c - .13, c + .13], .012 * (-1) ** i, "#5b7d4c", 210)

def chromosome(L, r, c, bandes, courb, coul, rng):
    y0 = L / 2; base = lin(coul); somb = base * .20; prof = lambda t: r * (1 - .40 * np.exp(-((t - c) * L / .040) ** 2)) * np.sqrt(np.clip(1 - np.clip(1 - np.minimum(t, 1 - t) * L / (r * .95), 0, 1) ** 2, 0, 1))
    ax = lambda t: np.stack([courb * np.sin(np.pi * t) + .3 * courb * np.sin(np.pi * 3 * t), y0 - L * t, 0 * t], -1)
    def teinte(t): b = sum(smooth(.034, .018, np.abs(t - q) * L) for q in bandes) if len(bandes) else 0 * t; b = np.clip(b, 0, 1)[:, None]; return base * (1 - b) + somb * b
    M = []; k = 40; t = np.linspace(.001, .999, max(40, int(200 * L))); P = ax(t); V = []; w = np.arange(k) * 2 * np.pi / k       # cœur
    for p, q in zip(P, prof(t) * .90): V.append(p + np.stack([np.cos(w) * q, 0 * w, np.sin(w) * q], -1))
    F = [(i * k + j, (i + 1) * k + j, (i + 1) * k + (j + 1) % k, i * k + (j + 1) % k) for i in range(len(t) - 1) for j in range(k)]; M.append((np.vstack(V), F, np.repeat(teinte(t) * .55, k, 0)))
    def bruit(n, pas, amp): m = np.arange(0, n + 2 * pas, pas); return amp * np.interp(np.arange(n), m, rng.normal(0, 1, len(m)))
    pas, N = .0205, 44; grum = rng.normal(0, 1, (int(L * 46) + 3, 9))                                                            # relief : petites boucles et grumeaux
    def relief(t, a):
        u = t * L * 46; i = np.clip(u.astype(int), 0, len(grum) - 2); fu = smooth(0, 1, u - i); x = (a / (2 * np.pi) * 9) % 9; j = x.astype(int) % 9; fx = smooth(0, 1, x - np.floor(x)); g = lambda I, J: grum[I, J % 9]
        return (g(i, j) * (1 - fu) + g(i + 1, j) * fu) * (1 - fx) + (g(i, j + 1) * (1 - fu) + g(i + 1, j + 1) * fu) * fx
    for ph, ep in ((0, .0078), (np.pi * 2 / 3, .0072), (np.pi * 4 / 3, .0078)):                                                   # trois tours voisins de la même fibre
        n = int(L / pas) * N; t = np.linspace(.004, .996, n); a = 2 * np.pi * t * L / pas + ph; g = relief(t, a)
        q = np.maximum(prof(t) - ep * .5, .003) * (1 + .085 * g + bruit(n, 5, .035)); C3 = ax(t) + np.stack([np.cos(a) * q, bruit(n, 6, .0042) + .0035 * np.sin(3 * a), np.sin(a) * q], -1); cg = teinte(t) * (1 + .10 * g)[:, None]
        v, f = tube(C3, ep * (1 + bruit(n, 4, .10)), 7); M.append((v, f, np.vstack([np.repeat(np.clip(cg, 0, 1), 7, 0), teinte(t[[0, -1]])])))
    return join(M)

if __name__ == "__main__":
    out = pathlib.Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True); noms = sys.argv[2:] or list(C)
    from PIL import Image
    for nom in noms:
        L, r, c, b, cb, col, px = C[nom]; k = px / L; m = .03; w, h = int((2 * r + abs(cb) * 2.4 + 2 * m) * k), int((L + 2 * m) * k)
        sc = reset(w, h, 40 if px > 500 else 28, True); cadre(sc, .3, force=.38); v, f, cc = chromosome(L, r, c, b, cb, col, np.random.default_rng(abs(hash(nom[1:])) % 999 if 0 else sum(map(ord, nom[1:]))))
        obj("ch", v, f, pbr("ch", rough=.42, sss=.12, sssr=(.2, .2, .2), sc=.02, coat=.12, vcol=True), cc)
        area((-2.6, 1.4, 2.6), 1.2, 120, (1, .97, .92)); area((3, .4, 2), 1.5, 26, (.85, .92, 1)); area((0, -3, 1.5), 1.5, 16); camera(max(w, h) / k, (0, 0, 5)); p = out / f"ch-{nom}.png"; render(p)
        im = Image.open(p); a = im.getchannel("A").point(lambda x: 255 if x > 100 else 0).getbbox(); im.crop(a).save(p)
