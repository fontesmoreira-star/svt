"""Micro-organismes de « Un monde invisible » (3e, le monde microbien) : bactérie, levure, paramécie, virus de la grippe, VIH,
   cheveu, globule rouge, chaînettes de bactéries, scènes d'accueil. Modèles originaux, couleurs choisies.
   microbes.py DOSSIER IMAGE [IMAGE…]   (RES=40 : essai rapide). Images : dictionnaire IMG, en bas. Rangement dans mic_img.js : ranger.py mic DOSSIER
   Chaque micro-organisme est modélisé couché selon x, taille 2 (de -1 à 1) : c'est la taille donnée dans l'activité, sans les cils ni les flagelles."""
import elevage as E
from elevage import *
from base_mars import membre

def voile(name, col, a0, a1, rough=.25, bump=None, sss=.2, emit=0):
    """matière translucide : a0 = opacité de face, a1 = opacité sur les bords"""
    col = np.asarray(col, float)
    def b(nt, p):
        N, L = nt.nodes, nt.links; I = p.inputs; I["Base Color"].default_value = (*col, 1); I["Roughness"].default_value = rough; I["Coat Weight"].default_value = .35; I["Subsurface Weight"].default_value = sss; I["Subsurface Radius"].default_value = (.2, .2, .2)
        if emit: I["Emission Color"].default_value = (*col, 1); I["Emission Strength"].default_value = emit
        if bump: tc = N.new("ShaderNodeTexCoord"); n = N.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = bump[0]; n.inputs["Detail"].default_value = 5; L.new(tc.outputs["Object"], n.inputs["Vector"]); u = N.new("ShaderNodeBump"); u.inputs["Strength"].default_value = bump[1]; u.inputs["Distance"].default_value = bump[2]; L.new(n.outputs["Fac"], u.inputs["Height"]); L.new(u.outputs[0], I["Normal"])
        t = N.new("ShaderNodeBsdfTransparent"); t.inputs[0].default_value = (*(1 - (1 - col) * .35), 1); lw = N.new("ShaderNodeLayerWeight"); lw.inputs[0].default_value = .5; r = N.new("ShaderNodeMapRange"); r.inputs["From Min"].default_value = .05; r.inputs["From Max"].default_value = .8; r.inputs["To Min"].default_value = a0; r.inputs["To Max"].default_value = a1; L.new(lw.outputs["Facing"], r.inputs[0])
        mx = N.new("ShaderNodeMixShader"); L.new(r.outputs[0], mx.inputs[0]); L.new(t.outputs[0], mx.inputs[1]); L.new(p.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], N["Material Output"].inputs[0])
    return mat(name, b)

# ---------------------------------------------------------------- Escherichia coli : bâtonnet, pili, faisceau de flagelles
def baton(n=90, k=72, r=.34, L=1.0):
    """capsule d'axe x, de -L à L"""
    s = np.linspace(-1, 1, n); u = np.where(np.abs(s) < .5, s * 2 * (L - r), np.sign(s) * ((L - r) + r * np.sin((np.abs(s) - .5) * np.pi))); R = np.where(np.abs(s) < .5, r, r * np.cos((np.abs(s) - .5) * np.pi)); w = np.arange(k) * 2 * np.pi / k
    V = np.vstack([np.c_[np.full(k, a), np.cos(w) * max(q, 1e-4), np.sin(w) * max(q, 1e-4)] for a, q in zip(u, R)]); return V, [(i * k + j, i * k + (j + 1) % k, (i + 1) * k + (j + 1) % k, (i + 1) * k + j) for i in range(n - 1) for j in range(k)]
def ecoli(ph=0, tour_=0, col="#2f86d6", flag=1, pil=1, parent=None, seed=1, r=.34, fl=2.3):
    """ph : phase des flagelles (0-1) ; tour_ : rotation du corps (degrés). Le corps a une symétrie d'ordre 6 autour de x : une boucle = 60°"""
    e = empty(); e.parent = parent; c0 = empty(); c0.parent = e; c0.rotation_euler = (math.radians(tour_), 0, 0); C = lin(col); rng = np.random.default_rng(seed)
    V, f = baton(r=r); a = np.arctan2(V[:, 2], V[:, 1]); q = np.c_[V[:, 0] * 1.0, np.cos(6 * a) * .4, np.sin(6 * a) * .4]; b = bruit(q, 5.5, seed, 5); no = V.copy(); no[:, 0] = np.where(np.abs(V[:, 0]) < 1 - r, 0, V[:, 0] - np.sign(V[:, 0]) * (1 - r)); no /= np.linalg.norm(no, axis=1)[:, None] + 1e-9; V = V + no * (.016 * b)[:, None]
    col_ = C * (1 + .35 * b)[:, None]; obj("corps", V, f, pbr("ecoli", rough=.38, sss=.45, sssr=(.25, .35, .5), sc=.22, coat=.35, vcol=True, bump=(26, .55, .02)), np.clip(col_, 0, 1), parent=c0)
    if pil:
        H = []; N = 46
        for i in range(N):
            x = rng.uniform(-.97, .97); w = rng.uniform(0, np.pi / 3); L = rng.uniform(.10, .26)
            for j in range(6):
                t = w + j * np.pi / 3; rr = r if abs(x) < 1 - r else math.sqrt(max(1e-4, r * r - (abs(x) - 1 + r) ** 2)); p = np.array([x, math.cos(t) * rr, math.sin(t) * rr]); d = np.array([0 if abs(x) < 1 - r else (x - math.copysign(1 - r, x)) / r, math.cos(t) * rr / r, math.sin(t) * rr / r]); H.append(hair(p, d, L, .0085, (rng.uniform(-.2, .2), 0, 0), 5, 5))
        obj("pili", *join(H), pbr("pili", tuple(C * .55 + .42), .45, sss=.3), parent=c0)
    if flag:
        F = []; la, am = .92, .17
        for i, (dx, da, do, le) in enumerate([(0, 0, 0, 1), (.03, .5, .05, .95), (.05, -.5, .04, .9), (.02, 1.1, .08, .82)]):
            t = np.linspace(0, 1, 120); x = -.93 + dx - t * fl * le; an = 2 * np.pi * (-(x + 1) / la + ph) + da; A = am * smooth(0, .18, t) * (1 + do); F.append(tube(np.c_[x, np.cos(an) * A, np.sin(an) * A], .017 * (1 - .55 * t), 8))
        obj("flag", *join(F), pbr("flag", tuple(C * .45 + .50), .4, sss=.3), parent=e)
    return e

# ---------------------------------------------------------------- levure : cellule ovale et son bourgeon
def levure(col="#dc9a1c", bourg=1, parent=None, seed=2, cic=3):
    e = empty(); e.parent = parent; m = pbr("levure", tuple(lin(col)), .46, sss=.5, sssr=(.40, .22, .07), sc=.28, coat=.22, bump=(7, .55, .05))
    v, f = sphere(96, 64); q = v * [1, .84, .84]; L = [(q * (1 + .022 * bruit(v, 2.6, seed, 3))[:, None], f)]; d = np.array([.80, -.12, .60]); d /= np.linalg.norm(d)
    if bourg: L += [(v * .47 + d * 1.20, f), (tube(np.array([d * .75, d * 1.0, d * 1.2]), [.26, .20, .26], 40))]
    for p in [(-.86, -.35, .30), (-.62, -.62, -.38), (.15, -.80, .52), (-.45, .3, .85), (.5, .6, -.5), (-.2, .7, .1)][:cic * 2]:      # cicatrices des bourgeons précédents : petits cratères
        p = np.array(p, float); p /= np.linalg.norm(p / [1, .84, .84]); n = p / np.array([1, .84, .84]) ** 2; n /= np.linalg.norm(n); a = np.cross(n, [0, 0, 1.0]); a /= np.linalg.norm(a); b = np.cross(n, a); w = np.linspace(0, 2 * np.pi, 48)[:, None]; C = p + (np.cos(w) * a + np.sin(w) * b) * .15; C /= np.linalg.norm(C / [1, .84, .84], axis=1)[:, None]; L.append(tube(C * 1.012, .038, 12, cap=False))
    V, F = join(L); o = obj("lev", V, F, m, parent=e); r = o.modifiers.new("r", "REMESH"); r.mode = "VOXEL"; r.voxel_size = .022; r.use_smooth_shade = True; s = o.modifiers.new("s", "SMOOTH"); s.iterations = 9; s.factor = .6
    return e

# ---------------------------------------------------------------- paramécie : corps translucide, cils, noyau, vacuoles
def _para_r(x): return .345 * np.power(np.clip(1 - np.abs(x) ** 2.7, 0, 1), .5) * (1 + .10 * np.sin((x + .15) * 2.2))
def _para_pt(x, a):
    """surface de la paramécie : a = angle autour de x ; sillon oral côté -y, de l'avant (x = 1) au milieu"""
    r = _para_r(x); ax = -np.pi / 2 - .25 + .55 * (1 - x); da = np.angle(np.exp(1j * (a - ax))); g = np.exp(-(da / .42) ** 2) * smooth(-.18, .22, x) * smooth(1.02, .72, x); r = r * (1 - .46 * g); return np.c_[x, np.cos(a) * r, np.sin(a) * r + .05 * np.sin(x * 2.4)]
def paramecie(ph=0, tour_=0, col="#1fa695", parent=None, ncil=(64, 38)):
    e = empty(); e.parent = parent; c = empty(); c.parent = e; c.rotation_euler = (math.radians(tour_), 0, 0); C = lin(col); n, k = 120, 96
    x = -np.cos(np.linspace(0, np.pi, n)); a = np.arange(k) * 2 * np.pi / k; V = np.vstack([_para_pt(np.full(k, q), a) for q in x]); f = [(i * k + j, i * k + (j + 1) % k, (i + 1) * k + (j + 1) % k, (i + 1) * k + j) for i in range(n - 1) for j in range(k)]
    obj("para", V, f, voile("para", C, .26, .95, .28, (22, .6, .025), .3), parent=c)
    v, f = sphere(48, 32); ma = pbr("noy", tuple(lin("#0b5f63")), .5, sss=.3, bump=(8, .5, .03)); q = v * [.27, .13, .13]; q[:, 2] += .10 * (q[:, 0] / .27) ** 2; obj("noyau", q + [.02, .05, .02], f, ma, parent=c); obj("micro", v * .045 + [.05, -.10, .10], f, pbr("mic", tuple(lin("#083f45")), .5), parent=c)
    rng = np.random.default_rng(5); W = []; cols = [lin(h) for h in ("#d98a2b", "#c7b13a", "#a5672a", "#e0b95a")]
    for i in range(26):
        u = rng.uniform(-.82, .80); t = rng.uniform(0, 6.28); rr = _para_r(np.array([u]))[0] * math.sqrt(rng.uniform(.05, .52)); s = rng.uniform(.028, .062); W.append((v * s + [u, math.cos(t) * rr, math.sin(t) * rr + .05 * math.sin(u * 2.4)], f, cols[i % 4]))
    V, F, K = join(W); obj("vac", V, F, pbr("vacuo", rough=.35, sss=.3, coat=.3, vcol=True), K, parent=c)
    cl = pbr("vclair", tuple(lin("#d8fff4")), .15, sss=.2, coat=.5); H = []
    for u in (-.60, .56):                                    # vacuoles pulsatiles, en étoile
        z = .13; H.append((v * .068 + [u, 0, z], f))
        for j in range(7): w = j * 2 * math.pi / 7; d = np.array([math.cos(w), math.sin(w) * .8, -.18]); H.append(tube(np.array([[u, 0, z] + d * s for s in (.07, .13, .20)]), [.012, .022, .004], 8))
    obj("pulse", *join(H), cl, parent=c); H = []
    nx, na = ncil
    for i in range(nx):                                      # cils en rangées, battement en vague
        u = -math.cos(math.pi * (i + .5) / nx); m_ = max(6, int(na * min(1, _para_r(np.array([u]))[0] / .30))); an = (np.arange(m_) + (i % 2) * .5) * 2 * np.pi / m_; P = _para_pt(np.full(m_, u), an); h = 1e-3; Tx = _para_pt(np.full(m_, min(1, u + h)), an) - _para_pt(np.full(m_, max(-1, u - h)), an); Ta = _para_pt(np.full(m_, u), an + h) - _para_pt(np.full(m_, u), an - h); N = np.cross(Tx, Ta); N /= np.linalg.norm(N, axis=1)[:, None] + 1e-12; N *= np.sign((N * (P * [0, 1, 1] + [u * .3, 0, 0])).sum(1))[:, None]
        for j in range(m_): b = math.sin(2 * math.pi * (u * 3.2 + an[j] / 6.2832 + ph)); H.append(hair(P[j], N[j] + [-.55 + .55 * b, 0, 0], .098, .0048, (-.35 - .35 * b, 0, 0), 5, 4))
    obj("cils", *join(H), pbr("cils", tuple(C * .4 + .55), .4, sss=.3), parent=c); return e

# ---------------------------------------------------------------- virus : sphère à spicules, symétrie d'ordre 6 autour de z
def semis(n, sym=6, seed=1, it=220):
    """n points bien répartis dans un secteur, recopiés sym fois autour de z, plus les deux pôles"""
    rng = np.random.default_rng(seed); p = rng.standard_normal((n, 3)); p /= np.linalg.norm(p, axis=1)[:, None]; po = np.array([[0, 0, 1.], [0, 0, -1.]]); R = [np.array([[math.cos(t), -math.sin(t), 0], [math.sin(t), math.cos(t), 0], [0, 0, 1]]) for t in np.arange(sym) * 2 * np.pi / sym]
    for k in range(it):
        T = np.vstack([p @ r.T for r in R] + [po]); D = p[:, None] - T[None]; d = np.linalg.norm(D, axis=2); d[d < 1e-6] = 1e9; F = (D / d[..., None] ** 4).sum(1); F -= (F * p).sum(1)[:, None] * p; l = np.linalg.norm(F, axis=1)[:, None]; p = p + F / (l + 1e-9) * np.minimum(l * .002, .05 * (1 - k / it) + .002); p /= np.linalg.norm(p, axis=1)[:, None]
    return [np.vstack([[q @ r.T for r in R]]) for q in p], po
def dresse(v, d, p):
    """couche le modèle d'axe z selon la direction d, posé en p"""
    d = d / np.linalg.norm(d); a = np.array([0, 0, 1.0]) if abs(d[2]) < .95 else np.array([1.0, 0, 0]); x = np.cross(a, d); x /= np.linalg.norm(x); y = np.cross(d, x); return v @ np.stack([x, y, d]) + p
def grippe(col="#d8412f", tour_=0, parent=None, n=26, seed=3):
    e = empty(); e.parent = parent; e.rotation_euler = (0, 0, math.radians(tour_)); R = .76; v, f = sphere(96, 64); a = np.arctan2(v[:, 1], v[:, 0]); s = np.hypot(v[:, 0], v[:, 1]); b = bruit(np.c_[np.cos(6 * a) * s, np.sin(6 * a) * s, v[:, 2] * 2.4], 3.2, 4, 4); C = lin(col)
    obj("env", v * R * (1 + .018 * b)[:, None], f, pbr("envG", tuple(C * .42), .5, sss=.35, sssr=(.4, .1, .06), sc=.2, coat=.15, bump=(24, .7, .02)), parent=e)
    ha = []; w = np.arange(3) * 2 * np.pi / 3                                                                      # hémagglutinine : trois lobes sur une tige
    for t in w: c = np.array([math.cos(t), math.sin(t), 0]) * .024; ha.append(tube(np.array([c * .9 + [0, 0, z] for z in (-.02, .05, .10, .135, .17, .20, .222, .232)]), [.020, .018, .020, .036, .044, .041, .026, .006], 9))
    hv, hf = join(ha); na = [tube(np.array([[0, 0, z] for z in (-.02, .06, .13)]), [.012, .011, .013], 8)] + [((sphere(14, 10)[0] * [.036, .036, .026] + [math.cos(t) * .034, math.sin(t) * .034, .150]), sphere(14, 10)[1]) for t in np.arange(4) * math.pi / 2]; nv, nf = join(na)
    P, po = semis(n, 6, seed); A, B = [], []
    for i, q in enumerate(P): [(B if i % 5 == 2 else A).append((dresse(nv if i % 5 == 2 else hv, d, d * R), nf if i % 5 == 2 else hf)) for d in q]
    A += [(dresse(hv, d, d * R), hf) for d in po]; obj("ha", *join(A), pbr("ha", tuple(np.clip(C * 1.05 + [.05, .06, .03], 0, 1)), .42, sss=.4, sssr=(.4, .14, .08), sc=.08, coat=.25), parent=e); obj("na", *join(B), pbr("na", tuple(lin("#f0a63c")), .42, sss=.4, sssr=(.4, .25, .1), sc=.08, coat=.25), parent=e); return e
def vih(col="#7a3fb0", tour_=0, parent=None, seed=8):
    e = empty(); e.parent = parent; e.rotation_euler = (0, 0, math.radians(tour_)); R = .86; C = lin(col); v, f = sphere(96, 64); obj("env", v * (R - .02), f, pbr("envV", tuple(C * .35), .5, sss=.3, sssr=(.2, .1, .35), sc=.2), parent=e)
    P, po = semis(150, 6, 21, 60); s, g = sphere(9, 6); obj("lip", *join([(s * .046 + d * (R - .022), g) for q in P for d in q] + [(s * .046 + d * (R - .022), g) for d in po]), pbr("lip", tuple(C * .75 + [.02, .01, .04]), .45, sss=.45, sssr=(.25, .15, .4), sc=.06, coat=.2), parent=e)   # enveloppe : petites têtes de lipides
    gp = [tube(np.array([[0, 0, z] for z in (-.03, .04, .085)]), [.030, .026, .034], 9)]; s, g = sphere(18, 12)
    for t in np.arange(3) * 2 * np.pi / 3: gp += [(s * [.050, .050, .040] + [math.cos(t) * .048, math.sin(t) * .048, .115], g), (s * [.026, .026, .022] + [math.cos(t + .5) * .066, math.sin(t + .5) * .066, .142], g)]
    gv, gf = join(gp); P, po = semis(5, 6, seed); obj("gp", *join([(dresse(gv, d, d * R), gf) for q in P for d in q] + [(dresse(gv, d, d * R), gf) for d in po]), pbr("gp", tuple(lin("#e58fd0")), .4, sss=.45, sssr=(.4, .2, .35), sc=.08, coat=.3), parent=e); return e

# ---------------------------------------------------------------- repères : cheveu, globule rouge ; autres bactéries
def cheveu(z0=-4.4, z1=4.4, per=8.0, nz=1500, k=260, col="#7a4a2a"):
    """rayon 1, axe z, motif périodique (per) : tuiles de la cuticule, bord libre vers le haut"""
    z = np.linspace(z0, z1, nz); a = np.arange(k) * 2 * np.pi / k; Z, A = np.meshgrid(z, a, indexing="ij"); u = 2 * np.pi * Z / per; rng = np.random.default_rng(4); w = np.zeros_like(Z)
    for i in range(16): m, n = rng.integers(1, 6), rng.integers(1, 9); w += rng.uniform(.4, 1) / (.8 + .30 * m + .30 * n) * np.cos(m * A + rng.choice([-1, 1]) * n * u + rng.uniform(0, 6.28))
    t = Z / .40 + .30 * w; q = t - np.floor(t); R = 1 - .020 + .055 * q ** 1.4 - .055 * smooth(.955, 1, q); idx = np.floor(t); teinte = .5 + .5 * np.sin(idx * 2.4); C = lin(col); V = np.stack([np.cos(A) * R, np.sin(A) * R, Z], -1).reshape(-1, 3); c = (C * (.78 + .16 * teinte + .75 * smooth(.72, .95, q) - .25 * smooth(.25, 0, q))[..., None]).reshape(-1, 3)
    obj("cheveu", V, [(i * k + j, i * k + (j + 1) % k, (i + 1) * k + (j + 1) % k, (i + 1) * k + j) for i in range(nz - 1) for j in range(k)], pbr("chev", rough=.42, sss=.12, sssr=(.3, .15, .06), sc=.2, coat=.25, vcol=True, bump=(30, .25, .01)), c)
def globule(parent=None, col="#c4231c"):
    v, f = sphere(96, 64); r = np.hypot(v[:, 0], v[:, 1]); h = .5 * np.sqrt(np.clip(1 - r ** 2, 0, 1)) * (.207 + 2.003 * r ** 2 - 1.123 * r ** 4) * .5 / .5; q = np.c_[v[:, 0], v[:, 1], np.sign(v[:, 2]) * h * 1.05]; return obj("gr", q, f, pbr("gr", tuple(lin(col)), .38, sss=.6, sssr=(.5, .10, .06), sc=.25, coat=.35, bump=(5, .25, .03)), parent=parent)
def chainette(P, r=.20, col="#c0508e", parent=None, seed=1, nom="str"):
    """chaînette de coques le long de la courbe P"""
    C = spline(P, 400); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(C, axis=0), axis=1))]; n = int(L[-1] / (r * 1.66)); v, f = sphere(40, 28); K = []; rng = np.random.default_rng(seed); c0 = lin(col)
    for i in range(n): s = (i + .5) * L[-1] / n; p = np.array([np.interp(s, L, C[:, j]) for j in range(3)]); d = np.array([np.interp(s + .05, L, C[:, j]) - np.interp(s - .05, L, C[:, j]) for j in range(3)]); u = dresse(v * [1.02, 1.02, .90] * r * rng.uniform(.94, 1.06), d, p); K.append((u, f, np.broadcast_to(c0 * rng.uniform(.82, 1.2), (len(u), 3))))
    V, F, c = join(K); return obj(nom, V, F, pbr(nom, rough=.4, sss=.5, sssr=(.35, .2, .3), sc=.08, coat=.3, vcol=True, bump=(22, .4, .012)), np.clip(c, 0, 1), parent=parent)
def batons(L, r, col, nom, parent=None):
    """bâtonnets simples : L = [(centre, direction, demi-longueur)…]"""
    K = []; rng = np.random.default_rng(7); c0 = lin(col)
    for c, d, l in L: v, f = baton(40, 28, r / l, 1.0); v = v[:, [1, 2, 0]] * l; K.append((dresse(v, np.asarray(d, float), np.asarray(c, float)), f, np.broadcast_to(c0 * rng.uniform(.8, 1.2), (len(v), 3))))
    V, F, c = join(K); return obj(nom, V, F, pbr(nom, rough=.4, sss=.45, sssr=(.3, .3, .3), sc=.1, coat=.3, vcol=True, bump=(18, .4, .015)), np.clip(c, 0, 1), parent=parent)

# ---------------------------------------------------------------- images
def studio(sc, k=1.0, force=.30): cadre(sc, .12, (.55, .80, .88), force); area((-6, -9, 9), 4, 1150 * k, (1, .96, .88)); area((9, -5, 1), 6, 260 * k, (.70, .92, 1)); area((3, 9, 8), 5, 1500 * k, (.70, .94, 1)); area((-9, 6, -4), 5, 600 * k, (.60, .95, .90)); area((0, -4, -9), 6, 130 * k, (.6, .9, 1))
def seul(nom, w, h, larg, f, pts=None, spp=40, k=1.0):
    """un objet détouré, caméra de face (regard selon +y) ; larg : largeur de scène dans l'image"""
    sc = reset(w, h, spp, True); studio(sc, k); f(); c = camera(larg, (0, -20, 0)); viser(c, (0, 0, 0)); noter(nom, sc, c, pts or {"g": (-1, 0, 0), "d": (1, 0, 0)}); fini(nom)
def boucle(nom, n, w, h, larg, f, spp=32, k=1.0):
    for i in range(n): seul(f"{nom}{i}", w, h, larg, lambda: f(i / n), spp=spp, k=k)
def _ec(t): e = ecoli(t, -60 * t); pose(e, (.98, 0, 0), 0)
def _pa(t): pose(paramecie(t * 2 % 1, 360 * t), (0, 0, 0), 0, 1, 0, 0)
def _le(t): pose(levure(), (-.20, 0, -.14), 360 * t, 1, 0, 0)
def _gr(t): p = empty(); p.rotation_euler = (math.radians(-24), 0, 0); grippe(tour_=60 * t, parent=p)
def _vi(t): p = empty(); p.rotation_euler = (math.radians(-24), 0, 0); vih(tour_=60 * t, parent=p)
def i_ecoli(): boucle("ec", 10, 640, 240, 4.7, _ec)
def i_para(): boucle("pa", 18, 640, 330, 2.42, _pa)
def i_levure(): boucle("le", 16, 460, 460, 3.7, _le)
def i_grippe(): boucle("gr", 8, 460, 460, 2.12, _gr)
def i_vih(): boucle("vi", 8, 460, 460, 2.12, _vi)
# grandes images pour le zoom
def i_zecoli(): seul("zec", 1500, 560, 4.7, lambda: _ec(.2), spp=48)
def i_zpara(): seul("zpa", 1400, 720, 2.42, lambda: _pa(.06), spp=56)
def i_zlevure(): seul("zle", 620, 620, 3.7, lambda: _le(.04), spp=48); seul("zl2", 460, 460, 2.3, lambda: pose(levure(bourg=0, seed=4), (0, 0, 0), 60, 1, 20), spp=48)
def i_zglob():
    for j, rx in enumerate((-62, -12)): seul(f"zg{j}", 460, 460, 2.2, lambda: pose(globule(), (0, 0, 0), 0, 1, rx), spp=48)
def i_cheveu(): seul("che", 330, 1200, 8.0, lambda: cheveu(), {"g": (-1, 0, 0), "d": (1, 0, 0)}, spp=48)


# ---------------------------------------------------------------- scènes : ce que montre la loupe, et l'accueil
def flou(w, h, path, haut, bas, tache, seed=1, n=26, ray=0, t=(.03, .13)):
    """fond peint très flou : dégradé, taches de lumière, rayons"""
    from PIL import Image, ImageDraw, ImageFilter
    H = lambda c: tuple(int(c[i:i + 2], 16) for i in (1, 3, 5)); a, b = np.array(H(haut), float), np.array(H(bas), float); y = np.linspace(0, 1, h)[:, None, None]; im = Image.fromarray(np.broadcast_to(a * (1 - y) + b * y, (h, w, 3)).astype(np.uint8).copy()).convert("RGBA"); rng = np.random.default_rng(seed)
    for i in range(n):
        o = Image.new("RGBA", (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(o); x, yy, r_ = rng.uniform(0, w), rng.uniform(0, h), rng.uniform(*t) * h; c = H(tache[i % len(tache)]); d.ellipse([x - r_, yy - r_, x + r_, yy + r_], fill=(*c, int(rng.uniform(26, 90)))); im.alpha_composite(o.filter(ImageFilter.GaussianBlur(r_ * rng.uniform(.10, .5))))
    for i in range(ray): o = Image.new("RGBA", (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(o); x = w * (i + rng.uniform(.1, .9)) / ray; l = w * rng.uniform(.02, .06); d.polygon([(x, -10), (x + l, -10), (x - w * .12 + l * 2.4, h), (x - w * .12, h)], fill=(190, 240, 235, 30)); im.alpha_composite(o.filter(ImageFilter.GaussianBlur(w * .012)))
    im.convert("RGB").save(path)
def tapis(col, col2, y=2.2, amp=.5, ech=.8, seed=3, t=9, poil=0, rough=.4, n=170):
    """surface bosselée face à la caméra (paroi, mie, muqueuse) ; poil : cils"""
    X, Z, f = grille(n, n, -t, t, -t, t); P = np.c_[X, Z]; b = bruit(P, ech, seed, 4); c2 = bruit(P, ech * 1.7, seed + 9, 4); q = np.c_[X, y - amp * b, Z]; C = lin(col) * (1 - np.clip(.5 + c2, 0, 1))[:, None] + lin(col2) * np.clip(.5 + c2, 0, 1)[:, None]; obj("tapis", q, [tuple(reversed(g)) for g in f], pbr("tapis", rough=rough, sss=.4, sssr=(.4, .15, .1), sc=.3, coat=.35, vcol=True, bump=(3, .4, .08)), C)
    if poil:
        rng = np.random.default_rng(seed); H = []
        for _ in range(poil): i = rng.integers(len(q)); H.append(hair(q[i], (rng.normal(0, .12), -1, .25 + rng.normal(0, .12)), rng.uniform(.8, 1.1), .035, (0, 0, .35), 6, 5))
        obj("poils", *join(H), pbr("poils", tuple(np.clip(lin(col2) * 1.15, 0, 1)), .4, sss=.4), parent=None)
def loupe(nom, f, larg=6.4, haut="#f3e3c4", bas="#d9b98a", tache=("#ffffff",), fond=1, k=1.0, fs=1.2, spp=48):
    sc = reset(520, 520, spp); cadre(sc, .10, (.8, .85, .85), .42)
    if fond: flou(700, 700, E.OUTD / f"fl-{nom}.png", haut, bas, tache, 4); ecran(E.OUTD / f"fl-{nom}.png", -9, 9, 7, -9, 9, .9)
    area((-6, -9, 9), 4, 1300 * k, (1, .96, .88)); area((9, -6, 2), 6, 420 * k, (.80, .93, 1)); area((2, 4, 9), 4, 700 * k, (.85, .96, 1)); f(); c = cam((0, -16, 1.2), (0, 0, 0), 36 * 16 / larg / 1.0 * .98, fs); fini(nom)
def _semer(f, L):
    for x, y, z, rz, rx, ry, s_ in L: pose(f(), (x, y, z), rz, s_, rx, ry)
def i_lpain():
    def f():
        tapis("#f0d9ac", "#c99a58", 2.6, .7, .7, 3, rough=.7); rng = np.random.default_rng(3); v, g = sphere(40, 28); am = pbr("amidon", tuple(lin("#fbf1da")), .35, sss=.5, sssr=(.4, .3, .2), sc=.2, coat=.3, bump=(4, .3, .04))
        for i in range(16): p = rng.uniform(-3.4, 3.4, 2); obj("am", v * [rng.uniform(.3, .75), .4, rng.uniform(.3, .6)] + [p[0], rng.uniform(1.0, 1.9), p[1]], g, am)
        _semer(lambda: levure(), [(-1.35, 0, .85, 0, 0, 0, .92), (1.25, .3, 1.35, 170, 0, 30, .80), (.55, -.4, -.95, 20, 0, -40, 1.0), (-1.75, .4, -1.75, 200, 0, 10, .74)]); pose(levure(bourg=0, seed=5), (2.45, .5, -.55), 40, .62)
    loupe("lpain", f)
def i_lyaourt():
    def f():
        tapis("#fdf8ec", "#e4d8c0", 2.0, .8, 1.0, 5, rough=.35); batons([((-1.2, 0, 1.1), (1, 0, .5), 1.35), ((1.5, .1, .2), (.8, 0, -1), 1.25), ((-.9, -.2, -1.5), (1, 0, -.12), 1.5), ((1.9, .4, 2.0), (1, 0, .1), 1.0), ((-2.5, .4, -.3), (.2, 0, 1), .9)], .235, "#4c9f86", "lb")
        chainette([(-2.9, .2, 2.4), (-1.4, 0, 2.2), (-.2, -.1, 1.7), (.7, -.2, 1.0), (.4, -.3, .1), (-.6, -.3, -.3)], .235, "#d58a3a", seed=3, nom="st1"); chainette([(.2, -.1, -2.4), (1.2, -.2, -1.7), (2.3, -.1, -1.6), (3.1, .2, -.8)], .235, "#d58a3a", seed=4, nom="st1")
    loupe("lyaourt", f)
def i_lintestin():
    def f():
        rng = np.random.default_rng(2); m = pbr("villo", rough=.35, sss=.5, sssr=(.5, .18, .12), sc=.35, coat=.5, vcol=True, bump=(5, .5, .05)); tapis("#d9807a", "#b9504f", 3.4, .5, .8, 3)
        for i in range(16): x, z = -3.6 + (i % 4) * 2.4 + rng.uniform(-.4, .4), -3.3 + (i // 4) * 2.2 + rng.uniform(-.4, .4); P = np.array([(x, 3.4, z), (x + .1, 2.2, z + .1), (x + rng.uniform(-.2, .2), 1.35, z + .3)]); vv, ff = membre(P, [.95, .85, .62], 40, 40); b = bruit(vv, 2.2, i, 3); obj("vi", vv, ff, m, lin("#e58f86") * (1 + .3 * b)[:, None])
        batons([((-1.5, -.2, 1.3), (1, 0, .4), .85), ((.9, -.1, 1.9), (1, 0, -.6), .7), ((1.9, -.3, -.2), (.3, 0, 1), .8), ((-2.3, 0, -.6), (.6, 0, 1), .75)], .27, "#3f8fd0", "b1"); batons([((.1, -.3, -.2), (1, 0, .15), .8), ((-.9, -.2, -1.9), (1, 0, -.4), .72), ((1.5, -.2, -2.0), (1, 0, .5), .72)], .22, "#8fc04a", "b2"); chainette([(-.4, 0, 2.6), (.3, -.1, 2.9), (1.1, 0, 2.8)], .22, "#e8c14a", seed=3, nom="c1")
    loupe("lintestin", f)
def i_lmare():
    def f():
        v, g = sphere(40, 28); al = voile("algue", lin("#5fae3c"), .55, .96, .3, (6, .4, .04), .4); rng = np.random.default_rng(6)
        for x, z, s_ in ((-2.5, 2.2, .42), (2.6, 1.9, .55), (2.2, -2.5, .38), (-2.7, -1.9, .5), (.2, 2.7, .30)): obj("al", v * s_ + [x, 1.2, z], g, al); obj("aln", v * s_ * .45 + [x, 1.1, z], g, pbr("aln", tuple(lin("#2c6b22")), .5))
        for k in range(9): obj("fil", *tube(np.array([[-4 + k * .95, 2.2, -2.9 + .5 * k + .05], [-4 + k * .95 + .86, 2.2, -2.9 + .5 * k + .47]]), .30, 24), al)
        pose(paramecie(.1, 20), (.15, 0, .55), 0, 2.1, 0, -14); pose(paramecie(.6, 160), (-.9, 1.0, -1.75), 0, 1.35, 0, 160)
    loupe("lmare", f, haut="#8fd0b0", bas="#2f7f78", tache=("#d7f5c8", "#ffffff"))
def i_lgrippe():
    def f():
        tapis("#e79a92", "#c25f5f", 2.6, .4, .8, 5, poil=2600)
        for x, y, z, t, s_ in ((-1.25, -.3, .95, 0, 1.12), (1.45, 0, 1.55, 20, .86), (.95, -.5, -1.0, 40, 1.05), (-1.75, .2, -1.65, 10, .80), (2.65, .5, -.1, 30, .58)): p = empty(); grippe(tour_=t, parent=p); pose(p, (x, y, z), 0, s_, -20 + t)
    loupe("lgrippe", f)
def i_langine():
    def f():
        tapis("#d96a62", "#a83a3c", 1.7, .75, .75, 8)
        for i, P in enumerate([[(-3.1, .1, 1.6), (-1.9, -.2, 2.1), (-.7, -.3, 1.5), (.3, -.3, 1.9), (1.4, -.2, 1.5), (2.4, 0, 2.2)], [(-2.7, 0, -.9), (-1.5, -.3, -.3), (-.4, -.4, -.7), (.8, -.4, -.1), (2.0, -.2, -.5), (3.0, 0, .1)], [(-1.9, .1, -2.5), (-.8, -.2, -2.0), (.4, -.2, -2.3), (1.5, -.1, -1.8)]]): chainette(P, .30, "#8f63c9", seed=i + 2, nom="sp")
    loupe("langine", f)
def poussieres(n, boite_, seed=9, r=(.01, .045), col="#d9fff0"):
    v, f = sphere(10, 7); rng = np.random.default_rng(seed); obj("pous", *join([(v * rng.uniform(*r) + [rng.uniform(*b) for b in boite_], f) for _ in range(n)]), pbr("pous", tuple(lin(col)), .4, emit=.5))
def monde(nom, w, h, mm, loc, cib, P, ec, fs, seed=5, spp=80):
    """le monde invisible de l'accueil : P = positions des cinq micro-organismes (x, y, z, échelle)"""
    sc = reset(w, h, spp); cadre(sc, .10, (.30, .62, .68), .30); flou(1700, 1000, E.OUTD / f"fl-{nom}.png", "#0c4a57", "#0a2f3b", ("#1f7f86", "#2f9a94", "#7fd6c4", "#e9a35c", "#58b7c9"), seed, 46, 7, (.02, .16)); ecran(E.OUTD / f"fl-{nom}.png", *ec, .8)
    x, y, z, s_ = P["para"]; pose(paramecie(.1, 25), (x, y, z), 0, s_, 0, -16); x, y, z, s_ = P["ecoli"]; pose(ecoli(.15, 0), (x, y, z), 0, s_, 0, 14); x, y, z, s_ = P["ecoli2"]; pose(ecoli(.55, 20, seed=3), (x, y, z), -14, s_, 0, -10)
    x, y, z, s_ = P["levure"]; pose(levure(), (x, y, z), 0, s_, 0, 0); pose(levure(bourg=0, seed=5), (x - 1.45 * s_, y + 1.6, z - .70 * s_), 30, s_ * .60); x, y, z, s_ = P["levure2"]; pose(levure(seed=6), (x, y, z), 160, s_, 0, 40)
    x, y, z, s_ = P["grippe"]; p = empty(); grippe(tour_=8, parent=p); pose(p, (x, y, z), 0, s_, -24); p = empty(); grippe(tour_=30, parent=p); x, y, z, s_ = P["grippe2"]; pose(p, (x, y, z), 0, s_, -10); x, y, z, s_ = P["vih"]; p = empty(); vih(tour_=12, parent=p); pose(p, (x, y, z), 0, s_, -24); p = empty(); vih(tour_=40, parent=p); x, y, z, s_ = P["vih2"]; pose(p, (x, y, z), 0, s_, 10)
    poussieres(90, ((-12, 12), (-4, 10), (-8, 8)), r=(.006, .024)); area((-8, -7, 12), 4, 3600, (1, .95, .86)); area((12, -8, 3), 6, 1000, (.6, .9, 1)); area((4, 9, 11), 6, 3800, (.55, .95, 1)); area((-12, 6, -5), 6, 1700, (.45, .95, .88)); area((0, -6, -10), 7, 420, (1, .72, .45)); c = cam(loc, cib, mm, fs); noter(nom, sc, c, {k: v[:3] for k, v in P.items()} | {k + '_r': (v[0] + v[3], v[1], v[2]) for k, v in P.items()}); fini(nom)
def i_hero(): monde("hero", 1800, 680, 50, (0, -22, 0), (0, 0, 0), dict(para=(.9, .6, .95, 2.25), ecoli=(.55, -.5, -1.7, .85), ecoli2=(3.4, 3.4, -1.6, .55), levure=(-3.35, .3, .95, .95), levure2=(-2.7, 9, -2.9, .7), grippe=(-6.2, -.3, -1.0, 1.35), grippe2=(-8.0, 9, 2.4, .85), vih=(5.55, -.2, -.5, 1.5), vih2=(6.0, 9, 2.9, .8)), (-17, 17, 14, -10, 10), .1)
def i_herom(): monde("herom", 1150, 780, 62, (0, -22, 0), (0, 0, 0), dict(para=(1.7, .6, 2.25, 2.7), ecoli=(1.2, -.5, -2.35, 1.0), ecoli2=(.5, 3.4, -.45, .62), levure=(-3.75, .3, 2.0, 1.12), levure2=(-1.9, 9, -5.0, .8), grippe=(-4.0, -.3, -1.75, 1.45), grippe2=(-1.7, 9, .3, .85), vih=(4.25, -.2, -1.35, 1.45), vih2=(7.0, 9, 1.6, .8)), (-15, 15, 14, -11, 11), .12)
def i_herop(): monde("herop", 900, 1050, 82, (0, -22, 0), (0, 0, 0), dict(para=(.45, .6, 2.95, 2.5), ecoli=(1.85, -.3, -.10, .92), ecoli2=(2.3, 4, 1.35, .45), levure=(-2.25, .2, .50, .86), levure2=(-4.2, 9, 5.0, .7), grippe=(-1.95, -.3, -2.45, 1.30), grippe2=(.2, 9, -1.7, .65), vih=(1.95, -.2, -2.45, 1.30), vih2=(4.6, 9, 4.9, .7)), (-13, 13, 14, -12, 12), .16, 6)

IMG = {k[2:]: v for k, v in list(globals().items()) if k.startswith("i_") and v.__module__ == __name__}
if __name__ == "__main__":
    E.OUTD = pathlib.Path(sys.argv[1]); E.OUTD.mkdir(parents=True, exist_ok=True)
    for n in sys.argv[2:]: IMG[n]()
