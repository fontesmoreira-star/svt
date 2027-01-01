"""La rue des électrons (physique-chimie 2nde, tableau périodique) : immeuble en coupe, façade du tableau, labo des familles, lunette, Golem,
   échantillons des 18 premiers éléments, bécher, enseigne au néon.
   electrons.py DOSSIER IMAGE [IMAGE…]   (RES=40 : essai rapide). Images : dictionnaire IMG, en bas. Rangement dans pc_img.js : ranger.py pc DOSSIER
   Les scènes de rue utilisent les échantillons comme textures : calculer d'abord « el » (les 18 vignettes).
   Unité : le mètre ; x vers la droite, y vers le fond, z vers le haut ; façades dans le plan y = 0."""
import elevage as E
from elevage import *
from base_mars import boite, boule, cyl, P_, lumineux, membre
from PIL import Image, ImageDraw, ImageFilter
POLICE = pathlib.Path("/tmp/titres-svt.ttf")          # police des titres convertie en .ttf (pip install fonttools brotli)
if not POLICE.exists():
    from fontTools.ttLib import TTFont
    f = TTFont(pathlib.Path(__file__).resolve().parents[2] / "outils/police/titres.woff2"); f.flavor = None; f.save(POLICE)
SYM = "H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar".split()
COL = [1, 2, 13, 14, 15, 16, 17, 18]
POS = [(1, 1), (1, 18)] + [(p, c) for p in (2, 3) for c in COL]
AMBRE, BLEU, CYAN = "#ffb04a", "#3f8cff", "#48dcff"

# ---------------------------------------------------------------- outils
def texte(t, x, y, z, h, m, ep=.02, bev=.004, ancre="CENTER", rx=90):
    c = bpy.data.curves.new("t", "FONT"); c.body = t; c.size = h; c.extrude = ep; c.bevel_depth = bev; c.align_x = ancre; c.align_y = "CENTER"; c.font = bpy.data.fonts.load(str(POLICE), check_existing=True)
    o = bpy.data.objects.new("t", c); bpy.context.collection.objects.link(o); o.data.materials.append(m); o.location = (x, y, z); o.rotation_euler = (math.radians(rx), 0, 0); return o
def point(loc, e, col, r=.12): l = bpy.data.lights.new("p", "POINT"); l.energy = e; l.color = tuple(lin(col)); l.shadow_soft_size = r; o = bpy.data.objects.new("p", l); bpy.context.collection.objects.link(o); o.location = loc; return o
def rect(loc, sx, sy, e, col, cible): o = area(loc, sx, e, tuple(lin(col)), cible); o.data.shape = "RECTANGLE"; o.data.size_y = sy; return o
def brique(nom, c1, c2, joint, ech=3.2, axe=0):
    """mur de briques ; axe 0 : façade (x, z), axe 1 : côté (y, z)"""
    def b(nt, p):
        N, L = nt.nodes, nt.links; tc = N.new("ShaderNodeTexCoord"); s = N.new("ShaderNodeSeparateXYZ"); k = N.new("ShaderNodeCombineXYZ"); L.new(tc.outputs["Object"], s.inputs[0]); L.new(s.outputs[axe], k.inputs[0]); L.new(s.outputs[2], k.inputs[1])
        t = N.new("ShaderNodeTexBrick"); t.inputs["Scale"].default_value = ech; t.inputs["Mortar Size"].default_value = .018; t.inputs["Mortar Smooth"].default_value = .3; t.inputs["Bias"].default_value = -.1; t.inputs["Color1"].default_value = (*lin(c1), 1); t.inputs["Color2"].default_value = (*lin(c2), 1); t.inputs["Mortar"].default_value = (*lin(joint), 1); L.new(k.outputs[0], t.inputs["Vector"])
        n = N.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = 2.3; n.inputs["Detail"].default_value = 7; L.new(tc.outputs["Object"], n.inputs["Vector"]); mx = N.new("ShaderNodeMix"); mx.data_type = "RGBA"; mx.blend_type = "OVERLAY"; mx.inputs[0].default_value = .55; L.new(t.outputs["Color"], mx.inputs[6]); L.new(n.outputs["Color"], mx.inputs[7]); hs = N.new("ShaderNodeHueSaturation"); hs.inputs["Saturation"].default_value = .9; L.new(mx.outputs[2], hs.inputs["Color"]); L.new(hs.outputs[0], p.inputs["Base Color"])
        u = N.new("ShaderNodeBump"); u.inputs["Strength"].default_value = .7; u.inputs["Distance"].default_value = .03; u.invert = True; L.new(t.outputs["Fac"], u.inputs["Height"]); u2 = N.new("ShaderNodeBump"); u2.inputs["Strength"].default_value = .25; u2.inputs["Distance"].default_value = .02; n2 = N.new("ShaderNodeTexNoise"); n2.inputs["Scale"].default_value = 30; L.new(tc.outputs["Object"], n2.inputs["Vector"]); L.new(n2.outputs["Fac"], u2.inputs["Height"]); L.new(u.outputs[0], u2.inputs["Normal"]); L.new(u2.outputs[0], p.inputs["Normal"]); p.inputs["Roughness"].default_value = .82
    return mat(nom, b)
def parquet(nom, c1, c2):
    def b(nt, p):
        N, L = nt.nodes, nt.links; tc = N.new("ShaderNodeTexCoord"); t = N.new("ShaderNodeTexBrick"); t.inputs["Scale"].default_value = 2.4; t.inputs["Mortar Size"].default_value = .006; t.inputs["Brick Width"].default_value = .9; t.inputs["Row Height"].default_value = .22
        t.inputs["Color1"].default_value = (*lin(c1), 1); t.inputs["Color2"].default_value = (*lin(c2), 1); t.inputs["Mortar"].default_value = (*(lin(c1) * .3), 1); L.new(tc.outputs["Object"], t.inputs["Vector"]); L.new(t.outputs[0], p.inputs["Base Color"]); p.inputs["Roughness"].default_value = .38
    return mat(nom, b)
def papier(nom, c1, c2, pas=.17):
    """papier peint à fines rayures"""
    def b(nt, p):
        N, L = nt.nodes, nt.links; tc = N.new("ShaderNodeTexCoord"); w = N.new("ShaderNodeTexWave"); w.wave_type = "BANDS"; w.bands_direction = "X"; w.inputs["Scale"].default_value = .314 / pas; L.new(tc.outputs["Object"], w.inputs["Vector"]); r = N.new("ShaderNodeValToRGB"); r.color_ramp.interpolation = "CONSTANT"; r.color_ramp.elements[1].position = .5; r.color_ramp.elements[0].color = (*lin(c1), 1); r.color_ramp.elements[1].color = (*lin(c2), 1); L.new(w.outputs[0], r.inputs[0]); L.new(r.outputs[0], p.inputs["Base Color"]); p.inputs["Roughness"].default_value = .8
    return mat(nom, b)
def verre_(nom="verre", teinte="#eefaff", a0=.05, a1=.55):
    """verre mince : transparent de face, reflets sur les bords"""
    def b(nt, p):
        N, L = nt.nodes, nt.links; t = N.new("ShaderNodeBsdfTransparent"); t.inputs[0].default_value = (*(.35 + .65 * lin(teinte)), 1); g = N.new("ShaderNodeBsdfGlossy"); g.inputs["Roughness"].default_value = .04; g.inputs[0].default_value = (1, 1, 1, 1)
        lw = N.new("ShaderNodeLayerWeight"); lw.inputs[0].default_value = .35; r = N.new("ShaderNodeMapRange"); r.inputs["To Min"].default_value = a0; r.inputs["To Max"].default_value = a1; L.new(lw.outputs["Facing"], r.inputs[0]); mx = N.new("ShaderNodeMixShader"); L.new(r.outputs[0], mx.inputs[0]); L.new(t.outputs[0], mx.inputs[1]); L.new(g.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], N["Material Output"].inputs[0])
    return mat(nom, b)
def gaz(nom, col, force=1.0, dens=.5):
    """gaz lumineux ou coloré : voile émissif plus dense au centre"""
    c = lin(col)
    def b(nt, p):
        N, L = nt.nodes, nt.links; t = N.new("ShaderNodeBsdfTransparent"); t.inputs[0].default_value = (*(1 - (1 - c) * .5), 1); e = N.new("ShaderNodeEmission"); e.inputs[0].default_value = (*c, 1); e.inputs[1].default_value = force
        lw = N.new("ShaderNodeLayerWeight"); lw.inputs[0].default_value = .5; r = N.new("ShaderNodeMapRange"); r.inputs["To Min"].default_value = dens; r.inputs["To Max"].default_value = 0; L.new(lw.outputs["Facing"], r.inputs[0]); mx = N.new("ShaderNodeMixShader"); L.new(r.outputs[0], mx.inputs[0]); L.new(t.outputs[0], mx.inputs[1]); L.new(e.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], N["Material Output"].inputs[0])
    return mat(nom, b)
def eclat(rng, c, r, m, n=12, et=(1, 1, 1)):
    """éclat de cristal : enveloppe convexe de points tirés sur une sphère, facettes planes"""
    import bmesh
    b = bmesh.new(); q = rng.standard_normal((n, 3)); q /= np.linalg.norm(q, axis=1)[:, None]; q = q * np.asarray(et) * r * rng.uniform(.8, 1.1, (n, 1)); [b.verts.new(v) for v in q]; bmesh.ops.convex_hull(b, input=b.verts)
    me = bpy.data.meshes.new("ec"); b.to_mesh(me); b.free(); me.materials.append(m); o = bpy.data.objects.new("ec", me); bpy.context.collection.objects.link(o); o.location = c; bv = o.modifiers.new("b", "BEVEL"); bv.width = r * .03; bv.segments = 2; return o
def bloc(rng, c, r, m, rugo=.12, et=(1, 1, 1), seed=1): v, f = sphere(90, 60); k = np.abs(v).max(1); q = v / (.55 + .45 * k)[:, None] * np.asarray(et) * (1 + rugo * bruit(v, 2.6, seed, 5))[:, None] * r; return obj("bl", q + np.asarray(c), f, m)

# ---------------------------------------------------------------- échantillons des 18 éléments (vignettes carrées)
def ampoule_gaz(col=None, force=3, dens=.8, fil=False, liq=None):
    """ampoule de verre scellée, posée sur un socle ; col : lueur ou couleur du gaz"""
    P = [(0, -1.0), (.30, -.98), (.62, -.78), (.74, -.35), (.74, .15), (.60, .62), (.26, .92), (.12, 1.05), (.10, 1.40), (.05, 1.52), (0, 1.54)]; Q = spline([(a, 0, b) for a, b in P], 60); v, f = tour([(max(0, a), c) for a, _, c in Q], 72); obj("amp", v, f, verre_("vamp", "#eaf8ff", .05, .75))
    if col: v2, f2 = tour([(max(0, a) * .90, c * .93 - .02) for a, _, c in Q if c < 1.0] + [(0, .93)], 72); obj("gaz", v2, f2, gaz("g" + col, col, force, dens)); force > 1.1 and point((0, 0, 0), 22, col, .5)
    if fil:
        al = P_("#b9c2c8", .25, metal=1)
        for s in (-1, 1): cyl((s * .26, 0, -1.0), (s * .26, 0, -.45), .035, al); boite(s * .26 - .11, s * .26 + .11, -.05, .05, -.5, .05, al, .02)
    if liq: v3, f3 = tour([(max(0, a) * .93, c * .96) for a, _, c in Q if c < .05] + [(.68, .05), (0, .05)], 72); obj("liq", v3, f3, pbr("liq", tuple(lin(liq)), .03, trans=.92, ior=1.2, coat=.3))
def scene_el(z, w=300, spp=72):
    s = SYM[z - 1]; sc = reset(w, w, spp); cadre(sc, .45, tuple(lin("#4a78c0")), .7, "AgX - Punchy"); rng = np.random.default_rng(z + 40); gazeux = s in "H He N O F Ne Cl Ar".split()
    boite(-9, 9, -9, 9, -1.3, -1.02, P_("#1a2f57", .32, coat=.5), .05); o = boite(-9, 9, 5, 5.4, -3, 9, P_("#1d3a70", .9), 0)
    area((-4, -5, 6), 3.4, 820, (1, .96, .9), (0, 0, 0)); area((5, -4, 2.5), 4, 520, (.78, .89, 1), (0, 0, 0)); area((1.5, 4, 4), 2.5, 520, (.7, .85, 1), (0, 0, 0))
    if s == "H": ampoule_gaz("#ff3fbe", 1.25, .92, True)
    if s == "He": ampoule_gaz("#ff9d4e", 1.35, .92, True)
    if s == "Ne": ampoule_gaz("#ff2a08", 1.5, .96, True)
    if s == "Ar": ampoule_gaz("#6a3cff", 1.5, .94, True)
    if s == "N": ampoule_gaz("#dff0ff", .5, .10)
    if s == "O": ampoule_gaz("#bfe2ff", .5, .10, liq="#9ccdf5")
    if s == "F": ampoule_gaz("#f6f0a0", .75, .45)
    if s == "Cl": ampoule_gaz("#c9dc3c", .72, .80)
    met = lambda n, c, r=.3, b=(9, .25, .03): pbr(n, tuple(lin(c)), r, metal=1, bump=b)
    if s == "Li": bloc(rng, (-.1, 0, -.30), .86, met("li", "#c3c6cb", .36, (5, .45, .06)), .07, (1.15, .9, .72), 3); bloc(rng, (.72, -.65, -.74), .34, met("li", "#c3c6cb", .36, (5, .45, .06)), .1, (1, 1, .8), 8)
    if s == "Be": [eclat(rng, c, r, met("be", "#a9b0b6", .22, (14, .18, .02)), 16) for c, r in (((-.15, 0, -.62), .95), ((.84, -.45, -.86), .44), ((-.90, -.6, -.90), .36))]
    if s == "B": [eclat(rng, c, r, pbr("bo", tuple(lin("#2c211d")), .18, coat=.8, bump=(12, .3, .03)), 14) for c, r in (((-.2, .1, -.32), .78), ((.66, -.25, -.55), .52), ((-.8, -.6, -.72), .34), ((.15, -.85, -.76), .28))]
    if s == "C":
        bloc(rng, (-.25, .15, -.35), .80, pbr("gr", tuple(lin("#3a3d42")), .34, metal=.6, bump=(7, .5, .06)), .10, (1.1, .9, .8), 5); v, f = tour([(0, -.50), (.40, 0), (.40, .05), (.24, .19), (0, .19)], 8)
        d = obj("dia", v, f, pbr("dia", (1, 1, 1), .0, trans=1, ior=2.2), smooth=False); pose(d, (.66, -.72, -.55), 20, 1.0, 14, 8)
    if s == "Na":
        bloc(rng, (-.05, .05, -.32), .86, met("na", "#a49d92", .55, (6, .5, .05)), .05, (1.2, .9, .76), 6); boite(-.62, .42, -.86, -.66, -.86, .14, met("nac", "#f6f5f0", .48, (7, .25, .03)), .10).rotation_euler = (0, 0, math.radians(12)); bloc(rng, (.86, -.62, -.80), .26, met("nac", "#f6f5f0", .48, (7, .25, .03)), .1, (1, 1, .9), 4)
    if s == "Mg":
        t = np.linspace(0, 1, 260); R = .30 + .55 * t; a = t * 2 * np.pi * 4.3; V = []; [V.extend([(math.cos(w) * r, h, math.sin(w) * r - .12) for h in (-.24, .24)]) for w, r in zip(a, R)]; o = obj("rub", V, [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(259)], met("mg", "#d4d8db", .22, (20, .2, .01))); m = o.modifiers.new("s", "SOLIDIFY"); m.thickness = .03; o.rotation_euler = (0, 0, math.radians(28))
    if s == "Al": v, f = sphere(200, 140); q = v * (.90 + .13 * np.abs(bruit(v, 4.2, 9, 5)) + .05 * bruit(v, 11, 4, 3))[:, None]; obj("alu", q + [0, 0, -.12], f, met("al", "#dfe3e6", .17, (16, .35, .03)), smooth=False)
    if s == "Si": [eclat(rng, c, r, met("si", "#5d6b82", .10, (5, .10, .02)), 13) for c, r in (((-.12, .05, -.60), 1.0), ((.86, -.5, -.88), .44), ((-.90, -.62, -.92), .36))]
    if s == "P":
        v, f = tour([(0, -.98), (.9, -.96), (1.15, -.75), (1.10, -.74), (.86, -.90), (0, -.92)], 72); obj("coup", v, f, P_("#e8eef4", .2, coat=.6)); n = 64; a = np.linspace(0, 2 * np.pi, n, endpoint=False); r = np.linspace(0, .95, 40); A, R = np.meshgrid(a, r); z_ = -.90 + .85 * np.exp(-(R / .52) ** 2) + .05 * bruit(np.c_[(R * np.cos(A)).ravel() * 1, (R * np.sin(A)).ravel(), np.zeros(R.size)], 7, 3, 5).reshape(R.shape)
        obj("pou", np.c_[(R * np.cos(A)).ravel(), (R * np.sin(A)).ravel(), z_.ravel()], [(i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j) for i in range(39) for j in range(n)], pbr("phr", tuple(lin("#8e1f16")), .85, bump=(40, .9, .05)))
    if s == "S":
        ms = pbr("sou", tuple(lin("#f2cf12")), .22, sss=.35, sssr=(.5, .4, .05), sc=.2, coat=.5)
        for c, r, t in (((-.2, .1, -.34), .86, 15), ((.62, -.2, -.62), .58, -28), ((-.82, -.45, -.76), .46, 40), ((.12, -.75, -.84), .38, 70)):
            h = [(0, 1.15), (.50, .42), (.56, 0), (.50, -.42), (0, -1.15)]; v, f = tour([(a, b) for a, b in h], 4); o = obj("cri", v, f, ms, smooth=False); pose(o, c, t, r, 18 + t * .2, t * .6); b_ = o.modifiers.new("b", "BEVEL"); b_.width = .02; b_.segments = 2
    c = cam((0, -7.2, 1.45 if not gazeux else 1.1), (0, 0, .12 if gazeux else -.20), 92 if gazeux else 112); return sc
def i_el():
    for z in range(1, 19): scene_el(z); fini(f"el{z}")
def i_ballon():
    """ballon gonflé à l'hélium"""
    sc = reset(300, 300, 64); cadre(sc, .2, tuple(lin("#1b3766")), .6); boite(-9, 9, 5, 5.4, -6, 9, P_("#1d3a70", .9), 0); area((-4, -5, 6), 2.6, 700, (1, .96, .9)); area((5, -3, 2), 3, 300, (.72, .86, 1)); v, f = sphere(72, 48); q = v * [.92, .92, 1.08]; q[:, 2] -= .28 * np.exp(-((v[:, 2] + 1) / .22) ** 2); obj("ba", q + [0, 0, .35], f, pbr("bal", tuple(lin("#e6325a")), .16, sss=.3, sssr=(.6, .1, .1), sc=.3, coat=.8)); obj("noeud", *tour([(.03, -1.0), (.12, -1.12), (.02, -1.1)], 24), P_("#c0264a", .3)); obj("fi", *tube(spline([(0, 0, -1.0), (.08, 0, -1.5), (-.06, 0, -2.0), (.05, 0, -2.6)], 40), .014, 6), P_("#dfe8f5", .6)); cam((0, -7.6, .2), (0, 0, -.1), 78); fini("ballon")
def i_lampe():
    """ampoule à filament, remplie d'argon"""
    sc = reset(300, 300, 64); cadre(sc, .1, tuple(lin("#1b3766")), .5); boite(-9, 9, 5, 5.4, -6, 9, P_("#1d3a70", .9), 0); area((-4, -5, 6), 2.6, 420, (1, .96, .9)); area((5, -3, 2), 3, 220, (.72, .86, 1)); Q = spline([(0, 0, 1.25), (.5, 0, 1.1), (.86, 0, .55), (.78, 0, -.05), (.42, 0, -.55), (.34, 0, -.85)], 50); obj("v", *tour([(max(0, a), c) for a, _, c in Q], 72), verre_("vl", "#fff6e0", .06, .7)); cu = P_("#c9a45a", .3, metal=1); obj("cu", *tour([(.36, -.82), (.38, -.95), (.33, -1.0), (.38, -1.06), (.33, -1.12), (.38, -1.18), (.33, -1.24), (.2, -1.38), (0, -1.42)], 48), cu)
    [cyl((s * .10, 0, -.8), (s * .28, 0, .30), .018, cu) for s in (-1, 1)]; t = np.linspace(-1, 1, 160); obj("fil", *tube(np.c_[t * .28, .035 * np.sin(t * 40), .30 + .10 * np.cos(t * 1.57) + .035 * np.cos(t * 40)], .013, 6), lumineux("#ffcf70", 60)); point((0, 0, .35), 30, "#ffc869", .2); cam((0, -7.6, .2), (0, 0, -.1), 80); fini("lampe")

# ---------------------------------------------------------------- l'immeuble en coupe
ET = [0, 1.95, 4.15]; HE = [1.95, 2.2, 2.2]; LA, PR = 6.7, 2.6; MEZ = .34; RE = .225
XS = [1.02, 1.66]; XP = [3.08 + i * .585 for i in range(6)]
def places():
    """centre des électrons, dans l'ordre 1s 2s 2p 3s 3p (x, y, z), repère de l'immeuble"""
    f = lambda n, xs, m: [(x, .85, ET[n] + .16 + m + .40 + RE) for x in xs]; return f(0, XS, 0) + f(1, XS, 0) + f(1, XP, MEZ) + f(2, XS, 0) + f(2, XP, MEZ)
def immeuble(x0=0, allume=1, electrons=(), deco=1, lum_=1.0):
    d = lambda x: x + x0; br = brique("brF", "#8d4a3c", "#a65a46", "#4a2c28"); brs = brique("brS", "#7a3f35", "#8d4a3c", "#402624", axe=1); pi = P_("#cdb9a0", .7, bump=(9, .25, .03)); pif = P_("#8b7a6c", .8); e = .16; H = ET[2] + HE[2]
    pa = parquet("parq", "#8a5a34", "#a06a3e"); ps = papier("pps", "#d9a05a", "#e6b06c"); pp = papier("ppp", "#3a78bd", "#4787cc"); pl = P_("#efe3d0", .9); no = P_("#1c2230", .5); bo = P_("#6b3f22", .45, coat=.2); cu = P_("#d9a441", .28, metal=1)
    # murs extérieurs, dalles, toit
    boite(d(0), d(e), 0, PR, 0, H, brs, 0); boite(d(LA - e), d(LA), 0, PR, 0, H, brs, 0); boite(d(0), d(LA), PR, PR + e, 0, H, pl, 0)
    [boite(d(-.05), d(LA + .05), -.06, PR, z - .02, z + .16, pi, .02) for z in ET[1:]]; boite(d(0), d(LA), 0, PR, -.02, .16, pi, .02)
    boite(d(-.14), d(LA + .14), -.16, PR + .2, H, H + .20, pi, .03); boite(d(-.04), d(LA + .04), -.05, .14, H + .20, H + .58, br, .0); boite(d(-.12), d(LA + .12), -.11, .20, H + .58, H + .68, pi, .03); boite(d(-.04), d(.1), 0, PR, H + .2, H + .58, brs, 0); boite(d(LA - .1), d(LA + .04), 0, PR, H + .2, H + .58, brs, 0)
    # cheminée, antenne, réservoir
    boite(d(.6), d(1.25), 1.3, 1.9, H + .2, H + 1.25, br, 0); boite(d(.53), d(1.32), 1.23, 1.97, H + 1.25, H + 1.36, pi, .02); [cyl((d(x), 1.6, H + 1.36), (d(x), 1.6, H + 1.62), .09, P_("#7c4a3a", .8)) for x in (.78, 1.07)]
    cyl((d(5.6), 1.6, H + .2), (d(5.6), 1.6, H + 1.7), .022, no); [cyl((d(5.6 - l), 1.6, H + h), (d(5.6 + l), 1.6, H + h), .016, no) for l, h in ((.42, 1.15), (.34, 1.35), (.25, 1.55))]
    for n in range(3):
        z0, z1 = ET[n] + .16, ET[n] + HE[n] - .02
        # appartement s : x de .16 à 2.45 ; cloison ; appartement p : 2.6 à 6.54
        boite(d(.16), d(2.45), PR - .04, PR, z0, z1, ps, 0); boite(d(.16), d(2.45), 0, PR, z0 - .01, z0 + .02, pa, 0); boite(d(2.45), d(2.60), 0, PR, z0, z1, pl, 0)
        boite(d(.16), d(.19), 0, PR, z0, z1, P_("#e0963a", .85), 0); boite(d(2.42), d(2.45), 0, PR, z0, z1, P_("#e0963a", .85), 0)
        if n: boite(d(2.6), d(6.54), PR - .04, PR, z0, z1, pp, 0); boite(d(2.6), d(6.54), 0, PR, z0, z0 + MEZ, P_("#274a78", .6), .0); boite(d(2.6), d(6.54), 0, PR, z0 + MEZ, z0 + MEZ + .03, pa, 0); boite(d(6.50), d(6.54), 0, PR, z0, z1, P_("#1f5fa8", .85), 0); boite(d(2.6), d(2.64), 0, PR, z0, z1, P_("#1f5fa8", .85), 0); [boite(d(2.72 + i * .245), d(2.90 + i * .245), -.015, .01, z0 + .06, z0 + MEZ - .07, P_("#3a6aa6", .5), .02) for i in range(16)]
        # lampes suspendues
        for x, c, ok in ((1.34, "#ffd8a0", 1), (3.66, "#d4e8ff", n), (5.42, "#d4e8ff", n)):
            if not ok: continue
            cyl((d(x), 1.25, z1), (d(x), 1.25, z1 - .28), .012, no); obj("abj", *tour([(.03, z1 - .26), (.07, z1 - .28), (.22, z1 - .45), (.205, z1 - .45), (.06, z1 - .30)], 40), no).location = (d(x), 1.25, 0); boule((d(x), 1.25, z1 - .42), .075, lumineux(c, 22 if allume else .02), n=(20, 14))
            if allume: point((d(x), 1.1, z1 - .62), 34 * lum_, c, .10)
        if deco:      # cadres, plante, tapis, fenêtre
            m1 = z0 + 1.15
            boite(d(.45), d(.95), PR - .10, PR - .04, m1 - .22, m1 + .32, cu, .015); boite(d(.49), d(.91), PR - .11, PR - .05, m1 - .18, m1 + .28, P_(("#123a63", "#7a2f4a", "#1d5c50")[n], .6), 0); boite(d(.35), d(2.25), .35, 1.55, z0 + .02, z0 + .035, P_(("#7a2f2a", "#2f5a55", "#6a3a6a")[n], .95), .01)
            boite(d(1.72), d(2.22), PR - .08, PR - .04, m1 - .30, m1 + .36, bo, .01); boite(d(1.76), d(2.18), PR - .09, PR - .05, m1 - .26, m1 + .32, P_("#0c1a3a", .1, coat=1), 0); boite(d(1.96), d(1.98), PR - .10, PR - .05, m1 - .26, m1 + .32, bo, 0)
            if n:
                zz = z0 + MEZ + 1.02; [(boite(d(x - .36), d(x + .36), PR - .08, PR - .04, zz - .34, zz + .38, bo, .01), boite(d(x - .31), d(x + .31), PR - .09, PR - .05, zz - .29, zz + .33, P_("#0c1a3a", .1, coat=1), 0), boite(d(x - .01), d(x + .01), PR - .10, PR - .05, zz - .29, zz + .33, bo, 0), boite(d(x - .31), d(x + .31), PR - .10, PR - .05, zz + .01, zz + .03, bo, 0)) for x in (3.36, 5.78)]
                boite(d(4.15), d(5.0), PR - .30, PR - .04, zz - .05, zz, bo, .01); rng = np.random.default_rng(n); x = 4.19
                while x < 4.95: w, h = rng.uniform(.04, .08), rng.uniform(.20, .30); boite(d(x), d(x + w - .006), PR - .24, PR - .06, zz, zz + h, P_(("#c9503a", "#e0b04a", "#3f8f7a", "#d8d2c4", "#7a5aa8")[int(rng.integers(5))], .7), .004); x += w
    # rez-de-chaussée : hall fermé, porte, fenêtre, numéro
    z1 = ET[1] - .02; boite(d(2.6), d(LA), -.02, .12, .16, z1, br, 0); boite(d(3.0), d(3.95), -.07, .02, .16, 1.72, pi, .02); boite(d(3.07), d(3.88), -.09, .0, .16, 1.64, P_("#1f4d47", .35, coat=.4), .02); boite(d(3.17), d(3.78), -.105, -.05, .95, 1.52, lumineux("#ffdf9e", 2.2 if allume else .03), .01); boite(d(3.465), d(3.485), -.12, -.05, .95, 1.52, P_("#1f4d47", .35), 0); boule((d(3.75), -.13, .78), .035, cu, n=(16, 12)); boite(d(2.9), d(4.05), -.45, 0, 0, .10, pi, .02)
    for x in (4.55, 5.65): boite(d(x - .05), d(x + .72), -.07, .02, .62, 1.56, pi, .02); boite(d(x), d(x + .67), -.085, 0, .68, 1.50, lumineux("#ffcf87", 1.5 if allume else .02), 0); [boite(d(x + a), d(x + a + .03), -.10, -.05, .68, 1.50, no, 0) for a in (-.01, .32, .65)]; boite(d(x), d(x + .67), -.10, -.05, 1.08, 1.11, no, 0); boite(d(x - .02), d(x + .69), -.26, -.06, .48, .62, P_("#5b3a28", .8), .01); rng = np.random.default_rng(int(x * 10)); [boule((d(x + rng.uniform(.02, .65)), rng.uniform(-.24, -.08), .64 + rng.uniform(0, .10)), rng.uniform(.045, .075), P_(("#2e6b3a", "#3f8a4a", "#e0567a")[i % 3], .8), n=(12, 8)) for i in range(20)]
    # supports des électrons et électrons
    so = P_("#dfe7f2", .25, coat=.6); an = P_("#8fa3c0", .3, metal=1)
    for i, (x, y, z) in enumerate(places()):
        zb = z - RE - .40; obj("sup", *tour([(0, .0), (.15, .0), (.16, .03), (.055, .06), (.045, .30), (.15, .36), (.19, .41), (.17, .42), (.10, .37), (0, .36)], 40), so).location = (d(x), y, zb)
        if i in electrons: boule((d(x), y, z), RE, mat_electron()); point((d(x), y - .35, z + .05), 5, CYAN, .2)
def mat_electron():
    def b(nt, p):
        N, L = nt.nodes, nt.links; lw = N.new("ShaderNodeLayerWeight"); lw.inputs[0].default_value = .4; r = N.new("ShaderNodeValToRGB"); r.color_ramp.elements[0].color = (*lin("#18b4ff"), 1); r.color_ramp.elements[1].color = (*lin("#0838c8"), 1); L.new(lw.outputs["Facing"], r.inputs[0]); L.new(r.outputs[0], p.inputs["Emission Color"]); p.inputs["Emission Strength"].default_value = 1.15; p.inputs["Base Color"].default_value = (*lin("#062a66"), 1); p.inputs["Coat Weight"].default_value = .5; p.inputs["Roughness"].default_value = .35
    return mat("electron", b)

# ---------------------------------------------------------------- la façade du tableau et le labo des familles (rez-de-chaussée)
TW, TH, TZ = .86, .90, 2.62          # pas des vitrines, bas de la période 3
def case(z):
    """coin bas gauche de la vitrine de l'élément z, repère de la façade"""
    p, c = POS[z - 1]; i = COL.index(c); return .34 + i * TW + (.34 if i > 1 else 0), TZ + (3 - p) * TH
LT = .34 * 2 + 8 * TW + .34 - .08
def facade(x0=0, tab=1, labo=1):
    d = lambda x: x + x0; H = TZ + 3 * TH + .55; be = P_("#24406e", .7, bump=(6, .2, .03)); ba = P_("#1a2f55", .6); pi = P_("#b9c6da", .6); no = P_("#131a2b", .4, coat=.3); lai = P_("#d9a441", .3, metal=1)
    boite(d(0), d(LT), .05, PR, 2.2, H, be, .02); boite(d(0), d(.25), .0, PR, 0, 2.3, be, .01); boite(d(LT - .25), d(LT), .0, PR, 0, 2.3, be, .01); boite(d(0), d(LT), PR - .1, PR, 0, 2.3, ba, 0); boite(d(-.10), d(LT + .10), -.10, PR + .1, H, H + .20, pi, .03); boite(d(-.06), d(LT + .06), -.16, .1, 2.18, 2.36, pi, .03)
    for z in range(1, 19):
        x, zz = case(z); w, h = TW - .08, TH - .08; boite(d(x), d(x + w), -.06, .10, zz, zz + h, no, .02); ec = ecran(E.OUTD / f"el{z}.png", d(x + .045), d(x + w - .045), -.068, zz + .045, zz + h - .045, 2.6 if tab else .05)
        tab and texte(SYM[z - 1], d(x + .10), -.085, zz + .17, .24, lumineux("#ffffff", 3), .006, .002, "LEFT")
        if tab: o = rect((d(x + w / 2), -.5, zz + h / 2), w, h, 3.0, "#bcd6ff", (d(x + w / 2), -3, zz)); o.visible_camera = False
    # cases vides de la première période : simples niches sombres ; tube lumineux qui souligne la forme du tableau
    X = [case(1)[0] - .09, case(4)[0] + TW + .01, case(5)[0] - .09, case(2)[0] - .09, case(2)[0] + TW + .01]; Z = [TZ - .09, TZ + 2 * TH, TZ + 3 * TH + .01]
    co = lumineux("#48dcff", 7 if tab else .05) if tab else P_("#3a4a66", .4)
    for P in ([(X[0], Z[0]), (X[1], Z[0]), (X[1], Z[1]), (X[0] + TW + .10, Z[1]), (X[0] + TW + .10, Z[2]), (X[0], Z[2]), (X[0], Z[0])], [(X[2], Z[0]), (X[4], Z[0]), (X[4], Z[2]), (X[3], Z[2]), (X[3], Z[1]), (X[2], Z[1]), (X[2], Z[0])]): [obj("neo", *tube([(d(a), -.09, b), (d((a + c) / 2), -.09, (b + e) / 2), (d(c), -.09, e)], .022, 8), co) for (a, b), (c, e) in zip(P, P[1:])]; [boule((d(a), -.09, b), .022, co, n=(10, 8)) for a, b in P]
    # labo : vitrine, paillasse, verrerie, enseigne
    bois = P_("#7a5230", .45); ve = verre_("vit", "#e6f4ff", .04, .25); lu = labo
    boite(d(.25), d(LT - .25), .1, PR - .1, .0, .10, P_("#3a4a66", .5), 0); boite(d(.25), d(LT - .25), .02, .08, .0, .55, P_("#16294b", .5, coat=.3), .01); boite(d(.25), d(LT - .25), .04, .06, .55, 2.18, ve, 0); [boite(d(x), d(x + .07), .0, .09, .5, 2.2, no, .01) for x in (.25, 2.72, 5.2, LT - .32)]
    boite(d(.4), d(LT - .4), .5, 1.25, .78, .86, P_("#dfe6ee", .2, coat=.5), .01); boite(d(.5), d(LT - .5), .55, 1.2, .1, .78, P_("#4b6a94", .6), .01); boite(d(.6), d(LT - .6), PR - .45, PR - .1, 1.62, 1.68, bois, .01)
    def fiole(x, y, z, k, c, f): v, fa = tour([(0, 0), (.20, 0), (.22, .03), (.20, .14), (.06, .34), (.05, .50), (.07, .52)], 40); o = obj("fi", v * k + [d(x), y, z], fa, verre_("vf", "#eaf8ff", .10, .8)); v, fa = tour([(0, .01), (.19, .015), (.205, .04), (.19, .13), (.10, .25), (0, .25)], 40); obj("fl", v * k + [d(x), y, z], fa, gaz("fl" + c + str(f), c, f if lu else .03, .85))
    def tube_(x, y, z, c): cyl((d(x), y, z), (d(x), y, z + .62), .042, gaz("tb" + c, c, 9 if lu else .03, 1)); [cyl((d(x), y, z + a), (d(x), y, z + a + .07), .06, no) for a in (-.05, .60)]; lu and point((d(x), y - .25, z + .3), 7, c, .1)
    for x, c in ((1.0, "#ff6fd0"), (1.35, "#ffc39a"), (1.70, "#ff4a1e"), (2.05, "#9d7bff")): tube_(x, .85, .95, c)
    fiole(3.25, .85, .86, 1.15, "#c9dc3c", 1.6); fiole(3.85, .95, .86, .85, "#f6f0a0", 1.0); fiole(4.5, .8, .86, 1.3, "#ff5fa8", 1.4)
    v, f = tour([(0, 0), (.24, 0), (.25, .02), (.25, .46)], 40); obj("be", v + [d(5.85), .85, .86], f, verre_("vf", "#eaf8ff", .10, .8)); obj("ea", *tour([(0, .01), (.235, .01), (.235, .28), (0, .28)], 40), gaz("eau", "#57b8ff", .9 if lu else .03, .7)).location = (d(5.85), .85, .86); [fiole(6.3 + i * .32, 1.0, .86, .55, c, 1.2) for i, c in enumerate(("#57b8ff", "#8fe07a"))]
    rng = np.random.default_rng(4); x = .8
    while x < LT - .8: w, h = rng.uniform(.12, .20), rng.uniform(.18, .34); cyl((d(x), PR - .28, 1.68), (d(x), PR - .28, 1.68 + h), w / 2, P_(("#a8632a", "#2c5f4a", "#c9d4e0", "#6a3c20", "#dba53a")[int(rng.integers(5))], .2, coat=.6)); x += w + .05
    if lu: [point((d(x), .7, 1.95), 26, "#ffe2b8", .2) for x in (1.5, 3.95, 6.3)]
    boite(d(2.75), d(5.15), -.24, -.14, 2.42 - .50, 2.42 - .06, no, .03); texte("LABO", d(3.95), -.27, 2.14, .30, lumineux("#ff4a22", 3.4) if lu else P_("#7a4a44", .5), .02, .004)
    return H

# ---------------------------------------------------------------- la lunette (mission inverse)
def lunette(x, y, z, allume=1, k=1.0):
    e = empty(); cu = P_("#d9a441", .26, metal=1); bl = P_("#e9eef5", .3, coat=.5); no = P_("#16213a", .4)
    def A(o): o.parent = e; return o
    for a in (90, 210, 330): a = math.radians(a); A(cyl((0, 0, .95), (math.cos(a) * .62, math.sin(a) * .62, 0), .04, P_("#6b3f22", .45)))
    A(boule((0, 0, 1.0), .11, no, n=(24, 16))); g = empty(); g.parent = e; g.location = (0, 0, 1.16); g.rotation_euler = (0, math.radians(-22), math.radians(28))
    def B(o): o.parent = g; return o
    B(cyl((-.78, 0, 0), (.55, 0, 0), .17, bl)); B(cyl((-.95, 0, 0), (-.72, 0, 0), .22, cu)); B(cyl((-.97, 0, 0), (-.95, 0, 0), .19, lumineux("#9fe8ff", 5 if allume else .03))); B(cyl((.55, 0, 0), (.86, 0, 0), .09, no)); B(cyl((.84, 0, 0), (.95, 0, 0), .11, cu)); [B(cyl((a, 0, 0), (a + .05, 0, 0), .182, cu)) for a in (-.35, .25)]; B(cyl((-.2, 0, .24), (.3, 0, .24), .045, cu))
    e.location = (x, y, z); e.scale = (k, k, k); return e

# ---------------------------------------------------------------- le Golem du tableau : six cubes et une tête
GT = {"Na": (-1.28, .98, 12), "Cl": (1.28, .98, -12), "Mg": (-.47, -.02, 0), "O": (.47, -.02, 0), "Ar": (-.47, .96, 0), "C": (.47, .96, 0)}
def cube(s, x, z, r, parent=None, c=.44):
    e = empty(); e.parent = parent; e.location = (x, 0, z + c); e.rotation_euler = (0, math.radians(r), 0)
    pi = pbr("golem", tuple(lin("#41597f")), .5, bump=(5, .6, .07), coat=.2); fa = pbr("golemf", tuple(lin("#1b2c4c")), .35, coat=.5, bump=(8, .3, .03)); o = boite(-c, c, -c, c, -c, c, pi, .09, 4, e); boite(-c + .11, c - .11, -c - .025, -c + .05, -c + .11, c - .11, fa, .04, 3, e)
    t = texte(s, 0, -c - .035, -.01, .50 if len(s) == 1 else .43, lumineux("#5fdcff", 2.4), .012, .004); t.parent = e
    br = lumineux("#ff5a2a", 9); rng = np.random.default_rng(len(s) * 31 + ord(s[0]))
    for k in range(3): a = rng.uniform(-c * .9, c * .9); s_ = rng.choice([-1, 1]); P = [(s_ * c * .95 - s_ * q * .17, -c - .006, a + rng.uniform(-.07, .07)) for q in range(3)]; u = obj("fis", *tube(spline(P, 16), np.linspace(.016, .002, 16), 6), br); u.parent = e
    return e
def tete_golem(parent=None):
    e = empty(); e.parent = parent; e.location = (0, -.02, 2.44); pi = pbr("golem", tuple(lin("#41597f")), .5, bump=(5, .6, .07), coat=.2); no = P_("#0a1020", .6); fe = lumineux("#ffb02e", 16)
    def A(o): o.parent = e; return o
    A(boite(-.56, .56, -.46, .46, -.50, .50, pi, .12, 4)); A(boite(-.46, .46, -.52, -.40, .10, .30, pi, .05, 3))
    for s in (-1, 1):
        A(boule((s * .23, -.47, .02), (.15, .06, .11), no, n=(28, 18))); A(boule((s * .23, -.505, .02), (.095, .05, .075), fe, n=(24, 16))); u = A(boite(-.17, .17, -.56, -.44, -.045, .045, pi, .03)); u.location = (s * .23, 0, .17); u.rotation_euler = (0, math.radians(s * 16), 0)
        C = spline([(s * .34, 0, .42), (s * .50, 0, .66), (s * .48, -.05, .92), (s * .34, -.10, 1.10)], 30); A(obj("co", *tube(C, np.linspace(.13, .012, 30), 20), pbr("corne", tuple(lin("#c9482e")), .35, coat=.5, bump=(16, .4, .03))))
    A(boite(-.30, .30, -.50, -.40, -.34, -.19, no, .03)); [A(boite(-.26 + i * .11, -.18 + i * .11, -.515, -.43, (-.335 if i % 2 else -.27), (-.26 if i % 2 else -.195), P_("#e8ecf2", .4), .008)) for i in range(5)]
    return e
def golem(x, y, k=1.0, rz=0):
    e = empty(); [cube(s, a, b, r, e) for s, (a, b, r) in GT.items()]; tete_golem(e); e.location = (x, y, 0); e.scale = (k, k, k); e.rotation_euler = (0, 0, math.radians(rz)); point((x, y - 1.4, 1.2 * k), 18, "#ff7a3a", .3); return e

# ---------------------------------------------------------------- la rue
def ciel_(path, heure, w=2000, h=1000):
    """ciel et silhouettes de la ville ; heure : « nuit » ou « soir »"""
    nuit = heure == "nuit"; g = [(0, (6, 14, 40)), (.55, (15, 42, 92)), (.85, (40, 88, 150)), (1, (74, 126, 184))] if nuit else [(0, (22, 34, 92)), (.45, (92, 74, 146)), (.72, (226, 116, 110)), (.9, (252, 176, 104)), (1, (255, 212, 140))]
    y = np.linspace(0, 1, h); A = np.stack([np.interp(y, [p for p, _ in g], [c[i] for _, c in g]) for i in range(3)], -1); im = Image.fromarray(np.broadcast_to(A[:, None], (h, w, 3)).astype(np.uint8).copy()); d = ImageDraw.Draw(im); rng = np.random.default_rng(8)
    for _ in range(420 if nuit else 120): x, yy, r, v = rng.uniform(0, w), rng.uniform(0, h * .7) * rng.uniform(.2, 1), rng.choice([.8, 1.1, 1.8]), int(rng.uniform(150, 255) * (1 if nuit else .8)); d.ellipse([x - r, yy - r, x + r, yy + r], fill=(v, v, min(255, v + 15)))
    for c, hh, n, fen in (((20, 46, 92) if nuit else (122, 72, 128), .46, 16, .25), ((12, 30, 66) if nuit else (78, 48, 104), .34, 20, .5)):
        x = -20
        while x < w: l = rng.uniform(70, 170); t = h * (1 - hh * rng.uniform(.55, 1.05)); d.rectangle([x, t, x + l, h], fill=c); [d.rectangle([x + a, t + b, x + a + 7, t + b + 10], fill=(255, 208, 120) if rng.random() < .8 else (150, 210, 255)) for a in range(12, int(l) - 14, 20) for b in range(16, int(h - t), 26) if rng.random() < fen * .5]; x += l + rng.uniform(-8, 14)
    im.filter(ImageFilter.GaussianBlur(1.3)).save(path)
def sol_rue():
    """chaussée mouillée, trottoir pavé"""
    def b(nt, p):
        N, L = nt.nodes, nt.links; tc = N.new("ShaderNodeTexCoord"); n = N.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = .55; n.inputs["Detail"].default_value = 6; L.new(tc.outputs["Object"], n.inputs["Vector"]); r = N.new("ShaderNodeMapRange"); r.inputs["From Min"].default_value = .40; r.inputs["From Max"].default_value = .62; r.inputs["To Min"].default_value = .05; r.inputs["To Max"].default_value = .42; L.new(n.outputs["Fac"], r.inputs[0]); L.new(r.outputs[0], p.inputs["Roughness"]); p.inputs["Base Color"].default_value = (*lin("#1d2638"), 1); p.inputs["Specular IOR Level"].default_value = .8
        n2 = N.new("ShaderNodeTexNoise"); n2.inputs["Scale"].default_value = 26; L.new(tc.outputs["Object"], n2.inputs["Vector"]); u = N.new("ShaderNodeBump"); u.inputs["Strength"].default_value = .16; u.inputs["Distance"].default_value = .02; L.new(n2.outputs["Fac"], u.inputs["Height"]); L.new(u.outputs[0], p.inputs["Normal"])
    obj("chau", [(-60, -40, -.14), (60, -40, -.14), (60, 30, -.14), (-60, 30, -.14)], [(0, 1, 2, 3)], mat("chaussee", b), smooth=False); pv = P_("#5b6a86", .45, bump=(3, .2, .03)); [boite(-22 + i * 1.3, -20.72 + i * 1.3, -1.9, 4, -.2, .0, pv, .02) for i in range(36)]; boite(-22, 26, -2.05, -1.9, -.2, .02, P_("#8a99b5", .5), .02)
def reverbere(x, y, allume=1):
    no = P_("#101a2c", .4, metal=.6); cyl((x, y, 0), (x, y, 3.5), .05, no); cyl((x, y, 0), (x, y, .35), .11, no, r2=.07); v, f = tour([(.10, 3.5), (.20, 3.9), (.24, 3.92), (.05, 4.08), (0, 4.2)], 6); o = obj("la", v, f, no, smooth=False); o.location = (x, y, 0); boule((x, y, 3.74), .12, lumineux("#ffd38a", 20 if allume else .05)); allume and point((x, y - .1, 3.6), 60, "#ffcf87", .15)
def arbre(x, y, k=1.0, seed=1):
    rng = np.random.default_rng(seed); tr = P_("#4a3324", .9); obj("tr", *tube(spline([(x, y, 0), (x + .03, y, .8 * k), (x - .04, y, 1.7 * k)], 20), np.linspace(.10, .05, 20) * k, 12), tr); v, f = sphere(40, 28)
    for i in range(9): c = np.array([x, y, 2.15 * k]) + rng.normal(0, 1, 3) * [.34, .28, .30] * k; obj("fe", v * (.42 * k) * (1 + .22 * bruit(v, 4, seed * 10 + i, 3))[:, None] + c, f, pbr("feu", tuple(lin("#2b6b4a")), .8, bump=(14, .9, .08)))
    boite(x - .35 * k, x + .35 * k, y - .35 * k, y + .35 * k, 0, .06, P_("#2a3348", .8), .02)
X1, X2 = -7.35, .95                       # abscisse de l'immeuble et de la façade
def rue(heure="nuit", on=(1, 1, 1, 1), quoi="lunette", electrons=None):
    """on : immeuble, tableau, labo, quatrième lieu (lunette ou Golem)"""
    ciel_(E.OUTD / f"ciel-{heure}.png", heure); ecran(E.OUTD / f"ciel-{heure}.png", -46, 46, 32, -7, 27, .55 if heure == "nuit" else .8); sol_rue()
    immeuble(X1, on[0], range(18) if electrons is None and on[0] else (electrons or ())); H = facade(X2, on[1], on[2])
    quoi == "golem" or reverbere(-.1, -1.5, 1); arbre(-8.5, -.9, 1.15, 3); arbre(9.9, -.9, 1.25, 5)
    if quoi == "lunette": lunette(X2 + 5.6, .9, H + .2, on[3], 1.0)
    if quoi == "golem": golem(-.1, -3.0, .95)
    if heure == "nuit": area((-16, -24, 20), 12, 7000, (.50, .66, 1), (0, 0, 3)); area((20, -20, 12), 12, 3200, (.58, .66, 1), (0, 0, 3))
    else: area((-22, -14, 10), 10, 4200, (1, .62, .38), (0, 0, 2)); area((18, -20, 18), 12, 1700, (.62, .62, 1), (0, 0, 2))
    return H
def vue(nom, w, h, loc, cible, mm, heure, on, quoi, spp=90):
    sc = reset(w, h, spp); cadre(sc, .35 if heure == "nuit" else .2, tuple(lin("#16305f")) if heure == "nuit" else tuple(lin("#7a5a86")), .5 if heure == "nuit" else .65, "AgX - Punchy"); H = rue(heure, on, quoi); c = cam(loc, cible, mm); P = {"z1": (X1 + LA / 2, 0, .9), "z2": (X2 + LT / 2, -.1, TZ + 1.5 * TH), "z3": (X2 + LT / 2, 0, 1.1), "z4": (X2 + 5.6, .9, H + .2) if quoi == "lunette" else (-.1, -3.3, .2), "toit1": (X1 + LA / 2, 0, 6.9), "x1a": (X1, 0, 0), "x1b": (X1 + LA, 0, 0), "x2a": (X2, 0, 0), "x2b": (X2 + LT, 0, 0), "h2": (X2, 0, H), "sep": (X2, 0, 2.27)}; noter(nom, sc, c, P); fini(nom)
LARGE = dict(w=1800, h=800, loc=(.4, -30, 4.6), cible=(.55, 0, 3.25), mm=53); HAUT = dict(w=1000, h=860, loc=(.35, -30, 4.7), cible=(.45, 0, 3.55), mm=61)
def _vues():
    D = {}
    for f, V in (("l", LARGE), ("p", HAUT)):
        for h, q in (("nuit", "lunette"), ("nuit", "golem"), ("soir", "rien")):
            for e, on in (("0", (0, 0, 0, 0)), ("1", (1, 1, 1, 1))):
                if q == "golem" and e == "1": continue          # boss vaincu : la rue de nuit allumée, sans Golem
                n = f"{h[0]}{q[0]}{f}{e}"; D[n] = (lambda n=n, V=V, h=h, on=on, q=q: vue(n, V["w"], V["h"], V["loc"], V["cible"], V["mm"], h, on, q))
    return D
# ---------------------------------------------------------------- l'immeuble seul, de face, pour placer les électrons à la main
def i_imm():
    """image 1050 × 1200 ; les centres des 18 places sont notés dans points.json (s0 à s17)"""
    sc = reset(1050, 1200, 110); cadre(sc, .35, tuple(lin("#16305f")), .5, "AgX - Punchy"); ciel_(E.OUTD / "ciel-nuit.png", "nuit"); ecran(E.OUTD / "ciel-nuit.png", -15, 15, 14, -5.4, 9.6, .6); sol_rue(); immeuble(-LA / 2, 1); area((-16, -24, 20), 12, 7000, (.50, .66, 1), (0, 0, 3)); area((20, -20, 12), 12, 3200, (.58, .66, 1), (0, 0, 3)); c = camera(9.9, (-.42, -40, 11.2)); viser(c, (-.42, 0, 4.32)); d = lambda x: x - LA / 2
    P = {f"s{i}": (d(x), y, z) for i, (x, y, z) in enumerate(places())}; P |= {f"r{i}": (d(x) + RE, y, z) for i, (x, y, z) in enumerate(places()[:1])}; P |= {f"e{n}": (d(0), 0, ET[n] + HE[n] / 2) for n in range(3)}; P |= {"a": (d(0), 0, 0), "b": (d(LA), 0, ET[2] + HE[2])}; P |= {f"b{n}": (d(0), 0, ET[n]) for n in range(3)}; P["toit"] = (d(0), 0, ET[2] + HE[2] + .68); P["cl"] = (d(2.52), 0, 3); noter("imm", sc, c, P); fini("imm")
# ---------------------------------------------------------------- familles : bécher, fiole de dichlore, enseigne
def i_becher():
    for n, rose in (("bec0", 0), ("bec1", 1)):
        sc = reset(1050, 560, 90); cadre(sc, .25, tuple(lin("#1b3766")), .55); boite(-20, 20, -8, 12, -1.0, 0, P_("#22375f", .22, coat=.5), .05); boite(-20, 20, 6, 6.4, -1, 14, P_("#1a315f", .85), 0); area((-7, -8, 9), 3.5, 1500, (1, .96, .9), (0, 0, 1.5)); area((8, -5, 5), 4, 500, (.7, .85, 1), (0, 0, 1.5)); area((0, 5, 7), 4, 1200, (.65, .82, 1), (0, 0, 1.4))
        v, f = tour([(0, .10), (2.34, .10), (2.42, .18), (2.42, 3.1), (2.54, 3.28), (2.60, 3.26), (2.52, 3.08), (2.52, .12), (2.42, .0), (0, 0)], 96); obj("bec", v, f, verre_("vb", "#eaf8ff", .07, .8)); v, f = tour([(0, .11), (2.33, .11), (2.41, .19), (2.41, 2.02), (0, 2.0)], 96); obj("eau", v, f, pbr("eau", tuple(lin("#ff5fb0" if rose else "#a9dcff")), .03, trans=.93, ior=1.18, emit=.10)); obj("men", *tour([(2.36, 1.98), (2.41, 2.0), (2.415, 2.06)], 96), verre_("vm", "#ffffff", .5, .9)); [boite(-.9, -.9 + (.55 if i % 2 else .9), -2.50, -2.49, .5 + i * .5, .525 + i * .5, lumineux("#ffffff", .5), 0) for i in range(4)]
        if rose: q = point((0, 0, 1.0), 60, "#ff5fb0", .8); q.visible_camera = q.visible_transmission = q.visible_glossy = False
        c = camera(10.5, (0, -30, 3.6)); viser(c, (0, 0, 1.72)); noter(n, sc, c, {"s": (0, 0, 2.02), "g": (-2.42, 0, 2.02), "d": (2.42, 0, 2.02), "f": (0, 0, .1), "h": (0, 0, 3.28), "t": (4.1, 0, 0)}); fini(n)
def i_pastille():
    sc = reset(260, 200, 64, True); cadre(sc, .3, force=.8); rng = np.random.default_rng(2); bloc(rng, (0, 0, 0), .8, pbr("na", tuple(lin("#d5d7da")), .28, metal=1, bump=(6, .35, .04)), .08, (1.2, .9, .8), 6); area((-4, -5, 6), 2.6, 620, (1, .96, .9)); area((5, -3, 3), 3, 300, (.72, .86, 1)); camera(2.6, (0, -12, 4)); viser(bpy.context.scene.camera, (0, 0, 0)); fini("pastille")
def i_cl2():
    """ballon de verre rempli de dichlore"""
    sc = reset(520, 560, 90); cadre(sc, .25, tuple(lin("#1b3766")), .55); boite(-20, 20, -8, 12, -1.0, 0, P_("#22375f", .22, coat=.5), .05); boite(-20, 20, 6, 6.4, -1, 14, P_("#1a315f", .85), 0); area((-7, -8, 9), 3.5, 1500, (1, .96, .9), (0, 0, 1.5)); area((8, -5, 5), 4, 500, (.7, .85, 1), (0, 0, 1.5)); area((0, 5, 7), 4, 1300, (.8, .9, 1), (0, 0, 1.4)); li = P_("#8a5a34", .6)
    obj("rond", *tour([(.75, .0), (1.05, .0), (1.05, .3), (.78, .3), (.75, 0)], 64), li); v, f = sphere(96, 64); Q = spline([(0, 0, .22), (.9, 0, .55), (1.42, 0, 1.55), (.95, 0, 2.55), (.42, 0, 2.95), (.36, 0, 3.4), (.36, 0, 4.1), (.46, 0, 4.2)], 80); obj("bal", *tour([(max(0, a), c) for a, _, c in Q], 96), verre_("vc", "#f4ffe8", .06, .8)); obj("gz", *tour([(max(0, a) * .965, c + .03) for a, _, c in Q if c < 3.9] + [(0, 3.9)], 96), gaz("cl2", "#c4d83a", .75, .88)); cyl((0, 0, 3.95), (0, 0, 4.55), .34, P_("#6b4226", .8), r2=.40); camera(5.4, (0, -30, 5.2)); viser(bpy.context.scene.camera, (0, 0, 2.25)); fini("cl2")
def i_neon():
    """enseigne « NÉON » : tubes de verre courbés, éteinte puis allumée"""
    L = {"N": [[(0, 0), (0, 1.5), (.85, 0), (.85, 1.5)]], "É": [[(.8, 1.5), (0, 1.5), (0, 0), (.8, 0)], [(0, .78), (.66, .78)], [(.28, 1.76), (.58, 2.0)]], "O": [[(.5 + .5 * math.cos(a), .75 + .75 * math.sin(a)) for a in np.linspace(math.pi / 2, math.pi / 2 - 2 * math.pi, 40)]]}
    for n, on in (("neon0", 0), ("neon1", 1)):
        sc = reset(1050, 500, 90); cadre(sc, .25, tuple(lin("#16305f")), .45); boite(-9, 9, 0, .3, -4, 6, brique("brN", "#3b3450", "#4a4062", "#1e1a2e", 2.2), 0); area((-6, -8, 7), 4, 260 if on else 520, (.6, .75, 1), (0, 0, .8)); m = lumineux("#ff3a10", 6) if on else pbr("tubo", tuple(lin("#d9cfc8")), .12, trans=.35, coat=1); no = P_("#14161f", .35, coat=.4); x = -2.45
        for c in "NÉON":
            for P in L[c]:
                P = [(x + a * 1.06, -.34, b) for a, b in P]
                if len(P) < 10: Q = [P[0]]; [Q.extend([tuple(np.array(b) + (np.array(a) - b) / np.linalg.norm(np.array(a) - b) * .10), b, tuple(np.array(b) + (np.array(e) - b) / np.linalg.norm(np.array(e) - b) * .10)]) for a, b, e in zip(P, P[1:], P[2:])]; Q.append(P[-1]); C = np.vstack([np.linspace(a, b, 8) for a, b in zip(Q, Q[1:])]); C = np.array([p for i, p in enumerate(C) if i == 0 or np.linalg.norm(p - C[i - 1]) > 1e-4])
                else: C = np.array(P)
                obj("tu", *tube(C, .052, 16), m); obj("tv", *tube(C, .075, 16), verre_("vn", "#fff0ea", .03, .5)); [(cyl((q[0], -.34, q[2]), (q[0], 0, q[2]), .035, no), boule((q[0], -.34, q[2]), .085, no, n=(16, 12))) for q in (C[0], C[-1])]
                if on: [point((q[0], -.5, q[2]), 9, "#ff5a2a", .1) for q in C[::max(1, len(C) // 4)]]
            x += {"N": .85, "É": .8, "O": 1.0}[c] * 1.06 + .40
        c = cam((0, -13, .9), (0, 0, .92), 74); noter(n, sc, c, {"b": (0, 0, -.6)}); fini(n)
# ---------------------------------------------------------------- pièces du Golem, même cadrage, fond transparent
def i_golem():
    P = {}
    for n in list(GT) + ["tete"]:
        sc = reset(760, 760, 80, True); cadre(sc, .3, tuple(lin("#4a6aa8")), .55); area((-6, -8, 9), 3.5, 1500, (.8, .9, 1), (0, 0, 1.5)); area((7, -5, 2), 4, 700, (1, .62, .40), (0, 0, 1.3)); area((0, 6, 7), 4, 900, (.5, .8, 1), (0, 0, 1.5)); tete_golem() if n == "tete" else cube(n, *GT[n]); c = camera(4.6, (0, -30, 5.5)); viser(c, (0, 0, 1.72)); noter("golem", sc, c, {"sol": (0, 0, 0), "cg": (-2, 0, 0), "cd": (2, 0, 0)}); fini("g_" + n)

IMG = {k[2:]: v for k, v in list(globals().items()) if k.startswith("i_") and v.__module__ == __name__} | _vues()
if __name__ == "__main__":
    E.OUTD = pathlib.Path(sys.argv[1]); E.OUTD.mkdir(parents=True, exist_ok=True)
    for n in sys.argv[2:]: IMG[n]()
