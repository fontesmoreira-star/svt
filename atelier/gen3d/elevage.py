"""Élevage de mouches de la base (5e, cycle de vie de la mouche) : mouche de type domestique, œufs, asticot, pupe,
   terrarium, bocaux de Redi, oursins. Unité : mm environ. elevage.py DOSSIER IMAGE [IMAGE…]   (RES=40 : essai rapide)
   Images : voir le dictionnaire IMG, en bas. Rangement dans mch_img.js : ranger.py"""
import json
import mouche as M
from outils3d import *
from bpy_extras.object_utils import world_to_camera_view
OUTD = None

# ---------------------------------------------------------------- outils
def bruit(P, ech, seed, oct=4):
    """bruit lisse (somme de cosinus de directions tirées au sort), environ -1..1"""
    r = np.random.default_rng(seed); s = np.zeros(len(P)); a = 1; tot = 0
    for _ in range(oct):
        for _ in range(5): d = r.standard_normal(P.shape[1]); d *= ech / np.linalg.norm(d); s += a * np.cos(P @ d + r.uniform(0, 6.28))
        tot += a * 2.2; a *= .55; ech *= 2.1
    return s / tot
def grille(nx, ny, x0, x1, y0, y1):
    X, Y = np.meshgrid(np.linspace(x0, x1, nx), np.linspace(y0, y1, ny)); f = [(j * nx + i, j * nx + i + 1, (j + 1) * nx + i + 1, (j + 1) * nx + i) for j in range(ny - 1) for i in range(nx - 1)]
    return X.ravel(), Y.ravel(), f
def rot(rng): q = rng.standard_normal(4); q /= np.linalg.norm(q); return np.array(__import__("mathutils").Quaternion(q).to_matrix())
def pose(o, loc=(0, 0, 0), rz=0, s=1, rx=0, ry=0): o.matrix_world = Matrix.Translation(loc) @ Matrix.Rotation(math.radians(rz), 4, "Z") @ Matrix.Rotation(math.radians(ry), 4, "Y") @ Matrix.Rotation(math.radians(rx), 4, "X") @ Matrix.Scale(s, 4); return o
def tour(P, k=72):
    """surface de révolution du profil P = [(r, z)…]"""
    w = np.arange(k) * 2 * np.pi / k; P = np.asarray(P, float); V = np.vstack([np.c_[np.cos(w) * r, np.sin(w) * r, np.full(k, z)] for r, z in P]); n = len(P)
    return V, [(i * k + j, i * k + (j + 1) % k, (i + 1) * k + (j + 1) % k, (i + 1) * k + j) for i in range(n - 1) for j in range(k)]
def verre(name, teinte=(.95, .985, .98), f0=.03):
    """verre simple, sans réfraction : transparent + reflet ; reste transparent dans l'image détourée"""
    def b(nt, p):
        N, L = nt.nodes, nt.links; tr = N.new("ShaderNodeBsdfTransparent"); tr.inputs[0].default_value = (*teinte, 1); gl = N.new("ShaderNodeBsdfGlossy"); gl.inputs["Roughness"].default_value = .06; gl.inputs[0].default_value = (1, 1, 1, 1)
        lw = N.new("ShaderNodeLayerWeight"); lw.inputs[0].default_value = .22; ma = N.new("ShaderNodeMath"); ma.operation = "MULTIPLY_ADD"; ma.inputs[1].default_value = .62; ma.inputs[2].default_value = f0; L.new(lw.outputs["Fresnel"], ma.inputs[0]); mx = N.new("ShaderNodeMixShader"); L.new(ma.outputs[0], mx.inputs[0]); L.new(tr.outputs[0], mx.inputs[1]); L.new(gl.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], N["Material Output"].inputs[0])
    return mat(name, b)
def treillis(name, ech, plein=.16, col=(.75, .78, .78), rough=.5, voile=0):
    """toile ou grillage : fils opaques sur fond transparent (coordonnées UV absentes : on utilise l'objet, plan xz ou xy)"""
    def b(nt, p):
        N, L = nt.nodes, nt.links; tc = N.new("ShaderNodeTexCoord"); sp = N.new("ShaderNodeSeparateXYZ"); L.new(tc.outputs["Object"], sp.inputs[0]); outs = []
        for a in name.split("-")[1]:
            m = N.new("ShaderNodeMath"); m.operation = "MULTIPLY"; m.inputs[1].default_value = ech; L.new(sp.outputs[a.upper()], m.inputs[0]); fr = N.new("ShaderNodeMath"); fr.operation = "FRACT"; L.new(m.outputs[0], fr.inputs[0]); c = N.new("ShaderNodeMath"); c.operation = "LESS_THAN"; c.inputs[1].default_value = plein; L.new(fr.outputs[0], c.inputs[0]); outs.append(c)
        mx = N.new("ShaderNodeMath"); mx.operation = "MAXIMUM"; L.new(outs[0].outputs[0], mx.inputs[0]); L.new(outs[1].outputs[0], mx.inputs[1]); mi = N.new("ShaderNodeMath"); mi.operation = "MAXIMUM"; mi.inputs[1].default_value = voile; L.new(mx.outputs[0], mi.inputs[0]); mx = mi; p.inputs["Base Color"].default_value = (*col, 1); p.inputs["Roughness"].default_value = rough; tr = N.new("ShaderNodeBsdfTransparent"); ms = N.new("ShaderNodeMixShader"); L.new(mx.outputs[0], ms.inputs[0]); L.new(tr.outputs[0], ms.inputs[1]); L.new(p.outputs[0], ms.inputs[2]); L.new(ms.outputs[0], N["Material Output"].inputs[0])
    return mat(name, b)

# ---------------------------------------------------------------- la mouche domestique
def domestique(ang=30, seed=3, vol=0, parent=None):
    rng = np.random.default_rng(seed); e = empty(); GR, NO = lin("#75776f"), lin("#121417")
    L, ab = M.corps(rng); V = ab[0]; dos = smooth(-.1, .5, V[:, 2] / .45)[:, None]
    # abdomen jaunâtre, bande sombre au milieu et reflets en damier
    mid = np.exp(-(V[:, 0] / .10) ** 2)[:, None]; dam = (.5 + .5 * np.sin(V[:, 1] * 14.3 + 1) * np.sign(np.sin(V[:, 0] * 9)))[:, None]; fin = smooth(-1.2, -1.62, V[:, 1])[:, None]
    base = lin("#a08a52") * (1 - .55 * dam * dos) + lin("#4c4c48") * .55 * dam * dos; c = base * (1 - np.clip(mid * dos * .9 + fin * .5, 0, 1)) + NO * np.clip(mid * dos * .9 + fin * .5, 0, 1); L[0] = (V, L[0][1], c)
    T, f, _ = L[1]; GR = GR * (.62 + .38 * smooth(-.25, .2, T[:, 2]))[:, None] * (1 + .18 * bruit(T, 9, 4))[:, None]; st = sum(np.exp(-((T[:, 0] - x) / .038) ** 2) for x in (-.27, -.095, .095, .27)) * smooth(.0, .22, T[:, 2]); L[1] = (T, f, (GR * (1 - np.clip(st, 0, 1))[:, None] + NO * np.clip(st, 0, 1)[:, None]))
    L[2] = (L[2][0], L[2][1], lin("#5f615b")); L[3] = (L[3][0], L[3][1], NO * 2)
    H, f, _ = L[4]; L[4] = (H, f, lin("#c4c1b4") * (1 - .85 * np.exp(-(H[:, 0] / .075) ** 2))[:, None]); L[5] = (L[5][0], L[5][1], lin("#d6d2c4"))
    for i in range(6, len(L)): L[i] = (L[i][0], L[i][1], NO * 2.2 if i < 10 else lin("#3b3530") if i < 12 else lin("#e5d9ae") if i > 14 else NO)
    P, H = M.pattes(rng); P = [(v, f, NO * 1.8) for v, f, _ in P]; H += M.soies(ab, rng)
    if vol:                                             # pattes repliées en vol : on les remonte sous le corps
        def rep(v): v = np.array(v); k = .52; v[:, 0] *= k; v[:, 2] = v[:, 2] * .8 - .10 - .12 * np.abs(v[:, 0]); return v
        P = [(rep(v), f, c) for v, f, c in P]; H = [h for h in H if np.abs(h[0][:, 0]).max() < .62 or h[0][:, 2].min() > .1]
    chit = pbr("cuticule", rough=.42, sss=.06, sssr=(.12, .1, .08), sc=.1, coat=.18, vcol=True, bump=(30, .14, .01)); soie = pbr("soieN", tuple(lin("#0d0d0f")), .35, spec=.6); oeil = pbr("oeilD", tuple(lin("#8c1a10")), .25, sss=.2, sssr=(.2, .02, .01), sc=.05, coat=.5)
    def b(nt, p):
        N, Lk = nt.nodes, nt.links; tr = N.new("ShaderNodeBsdfTransparent"); tr.inputs[0].default_value = (.86, .87, .86, 1); gl = N.new("ShaderNodeBsdfPrincipled"); I = gl.inputs; I["Base Color"].default_value = (.60, .62, .62, 1); I["Roughness"].default_value = .24; I["Specular IOR Level"].default_value = 1; I["Thin Film Thickness"].default_value = 400; I["Thin Film IOR"].default_value = 1.7; I["Coat Weight"].default_value = .5
        lw = N.new("ShaderNodeLayerWeight"); lw.inputs[0].default_value = .35; ma = N.new("ShaderNodeMath"); ma.operation = "MULTIPLY_ADD"; ma.inputs[1].default_value = .40; ma.inputs[2].default_value = .30; Lk.new(lw.outputs["Fresnel"], ma.inputs[0]); mx = N.new("ShaderNodeMixShader"); Lk.new(ma.outputs[0], mx.inputs[0]); Lk.new(tr.outputs[0], mx.inputs[1]); Lk.new(gl.outputs[0], mx.inputs[2]); Lk.new(mx.outputs[0], N["Material Output"].inputs[0])
    mem = mat("membraneD", b); vein = pbr("nervureD", tuple(lin("#4d4032")), .4)
    v, f, c = join(L + P); obj("corps", v, f, chit, c, parent=e); obj("soies", *join(H), soie, parent=e); v, f = M.yeux(); obj("yeux", v, f, oeil, parent=e)
    for s in (-1, 1):
        avant = set(bpy.data.objects); M.aile(s, True, 82 if vol else ang, rng, e, mem, vein)
        if vol:
            for o in set(bpy.data.objects) - avant: p0 = Matrix.Translation((s * .33, -.02, .26)); o.matrix_local = p0 @ Matrix.Rotation(math.radians(-s * vol), 4, "Y") @ p0.inverted() @ o.matrix_local
    if parent: e.parent = parent
    return e
SOL = -.66                                             # hauteur du sol sous les pattes de la mouche

# ---------------------------------------------------------------- œufs, asticot, pupe
def oeuf(L=1.0, r=.165):
    n, k = 40, 24; t = np.linspace(0, 1, n); w = np.arange(k) * 2 * np.pi / k; R = r * np.power(np.clip(np.sin(np.pi * (t * .985 + .0075)), 0, 1), .55) * (1.05 - .22 * t); V = []
    for i in range(n): rr = R[i] * (1 + .10 * np.exp(-((np.abs(w - np.pi / 2) - .42) / .16) ** 2)); V.append(np.c_[np.full(k, (t[i] - .5) * L), np.cos(w) * rr, np.sin(w) * rr + .10 * L * ((t[i] - .5) * 2) ** 2])
    return np.vstack(V), [(i * k + j, i * k + (j + 1) % k, (i + 1) * k + (j + 1) % k, (i + 1) * k + j) for i in range(n - 1) for j in range(k)]
def matOeuf(): return pbr("oeuf", rough=.42, sss=.25, sssr=(.35, .28, .18), sc=.12, coat=.2, vcol=True, bump=(60, .10, .004))
def ponte(n, seed=1, L=1.0, etal=1.5, parent=None):
    """tas d'œufs : couches imbriquées, à peu près parallèles"""
    rng = np.random.default_rng(seed); v0, f0 = oeuf(L); out = []; pl = []
    for i in range(n):
        for _ in range(60):
            a, d = rng.uniform(0, 6.28), etal * np.sqrt(rng.uniform(0, 1)); x, y = np.cos(a) * d * 1.15, np.sin(a) * d * .72
            h = sum(.27 * L for (u, w, q) in pl if abs(u - x) < .55 * L and abs(w - y) < .24 * L)
            if h < .9 * L * (1 - d / etal * .75) + .02: break
        pl.append((x, y, h)); R = np.array(Euler((rng.normal(0, .5), rng.normal(0, .16) - (0 if h else 0), rng.normal(.25, .38))).to_matrix()); c = lin("#efdcb0") * rng.uniform(.93, 1.03); out.append((v0 @ R.T + [x, y, h + .17 * L], f0, c))
    v, f, c = join(out); return obj("oeufs", v, f, matOeuf(), c, parent=parent)
def larve(b1=0, b2=0, ext=1.0, parent=None, up=0, tete=0):
    """asticot : pointe (tête, crochets noirs) vers -x, bout large et ses deux stigmates vers +x ; b1, b2 : courbures"""
    n, k = 240, 40; t = np.linspace(0, 1, n); Lg = 8.6 * ext; x = (t - .5) * Lg; y = b1 * np.sin(np.pi * t) + b2 * np.sin(2 * np.pi * t); z0 = up * np.sin(np.pi * t) ** 2 + tete * np.clip(.25 - t, 0, 1) ** 2 * 16
    R = np.interp(t, [0, .015, .05, .12, .25, .45, .7, .88, .955, .985, 1], [.02, .15, .24, .40, .66, .88, 1.0, .98, .86, .62, .02]) / np.sqrt(ext); s = t * 11.2; fr = s % 1; pli = np.exp(-((fr - .5) / .10) ** 2) * (t < .95); R = R * (1 + .035 * np.sin(np.pi * fr) - .02) * (1 - .075 * np.exp(-(np.minimum(fr, 1 - fr) / .085) ** 2) * (t > .03) * (t < .96))
    C = np.c_[x, y, z0 + R.clip(.0) * .93]; T = np.gradient(C, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; w = np.arange(k) * 2 * np.pi / k; V, Cc = [], []
    A, B = lin("#f3dfae"), lin("#cda668")
    for i in range(n):
        N = np.cross([0, 0, 1], T[i]); N /= np.linalg.norm(N); U = np.cross(T[i], N); V.append(C[i] + R[i] * (np.cos(w)[:, None] * N + np.sin(w)[:, None] * U * .93)); m = np.clip(.55 * np.exp(-(np.minimum(fr[i], 1 - fr[i]) / .06) ** 2) + .25 * smooth(.2, -.8, np.sin(w)), 0, 1)[:, None]; g = (.30 * np.exp(-((np.sin(w) - .15) / .35) ** 2) * smooth(.12, .3, t[i]) * (1 - smooth(.72, .9, t[i])) * (.7 + .3 * np.sin(t[i] * 40)))[:, None]; Cc.append((A * (1 - m) + B * m) * (1 - g) + lin("#9a7a4c") * g)
    V, Cc = np.vstack(V), np.vstack(Cc); f = [(i * k + j, i * k + (j + 1) % k, (i + 1) * k + (j + 1) % k, (i + 1) * k + j) for i in range(n - 1) for j in range(k)]
    o = obj("larve", V, f, pbr("larve", rough=.30, sss=.65, sssr=(.5, .32, .18), sc=.5, coat=.55, vcol=True, bump=(9, .10, .02)), Cc, parent=parent); noir = pbr("crochets", tuple(lin("#120d0a")), .25, coat=.5); brun = pbr("stig", tuple(lin("#7a4a22")), .4); D = []
    for s2 in (-1, 1): D.append(tube(spline([C[8] + [0, s2 * .06, -.02], C[0] + [-.12, s2 * .08, .02], C[0] + [-.26, s2 * .07, -.12]], 10), np.linspace(.055, .015, 10), 8))
    obj("cro", *join(D), noir, parent=o); v, ff = sphere(24, 16); r = R[int(n * .95)]; e = C[-1] - T[-1] * .02
    N = np.cross([0, 0, 1], T[-1]); obj("sti", *join([(v * [.05, .15, .15] + e + N * s2 * .24 + [-.03, 0, .10], ff) for s2 in (-1, 1)]), brun, parent=o); return o
def pupe(col="#8a3f17", vide=False, parent=None):
    """puparium : tonnelet strié, axe x ; vide : le couvercle a sauté"""
    n, k = 170, 64; t = np.linspace(0, 1, n); x = (t - .5) * 5.4; R = 1.16 * np.power(np.clip(np.sin(np.pi * (t * .97 + .015)), 0, 1), .56) * (1 + .05 * (t - .5)); fr = (t * 10.5) % 1; d = np.minimum(fr, 1 - fr); R = R * (1 - .045 * np.exp(-(d / .07) ** 2)); w = np.arange(k) * 2 * np.pi / k; a, b = lin(col), lin(col) * .32; V, C = [], []
    for i in range(n): st = .10 * (np.sin(w * 1 + t[i] * 160) > .3); m = np.clip(.75 * np.exp(-(d[i] / .06) ** 2) + st + .8 * smooth(.95, 1, t[i]) + .6 * smooth(.05, 0, t[i]), 0, 1); m = np.broadcast_to(m, (k,))[:, None]; V.append(np.c_[np.full(k, x[i]), np.cos(w) * R[i], np.sin(w) * R[i] * .94 + 1.08]); C.append(a * (1 - m) + b * m)
    cut = int(n * .17) if vide else 0; V, C = np.vstack(V[cut:]), np.vstack(C[cut:]); nn = n - cut; F = [(i * k + j, i * k + (j + 1) % k, (i + 1) * k + (j + 1) % k, (i + 1) * k + j) for i in range(nn - 1) for j in range(k)]
    mt = pbr("pupe" + ("v" if vide else ""), rough=.36, sss=.18, sssr=(.4, .15, .05), sc=.2, coat=.45, vcol=True, bump=(16, .22, .02)); o = obj("pupe", V, F, mt, C, parent=parent)
    if vide:
        s = o.modifiers.new("s", "SOLIDIFY"); s.thickness = .07; m2 = n - nn; v2 = []; R2 = R[:cut]; P = np.vstack([np.c_[np.full(k, x[i]), np.cos(w) * R2[i], np.sin(w) * R2[i] * .94] for i in range(cut)]); F2 = [(i * k + j, i * k + (j + 1) % k, (i + 1) * k + (j + 1) % k, (i + 1) * k + j) for i in range(cut - 1) for j in range(k)]
        c = obj("capot", P, F2, mt, np.broadcast_to(lin(col) * .9, P.shape), parent=o); c.modifiers.new("s", "SOLIDIFY").thickness = .06; c.matrix_local = Matrix.Translation((-.9, -2.3, .55)) @ Matrix.Rotation(math.radians(70), 4, "Z") @ Matrix.Rotation(math.radians(-60), 4, "Y")
    else:
        for s2 in (-1, 1): v, f = sphere(20, 14); obj("st", v * [.10, .13, .13] + [2.62, s2 * .22, 1.2], f, pbr("stp", tuple(lin("#2a1208")), .4), parent=o)
    return o

# ---------------------------------------------------------------- décors : bouillie, copeaux
def bouillie(x0, x1, y0, y1, n=260, seed=5, h=.35, ech=1.1, nf=2600, tf=(.10, .30), masque=None, z=0):
    """nourriture humide : pâte brune bosselée et éclats de son"""
    rng = np.random.default_rng(seed); X, Y, f = grille(n, int(n * (y1 - y0) / (x1 - x0)), x0, x1, y0, y1); P = np.c_[X, Y]; b = bruit(P, ech, seed, 5); m = np.ones(len(X)) if masque is None else masque(X, Y); Z = z + (h * b) * np.minimum(1, m * 3) + (m - 1) * .0
    if masque is not None: Z = z + (h * b + h * .6) * smooth(0, .35, m); f = [q for q in f if min(m[a] for a in q) > 0]
    t = smooth(-.7, .8, bruit(P, ech * 3, seed + 1, 3))[:, None]; c = lin("#6a4420") * (1 - t) + lin("#b98a4c") * t; obj("pate", np.c_[X, Y, Z], f, pbr("pate", rough=.34, sss=.22, sssr=(.3, .15, .06), sc=.25, coat=.55, vcol=True, bump=(7, .55, .06)), c)
    E = []; k = 9; w = np.arange(k) * 2 * np.pi / k; S = (n, int(n * (y1 - y0) / (x1 - x0))); ZZ = Z.reshape(S[1], S[0]); pal = [lin(q) for q in ("#d9b47a", "#b57f3e", "#ecd6a6", "#8c5a28", "#caa05e")]
    for i in range(nf):
        x, y = rng.uniform(x0, x1), rng.uniform(y0, y1); j, l = int((y - y0) / (y1 - y0) * (S[1] - 1)), int((x - x0) / (x1 - x0) * (S[0] - 1))
        if masque is not None and masque(np.array([x]), np.array([y]))[0] < .06: continue
        r = rng.uniform(*tf); rr = r * rng.uniform(.7, 1.2, k); q = np.c_[np.cos(w) * rr, np.sin(w) * rr * rng.uniform(.5, .9), .10 * r * np.cos(2 * w)]; q = np.vstack([q, [[0, 0, .06 * r]]]); R = np.array(Euler((rng.normal(0, .45), rng.normal(0, .45), rng.uniform(0, 6.28))).to_matrix()); E.append((q @ R.T + [x, y, ZZ[j, l] + .35 * r * rng.uniform(0, 1)], [(a, (a + 1) % k, k) for a in range(k)], pal[i % 5] * rng.uniform(.8, 1.1)))
    if E: v, f, c = join(E); o = obj("son", v, f, pbr("son", rough=.62, sss=.15, sssr=(.2, .12, .05), sc=.1, vcol=True), c); o.modifiers.new("s", "SOLIDIFY").thickness = .02
    return lambda x, y: float(ZZ[int(np.clip((y - y0) / (y1 - y0), 0, 1) * (S[1] - 1)), int(np.clip((x - x0) / (x1 - x0), 0, 1) * (S[0] - 1))])
def copeaux(n, x0, x1, y0, y1, z, seed=2, L=(1.6, 3.6), l=(.35, .8), ep=.5):
    """copeaux de bois secs, plus ou moins enroulés"""
    rng = np.random.default_rng(seed); E = []; pal = [lin(q) for q in ("#f0dcb4", "#e2c48e", "#d3ab6d", "#f6e8c8")]
    for i in range(n):
        m = 14; Lg, la, cv = rng.uniform(*L), rng.uniform(*l), rng.uniform(.2, 2.6); s = np.linspace(-.5, .5, m) * Lg; a = s / Lg * cv; r = Lg / cv; X, Z = r * np.sin(a), r * (1 - np.cos(a)); tw = np.linspace(0, rng.uniform(-.5, .5), m); q = np.vstack([np.c_[X, np.full(m, e * la / 2) * np.cos(tw), Z + e * la / 2 * np.sin(tw)] for e in (-1, 0, 1)])
        R = np.array(Euler((rng.normal(0, .3) + (np.pi if rng.uniform() < .5 else 0), rng.normal(0, .25), rng.uniform(0, 6.28))).to_matrix()); F = [(e * m + j, e * m + j + 1, (e + 1) * m + j + 1, (e + 1) * m + j) for e in (0, 1) for j in range(m - 1)]; E.append((q @ R.T + [rng.uniform(x0, x1), rng.uniform(y0, y1), z + rng.uniform(0, ep)], F, pal[i % 4] * rng.uniform(.82, 1.05)))
    v, f, c = join(E); o = obj("copeaux", v, f, pbr("copeaux", rough=.7, sss=.25, sssr=(.3, .18, .08), sc=.15, vcol=True, bump=(14, .25, .02)), c); o.modifiers.new("s", "SOLIDIFY").thickness = .035; return o
def lum(k=1, chaud=1): area((-6, 5, 9), 3, 900 * k, (1, .95, .87)); area((8, 2, 6), 5, 320 * k, (.86, .93, 1)); area((0, -9, 6), 4, 300 * k, (1, 1, 1))
def lumL(k=1): area((-14, -10, 20), 9, 5200 * k, (1, .95, .87)); area((18, -4, 13), 12, 1700 * k, (.86, .93, 1)); area((0, 22, 14), 10, 2200 * k, (1, .96, .9))

# ---------------------------------------------------------------- les images
def fond_labo(w, h, path):
    """fond peint puis flouté : la salle d'élevage de la base, hublot sur Mars"""
    from PIL import Image, ImageDraw, ImageFilter
    im = Image.new("RGB", (w, h), "#12323a"); d = ImageDraw.Draw(im); R = random_state = np.random.default_rng(4)
    for i in range(0, w, w // 9): d.rectangle([i, 0, i + w // 9 - 10, h], fill="#173d46")
    x0, x1, y0, y1 = int(w * .30), int(w * .93), int(h * .10), int(h * .66); m = Image.new("L", (w, h), 0); ImageDraw.Draw(m).rounded_rectangle([x0, y0, x1, y1], int(h * .16), fill=255); c = Image.new("RGB", (w, h)); dc = ImageDraw.Draw(c)
    for y in range(h): t = min(1, max(0, (y - y0) / (y1 - y0))); dc.line([0, y, w, y], fill=tuple(int(a + (b - a) * t) for a, b in zip((214, 132, 84), (252, 214, 160))))
    dc.ellipse([w * .72, h * .20, w * .78, h * .20 + w * .06], fill="#fff6dc")
    for q, (hh, col) in enumerate([(.16, "#c0603a"), (.10, "#a04526"), (.05, "#7c2f18")]): dc.polygon([(x, y1 - h * hh * (.7 + .5 * math.sin(x / w * (7 + 5 * q) + q * 2) + .2 * math.sin(x / w * 23 + q))) for x in range(0, w + 40, 20)] + [(w, h), (0, h)], fill=col)
    dc.pieslice([w * .40, h * .47, w * .56, h * .47 + w * .16], 180, 360, fill="#e9e4d6"); dc.pieslice([w * .53, h * .52, w * .62, h * .52 + w * .09], 180, 360, fill="#d9d2bf")
    im.paste(c, (0, 0), m); d = ImageDraw.Draw(im); d.rounded_rectangle([x0 - 8, y0 - 8, x1 + 8, y1 + 8], int(h * .16) + 8, outline="#cfd8d6", width=int(h * .02))
    d.rectangle([0, h * .74, w, h], fill="#0f2a31"); d.rectangle([0, h * .72, w, h * .745], fill="#5d7a7c")
    for i, (x, col) in enumerate([(.05, "#ffd58a"), (.12, "#9be3c0"), (.19, "#ffd58a")]): d.ellipse([w * x, h * .2, w * x + h * .05, h * .25], fill=col); d.rounded_rectangle([w * x - 6, h * .40, w * x + w * .055, h * .70], 12, fill="#e7efe9" if i % 2 else "#f2dfae")
    im.filter(ImageFilter.GaussianBlur(h * .012)).save(path)
def emissif(path, k=1.0):
    im = bpy.data.images.load(str(path))
    def b(nt, p): N, L = nt.nodes, nt.links; t = N.new("ShaderNodeTexImage"); t.image = im; e = N.new("ShaderNodeEmission"); e.inputs[1].default_value = k; L.new(t.outputs[0], e.inputs[0]); L.new(e.outputs[0], N["Material Output"].inputs[0])
    return mat(f"fond-{pathlib.Path(path).stem}-{k}", b)
def ecran(path, x0, x1, y, z0, z1, k=1.0):
    me = bpy.data.meshes.new("e"); me.from_pydata([(x0, y, z0), (x1, y, z0), (x1, y, z1), (x0, y, z1)], [], [(0, 1, 2, 3)]); u = me.uv_layers.new();
    for i, q in enumerate([(0, 0), (1, 0), (1, 1), (0, 1)]): u.data[i].uv = q
    me.materials.append(emissif(path, k)); o = bpy.data.objects.new("e", me); bpy.context.collection.objects.link(o); return o
def cam(loc, cible, mm=60, fs=None):
    c = camera(0, loc, persp=mm); viser(c, cible)
    if fs: c.data.dof.use_dof = True; c.data.dof.focus_distance = (Vector(cible) - Vector(loc)).length; c.data.dof.aperture_fstop = fs
    return c
def noter(nom, sc, c, pts):
    """position (0-1, y vers le bas) de points de la scène dans l'image"""
    bpy.context.view_layer.update(); J = OUTD / "points.json"; D = json.loads(J.read_text()) if J.exists() else {}; D[nom] = {k: [round(q, 4) for q in (lambda p: (p.x, 1 - p.y))(world_to_camera_view(sc, c, Vector(v)))] for k, v in pts.items()}; J.write_text(json.dumps(D))
def fini(n): render(OUTD / f"{n}.png")

def i_dos(): sc = reset(700, 700, 64, True); cadre(sc, .15, force=.6); domestique(30); M.eclairage(1.15); camera(4.4, (0, -.72, 12)); fini("dos")
def i_profil(): sc = reset(860, 520, 64, True); cadre(sc, .15, force=.6); domestique(24); M.eclairage(1.15); c = camera(5.0, (9, 2.6, 4.2)); viser(c, (0, -.62, 0)); fini("profil")
def i_vol():
    sc = reset(800, 640, 64, True); cadre(sc, .15, force=.6); domestique(24, vol=16); M.eclairage(1.15); c = camera(5.6, (7.5, 5.6, 5.4)); viser(c, (0, -.25, .1)); fini("vol")
def couple():
    a = domestique(38, 3); b = domestique(26, 8); b.matrix_world = Matrix.Translation((0, -.62, .92)) @ Matrix.Rotation(math.radians(9), 4, "X") @ Matrix.Scale(.88, 4); return a, b
def i_couple(): sc = reset(900, 700, 72, True); cadre(sc, .15, force=.6); couple(); M.eclairage(1.15); c = camera(5.2, (9, 3.4, 4.2)); viser(c, (0, -.72, .42)); fini("couple")
def i_seule():                                        # femelle seule, même cadrage que le couple
    sc = reset(900, 700, 72, True); cadre(sc, .15, force=.6); domestique(38, 3); M.eclairage(1.15); c = camera(5.2, (9, 3.4, 4.2)); viser(c, (0, -.72, .42)); fini("seule")
def i_larves():
    for i, (a, b, e, u) in enumerate([(0.9, .25, 1.0, 0), (-.9, .55, .90, .25), (.15, -.75, 1.12, 0)]):
        sc = reset(620, 330, 48, True); cadre(sc, .15, force=.6); larve(a, b, e, up=u); lumL(.8); c = camera(10.4, (-1.5, -13, 9)); viser(c, (0, 0, .85)); fini(f"larve{i}")
def i_pupes():
    for n, col, v in (("pupe", "#a8521c", 0), ("pupeb", "#54200c", 0), ("vide", "#8f5426", 1)):
        sc = reset(520, 330, 48, True); cadre(sc, .15, force=.6); pupe(col, bool(v)); lumL(.8); c = camera(6.6, (-2.5, -13, 8)); viser(c, (-.1, -.1, 1.0)); v and pose(bpy.data.objects["pupe"], rz=42); fini(n)
def i_ponte(): sc = reset(560, 340, 48, True); cadre(sc, .05, force=.6); ponte(46); lum(.8); c = camera(4.4, (-1.2, -13, 8.5)); viser(c, (0, 0, .35)); fini("ponte")
# gros plans de la planche
def i_ga():
    sc = reset(820, 640, 72); cadre(sc, .1, force=.5); copeaux(420, -9, 9, -7, 12, -1.4, L=(2.4, 6), l=(.6, 1.4), ep=1.3); sol(tuple(lin("#8f7345")), z=-1.6); o = pupe("#8a3f17"); pose(o, (.2, 0, .1), 24); p2 = pupe("#54200c"); pose(p2, (3.9, 4.2, -.2), -52); p3 = pupe("#a8521c"); pose(p3, (-4.6, 4.8, -.3), 70); lumL(1); cam((-1.5, -12.5, 9.2), (.1, .1, .75), 72, .55); fini("ga")
def i_gb():
    sc = reset(820, 640, 72); cadre(sc, .12, force=.5); z = bouillie(-9, 9, -6, 13, 300, h=.32, ech=.9, nf=5200, tf=(.10, .26)); e = domestique(27); pose(e, (.05, .35, z(0, .3) + .80), 128); lum(1.1); cam((-.4, -7.6, 5.0), (.1, .12, .62), 62, .32); fini("gb")
def i_gc():
    sc = reset(820, 640, 72); cadre(sc, -.12, force=.42); z = bouillie(-5, 5, -4, 8, 300, h=.22, ech=1.3, nf=2400, tf=(.12, .34)); o = ponte(74, 4, .95, 1.75); pose(o, (0, 0, .02), 12); lum(.85); cam((-.7, -7.2, 5.2), (0, .05, .3), 82, .30); fini("gc")
def i_gd():
    sc = reset(820, 640, 72); cadre(sc, .08, force=.5); z = bouillie(-14, 14, -9, 20, 300, h=.55, ech=.55, nf=5200, tf=(.22, .62)); o = larve(1.0, .4, 1.0, tete=.5); pose(o, (0, -.3, .05), -14); a = larve(-1.2, .3, .9); pose(a, (5.6, 6.2, -.25), 38, .9); b = larve(.6, -.5, 1.05); pose(b, (-6.2, 6.6, -.35), -30, .85); lumL(.95); cam((-2, -13.6, 10), (.15, -.1, .8), 53, .5); fini("gd")
# l'intérieur du terrarium, vu de face
def terra(vues):
    rng = np.random.default_rng(3); fond_labo(1800, 1000, OUTD / "fond.png"); ecran(OUTD / "fond.png", -58, 58, 60, -34, 30, .9)
    # sol de sable, grillage du fond et des côtés, montants
    X, Y, f = grille(220, 120, -40, 40, -16, 26); P = np.c_[X, Y]; t = smooth(-.8, .8, bruit(P, 2.6, 3, 4))[:, None]; obj("sable", np.c_[X, Y, .22 * bruit(P, .5, 9, 4)], f, pbr("sable", rough=.9, vcol=True, bump=(22, .6, .08)), lin("#cf9a69") * (1 - .35 * t) + lin("#e0b482") * .35 * t)
    q = lambda pts, m: obj("gr", pts, [(0, 1, 2, 3)], m, smooth=False); q([(-40, 26, 0), (40, 26, 0), (40, 26, 34), (-40, 26, 34)], treillis("t-xz", 1.9, .13, (.30, .34, .34)))
    for s in (-1, 1): q([(s * 30, -16, 0), (s * 30, 26, 0), (s * 30, 26, 34), (s * 30, -16, 34)], treillis("t-yz", 1.9, .13, (.30, .34, .34)))
    al = pbr("alu", tuple(lin("#dfe5e3")), .32, coat=.3)
    for s in (-1, 1): obj("m", *tube([(s * 30, 26, -1), (s * 30, 26, 36)], .8, 16), al)
    obj("m", *tube([(-31, 26, .5), (31, 26, .5)], .7, 16), al)
    area((-26, -22, 40), 16, 21000, (1, .95, .88)); area((30, -14, 26), 16, 6500, (.86, .93, 1)); area((0, 22, 36), 18, 9000, (1, .93, .84))
    if vues: return
    # assiette de nourriture
    a = (-8.4, 1.5); v, f = tour([(0, .3), (8.2, .3), (8.8, .5), (9.7, 2.0), (10.1, 2.1), (10.15, 1.8), (9.3, .1), (8.6, -.1), (0, -.1)], 120); obj("ass", v + [a[0], a[1], 0], f, pbr("faience", tuple(lin("#f1eee4")), .18, coat=.8))
    ms = lambda x, y: np.clip(1 - np.hypot(x - a[0], y - a[1]) / 9.3, 0, 1); zb = bouillie(a[0] - 9.6, a[0] + 9.6, a[1] - 9.6, a[1] + 9.6, 260, 6, .55, .55, 5200, (.22, .55), ms, 1.25)
    # coin sec : caissette de bois et copeaux
    bx = (10.6, 1.8, 7.6, 7.4); bois = pbr("caisse", tuple(lin("#b98147")), .55, bump=(3, .3, .05))
    def pave(x0, x1, y0, y1, z0, z1): vv = [(x, y, z) for x in (x0, x1) for y in (y0, y1) for z in (z0, z1)]; o = obj("b", vv, [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)], bois, smooth=False); m = o.modifiers.new("b", "BEVEL"); m.width = .14; m.segments = 3
    x, y, w, h = bx; pave(x - w - .5, x + w + .5, y - h - .5, y - h, 0, 1.7); pave(x - w - .5, x + w + .5, y + h, y + h + .5, 0, 1.7); pave(x - w - .5, x - w, y - h, y + h, 0, 1.7); pave(x + w, x + w + .5, y - h, y + h, 0, 1.7); copeaux(900, x - w + .8, x + w - .8, y - h + .8, y + h - .8, .5, 7, (1.4, 3.2), (.4, .8), .7)
    # branche pour se poser, petite éponge d'eau
    br = pbr("branche", tuple(lin("#5a3b22")), .8, bump=(5, .9, .2)); C = spline([(-27, 16, 0), (-22, 14, 9), (-13, 13, 15), (-2, 14, 18), (9, 15, 23), (17, 16, 25)], 80); obj("br", *tube(C, np.interp(np.linspace(0, 1, 80), [0, 1], [.95, .35]) * (1 + .12 * np.sin(np.arange(80) * .9)), 18), br)
    for i, d in ((22, (-3, -1, 7)), (45, (4, -1, 6)), (58, (3, 0, -5))): p = C[i]; obj("br", *tube(spline([p, p + np.array(d) * .5 + [.6, 0, .3], p + np.array(d)], 30), np.linspace(.45, .15, 30), 12), br)
    pts = {"a": (a[0], a[1], 1.7), "ag": (a[0] - 9, a[1], 1.7), "ad": (a[0] + 9, a[1], 1.7), "av": (a[0], a[1] - 8.6, 1.7), "ar": (a[0], a[1] + 8.6, 1.7), "c": (x, y, 1.5), "cg": (x - w, y, 1.5), "cd": (x + w, y, 1.5), "cv": (x, y - h, 1.5), "cr": (x, y + h, 1.5), "b1": tuple(C[34] + [0, 0, .5]), "b2": tuple(C[60] + [0, 0, .4]), "b0": tuple(C[16] + [0, 0, .7])}
    return pts
def i_terra(): sc = reset(1500, 880, 80); cadre(sc, .1, force=.4); p = terra(0); c = cam((.4, -47, 25), (.4, 2.5, 5.6), 46); noter("terra", sc, c, p); fini("terra")
def i_terrap(): sc = reset(860, 860, 80); cadre(sc, .1, force=.4); p = terra(0); c = cam((.6, -50, 31), (.6, 2.2, 5.0), 47); noter("terrap", sc, c, p); fini("terrap")

def i_air(): sc = reset(1000, 620, 64); cadre(sc, .1, force=.4); terra(1); c = cam((0, -40, 12), (0, 2.5, 8.4), 46); noter("air", sc, c, {"f": (-13, 3, 0), "m": (13, 3, 0), "s": (0, 3, 0)}); fini("air")
def accouplement(nom, male, ponte_):
    """même cadrage : la femelle seule, l'accouplement, la ponte"""
    sc = reset(1000, 620, 72); cadre(sc, .1, force=.48); z = bouillie(-14, 14, -7, 18, 380, 5, .3, .85, 8200, (.10, .27)); h = z(-1.9, .3) + .78; e = domestique(38, 3); pose(e, (-1.9, .3, h), -58)
    if male: b = domestique(26, 8); b.matrix_world = e.matrix_world @ Matrix.Translation((0, -.62, .92)) @ Matrix.Rotation(math.radians(9), 4, "X") @ Matrix.Scale(.88, 4)
    if ponte_: o = ponte(34, 4, .42, .62); pose(o, (-3.55, -.75, z(-3.55, -.75) + .02), 20)
    lum(1.1); c = cam((-.6, -11.4, 5.8), (-.6, .3, .95), 46, .3); noter("acc", sc, c, {"dos": (-2.3, .1, h + .5), "ventre": (-2.65, -.2, h - .1), "male": (-2.3, .1, h + 1.7), "ponte": (-3.55, -.75, .3), "tete": (-.9, .9, h + .2)}); fini(nom)
def i_acca(): accouplement("acca", 0, 0)
def i_accb(): accouplement("accb", 1, 0)
def i_accc(): accouplement("accc", 0, 1)

# bocaux de Redi
def viande(pourrie):
    v, f = sphere(110, 80); q = np.sign(v) * np.abs(v) ** .62 * [1.42, 1.05, .8]; b = bruit(q, 1.7, 3, 5); q = q * (1 + .26 * b[:, None]) + [0, 0, .12] * np.sin(q[:, :1] * 1.6); q[:, 2] *= .82 if pourrie else 1; m = bruit(q * [1, 2.2, 1.2], 2.6, 8, 4); ma = np.exp(-(m / .09) ** 2)[:, None]; gr = smooth(.35, .75, q[:, 0] / 1.9 + .15 * b)[:, None]
    A, G = (lin("#4a3322"), lin("#8c7a52")) if pourrie else (lin("#a01212"), lin("#f0cfae")); c = A * (1 + .3 * b[:, None]) * (1 - .55 * ma) + G * .55 * ma; c = c * (1 - gr) + G * gr
    if pourrie: t = smooth(.25, .6, bruit(q, 2.2, 15, 4))[:, None]; c = c * (1 - t * .45) + lin("#5c6a34") * .45 * t
    q[:, 2] += .55 - 0; return obj("viande", q + [0, 0, .42], f, pbr("viande" + str(pourrie), rough=.28, sss=.35, sssr=(.4, .12, .08), sc=.25, coat=.7, vcol=True, bump=(9, .5, .04)), np.clip(c, 0, 1))
def bocal(j, pourrie):
    vr = verre("verre"); H = 5.6; v, f = tour([(0, .05), (2.15, .05), (2.42, .22), (2.5, .55), (2.5, H - .9), (2.42, H - .55), (2.28, H - .35), (2.28, H), (2.42, H + .08), (2.42, H - .02), (2.18, H - .06), (2.14, H - .4), (2.34, H - .85), (2.36, .6), (2.2, .34), (0, .28)], 110); obj("bocal", v, f, vr); viande(pourrie)
    if j == 2:
        bo = pbr("liege", tuple(lin("#b07d46")), .6, bump=(4, .4, .05)); v, f = tour([(0, H + .72), (2.55, H + .72), (2.66, H + .62), (2.66, H + .16), (2.56, H + .08), (2.1, H + .08), (2.1, H - .4), (0, H - .4)], 96); obj("couv", v, f, bo); v, f = tour([(0, H + 1.1), (.42, H + 1.1), (.52, H + 1.0), (.42, H + .72)], 40); obj("bouton", v, f, bo)
    if j == 3:
        g = treillis("t-xy", 5.2, .30, (.93, .89, .78), .9, .42); n = 90; X, Y, f = grille(n, n, -3.4, 3.4, -3.4, 3.4); r = np.hypot(X, Y); a = np.arctan2(Y, X); z = np.where(r < 2.42, H + .13 - .10 * (1 - (r / 2.42) ** 2), H + .13 - (r - 2.42) * 1.25 + .16 * np.sin(a * 13) * np.clip(r - 2.42, 0, 1)); rr = np.where(r < 2.42, r, 2.42 + (r - 2.42) * .30 * (1 + .25 * np.sin(a * 13))); k = rr / np.maximum(r, 1e-6)
        V = np.c_[X * k, Y * k, z]; F = [q for q in f if r[list(q)].max() < 3.38]; o = obj("gaze", V, F, g); obj("ficelle", *tube([(np.cos(w) * 2.56, np.sin(w) * 2.56, H - .32 + .03 * np.sin(w * 3)) for w in np.linspace(0, 6.4, 70)], .07, 10), pbr("ficelle", tuple(lin("#a9824a")), .8, bump=(30, .8, .03)))
def i_bocaux():
    for j in (1, 2, 3):
        for r in (0, 1):
            sc = reset(460, 640, 90, True); cadre(sc, .1, force=.75); bocal(j, r); lumL(.55); area((-9, -13, 7), 5, 700, (1, 1, 1), (0, 0, 3)); c = camera(8.0, (0, -16, 5.6)); viser(c, (0, 0, 3.25)); noter(f"b{j}", sc, c, {"v": (0, -.9, 1.35), "h": (0, 0, 5.75), "bas": (0, -2.4, .1), "g": (-2.5, 0, 3), "d": (2.5, 0, 3)}); fini(f"b{j}{r}")
def i_oursins():
    for n, c1, c2 in (("ourf", "#5b2f7e", "#a77cc9"), ("ourm", "#3f3a86", "#8f97d6")):
        sc = reset(460, 380, 48, True); cadre(sc, .15, force=.6); rng = np.random.default_rng(6); v, f = sphere(72, 48); q = v * [1, 1, .72]; obj("test", q + [0, 0, .72], f, pbr("test", tuple(lin(c1)), .5, bump=(20, .8, .04))); E = []; N = 420; g = np.pi * (3 - 5 ** .5)
        for i in range(N): z = 1 - 2 * (i + .5) / N; r = math.sqrt(1 - z * z); d = np.array([r * math.cos(g * i), r * math.sin(g * i), z]); p = d * [1, 1, .72] + [0, 0, .72]; L = rng.uniform(.62, .95) * (1 if z > -.5 else .4); e = d + rng.normal(0, .08, 3); e /= np.linalg.norm(e); t = np.linspace(0, 1, 7)[:, None]; vv, ff = tube(p + e * L * t, np.linspace(.050, .010, 7), 7); E.append((vv, ff, lin(c1) * (1 - np.linspace(0, 1, 7)[:, None]).repeat(7, 0).reshape(-1, 1)[:len(vv)] if 0 else np.vstack([np.repeat((lin(c1) * (1 - t) + lin(c2) * t), 7, 0), lin(c1)[None], lin(c2)[None]])))
        v, f, c = join(E); obj("piquants", v, f, pbr("piq", rough=.35, coat=.3, vcol=True), c); lum(.9); c = camera(4.0, (0, -12, 5)); viser(c, (0, 0, .72)); fini(n)
# scène d'accueil : la mouche au premier plan, la salle d'élevage au fond
def accueil(w, h, loc, cible, mm, nom, fs, rz, ecr):
    sc = reset(w, h, 90); cadre(sc, .12, (.55, .75, .8), .32); fond_labo(2700, 1000, OUTD / f"fond-{nom}.png"); ecran(OUTD / f"fond-{nom}.png", *ecr, .85)
    z = bouillie(-26, 26, -7, 24, 420, 5, .34, .8, 15000, (.10, .28)); e = domestique(27); pose(e, (0, .3, z(0, .3) + .80), rz)
    area((-7, 6, 9), 3, 1100, (1, .93, .84)); area((9, -2, 6), 5, 360, (.8, .93, 1)); area((-2, -9, 5), 4, 260, (1, 1, 1)); area((3, 9, 5), 4, 700, (1, .72, .48)); c = cam(loc, cible, mm, fs); fini(nom)
def i_hero(): accueil(1700, 895, (2.35, -11.5, 2.9), (2.35, .4, 1.45), 44, "hero", .2, -122, (-19, 24, 34, -6, 9.5))
def i_herop(): accueil(900, 1130, (.1, -9, 3.2), (.1, .4, -.15), 42, "herop", .2, -122, (-24, 19, 34, -5, 7.8))

IMG = {k[2:]: v for k, v in list(globals().items()) if k.startswith("i_")}
if __name__ == "__main__":
    OUTD = pathlib.Path(sys.argv[1]); OUTD.mkdir(parents=True, exist_ok=True)
    for n in sys.argv[2:] or IMG: IMG[n]()
