#!/usr/bin/env python3
"""Foraminifères en 3D (loges = sphères et ellipsoïdes assemblés) : un maillage .npz par individu.
Trois groupes : gbg globigérinidés, glt globotruncanidés, het hétérohélicidés. Usage : modeles.py DOSSIER"""
import sys, pathlib
import numpy as np
from skimage.measure import marching_cubes
from scipy.ndimage import gaussian_filter

def smin(a, b, k):
    h = np.clip(.5 + .5 * (b - a) / k, 0, 1)
    return b * (1 - h) + a * h - k * h * (1 - h)

def grid(lo, hi, n):
    s = max(h - l for l, h in zip(lo, hi)) / n
    ax = [np.arange(l, h + s, s, dtype=np.float32) for l, h in zip(lo, hi)]
    return np.meshgrid(*ax, indexing="ij"), s

def noise(shape, rng, sig):
    g = gaussian_filter(rng.standard_normal(shape).astype(np.float32), sig)
    return g / (g.std() + 1e-9)

def mesh(f, lo, s, name, out, rad):
    v, t, _, _ = marching_cubes(f, 0)
    v = v * s + np.array(lo); c = (v.max(0) + v.min(0)) / 2; v -= c
    r = np.abs(v).max(); v /= r        # plus grande demi-dimension = 1
    np.savez_compressed(out / f"{name}.npz", v=v.astype(np.float32), f=t[:, ::-1].astype(np.int32))
    print(name, len(v), "sommets")

def chambres_gbg(n, per, g, tro, rng):
    C = []; r = 1.0
    for i in range(n):
        a = i * 2 * np.pi / per + rng.normal(0, .05); R = r * (1.02 if i > 2 else .75)
        C.append([np.cos(a) * R, np.sin(a) * R, -tro * r, r * rng.uniform(.96, 1.04)]); r *= g
    C = np.array(C); C[:, 2] -= C[-1, 2]
    return C / C[-1, 3]

def gbg(name, out, seed, n=11, per=4.3, g=1.2, tro=.62, N=300):
    """Loges rondes en spirale irrégulière, ouverture (foramen) du côté de l'ombilic."""
    rng = np.random.default_rng(seed); C = chambres_gbg(n, per, g, tro, rng)
    lo = (C[:, :3] - C[:, 3:]).min(0) - .15; hi = (C[:, :3] + C[:, 3:]).max(0) + .15
    (X, Y, Z), s = grid(lo, hi, N); f = None; ins = None
    for x, y, z, r in C:
        d = np.sqrt((X - x) ** 2 + (Y - y) ** 2 + ((Z - z) * 1.05) ** 2) - r
        f = d if f is None else smin(f, d, .05)
        i = d + .1; ins = i if ins is None else np.minimum(ins, i)
    x, y, z, r = C[-1]; u = np.array([-x, -y, 0.]); u /= np.linalg.norm(u) + 1e-9
    p = np.array([x, y, z]) + u * r * .74 + np.array([0, 0, -r * .60])      # foramen : arc à la base de la dernière loge
    tn = np.array([-u[1], u[0], 0.]); dx, dy, dz = X - p[0], Y - p[1], Z - p[2]
    a = dx * tn[0] + dy * tn[1]; b = dx * u[0] + dy * u[1]
    ap = (np.sqrt((a / (r * .56)) ** 2 + (b / (r * .30)) ** 2 + (dz / (r * .34)) ** 2) - 1) * r * .3
    f = f + .010 * noise(f.shape, rng, 6) + .005 * noise(f.shape, rng, 2)
    f = np.maximum(f, -ins); f = -smin(-f, ap + .004 * noise(f.shape, rng, 5), .02)
    mesh(f, lo, s, name, out, 1)

def het(name, out, seed, n=13, g=1.17, flat=.82, N=330):
    """Deux rangées de loges qui grossissent de la pointe (apex) vers la base : cône d'angle < 90°."""
    rng = np.random.default_rng(seed); C = []; r = 1.0; y = 0.0
    for i in range(n):
        sd = 1 if i % 2 else -1; C.append([sd * r * .66 * min(1, i / 2), y, 0, r]); y += r * .80; r *= g
    C = np.array(C); C /= C[-1, 3]
    lo = (C[:, :3] - C[:, 3:]).min(0) - .12; hi = (C[:, :3] + C[:, 3:]).max(0) + .12
    (X, Y, Z), s = grid(lo, hi, N); f = None; ins = None
    for k, (x, y, z, r) in enumerate(C):
        d = np.sqrt((X - x) ** 2 + ((Y - y) * 1.16) ** 2 + ((Z - z) / flat) ** 2) - r
        f = d if f is None else smin(f, d, .045)
        i = d + .1; ins = i if ins is None else np.minimum(ins, i)
    x, y, z, r = C[-1]                                                       # foramen : arc à la base de la dernière loge
    ap = (np.sqrt(((X - x * .25) / (r * .34)) ** 2 + ((Y - (y - r * .62)) / (r * .22)) ** 2 + ((Z - r * flat * .72) / (r * .5)) ** 2) - 1) * r * .25
    cost = np.sin(X * 46 + 2.2 * noise(f.shape, rng, 14)) * .008              # fines côtes longitudinales
    f = f + cost + .008 * noise(f.shape, rng, 6) + .004 * noise(f.shape, rng, 2)
    f = np.maximum(f, -ins); f = -smin(-f, ap + .004 * noise(f.shape, rng, 5), .02)
    mesh(f, lo, s, name, out, 1)

def glt(name, out, seed, n=19, per=6.4, g=1.072, N=420):
    """Disque : loges anguleuses en spirale, sutures en relief et double carène perlée ; ombilic en creux de l'autre côté."""
    rng = np.random.default_rng(seed); C = []; r = 1.0
    for i in range(n):
        a = -i * 2 * np.pi / per; R = r * min(1.42, .35 + .22 * i); C.append([np.cos(a) * R, np.sin(a) * R, r, a]); r *= g
    C = np.array(C); C[:, :3] /= C[-1, 2]
    ext = (np.abs(C[:, :2]) + C[:, 2:3]).max() + .16; lo = np.array([-ext, -ext, -.85]); hi = np.array([ext, ext, .75])
    (X, Y, Z), s = grid(lo, hi, N); x2, y2 = X[:, :, 0], Y[:, :, 0]
    def cham(x, y, r, a):                                                     # loge en pétale : allongée dans le sens de la spirale
        u = (x2 - x) * np.cos(a) + (y2 - y) * np.sin(a); v = -(x2 - x) * np.sin(a) + (y2 - y) * np.cos(a)
        return (((np.abs(u) / .92) ** 2.5 + (np.abs(v + .10 * u * u / r) / 1.16) ** 2.5) ** .4) - r
    D = np.stack([cham(*c) for c in C])
    out2 = D[0].copy()
    for d in D[1:]: out2 = smin(out2, d, .10)
    ins = D < 0
    own = np.where(ins.any(0), ins.argmax(0), -1)                              # face spirale : les loges anciennes restent visibles
    last = np.where(ins.any(0), len(C) - 1 - ins[::-1].argmax(0), -1)
    from scipy.ndimage import distance_transform_edt as edt
    def edge(o):                                                              # distance à la frontière entre deux loges
        e = np.zeros_like(o, bool); e[1:] |= o[1:] != o[:-1]; e[:, 1:] |= o[:, 1:] != o[:, :-1]; return gaussian_filter(edt(~e) * s, 1.2)
    et, eb = edge(own), edge(last); bead = 1 + .30 * noise(x2.shape, rng, 3)
    rr = np.sqrt(x2 ** 2 + y2 ** 2) / ext; sm = lambda t: np.clip(t, 0, 1) ** 2 * (3 - 2 * np.clip(t, 0, 1))
    rim = sm(-out2 / .30); ridge = lambda e, w: np.exp(-(e / w) ** 2)
    top = .13 + .06 * rim + .16 * np.clip(1 - rr * 1.15, 0, 1) + .07 * sm(et / .24) + .085 * ridge(et, .042) * bead
    bot = -(.13 + .30 * rim + .16 * np.sqrt(np.clip(eb / .42, 0, 1)) - .05 * ridge(eb, .05))
    q = np.sqrt((x2 - .02) ** 2 + (y2 + .02) ** 2) / .58; bot = bot + .50 * np.exp(-q ** 4) * (1 + .08 * noise(x2.shape, rng, 8))
    bot = np.minimum(bot, top - .16)                                           # paroi jamais percée au centre
    f = np.maximum(np.maximum(Z - top[:, :, None], bot[:, :, None] - Z), out2[:, :, None])
    k2 = np.abs(out2 + .01)[:, :, None]; bd = (1 + .22 * noise(x2.shape, rng, 3.4))[:, :, None]
    for z0 in (.115, -.115): f = smin(f, np.sqrt(k2 ** 2 + (Z - z0) ** 2) - .058 * bd, .025)
    f = f + .007 * noise(f.shape, rng, 6) + .004 * noise(f.shape, rng, 2)
    mesh(f, lo, s, name, out, 1)

if __name__ == "__main__":
    out = pathlib.Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
    G = sys.argv[2:] or ["gbg", "het", "glt"]
    if "gbg" in G: gbg("gbg1", out, 1); gbg("gbg2", out, 2, n=12, per=3.9, g=1.22, tro=.5); gbg("gbg3", out, 3, n=10, per=4.8, g=1.17, tro=.8)
    if "het" in G: het("het1", out, 4); het("het2", out, 5, n=11, g=1.2, flat=.78); het("het3", out, 6, n=15, g=1.14, flat=.86)
    if "glt" in G: glt("glt1", out, 7); glt("glt2", out, 8, n=17, per=5.7, g=1.085); glt("glt3", out, 9, n=21, per=7.2, g=1.06)
