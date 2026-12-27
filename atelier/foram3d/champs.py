"""Champs de la loupe binoculaire : sable du Maastrichtien et du Danien (entraînement, version notée).
   Usage : champs.py CLE TAILLE ECHANTILLONS SORTIE   (clés : A, B = activité 2 ; NA, NB = version notée)
   Écrit SORTIE/champ-CLE.png et SORTIE/champ-CLE.json : [type, x, y, rayon] sur 1000, et taille en mm."""
import json, sys, pathlib; sys.path.insert(0, str(pathlib.Path(__file__).parent))
from scene import *
# (type, x, y sur 1000, rotation z en degrés, face : 0 dessus / 1 dessous, inclinaison, longueur en mm)
CH = {
 "A": dict(fov=2.4, seed=11, f=[("glt", 285, 330, 20, 0, 8, .60), ("het", 665, 300, -35, 0, 6, .46), ("glt", 715, 640, 60, 1, 10, .56), ("het", 300, 700, 40, 0, -8, .43), ("glt", 500, 500, 200, 0, 16, .63), ("het", 505, 185, 80, 0, 5, .40)]),
 "B": dict(fov=2.0, seed=23, f=[("gbg", 300, 335, 10, 1, 12, .30), ("gbg", 690, 330, -40, 0, 20, .27), ("het", 500, 520, 20, 0, 6, .27), ("gbg", 320, 700, 70, 0, 40, .26), ("gbg", 700, 670, 15, 1, 25, .31), ("het", 505, 175, -60, 0, -6, .24)]),
 "NA": dict(fov=3.0, seed=37, f=[("glt", 430, 300, 70, 1, 10, .58), ("het", 240, 330, 130, 0, 6, .44), ("glt", 660, 235, 150, 0, 14, .64), ("het", 800, 400, -15, 0, -8, .47), ("glt", 580, 480, 290, 0, 8, .61), ("het", 395, 545, 205, 0, 10, .41), ("glt", 190, 560, 30, 0, 20, .55), ("het", 715, 640, 60, 0, 4, .45), ("glt", 330, 760, 100, 1, 14, .60), ("het", 520, 845, -70, 0, 8, .42), ("glt", 800, 780, 240, 0, 48, .57), ("het", 505, 130, 95, 0, -5, .39)]),
 "NB": dict(fov=3.0, seed=41, f=[("gbg", 290, 260, 40, 1, 14, .29), ("gbg", 560, 215, 200, 0, 22, .25), ("het", 745, 330, 35, 0, 6, .27), ("gbg", 410, 430, 120, 0, 50, .30), ("gbg", 640, 500, -30, 1, 20, .28), ("gbg", 195, 500, 75, 0, 15, .24), ("gbg", 845, 560, 10, 1, 35, .30), ("het", 355, 650, 150, 0, -6, .25), ("gbg", 570, 720, 260, 0, 10, .27), ("gbg", 450, 865, 330, 1, 16, .26)]),
}
key, size, spp, out = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), pathlib.Path(sys.argv[4])
K = CH[key]; U = 20 / K["fov"]                                  # unités par millimètre (champ = 20 unités)
rng = np.random.default_rng(K["seed"]); reset(size, size, spp); camera(20)
W = lambda x, y: ((x - 500) / 50, (500 - y) / 50)

def ground(nt, p):
    p.inputs["Base Color"].default_value = (.006, .006, .008, 1); p.inputs["Roughness"].default_value = .55; p.inputs["Specular IOR Level"].default_value = .25
def quartz(tint, rough):
    def b(nt, p):
        p.inputs["Base Color"].default_value = (*tint, 1); p.inputs["Transmission Weight"].default_value = .93; p.inputs["Roughness"].default_value = rough; p.inputs["IOR"].default_value = 1.54
        n = nt.nodes.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = 4; bm = nt.nodes.new("ShaderNodeBump"); bm.inputs["Strength"].default_value = .35; bm.inputs["Distance"].default_value = .06
        nt.links.new(n.outputs["Fac"], bm.inputs["Height"]); nt.links.new(bm.outputs[0], p.inputs["Normal"])
    return b
def rock(col):
    def b(nt, p):
        n = nt.nodes.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = 6; n.inputs["Detail"].default_value = 7
        r = nt.nodes.new("ShaderNodeValToRGB"); r.color_ramp.elements[0].position = .35; r.color_ramp.elements[1].position = .7; r.color_ramp.elements[0].color = (*[c * .55 for c in col], 1); r.color_ramp.elements[1].color = (*col, 1)
        bm = nt.nodes.new("ShaderNodeBump"); bm.inputs["Strength"].default_value = .6; bm.inputs["Distance"].default_value = .08
        nt.links.new(n.outputs["Fac"], r.inputs[0]); nt.links.new(r.outputs[0], p.inputs["Base Color"]); nt.links.new(n.outputs["Fac"], bm.inputs["Height"]); nt.links.new(bm.outputs[0], p.inputs["Normal"]); p.inputs["Roughness"].default_value = .85
    return b
MATS = [mat("q1", quartz((.97, .97, .95), .06)), mat("q2", quartz((.96, .90, .78), .18)), mat("q3", quartz((.90, .93, .95), .32)), mat("r1", rock((.42, .30, .17))), mat("r2", rock((.20, .17, .15))), mat("r3", rock((.16, .22, .14)))]
PR = [.34, .22, .16, .14, .08, .06]
bpy.ops.mesh.primitive_plane_add(size=60); bpy.context.object.data.materials.append(mat("fond", ground))

F = []
for i, (t, x, y, rz, face, tilt, mm) in enumerate(K["f"]):
    o = load(GROUP[t][(i // 2 + i) % 3]); s = mm / 2 * U; wx, wy = W(x, y)
    R = Matrix.Rotation(math.radians(rz), 4, "Z") @ Matrix.Rotation(math.radians(tilt), 4, "X") @ Matrix.Rotation(math.pi * face, 4, "X")
    co = np.empty(len(o.data.vertices) * 3, np.float32); o.data.vertices.foreach_get("co", co); co = co.reshape(-1, 3)[::23] @ np.array(R.to_3x3()).T
    o.matrix_world = Matrix.Translation((wx, wy, -co[:, 2].min() * s - .02)) @ R @ Matrix.Scale(s, 4)
    q = co[:, :2] * s; F.append((t, x, y, float(np.hypot(q[:, 0], q[:, 1]).max() * 50), mm))

def hull(r, n, m):                                               # grain anguleux : enveloppe convexe de points au hasard, arêtes adoucies
    import bmesh
    p = rng.standard_normal((n, 3)); p /= np.linalg.norm(p, axis=1)[:, None]; p *= rng.uniform(.7, 1, (n, 1)); p *= np.array([1, rng.uniform(.6, .95), rng.uniform(.5, .8)])
    bm = bmesh.new(); [bm.verts.new(v * r) for v in p]; bmesh.ops.convex_hull(bm, input=bm.verts)
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context="VERTS")
    me = bpy.data.meshes.new("g"); bm.to_mesh(me); bm.free(); me.materials.append(m); o = bpy.data.objects.new("g", me); bpy.context.collection.objects.link(o)
    b = o.modifiers.new("b", "BEVEL"); b.width = r * .06; b.segments = 2; return o, float(p[:, 2].min() * r)
P = []; tries = 0
NG = 95 if key in "AB" else 120
while len(P) < NG and tries < 6000:
    tries += 1; a = rng.uniform(0, 2 * np.pi); q = 10.4 * np.sqrt(rng.uniform()); x, y = q * np.cos(a), q * np.sin(a); r = rng.uniform(.035, .125) * U * (1 if rng.uniform() > .12 else 1.35)
    if any(np.hypot(W(f[1], f[2])[0] - x, W(f[1], f[2])[1] - y) < f[3] / 50 + r + .12 for f in F) or any(np.hypot(x - u, y - v) < (r + w) * .92 for u, v, w in P): continue
    P.append((x, y, r)); o, zm = hull(r, rng.integers(9, 16), MATS[rng.choice(6, p=PR)]); o.rotation_euler = (0, 0, rng.uniform(0, 6.28)); o.location = (x, y, -zm)
for _ in range(520):                                             # poussières de calcaire
    a = rng.uniform(0, 2 * np.pi); q = 10.4 * np.sqrt(rng.uniform()); r = rng.uniform(.004, .013) * U
    o, zm = hull(r, 7, MATS[int(rng.choice([1, 3, 3, 2]))]); o.location = (q * np.cos(a), q * np.sin(a), r * .5)
area((-17, 12, 9.5), 3, 5200, (1, .94, .85)); area((15, 5, 8), 4, 750, (.86, .93, 1)); area((2, -16, 7), 6, 380, (1, .97, .92))
bpy.context.scene.view_settings.exposure = .15
render(out / f"champ-{key}.png")
json.dump(dict(fov=K["fov"], f=[[t, x, y, round(r), mm] for t, x, y, r, mm in F]), open(out / f"champ-{key}.json", "w"))
