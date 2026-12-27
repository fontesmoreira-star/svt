"""Cellule, noyau, ADN, cellules reproductrices. cellule.py MODE [échantillons] SORTIE
   tissu (cellules de l'aile) · noyau · adn · gametes (ovule, spermatozoide, pollen : détourés) · rond (cellule ronde détourée, pour la méiose)"""
from outils3d import *
from mathutils import noise as mn
def voile(name, col, a0, a1, rough=.25, bump=None, emit=0):
    """matière translucide : transparente de face (a0), opaque sur les bords (a1)"""
    def b(nt, p):
        N, L = nt.nodes, nt.links; I = p.inputs; I["Base Color"].default_value = (*col, 1); I["Roughness"].default_value = rough; I["Coat Weight"].default_value = .3; I["Subsurface Weight"].default_value = .2
        if emit: I["Emission Color"].default_value = (*col, 1); I["Emission Strength"].default_value = emit
        if bump: tc = N.new("ShaderNodeTexCoord"); n = N.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = bump[0]; n.inputs["Detail"].default_value = 5; L.new(tc.outputs["Object"], n.inputs["Vector"]); u = N.new("ShaderNodeBump"); u.inputs["Strength"].default_value = bump[1]; u.inputs["Distance"].default_value = bump[2]; L.new(n.outputs["Fac"], u.inputs["Height"]); L.new(u.outputs[0], I["Normal"])
        t = N.new("ShaderNodeBsdfTransparent"); t.inputs[0].default_value = (*(1 - (1 - col) * .12), 1); lw = N.new("ShaderNodeLayerWeight"); lw.inputs[0].default_value = .45; r = N.new("ShaderNodeMapRange"); r.inputs["From Min"].default_value = .05; r.inputs["From Max"].default_value = .85; r.inputs["To Min"].default_value = a0; r.inputs["To Max"].default_value = a1; L.new(lw.outputs["Facing"], r.inputs[0])
        m = N.new("ShaderNodeMixShader"); L.new(r.outputs[0], m.inputs[0]); L.new(t.outputs[0], m.inputs[1]); L.new(p.outputs[0], m.inputs[2]); L.new(m.outputs[0], N["Material Output"].inputs[0])
    return mat(name, b)
def bosse(v, amp, ech, seed=0): n = np.array([mn.noise(Vector((p * ech + seed).tolist())) for p in v]); return v * (1 + amp * n)[:, None]
def fibre(c, R, n, ep, rng, col, m, plat=1.):
    """filament sinueux dans une boule de centre c, rayon R"""
    p = rng.normal(0, .3, 3) * R; d = rng.standard_normal(3); P = [p.copy()]
    for _ in range(n): d = d * .95 + rng.standard_normal(3) * .52 - p / R * max(0, np.linalg.norm(p) / R - .55) * 3.2; d /= np.linalg.norm(d); p = p + d * R * .24; P.append(p.copy())
    C = spline(np.array(P) * [1, 1, plat], n * 14) + c; return obj("fibre", *tube(C, ep, 10), m)

if __name__ == "__main__":
    mode = sys.argv[1]; spp = int(sys.argv[2]) if len(sys.argv) > 3 else 64; out = pathlib.Path(sys.argv[-1]); out.mkdir(parents=True, exist_ok=True); rng = np.random.default_rng(8)
    if mode == "tissu":
        sc = reset(1200, 860, spp); cadre(sc, .15, (.95, .9, .85), .55); sol(tuple(lin("#f1e4d2")), z=-.9)
        memb = voile("memb", lin("#f6d3a6"), .08, .92, .3, (3, .35, .05)); noy = voile("noy", lin("#7a4fc0"), .62, .98, .35, (9, .5, .03)); mito = pbr("mito", tuple(lin("#e2702f")), .4, sss=.3, sc=.05, bump=(18, .5, .02)); ves = pbr("ves", tuple(lin("#f4d25a")), .3, sss=.4, sc=.05); ret = voile("ret", lin("#5aa6a0"), .75, .98)
        a, b = 1.62, 1.18; G = [(0, 0)] + [(x, y) for x, y in ((-2 * a - .03, .05), (2 * a + .03, -.04), (-a, 2 * b + .02), (a, 2 * b - .01), (-a, -2 * b), (a + .04, -2 * b - .02))]
        for k, (x, y) in enumerate(G):
            v, f = sphere(120, 70); e = 5.0; q = np.sign(v) * np.abs(v) ** (2 / e); q = q / np.power((np.abs(q) ** e).sum(1), 1 / e)[:, None] * [a, b, .8]; q = bosse(q, .055, 1.1, k * 7.3); q[:, 0] *= 1 + .05 * np.sin(q[:, 1] * 2 + k); obj("cel", q + [x, y, 0], f, memb)
            c = np.array([x + (.32 if k == 0 else rng.uniform(-.4, .4)), y + (-.04 if k == 0 else rng.uniform(-.25, .25)), .0]); v, f = sphere(80, 50); obj("noyau", bosse(v, .03, 1.6, k) * [.52, .50, .50] + c, f, noy); obj("nucleole", v * .16 + c + [.1, .12, .42], f, pbr("nuc", tuple(lin("#4d2a8c")), .5, sss=.2))
            pris = [(c[0], c[1], .72)]
            for i in range(9 if k == 0 else 7):
                for _ in range(60):
                    px, py = x + rng.uniform(-1.3, 1.3), y + rng.uniform(-.88, .88)
                    if all(math.hypot(px - u, py - w) > r + .22 for u, w, r in pris): break
                else: continue
                pris.append((px, py, .16)); an = rng.uniform(0, np.pi); t = np.linspace(-1, 1, 30)[:, None]; C = np.array([px, py, rng.uniform(-.1, .35)]) + t * .21 * [np.cos(an), np.sin(an), .15] + (t ** 2) * .06 * np.array([-np.sin(an), np.cos(an), 0]); obj("mito", *tube(C, .088 * np.sqrt(np.clip(1 - np.abs(t[:, 0]) ** 4, .02, 1)), 18), mito)
            for i in range(14): an = rng.uniform(0, 6.28); r = rng.uniform(.65, 1.0); vv, ff = sphere(20, 14); obj("ves", vv * rng.uniform(.03, .055) + [x + np.cos(an) * r * 1.3, y + np.sin(an) * r * .9, rng.uniform(.1, .5)], ff, ves)
            for i in range(3):                                                                         # réticulum : lames autour du noyau
                t = np.linspace(-1.0, .9, 90) + (2.6 if k % 2 else 3.0); r = .64 + .085 * i + .018 * np.sin(t * 5 + i); C = np.stack([np.cos(t) * r, np.sin(t) * r * .95, .1 - .05 * i + 0 * t], -1) + c; obj("ret", *tube(C, .026, 10), ret)
        area((-6, 5, 7), 2.5, 900, (1, .96, .9)); area((6, 0, 5), 4, 260, (.88, .93, 1)); camera(4.1, (0, 0, 9)); render(out / "tissu.png")
    if mode == "noyau":
        sc = reset(1200, 860, spp); cadre(sc, .2, (.9, .88, 1), .5); sol(tuple(lin("#d8bfa0")), z=-2.2)
        env = voile("env", lin("#8a62cf"), .03, .95, .4, (4.5, .6, .06)); v, f = sphere(160, 100); obj("env", bosse(v, .02, 1.5) * [1.62, 1.62, 1.5], f, env); obj("fond", bosse(v, .02, 1.5) * [1.58, 1.58, 1.4] - [0, 0, .25], [q for q in f if np.mean([v[i][2] for i in q]) < -.1], pbr("fondn", tuple(lin("#efe6fb")), .8))
        P = pbr("pore", tuple(lin("#5c3a9a")), .45, sss=.1); n = 150; i = np.arange(n) + .5; ph = np.arccos(1 - 2 * i / n); th = np.pi * (1 + 5 ** .5) * i; D = np.stack([np.cos(th) * np.sin(ph), np.sin(th) * np.sin(ph), np.cos(ph)], -1)
        for d in D:
            if d[2] > .80 or d[2] < -.1: continue
            u = np.cross(d, [0, 0, 1.]); u /= np.linalg.norm(u); w = np.cross(d, u); t = np.linspace(0, 2 * np.pi, 25); C = d * np.array([1.62, 1.62, 1.5]) + .058 * (np.cos(t)[:, None] * u + np.sin(t)[:, None] * w); obj("pore", *tube(C, .018, 8, cap=False), P)
        cols = ["#2f7fb8", "#e08a2c"] * 4; cent = [(0, 0)] + [(np.cos(i * 2 * np.pi / 7 + .3) * 1.0, np.sin(i * 2 * np.pi / 7 + .3) * 1.0) for i in range(7)]
        for i, (c, h) in enumerate(zip(cent, cols)): m = pbr("fib" + h, tuple(lin(h)), .42, sss=.1, sc=.02, coat=.2, bump=(40, .7, .02)); fibre(np.array([c[0] * 1.02, c[1] * 1.02, .10 + .22 * (i % 3)]), .46, 30, .032, rng, h, m, .5)
        area((-6, 5, 7), 2.2, 1000, (1, .96, .92)); area((6, -1, 6), 4, 320, (.88, .93, 1)); camera(4.75, (0, 0, 9)); render(out / "noyau.png")
    if mode == "adn":
        W, H = 1200, 860; sc = reset(W, H, spp); cadre(sc, .15, (.8, .88, .95), .5); sol(tuple(lin("#f3f0e7")), z=-1.9)
        L, tours, R = 11.2, 4.6, 1.0; n = 700; x = np.linspace(-L / 2, L / 2, n); w = x / L * tours * 2 * np.pi; gx = .27 * L; dans = lambda x: abs(x) < gx
        coul = lambda x, a, b: np.where((np.abs(x) < gx)[:, None], lin(a), lin(b)); m = pbr("adn", rough=.34, coat=.35, sss=.08, sc=.05, vcol=True)
        for ph, c1, c2 in ((0, "#2f7fb8", "#9db4c2"), (2.35, "#14527f", "#7f97a6")):
            C = np.stack([x, np.sin(w + ph) * R, np.cos(w + ph) * R], -1); v, f = tube(C, .125, 16); k = coul(x, c1, c2); obj("brin", v, f, m, np.vstack([np.repeat(k, 16, 0), k[[0, -1]]]))
        BA = [("#e2574c", "#3f9b57"), ("#f2b632", "#7a55b8")]; nb = int(tours * 10.5); M = []
        for i in range(nb):
            u = -L / 2 + L * (i + .5) / nb; a = u / L * tours * 2 * np.pi; p, q = (np.array([u, np.sin(a + h) * R, np.cos(a + h) * R]) for h in (0, 2.35)); mid = p + (q - p) * (.55 if i % 2 else .45); cp = BA[rng.integers(0, 2)]; cp = cp[::-1] if rng.uniform() < .5 else cp; g = (lin("#c5ced2"), lin("#b2bdc2"))
            for a1, b1, cc, gg in ((p, mid, cp[0], g[0]), (mid, q, cp[1], g[1])): t = np.linspace(.0, .97, 6)[:, None]; v, f = tube(a1 + (b1 - a1) * t, .078, 12); M.append((v, f, lin(cc) if dans(u) else gg))
        obj("bases", *join(M)[:2], m, join(M)[2]); area((-5, 5, 7), 2.5, 950, (1, .97, .92)); area((6, -2, 5), 4, 300, (.88, .93, 1)); area((0, 6, -.5), 4, 120); camera(9.6, (0, 0, 9)); render(out / "adn.png")
    if mode == "gametes":
        def pose(nom, px=300): sc = reset(px, px, spp, True); cadre(sc, .2, force=.5); area((-4, 4, 6), 2, 420, (1, .96, .9)); area((5, 0, 4), 3, 110, (.88, .93, 1)); camera(2.5, (0, 0, 9)); return sc
        pose("ovule"); v, f = sphere(100, 64); obj("zone", v * 1.12, f, voile("zone", lin("#e8b7a0"), .06, .8, .3)); obj("ov", bosse(v, .012, 6) * .93, f, voile("ovm", lin("#f0b08a"), .55, .97, .4, (14, .4, .03))); obj("on", v * .34 + [.18, .1, .35], f, pbr("on", tuple(lin("#8a62cf")), .45, sss=.3)); render(out / "ovule.png")
        pose("sperm"); m = pbr("sp", tuple(lin("#5d9fd0")), .35, sss=.25, sc=.1, coat=.3); obj("tete", v * [.27, .20, .15] @ np.array(Matrix.Rotation(-.75, 3, "Z")) + [.62, .62, 0], f, m); C = spline([(.46, .45, 0), (.30, .27, 0), (.02, .16, 0), (-.14, -.14, 0), (-.46, -.24, 0), (-.62, -.58, 0), (-.98, -.72, 0)], 90); obj("fl", *tube(C, np.interp(np.linspace(0, 1, 90), [0, .16, .2, 1], [.085, .075, .045, .014]), 12), m); render(out / "sperm.png")
        pose("pollen"); m = pbr("po", tuple(lin("#e8b63a")), .55, sss=.2, sc=.1, bump=(30, .6, .03)); q = v * 1.02; th = np.arctan2(v[:, 1], v[:, 0]); sil = np.exp(-(np.sin(1.5 * (th - .5)) / .10) ** 2) * smooth(.95, .5, np.abs(v[:, 2])); obj("po", q * (1 - .13 * sil)[:, None] @ np.array(Matrix.Rotation(.75, 3, "X")), f, m); render(out / "pollen.png")
    if mode == "rond":
        sc = reset(560, 560, spp, True); cadre(sc, .2, (.95, .9, .85), .6); v, f = sphere(140, 90); obj("cy", bosse(v, .006, 2.5), f, voile("cy", lin("#f2c592"), .52, .96, .4, (7, .35, .03))); area((-4, 4, 6), 2, 420, (1, .96, .9)); area((5, 0, 4), 3, 130, (.88, .93, 1)); camera(2.06, (0, 0, 9)); render(out / "rond.png")
