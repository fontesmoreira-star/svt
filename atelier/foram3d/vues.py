"""Autres images : vues.py tour gbg|glt|het SORTIE (24 images d'un tour complet) · vues.py doc1 SORTIE · vues.py macro SORTIE"""
import sys, pathlib; sys.path.insert(0, str(pathlib.Path(__file__).parent))
from scene import *
mode = sys.argv[1]; out = pathlib.Path(sys.argv[-1]); out.mkdir(parents=True, exist_ok=True)
noir = lambda nt, p: (setattr(p.inputs["Base Color"], "default_value", (.006, .006, .008, 1)), setattr(p.inputs["Roughness"], "default_value", .6))

if mode == "tour":
    g = sys.argv[2]; N = 24; reset(300, 300, 24); camera(2.35); bpy.context.scene.world.node_tree.nodes["Background"].inputs[1].default_value = .0
    area((-5, 4, 3.6), 1.2, 520, (1, .94, .85)); area((5, 1.5, 3), 1.5, 90, (.86, .93, 1)); area((0, -5, 3), 2, 50); bpy.context.scene.view_settings.exposure = .2
    o = load({"gbg": "gbg2", "glt": "glt1", "het": "het1"}[g])
    # tour autour de l'axe horizontal (face du dessus → profil → face du dessous) ; hétérohélicidés : autour de leur grand axe
    for k in range(N):
        a = 2 * math.pi * k / N; R = Matrix.Rotation(a, 4, "Y" if g == "het" else "X") @ Matrix.Rotation(.15 if g != "het" else 0, 4, "Z"); o.matrix_world = R; render(out / f"tour-{g}-{k:02d}.png")

if mode == "doc1":                                               # aspect « microscope électronique à balayage » : gris, bords clairs
    def sem(nt, p):
        N, L = nt.nodes, nt.links; e = N.new("ShaderNodeEmission"); lw = N.new("ShaderNodeLayerWeight"); lw.inputs[0].default_value = .32; ao = N.new("ShaderNodeAmbientOcclusion"); ao.inputs["Distance"].default_value = 1.0
        v = N.new("ShaderNodeTexVoronoi"); v.inputs["Scale"].default_value = 15; tc = N.new("ShaderNodeTexCoord"); L.new(tc.outputs["Object"], v.inputs["Vector"]); b = N.new("ShaderNodeBump"); b.inputs["Strength"].default_value = .75; b.inputs["Distance"].default_value = .05; L.new(v.outputs["Distance"], b.inputs["Height"])
        d = N.new("ShaderNodeBsdfDiffuse"); d.inputs[0].default_value = (.55, .57, .58, 1); L.new(b.outputs[0], d.inputs["Normal"]); L.new(b.outputs[0], lw.inputs["Normal"]); L.new(b.outputs[0], ao.inputs["Normal"])
        r = N.new("ShaderNodeValToRGB"); r.color_ramp.elements[0].color = (.05, .055, .06, 1); r.color_ramp.elements[1].color = (.95, .97, .98, 1); r.color_ramp.elements[1].position = .85; L.new(lw.outputs["Facing"], r.inputs[0])
        m = N.new("ShaderNodeMix"); m.data_type = "RGBA"; m.blend_type = "MULTIPLY"; m.inputs[0].default_value = 1; L.new(r.outputs[0], m.inputs[6]); ar = N.new("ShaderNodeValToRGB"); ar.color_ramp.elements[0].position = .30; ar.color_ramp.elements[1].position = .82; L.new(ao.outputs["AO"], ar.inputs[0]); L.new(ar.outputs[0], m.inputs[7]); L.new(m.outputs[2], e.inputs[0]); L.new(ar.outputs[0], d.inputs[0]); e.inputs[1].default_value = .55
        a = N.new("ShaderNodeAddShader"); L.new(e.outputs[0], a.inputs[0]); L.new(d.outputs[0], a.inputs[1]); L.new(a.outputs[0], N["Material Output"].inputs[0])
    reset(1000, 720, 48); camera(3.45); CAL["gbg"] = sem; bg = bpy.context.scene.world.node_tree.nodes["Background"]; bg.inputs[0].default_value = (.05, .06, .065, 1); bg.inputs[1].default_value = .5
    area((-4, 5, 4), 3, 260); area((5, -2, 3), 4, 60); bpy.context.scene.view_settings.view_transform = "Standard"; bpy.context.scene.view_settings.look = "None"
    o = load("gbg2"); o.rotation_euler = (math.pi + .32, .22, math.radians(-150)); render(out / "doc1.png")

if mode == "macro":                                              # gros plan en perspective, faible profondeur de champ
    sc = reset(1400, 560, 56); rng = np.random.default_rng(5); sc.world.node_tree.nodes["Background"].inputs[1].default_value = .04
    bpy.ops.mesh.primitive_plane_add(size=120); bpy.context.object.data.materials.append(mat("fond", noir))
    L = [("glt1", -2.6, .2, 1.25, 0, 24, 20), ("het1", 1.0, -.9, .95, 0, 6, 200), ("gbg2", 3.6, .5, .78, 1, 14, 60), ("glt2", 6.6, 3.2, 1.2, 1, 10, 80), ("het2", -5.6, 1.8, .9, 0, 0, 120), ("gbg1", -5.4, -1.2, .7, 1, 25, 10), ("gbg3", 1.4, 3.6, .7, 0, 25, 10), ("glt3", -9, 5.2, 1.2, 0, 8, 10), ("het3", 7.0, -.7, .85, 0, 4, 40), ("gbg2", 10, 6, .8, 0, 4, 40), ("het1", -1.5, 6.5, .9, 0, 4, 330)]
    for n, x, y, s, face, tilt, rz in L:
        o = load(n); R = Matrix.Rotation(math.radians(rz), 4, "Z") @ Matrix.Rotation(math.radians(tilt), 4, "X") @ Matrix.Rotation(math.pi * face, 4, "X")
        co = np.empty(len(o.data.vertices) * 3, np.float32); o.data.vertices.foreach_get("co", co); z = (co.reshape(-1, 3)[::23] @ np.array(R.to_3x3()).T)[:, 2].min(); o.matrix_world = Matrix.Translation((x, y, -z * s)) @ R @ Matrix.Scale(s, 4)
    import bmesh
    def q(nt, p): p.inputs["Transmission Weight"].default_value = .93; p.inputs["Roughness"].default_value = .12; p.inputs["IOR"].default_value = 1.54; p.inputs["Base Color"].default_value = (.97, .95, .9, 1)
    def rk(nt, p): p.inputs["Base Color"].default_value = (.34, .24, .13, 1); p.inputs["Roughness"].default_value = .85
    for i in range(170):
        x, y = rng.uniform(-14, 14), rng.uniform(-3.4, 13); r = rng.uniform(.12, .42)
        if any(math.hypot(x - a[1], y - a[2]) < a[3] + r for a in L): continue
        p = rng.standard_normal((12, 3)); p /= np.linalg.norm(p, axis=1)[:, None]; p *= np.array([1, .8, .7]); bm = bmesh.new(); [bm.verts.new(v * r) for v in p]; bmesh.ops.convex_hull(bm, input=bm.verts); me = bpy.data.meshes.new("g"); bm.to_mesh(me); bm.free()
        me.materials.append(mat("q", q) if rng.uniform() > .25 else mat("rk", rk)); o = bpy.data.objects.new("g", me); bpy.context.collection.objects.link(o); o.location = (x, y, r * .55); b = o.modifiers.new("b", "BEVEL"); b.width = r * .06; b.segments = 2
    c = camera(0, (0, -12.2, 7.2), (math.radians(60), 0, 0), persp=62); c.data.dof.use_dof = True; c.data.dof.focus_distance = 13.8; c.data.dof.aperture_fstop = .16
    area((-13, 9, 8), 3, 4200, (1, .94, .85)); area((12, 3, 7), 4, 900, (.86, .93, 1)); area((0, 14, 5), 6, 260, (.9, .95, 1)); sc.view_settings.exposure = .2
    render(out / "macro.png")

if mode == "mesure":                                             # document « mesure » : 9,6 × 8,4 cm, fossile de 7,0 cm de long (de 1,0 à 8,0 cm)
    reset(1152, 1008, 28); camera(9.6); bpy.context.scene.world.node_tree.nodes["Background"].inputs[1].default_value = .02
    bpy.ops.mesh.primitive_plane_add(size=60); bpy.context.object.data.materials.append(mat("fond", noir)); o = load("glt1")
    co = np.empty(len(o.data.vertices) * 3, np.float32); o.data.vertices.foreach_get("co", co); co = co.reshape(-1, 3)
    def ext(a): R = np.array(Matrix.Rotation(math.radians(a), 3, "Z")); p = co @ R.T; return p[:, 0].min(), p[:, 0].max(), p[:, 1].min(), p[:, 1].max()
    a = max(range(0, 180, 3), key=lambda a: (ext(a)[1] - ext(a)[0]) / (ext(a)[3] - ext(a)[2])); x0, x1, y0, y1 = ext(a); s = 7 / (x1 - x0); print("angle", a, "hauteur", (y1 - y0) * s)
    o.matrix_world = Matrix.Translation((1 - 4.8 - x0 * s, .55 - (y0 + y1) / 2 * s, -co[:, 2].min() * s)) @ Matrix.Rotation(math.radians(a), 4, "Z") @ Matrix.Scale(s, 4)
    area((-9, 7, 6), 2, 1500, (1, .94, .85)); area((9, 3, 5), 3, 260, (.86, .93, 1)); area((0, -9, 5), 4, 120); bpy.context.scene.view_settings.exposure = .1; render(out / "mesure.png")
