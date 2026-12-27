"""Drosophile (femelle) en 3D, unité : mm. y = avant, z = haut. mouche.py MODE SORTIE
   essai · dos vg+|vg- (vue de dessus détourée) · tour vg+|vg- (24 vues) · duo (les deux mouches, gros plan)"""
from outils3d import *
TAN, TAN2, BAND, DARK = lin("#d29a4e"), lin("#b9793a"), lin("#4a2a14"), lin("#2b170b")

def corps(rng):
    L = []
    # abdomen : 7 anneaux, bord arrière sombre
    n, k = 110, 56; t = np.linspace(0, 1, n); y = -.30 - 1.32 * t; seg = t * 6.6; fr = seg % 1
    r = .47 * np.power(np.clip(np.sin(np.pi * np.power(np.clip(t * .97 + .015, 0, 1), .80)), 0, 1), .58); r = r * (1 - .055 * smooth(.86, 1, fr) - .015 * (1 - smooth(0, .12, fr)))
    w = np.arange(k) * 2 * np.pi / k; V, C = [], []
    for i in range(n):
        zc = .02 - .20 * t[i] ** 2; s = np.stack([np.cos(w) * r[i], np.full(k, y[i]), np.sin(w) * r[i] * .84 + zc], -1); V.append(s)
        dors = smooth(-.25, .25, np.sin(w))[:, None]; b = smooth(.50, .66, fr[i]) * (1 - .3 * smooth(.95, 1, fr[i])) if seg[i] > .7 else .15; b = max(b, smooth(5.0, 6.2, seg[i]) * .75); mid = 1 + .25 * np.exp(-(np.cos(w) / .22) ** 2)[:, None]
        base = TAN * .95 + (TAN2 - TAN) * .3 * t[i]; c = base * (1 - np.clip(b * dors * mid, 0, 1)) + BAND * np.clip(b * dors * mid, 0, 1); C.append(np.broadcast_to(c, (k, 3)))
    V, C = np.vstack(V), np.vstack(C); F = [(i * k + j, i * k + (j + 1) % k, (i + 1) * k + (j + 1) % k, (i + 1) * k + j) for i in range(n - 1) for j in range(k)]; L.append((V, F, C)); ab = (V, w, n, k)
    # thorax, scutellum, tête
    v, f = sphere(64, 44); q = np.sign(v) * np.abs(v) ** .92; T = q * [.43, .56, .42] + [0, .16, .04]; T[:, 2] += .03 * np.exp(-((T[:, 1] - .2) / .3) ** 2)
    st = sum(np.exp(-((T[:, 0] - x) / .035) ** 2) for x in (-.16, 0, .16)) * smooth(.1, .3, T[:, 2]) * smooth(-.35, -.1, T[:, 1]); col = TAN2 * .82 * (1 - .32 * np.clip(st, 0, 1))[:, None]; L.append((T, f, col))
    S = v * [.215, .17, .10]; S[:, 0] *= 1 - .35 * smooth(.2, 1, -v[:, 1]); L.append((S + [0, -.41, .33], f, TAN2 * .85))
    L.append((v * [.17, .16, .17] + [0, .70, .02], f, TAN2 * .7))                                  # cou
    H = v * [.34, .20, .31] + [0, .87, .03]; L.append((H, f, TAN * .95 * (1 - .25 * np.exp(-(H[:, 0] / .09) ** 2) * (v[:, 2] > .3))[:, None]))
    L.append((v * [.13, .07, .2] + [0, 1.03, -.05], f, TAN))                                          # face
    for s in (-1, 1): L.append((v * [.05, .06, .055] + [s * .075, 1.09, .10], f, TAN)); L.append((v * [.045, .055, .085] + [s * .085, 1.13, .02], f, TAN2))   # antennes
    P = tube(spline([(0, .98, -.18), (0, 1.02, -.34), (0, 1.0, -.46)], 14), np.linspace(.075, .06, 14), 16); L.append((*P, TAN * .9)); L.append((v * [.10, .08, .05] + [0, 1.0, -.47], f, TAN * .8))
    for x, yy in ((0, .82), (-.045, .755), (.045, .755)): L.append((v * [.022, .022, .018] + [x, yy, .345], f, lin("#7a2410")))
    for s in (-1, 1): L.append((*tube(spline([(s * .34, -.22, .06), (s * .46, -.30, .10), (s * .52, -.36, .12)], 10), np.linspace(.028, .02, 10), 8), TAN * 1.1)); L.append((v * [.06, .075, .05] + [s * .55, -.39, .13], f, lin("#f0d79a")))   # balanciers
    return L, ab

def pattes(rng):
    L, H = [], []
    G = [[(.15, .48, -.26), (.24, .66, -.42), (.60, .98, -.16), (.80, 1.22, -.52), (.88, 1.62, -.64)], [(.17, .14, -.32), (.30, .16, -.44), (.92, .30, -.02), (1.22, .02, -.50), (1.58, -.18, -.64)], [(.15, -.10, -.32), (.28, -.18, -.42), (.80, -.58, -.02), (1.06, -1.10, -.50), (1.24, -1.62, -.64)]]
    for g in G:
        for s in (-1, 1):
            P = [np.array([p[0] * s, p[1] + rng.normal(0, .02), p[2]]) for p in g]
            for a, b, r0, r1, e in ((0, 1, .078, .062, 1), (1, 2, .048, .055, 1), (2, 3, .037, .031, 1)):
                n = 22; t = np.linspace(0, 1, n); R = r0 + (r1 - r0) * t; R = R * (.78 + .32 * np.sin(np.pi * np.clip(t * .94 + .03, 0, 1)) ** .6); up = np.array([0, 0, .035 if a == 1 else -.02]); C = P[a] + (P[b] - P[a]) * t[:, None] + up * np.sin(np.pi * t)[:, None]; L.append((*tube(C, R, 12), TAN * (.95 if a else .8)))
                d = P[b] - P[a]; d /= np.linalg.norm(d)
                for _ in range(26 if a else 6):
                    u = rng.uniform(.06, .97); w = rng.standard_normal(3); w -= d * (w @ d); w /= np.linalg.norm(w); H.append(hair(P[a] + (P[b] - P[a]) * u + w * R[int(u * (n - 1))] * .9, w * .55 + d, rng.uniform(.05, .085), .0035, bend=(0, 0, -.05)))
            C = spline([P[3], P[3] * .5 + P[4] * .5 + [0, 0, .015], P[4]], 6)                          # tarse : 5 articles
            for i in range(5):
                a, b = C[i], C[i + 1] ; t = np.linspace(0, 1, 9); L.append((*tube(a + (b - a) * (t * .97)[:, None], np.interp(t, [0, .8, 1], [.018, .025, .017]) * (1 - .06 * i), 9), TAN2 * (.8 - .08 * i)))
                for _ in range(7): w = rng.standard_normal(3); H.append(hair(a + (b - a) * rng.uniform(.1, .95), w * .5 + (b - a) * 8, .05, .003, bend=(0, 0, 0)))
            for q in (-1, 1): e = C[-1] - C[-2]; e /= np.linalg.norm(e); H.append(hair(C[-1], e + np.array([-e[1], e[0], 0]) * .5 * q, .06, .008, bend=(0, 0, -.35)))
    return L, H

def soies(ab, rng):
    H = []
    c, R = np.array([0, .16, .04]), np.array([.43, .56, .42])
    def onT(x, y): z = max(0, 1 - abs(x / R[0]) ** 2.174 - abs((y - .16) / R[1]) ** 2.174) ** .46 * R[2] + .04 + .03 * np.exp(-((y - .2) / .3) ** 2); n = np.array([x / R[0] ** 2, (y - .16) / R[1] ** 2, (z - .04) / R[2] ** 2]); return np.array([x, y, z - .004]), n / np.linalg.norm(n)
    for x in np.linspace(-.30, .30, 11):                                                              # petites soies en rangées
        for y in np.arange(-.30, .60, .062):
            if (x / R[0]) ** 2 + ((y - .16) / R[1]) ** 2 > .8: continue
            p, n = onT(x + rng.normal(0, .006), y + rng.normal(0, .008)); H.append(hair(p, n * .75 + [0, -1, 0], .09, .0048))
    for x, y, l in ((.15, -.02, .34), (.17, -.22, .42), (.34, .30, .26), (.38, .16, .28), (.36, -.08, .32), (.33, -.24, .34), (.24, .52, .2)):
        for s in (-1, 1): p, n = onT(s * x, y); H.append(hair(p, n * .7 + [0, -1, 0], l, .0105, n=9))
    for x, y, l in ((.15, -.47, .42), (.07, -.565, .46)):
        for s in (-1, 1): H.append(hair((s * x, y, .40), (s * (.25 if x > .1 else -.18), -1, .42), l, .0115, n=9))
    for x, y, z, d, l in ((.10, .80, .33, (.3, -.6, 1), .26), (.17, .78, .31, (.5, -.7, .8), .28), (.05, .86, .33, (.2, .9, .8), .2), (.13, .90, .30, (.1, .8, .9), .2), (.12, .96, .24, (.1, .9, .7), .18), (.03, .76, .34, (-.3, -.7, .8), .16)):
        for s in (-1, 1): H.append(hair((s * x, y, z), (s * d[0], d[1], d[2]), l, .0085, n=8))
    V, w, n, k = ab
    for _ in range(1500):                                                                             # soies de l'abdomen
        i, j = rng.integers(8, n - 3), rng.integers(0, k); p = V[i * k + j]; m = np.array([np.cos(w[j]), -.1, np.sin(w[j]) / .84]); last = (i / n * 6.6) % 1 > .7; H.append(hair(p, m * .35 + [0, -1, 0], .13 if last else .075, .0055 if last else .0035, n=5, k=4))
    for s in (-1, 1):                                                                                 # arista (plumeau de l'antenne)
        b = np.array([s * .11, 1.15, .06]); d = np.array([s * .8, .45, .30]); d /= np.linalg.norm(d); H.append(hair(b, d, .30, .008, bend=(0, 0, .1), n=8))
        for q in np.linspace(.2, .9, 7):
            for e in (1, -1): H.append(hair(b + d * .30 * q + [0, 0, .03 * q * q], d * .6 + np.array([0, .2, e]), .11 * (1.15 - q), .0035, bend=(0, 0, 0)))
    return H

def yeux():
    L = []; bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=5, radius=1); o = bpy.context.object; P = np.array([v.co[:] for v in o.data.vertices]); bpy.data.objects.remove(o)
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=1); o = bpy.context.object; sv = np.array([v.co[:] for v in o.data.vertices]); sf = [tuple(p.vertices) for p in o.data.polygons]; bpy.data.objects.remove(o)
    A = np.array([.175, .222, .295]); rot = np.array(Matrix.Rotation(math.radians(14), 3, "Y"))
    for s in (-1, 1):
        R = rot if s > 0 else rot.T; c = np.array([s * .275, .87, .035]); v, f = sphere(40, 28); L.append(((v * A * .975) @ R.T + c, f))
        P2 = P[(P[:, 0] * s > -.7)]; Q = P2[::1] * A; keep = np.arange(len(Q)); L += [((sv * [.0098, .0118, .0118] + Q[i]) @ R.T + c, sf) for i in keep]
    return join(L)

OUT = np.array([(0, .035), (.03, .075), (.08, .115), (.2, .165), (.4, .205), (.6, .21), (.8, .175), (.92, .105), (.985, .02), (1, -.045), (.975, -.13), (.89, -.215), (.72, -.285), (.52, -.30), (.35, -.275), (.22, -.225), (.14, -.165), (.08, -.115), (.03, -.075), (0, -.035)])
VEIN = [([(0, .02), (.05, .06), (.16, .115), (.28, .165), (.43, .209)], .0062), ([(.06, .055), (.16, .085), (.35, .118), (.6, .148), (.84, .160)], .0052), ([(.09, .055), (.18, .05), (.4, .046), (.7, .035), (.99, .012)], .0055), ([(.02, 0), (.12, .012), (.25, -.012), (.42, -.036), (.7, -.062), (.988, -.095)], .0052), ([(.10, .008), (.18, -.045), (.32, -.112), (.5, -.182), (.67, -.292)], .0052), ([(.43, .046), (.432, -.037)], .0045), ([(.655, -.058), (.635, -.262)], .0045), ([(.02, -.02), (.10, -.07), (.2, -.12)], .004)]
def aile(s, long, ang, rng, parent, mem, vein):
    """s = ±1 côté ; ang = angle (degrés) entre l'aile et l'arrière du corps"""
    Lg = 2.32 if long else .60
    def pos(u, v):
        z = .05 * np.sin(np.pi * np.clip(u, 0, 1)) + .018 * np.sin(v * 46 + 1) * np.sin(np.pi * np.clip(u, 0, 1)) - .28 * v * v * 4
        if not long: z = z + .10 * np.sin(u * 9 + v * 25) * u + .08 * np.sin(v * 38 - u * 12) * u; v = v * 1.35 + .05 * np.sin(u * 14)
        x = np.stack([s * v * Lg, -u * Lg, z * (Lg if long else Lg * 1.6)], -1); return x
    o = spline(np.vstack([OUT, OUT[:1]]), 170); m = 26; c = np.array([.42, -.04]); V = [pos(np.array([c[0]]), np.array([c[1]]))]; F = []
    for i in range(1, m + 1): q = c + (o - c) * i / m; V.append(pos(q[:, 0], q[:, 1]))
    V = np.vstack(V); k = len(o)
    for j in range(k - 1):
        F.append((0, 1 + j, 1 + j + 1))
        for i in range(m - 1): a = 1 + i * k; F.append((a + j, a + k + j, a + k + j + 1, a + j + 1))
    R = Matrix.Translation((s * .33, -.02, .26)) @ Matrix.Rotation(math.radians(ang * s), 4, "Z") @ Matrix.Rotation(math.radians((4 if long else 24)), 4, "X") @ Matrix.Rotation(math.radians(s * (-7 if long else -14)), 4, "Y")
    A = obj("aile", V, F, mem, parent=parent); A.matrix_local = R
    T = []
    for P, r in VEIN if long else [VEIN[0], VEIN[2], VEIN[4]]: C = spline(P, 40); T.append(tube(pos(C[:, 0], C[:, 1]), np.linspace(r * 1.35, r * .85, 40) * (2.32 if long else 1.7), 8))
    cst = spline(OUT[:9], 80); T.append(tube(pos(cst[:, 0], cst[:, 1]), np.linspace(.021, .010, 80) * (1 if long else .8), 8)); bord = spline(OUT[8:], 90); T.append(tube(pos(bord[:, 0], bord[:, 1]), .0045, 6))
    for i in range(3, 78, 1): p = pos(cst[i:i + 1, 0], cst[i:i + 1, 1])[0]; T.append(hair(p, (s * .9, -.8, .15), .05 if long else .04, .0035, bend=(0, 0, 0), n=4, k=4))
    if long:
        for i in range(2, 88): p = pos(bord[i:i + 1, 0], bord[i:i + 1, 1])[0]; n = bord[i] - c; T.append(hair(p, (s * n[1] * 1.5, -n[0] - .3, 0), .04, .0022, bend=(0, 0, 0), n=3, k=3))
    W = obj("nervures", *join(T), vein, parent=parent); W.matrix_local = R

def mouche(long, ang=34, seed=3):
    rng = np.random.default_rng(seed); e = empty()
    chit = pbr("chitine", rough=.38, sss=.18, sssr=(.25, .12, .05), sc=.12, coat=.25, vcol=True, bump=(26, .12, .01)); soie = pbr("soie", tuple(DARK), .35, spec=.6); oeil = pbr("oeil", tuple(lin("#a81a10")), .28, sss=.25, sssr=(.2, .02, .01), sc=.05, coat=.4)
    def b(nt, p):                                                                                      # membrane : voile fumé, irisé
        N, L = nt.nodes, nt.links; tr = N.new("ShaderNodeBsdfTransparent"); tr.inputs[0].default_value = (.80, .78, .70, 1); gl = N.new("ShaderNodeBsdfPrincipled"); I = gl.inputs; I["Base Color"].default_value = (.62, .58, .50, 1); I["Roughness"].default_value = .22; I["Specular IOR Level"].default_value = 1; I["Thin Film Thickness"].default_value = 420; I["Thin Film IOR"].default_value = 1.9; I["Coat Weight"].default_value = .6
        n = N.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = 2.2; tc = N.new("ShaderNodeTexCoord"); L.new(tc.outputs["Object"], n.inputs["Vector"]); mr = N.new("ShaderNodeMapRange"); mr.inputs["To Min"].default_value = 330; mr.inputs["To Max"].default_value = 560; L.new(n.outputs["Fac"], mr.inputs[0]); L.new(mr.outputs[0], I["Thin Film Thickness"])
        n2 = N.new("ShaderNodeTexNoise"); n2.inputs["Scale"].default_value = 90; L.new(tc.outputs["Object"], n2.inputs["Vector"]); bu = N.new("ShaderNodeBump"); bu.inputs["Strength"].default_value = .25; bu.inputs["Distance"].default_value = .006; L.new(n2.outputs["Fac"], bu.inputs["Height"]); L.new(bu.outputs[0], I["Normal"])
        lw = N.new("ShaderNodeLayerWeight"); lw.inputs[0].default_value = .35; ma = N.new("ShaderNodeMath"); ma.operation = "MULTIPLY_ADD"; ma.inputs[1].default_value = .45; ma.inputs[2].default_value = .34 if long else .70; L.new(lw.outputs["Fresnel"], ma.inputs[0]); mx = N.new("ShaderNodeMixShader"); L.new(ma.outputs[0], mx.inputs[0]); L.new(tr.outputs[0], mx.inputs[1]); L.new(gl.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], N["Material Output"].inputs[0])
    mem = mat("membrane" + str(long), b); vein = pbr("nervure", tuple(lin("#7c4f22")), .4)
    L, ab = corps(rng); P, H = pattes(rng); H += soies(ab, rng); v, f, c = join(L + P); obj("corps", v, f, chit, c, parent=e); obj("soies", *join(H), soie, parent=e); obj("yeux", *yeux(), oeil, parent=e)
    for s in (-1, 1): aile(s, long, ang if long else 58, rng, e, mem, vein)
    return e

def eclairage(k=1):
    area((-5, 4, 7), 2.5, 620 * k, (1, .95, .88)); area((6, 1, 5), 4, 210 * k, (.87, .93, 1)); area((0, -7, 5), 3, 260 * k, (1, 1, 1))

if __name__ == "__main__":
    mode = sys.argv[1]; out = pathlib.Path(sys.argv[-1]); out.mkdir(parents=True, exist_ok=True); long = "vg-" not in sys.argv
    if mode == "essai":
        sc = reset(720, 560, 20); cadre(sc, 0, force=.5); mouche(long); sol(tuple(lin("#e9e6dd")), z=-.66); eclairage(); c = camera(0, (0, 6.5, 5.6), persp=62); c.location = (4.2, 5.2, 5.0); viser(c, (0, -.25, -.1)); render(out / f"essai-{'l' if long else 'v'}.png")
    if mode == "dos":
        sc = reset(1000, 1000, int(sys.argv[3]) if len(sys.argv) > 4 else 64, True); cadre(sc, .1, force=.6); mouche(long); eclairage(); camera(4.3, (0, -.55, 12)); render(out / f"dos-{'l' if long else 'v'}.png")
    if mode == "tour":                                               # 24 vues autour de l'axe vertical, caméra plongeante
        k = "l" if long else "v"; N = 24; sc = reset(480, 372, 24); cadre(sc, .12, force=.5); e = mouche(long); sol(tuple(lin("#efece4")), z=-.66); eclairage(); c = camera(0, persp=66); c.location = (0, -7.5, 7.0); viser(c, (0, -.20, -.22))
        for i in range(N): e.matrix_world = Matrix.Rotation(2 * math.pi * i / N + math.pi, 4, "Z") @ Matrix.Translation((0, .42, 0)); render(out / f"tour-{k}-{i:02d}.png")
    if mode == "pupe":                                               # pupe : même cadrage que le tour, avant la naissance
        sc = reset(480, 372, 32); cadre(sc, .12, force=.5); v, f = sphere(110, 90); q = np.stack([v[:, 0] * .56, v[:, 2] * 1.45, v[:, 1] * .52], -1); t = (v[:, 2] + 1) / 2; q *= (1 - .035 * (np.abs(np.sin(t * np.pi * 9)) ** 6))[:, None] * [1, 1, 1]; c = lin("#a5642a") * (1 - .35 * (np.abs(np.sin(t * np.pi * 9)) ** 8))[:, None]
        o = obj("pupe", q + [0, 0, .5 - .66], f, pbr("pupe", rough=.35, sss=.35, sssr=(.4, .2, .08), sc=.25, coat=.4, vcol=True, bump=(12, .2, .02)), c)
        for s in (-1, 1): v2, f2 = tube(spline([(s * .16, 1.30, -.10), (s * .28, 1.52, .02), (s * .36, 1.70, .14)], 12), np.linspace(.05, .035, 12), 10); obj("st", v2, f2, pbr("st", tuple(lin("#8a4f1f")), .4), parent=o)
        o.rotation_euler = (0, 0, math.radians(125)); sol(tuple(lin("#efece4")), z=-.66); eclairage(); c = camera(0, persp=66); c.location = (0, -7.5, 7.0); viser(c, (0, -.20, -.22)); render(out / "pupe.png")
    if mode == "duo":                                                # gros plan des deux mouches, faible profondeur de champ
        sc = reset(1240, 600, 64); cadre(sc, .15, (.75, .85, .8), .45); sol(tuple(lin("#dfe6d6")), z=-.66); a = mouche(True, 36); b = mouche(False)
        a.matrix_world = Matrix.Translation((-2.35, .1, 0)) @ Matrix.Rotation(math.radians(158), 4, "Z"); b.matrix_world = Matrix.Translation((2.1, -.05, 0)) @ Matrix.Rotation(math.radians(200), 4, "Z"); eclairage(1.25)
        c = camera(0, persp=56); c.location = (0, -11.0, 8.6); viser(c, (-.1, -.12, -.2)); c.data.dof.use_dof = True; c.data.dof.focus_distance = 13.4; c.data.dof.aperture_fstop = .35; render(out / "duo.png")
