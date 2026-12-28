"""Outils communs des images 3D de génétique : maillages, tubes, poils, matériaux. Scène, lumières et rendu : ../foram3d/scene.py"""
import sys, pathlib; sys.path.insert(0, str(pathlib.Path(__file__).parent.parent / "foram3d"))
from scene import *

import os
_reset = reset
def reset(*a, **k):
    """RES=40 dans l'environnement : essai rapide à 40 % de la taille"""
    sc = _reset(*a, **k); sc.render.resolution_percentage = int(os.environ.get("RES", 100)); return sc

def obj(name, v, f, m, col=None, smooth=True, parent=None):
    """maillage triangles ou quadrilatères ; col : couleur par sommet (r, v, b)"""
    me = bpy.data.meshes.new(name); me.from_pydata([tuple(map(float, p)) for p in v], [], [tuple(map(int, q)) for q in f]); me.update()
    if smooth: me.shade_smooth()
    if col is not None:
        a = me.color_attributes.new("Col", "FLOAT_COLOR", "POINT"); a.data.foreach_set("color", np.c_[np.asarray(col, np.float32), np.ones(len(v), np.float32)].ravel())
    me.materials.append(m); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); o.parent = parent; return o

def sphere(nu=48, nv=32):
    """points d'une sphère unité (u, v) et faces"""
    th = np.linspace(0, np.pi, nv + 1); ph = np.linspace(0, 2 * np.pi, nu, endpoint=False); T, P = np.meshgrid(th, ph, indexing="ij")
    v = np.stack([np.sin(T) * np.cos(P), np.sin(T) * np.sin(P), np.cos(T)], -1).reshape(-1, 3)
    f = [(i * nu + j, (i + 1) * nu + j, (i + 1) * nu + (j + 1) % nu, i * nu + (j + 1) % nu) for i in range(nv) for j in range(nu)]
    return v, f

def spline(P, n):
    """courbe de Catmull-Rom passant par les points P, n points"""
    P = np.asarray(P, float)
    if len(P) == 2: return P[0] + np.linspace(0, 1, n)[:, None] * (P[1] - P[0])
    Q = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]]); s = np.linspace(0, len(P) - 1 - 1e-6, n); i = s.astype(int); t = (s - i)[:, None]; a, b, c, d = Q[i], Q[i + 1], Q[i + 2], Q[i + 3]
    return .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t ** 2 + (3 * b - a - 3 * c + d) * t ** 3)

def tube(C, R, k=10, cap=True):
    """tube autour de la courbe C (n×3), rayon R (nombre ou n valeurs) → v, f"""
    C = np.asarray(C, float); n = len(C); R = np.broadcast_to(np.asarray(R, float), (n,)); T = np.gradient(C, axis=0); T /= np.linalg.norm(T, axis=1)[:, None] + 1e-12
    a = np.array([0, 0, 1.]) if abs(T[0][2]) < .9 else np.array([1., 0, 0]); N = np.cross(T[0], a); N /= np.linalg.norm(N); V = []
    for i in range(n):
        N = N - T[i] * (N @ T[i]); N /= np.linalg.norm(N) + 1e-12; B = np.cross(T[i], N); w = np.arange(k) * 2 * np.pi / k; V.append(C[i] + R[i] * (np.cos(w)[:, None] * N + np.sin(w)[:, None] * B))
    V = np.vstack(V); f = [(i * k + j, i * k + (j + 1) % k, (i + 1) * k + (j + 1) % k, (i + 1) * k + j) for i in range(n - 1) for j in range(k)]
    if cap: V = np.vstack([V, C[0], C[-1]]); m = n * k; f += [(m, (j + 1) % k, j) for j in range(k)] + [(m + 1, (n - 1) * k + j, (n - 1) * k + (j + 1) % k) for j in range(k)]
    return V, f

def join(L):
    """assemble des (v, f[, couleur]) en un seul maillage"""
    V, F, C, n = [], [], [], 0
    for e in L:
        v, f = np.asarray(e[0], float), e[1]; V.append(v); F += [tuple(i + n for i in q) for q in f]; n += len(v)
        if len(e) > 2: C.append(np.broadcast_to(np.asarray(e[2], float), (len(v), 3)))
    return (np.vstack(V), F, np.vstack(C)) if C else (np.vstack(V), F)

def hair(p, d, L, r, bend=(0, 0, -.25), n=6, k=5):
    """soie : cône fin recourbé qui part de p dans la direction d"""
    d = np.asarray(d, float); d = d / (np.linalg.norm(d) + 1e-9); t = np.linspace(0, 1, n)[:, None]; C = np.asarray(p, float) + L * (d * t + np.asarray(bend, float) * t ** 2); return tube(C, r * (1 - np.linspace(0, 1, n)) + r * .08, k, cap=False)

def pbr(name, base=(.5, .5, .5), rough=.45, sss=0, sssr=(.3, .12, .05), sc=.1, coat=0, vcol=False, bump=None, trans=0, alpha=1, ior=1.45, film=0, filmior=1.45, emit=0, spec=.5, sheen=0, metal=0):
    """matériau Principled courant ; bump = (échelle, force, distance) d'un bruit"""
    def b(nt, p):
        N, L = nt.nodes, nt.links; I = p.inputs; I["Base Color"].default_value = (*base, 1); I["Roughness"].default_value = rough; I["Subsurface Weight"].default_value = sss; I["Subsurface Radius"].default_value = sssr; I["Subsurface Scale"].default_value = sc
        I["Coat Weight"].default_value = coat; I["Coat Roughness"].default_value = .25; I["Transmission Weight"].default_value = trans; I["Alpha"].default_value = alpha; I["IOR"].default_value = ior; I["Specular IOR Level"].default_value = spec; I["Sheen Weight"].default_value = sheen; I["Metallic"].default_value = metal
        if film: I["Thin Film Thickness"].default_value = film; I["Thin Film IOR"].default_value = filmior
        if emit: I["Emission Color"].default_value = (*base, 1); I["Emission Strength"].default_value = emit
        if vcol: a = N.new("ShaderNodeVertexColor"); a.layer_name = "Col"; L.new(a.outputs[0], I["Base Color"])
        if vcol and emit: L.new(a.outputs[0], I["Emission Color"])
        if bump: tc = N.new("ShaderNodeTexCoord"); n = N.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = bump[0]; n.inputs["Detail"].default_value = 6; L.new(tc.outputs["Object"], n.inputs["Vector"]); u = N.new("ShaderNodeBump"); u.inputs["Strength"].default_value = bump[1]; u.inputs["Distance"].default_value = bump[2]; L.new(n.outputs["Fac"], u.inputs["Height"]); L.new(u.outputs[0], I["Normal"])
    return mat(name, b)

def lin(h):
    """couleur #rrggbb → linéaire"""
    c = np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]); return np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
def smooth(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def empty(): o = bpy.data.objects.new("e", None); bpy.context.collection.objects.link(o); return o
def sol(col, rough=.9, z=0, size=200):
    v = [(-size, -size, z), (size, -size, z), (size, size, z), (-size, size, z)]; return obj("sol", v, [(0, 1, 2, 3)], pbr("sol", col, rough, spec=.2))
def cadre(sc, exposure=0, monde=(.6, .7, .8), force=.35, look="AgX - Medium High Contrast"):
    bg = sc.world.node_tree.nodes["Background"]; bg.inputs[0].default_value = (*monde, 1); bg.inputs[1].default_value = force; sc.view_settings.exposure = exposure; sc.view_settings.look = look
def viser(o, cible): o.rotation_euler = (Vector(cible) - o.location).to_track_quat("-Z", "Y").to_euler()
