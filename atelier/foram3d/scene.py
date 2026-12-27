"""Outils Blender communs (module bpy) : matériaux, lumières, caméra, rendu Cycles."""
import math, pathlib, sys, time
import numpy as np, bpy
from mathutils import Euler, Matrix, Vector
MOD = pathlib.Path("/tmp/s/m")
GROUP = {"gbg": ["gbg1", "gbg2", "gbg3"], "glt": ["glt1", "glt2", "glt3"], "het": ["het1", "het2", "het3"]}

def reset(w, h, spp, transparent=False):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene; sc.render.engine = "CYCLES"; c = sc.cycles
    c.device = "CPU"; c.samples = spp; c.use_adaptive_sampling = True; c.adaptive_threshold = .02
    c.use_denoising = True; c.denoiser = "OPENIMAGEDENOISE"; c.max_bounces = 10; c.transmission_bounces = 8; c.caustics_reflective = False; c.caustics_refractive = False
    sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = w, h, 100
    sc.render.film_transparent = transparent; sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"
    sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_mode = "RGBA" if transparent else "RGB"
    wd = bpy.data.worlds.new("w"); sc.world = wd; wd.use_nodes = True; bg = wd.node_tree.nodes.get("Background")
    bg.inputs[0].default_value = (.55, .62, .72, 1); bg.inputs[1].default_value = .10
    return sc

def mat(name, build):
    m = bpy.data.materials.get(name)
    if m: return m
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; build(nt, nt.nodes.get("Principled BSDF")); return m

def _calcite(col, col2, pore, dist):
    def b(nt, p):
        N, L = nt.nodes, nt.links; tc = N.new("ShaderNodeTexCoord"); oi = N.new("ShaderNodeObjectInfo")
        add = N.new("ShaderNodeVectorMath"); add.operation = "ADD"; L.new(tc.outputs["Object"], add.inputs[0]); L.new(oi.outputs["Random"], add.inputs[1])
        n1 = N.new("ShaderNodeTexNoise"); n1.inputs["Scale"].default_value = 3.2; n1.inputs["Detail"].default_value = 8; L.new(add.outputs[0], n1.inputs["Vector"])
        r = N.new("ShaderNodeValToRGB"); r.color_ramp.elements[0].position = .36; r.color_ramp.elements[1].position = .62; r.color_ramp.elements[0].color = (*col2, 1); r.color_ramp.elements[1].color = (*col, 1); L.new(n1.outputs["Fac"], r.inputs[0])
        ao = N.new("ShaderNodeAmbientOcclusion"); ao.inputs["Distance"].default_value = .35; ao.samples = 8
        mx = N.new("ShaderNodeMix"); mx.data_type = "RGBA"; mx.blend_type = "MULTIPLY"; mx.inputs[0].default_value = .85
        rr = N.new("ShaderNodeValToRGB"); rr.color_ramp.elements[0].color = (.30, .20, .11, 1); rr.color_ramp.elements[1].position = .75; L.new(ao.outputs["AO"], rr.inputs[0])
        L.new(r.outputs[0], mx.inputs[6]); L.new(rr.outputs[0], mx.inputs[7]); L.new(mx.outputs[2], p.inputs["Base Color"])
        p.inputs["Roughness"].default_value = .62; p.inputs["Subsurface Weight"].default_value = .18; p.inputs["Subsurface Radius"].default_value = (.12, .08, .05); p.inputs["Subsurface Scale"].default_value = .5
        v = N.new("ShaderNodeTexVoronoi"); v.inputs["Scale"].default_value = pore; L.new(add.outputs[0], v.inputs["Vector"])
        n2 = N.new("ShaderNodeTexNoise"); n2.inputs["Scale"].default_value = 38; n2.inputs["Detail"].default_value = 6; L.new(add.outputs[0], n2.inputs["Vector"])
        b1 = N.new("ShaderNodeBump"); b1.inputs["Strength"].default_value = .5; b1.inputs["Distance"].default_value = dist; L.new(v.outputs["Distance"], b1.inputs["Height"])
        b2 = N.new("ShaderNodeBump"); b2.inputs["Strength"].default_value = .4; b2.inputs["Distance"].default_value = .012; L.new(n2.outputs["Fac"], b2.inputs["Height"]); L.new(b1.outputs[0], b2.inputs["Normal"]); L.new(b2.outputs[0], p.inputs["Normal"])
    return b
CAL = {"gbg": _calcite((.90, .85, .75), (.80, .71, .57), 17, .035), "glt": _calcite((.86, .76, .61), (.72, .57, .40), 26, .014), "het": _calcite((.90, .77, .60), (.78, .60, .42), 24, .014)}

def load(name, group=None):
    me = bpy.data.meshes.get(name)
    if not me:
        d = np.load(MOD / f"{name}.npz"); v, f = d["v"], d["f"]
        me = bpy.data.meshes.new(name); me.vertices.add(len(v)); me.vertices.foreach_set("co", v.ravel()); me.loops.add(len(f) * 3); me.loops.foreach_set("vertex_index", f.ravel())
        me.polygons.add(len(f)); me.polygons.foreach_set("loop_start", np.arange(0, len(f) * 3, 3, dtype=np.int32)); me.update(calc_edges=True); me.shade_smooth()
        g = group or name[:3]; me.materials.append(mat("cal-" + g, CAL[g]))
    ob = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(ob); return ob

def area(loc, size, power, col=(1, 1, 1), target=(0, 0, 0)):
    l = bpy.data.lights.new("a", "AREA"); l.size = size; l.energy = power; l.color = col; o = bpy.data.objects.new("a", l); bpy.context.collection.objects.link(o)
    o.location = loc; o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler(); return o

def camera(scale, loc=(0, 0, 20), rot=(0, 0, 0), persp=None):
    c = bpy.data.cameras.new("c"); o = bpy.data.objects.new("c", c); bpy.context.collection.objects.link(o); o.location = loc; o.rotation_euler = rot
    if persp: c.lens = persp
    else: c.type = "ORTHO"; c.ortho_scale = scale
    bpy.context.scene.camera = o; return o

def render(path):
    t = time.time(); bpy.context.scene.render.filepath = str(path); bpy.ops.render.render(write_still=True); print(f"{path} {time.time() - t:.0f} s", flush=True)
