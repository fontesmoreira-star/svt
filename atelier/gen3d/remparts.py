"""« Les remparts de notre corps » (3e, le monde microbien) : mannequin de porcelaine ouvert sur ses muqueuses, muqueuse des bronches et ses cils,
   muqueuse de l'intestin, bactéries. Modèles originaux, couleurs choisies.
   remparts.py DOSSIER IMAGE [IMAGE…]   (RES=40 : essai rapide ; PAS=.05 : maillage grossier). Images : dictionnaire IMG, en bas.
   Il faut scipy et scikit-image en plus de bpy. Rangement dans bar_img.js : ranger.py bar DOSSIER"""
import os
import elevage as E
from elevage import *
from microbes import studio, seul, boucle, flou, semis, dresse, voile
from skimage.measure import marching_cubes
from scipy.ndimage import distance_transform_edt, gaussian_filter, map_coordinates

# ---------------------------------------------------------------- le mannequin : distances signées (négatives à l'intérieur), face au spectateur : -y ; unité : une demi-hauteur de tête
PAS = float(os.environ.get("PAS", .018))
def _smin(a, b, k): h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b * (1 - h) + a * h - k * h * (1 - h)
def _smax(a, b, k): return -_smin(-a, -b, k)
def _cone(P, a, b, ra, rb):
    a, b = np.asarray(a, np.float32), np.asarray(b, np.float32); d = b - a; t = np.clip(((P - a) @ d) / (d @ d), 0, 1); return np.linalg.norm(P - a - t[..., None] * d, axis=-1) - (ra + (rb - ra) * t)
def _chaine(P, L, k=.03):
    """tube de rayon variable : L = [((x, y, z), r), …]"""
    q = None
    for (a, ra), (b, rb) in zip(L[:-1], L[1:]): c = _cone(P, a, b, ra, rb); q = c if q is None else _smin(q, c, k)
    return q
def _ell(P, c, r): p = (P - np.asarray(c, np.float32)); r = np.asarray(r, np.float32); k0 = np.linalg.norm(p / r, axis=-1); k1 = np.linalg.norm(p / r ** 2, axis=-1); return k0 * (k0 - 1) / np.maximum(k1, 1e-6)
_POLY = {}
def _poly(pts, lisse=1, pas=.008):
    """distance signée à un contour fermé dessiné dans le plan de l'image"""
    if id(pts) in _POLY: return _POLY[id(pts)]
    from PIL import Image, ImageDraw
    p = np.asarray(pts, float)
    if lisse: q = np.vstack([p[-2:], p, p[:3]]); c = spline(np.c_[q[:, 0], 0 * q[:, 0], q[:, 1]], 40 * len(q)); s = np.linspace(0, len(q) - 1, 40 * len(q)); p = c[(s >= 2) & (s < 2 + len(p))][:, [0, 2]]
    x0, z0 = -3.6, -9.8; w, h = int(7.2 / pas), int(13 / pas); im = Image.new("L", (w, h), 0); ImageDraw.Draw(im).polygon([((u - x0) / pas, (v - z0) / pas) for u, v in p], fill=1); m = np.asarray(im).astype(bool); D = gaussian_filter((distance_transform_edt(~m) - distance_transform_edt(m)) * pas, 2.6)
    _POLY[id(pts)] = D.astype(np.float32), (x0, z0, pas); return _POLY[id(pts)]
def _lire(D, X, Z): d, (x0, z0, pas) = D; return map_coordinates(d, [((Z - z0) / pas).ravel(), ((X - x0) / pas).ravel()], order=1, mode="nearest").reshape(X.shape).astype(np.float32)

PROFIL = [(-.10, 2.50), (-.46, 2.41), (-.70, 2.17), (-.79, 1.90), (-.79, 1.71), (-.725, 1.59), (-.81, 1.42), (-.96, 1.24), (-.985, 1.155), (-.93, 1.09), (-.80, 1.055), (-.80, 1.00), (-.875, .945), (-.86, .895), (-.80, .875), (-.845, .82), (-.83, .755), (-.765, .72), (-.80, .62), (-.755, .52), (-.62, .47), (-.42, .43), (-.30, .32), (-.30, -.2), (.55, -.2), (.50, .35), (.56, .75), (.74, 1.10), (.84, 1.50), (.80, 1.92), (.60, 2.28), (.28, 2.47)]
TRONC = np.array([(.75, .40, .42), (.35, .42, .44), (.10, .55, .50), (-.15, .92, .58), (-.5, 1.28, .68), (-1.0, 1.40, .76), (-1.6, 1.34, .78), (-2.3, 1.20, .72), (-2.9, 1.10, .66), (-3.5, 1.12, .66), (-4.2, 1.28, .72), (-4.7, 1.32, .74), (-5.2, 1.16, .68), (-5.7, .80, .52), (-6.0, .45, .34)])[::-1]
FENETRE = [(-1.5, 1.50), (-.62, 1.50), (-.10, 1.49), (.14, 1.32), (.24, 1.02), (.28, .62), (.30, .25), (.36, .02), (.62, -.24), (.94, -.52), (1.10, -1.0), (1.09, -1.7), (.99, -2.4), (.92, -3.0), (.95, -3.6), (1.02, -4.2), (.94, -4.66), (.60, -5.0), (.24, -5.22), (.16, -6.4), (-.16, -6.4), (-.24, -5.22), (-.60, -5.0), (-.94, -4.66), (-1.02, -4.2), (-.95, -3.6), (-.92, -3.0), (-.99, -2.4), (-1.09, -1.7), (-1.10, -1.0), (-.94, -.52), (-.62, -.24), (-.44, .0), (-.46, .20), (-.70, .34), (-1.5, .36)]
TORSE = [(-.28, -.30), (.28, -.30), (.62, -.42), (.90, -.70), (1.01, -1.2), (.99, -1.8), (.88, -2.5), (.82, -3.05), (.86, -3.6), (.93, -4.2), (.84, -4.6), (.52, -4.92), (.2, -5.05), (-.2, -5.05), (-.52, -4.92), (-.84, -4.6), (-.93, -4.2), (-.86, -3.6), (-.82, -3.05), (-.88, -2.5), (-.99, -1.8), (-1.01, -1.2), (-.90, -.70), (-.62, -.42)]
NEZ = [(-1.02, 1.06), (-.92, 1.20), (-.80, 1.33), (-.62, 1.43), (-.36, 1.42), (-.10, 1.34), (.04, 1.18), (.07, 1.00), (.05, .93), (-.03, .93), (-.08, 1.03), (-.20, 1.09), (-.45, 1.10), (-.68, 1.09), (-.84, 1.10), (-.92, 1.02)]
BOUCHE = [(-1.00, .885), (-.86, .895), (-.74, .97), (-.52, 1.01), (-.28, .99), (-.10, .90), (.03, .84), (.07, .70), (.06, .52), (-.12, .46), (-.16, .58), (-.26, .66), (-.46, .67), (-.66, .70), (-.80, .80), (-.92, .86)]
def _corps(P, X, Y, Z):
    w, d = np.interp(Z, TRONC[:, 0], TRONC[:, 1]).astype(np.float32), np.interp(Z, TRONC[:, 0], TRONC[:, 2]).astype(np.float32); u = np.abs(X / w) ** 2.3 + np.abs((Y - .04) / d) ** 2.3; t = (u ** (1 / 2.3) - 1) * np.minimum(w, d); t = np.maximum(t, np.maximum(Z - .6, -5.95 - Z)); Q = np.stack([np.abs(X), Y, Z], -1)
    ja = _chaine(Q, [((.72, .06, -5.0), .66), ((.78, .0, -7.2), .47), ((.80, -.05, -8.05), .40), ((.82, .08, -9.3), .42)], .25); ja = _smin(ja, _ell(Q, (.80, -.30, -8.05), (.26, .24, .30)), .15); t = _smin(t, ja, .38)
    br = _chaine(Q, [((1.36, .05, -.58), .44), ((1.70, .08, -1.8), .345), ((1.97, .12, -3.0), .275), ((2.12, .02, -3.7), .30), ((2.44, -.12, -5.0), .175)], .22); br = _smin(br, _ell(Q, (2.53, -.14, -5.42), (.215, .13, .36)), .14)
    for i in range(4): x = 2.37 + i * .108; L = (.42, .50, .47, .36)[i]; br = _smin(br, _chaine(Q, [((x, -.16, -5.62), .068), ((x + .02, -.20, -5.72 - L * .55), .064), ((x + .035, -.16, -5.70 - L), .052)], .03), .05)
    br = _smin(br, _chaine(Q, [((2.40, -.18, -5.18), .085), ((2.22, -.28, -5.46), .075), ((2.18, -.30, -5.72), .058)], .04), .07); t = _smin(t, br, .16)
    p = _lire(_poly(PROFIL), X, Z); R = .62; q = np.maximum(p + R, 0); te = np.sqrt(q * q + (Y * R / .60) ** 2) - R; te = np.maximum(te, -.15 - Z); t = _smin(t, te, .14)
    # oreille, creux de l'œil fermé
    o = np.stack([(X - .47) * .95 + (Z - 1.36) * -.18, Y + .54, Z - 1.36], -1); r = np.linalg.norm(o / np.array([.70, 1, 1], np.float32), axis=-1); an = np.sqrt((r - .17) ** 2 + (o[..., 1] - .02) ** 2) - .042; an = _smin(an, _ell(P, (.43, -.54, 1.18), (.06, .06, .08)), .04); t = _smin(t, an, .03)
    return t
def _maille(nom, f, box, pas, mt, couleur, ident=None, parent=None):
    (x0, x1), (y0, y1), (z0, z1) = box; x, y, z = (np.arange(a, b, pas, dtype=np.float32) for a, b in box); X, Y, Z = np.meshgrid(x, y, z, indexing="ij"); d = f(np.stack([X, Y, Z], -1), X, Y, Z); V, F, _, _ = marching_cubes(d, 0, spacing=(pas,) * 3, gradient_direction="ascent"); V = V + [x0, y0, z0]
    me = bpy.data.meshes.new(nom); me.vertices.add(len(V)); me.vertices.foreach_set("co", V.astype(np.float32).ravel()); me.loops.add(3 * len(F)); me.loops.foreach_set("vertex_index", F.astype(np.int32).ravel()); me.polygons.add(len(F)); me.polygons.foreach_set("loop_start", np.arange(0, 3 * len(F), 3, dtype=np.int32)); me.update(calc_edges=True); me.shade_smooth()
    for n, c in (("Col", couleur(V)), ("Id", np.zeros((len(V), 3)) if ident is None else ident(V))): a = me.color_attributes.new(n, "FLOAT_COLOR", "POINT"); a.data.foreach_set("color", np.c_[np.broadcast_to(c, (len(V), 3)).astype(np.float32), np.ones(len(V), np.float32)].ravel())
    me.materials.append(mt); o = bpy.data.objects.new(nom, me); bpy.context.collection.objects.link(o); o.parent = parent; return o

# ---- les organes, coupés dans la longueur : on voit l'intérieur, tapissé par la muqueuse
TRA = [((-.10, 0, .46), .115), ((-.13, 0, .10), .110), ((-.09, 0, -.40), .108), ((0, 0, -.98), .112)]
BRO = [[((0, 0, -.98), .105), ((-.26, 0, -1.18), .090), ((-.44, 0, -1.42), .074), ((-.54, 0, -1.72), .050)], [((-.26, 0, -1.18), .072), ((-.52, 0, -1.10), .058), ((-.70, 0, -.90), .040)], [((-.44, 0, -1.42), .056), ((-.70, 0, -1.48), .040)],
       [((0, 0, -.98), .105), ((.30, 0, -1.20), .086), ((.50, 0, -1.42), .068), ((.64, 0, -1.70), .046)], [((.30, 0, -1.20), .066), ((.54, 0, -1.06), .054), ((.68, 0, -.84), .038)], [((.50, 0, -1.42), .050), ((.76, 0, -1.40), .038)]]
OES = [((.06, .04, .50), .085), ((.13, .10, .10), .080), ((.16, .17, -.60), .080), ((.17, .17, -1.50), .082), ((.22, .08, -1.94), .092), ((.36, .02, -2.16), .13)]
EST = [((.56, .02, -2.06), .27), ((.60, .02, -2.34), .27), ((.42, .01, -2.62), .22), ((.10, 0, -2.76), .155), ((-.18, 0, -2.70), .105), ((-.36, 0, -2.74), .085)]
_g = lambda P, y=0.0: [(x, y, z) for x, z in P]
GRE = _g([(-.36, -2.74), (-.52, -2.90), (-.50, -3.10), (-.30, -3.42), (.10, -3.44), (.46, -3.42), (.54, -3.54), (.46, -3.66), (.0, -3.68), (-.44, -3.66), (-.53, -3.78), (-.44, -3.90), (.0, -3.92), (.44, -3.90), (.53, -4.02), (.44, -4.14), (.0, -4.16), (-.36, -4.14), (-.60, -4.22)])
COL = _g([(-.74, -4.46), (-.77, -4.10), (-.77, -3.60), (-.72, -3.22), (-.40, -3.14), (.0, -3.18), (.40, -3.12), (.70, -3.12), (.78, -3.42), (.78, -3.90), (.76, -4.30), (.58, -4.52), (.36, -4.46), (.20, -4.54), (.04, -4.66)])
POUMG = [(-.40, -.50), (-.62, -.60), (-.80, -.88), (-.90, -1.30), (-.93, -1.74), (-.90, -1.98), (-.66, -1.82), (-.38, -1.76), (-.17, -1.84), (-.13, -1.50), (-.17, -1.10), (-.16, -.80), (-.22, -.58)]
POUMD = [(.42, -.50), (.63, -.60), (.80, -.88), (.90, -1.30), (.93, -1.72), (.90, -1.94), (.66, -1.80), (.46, -1.76), (.40, -1.62), (.30, -1.44), (.24, -1.16), (.22, -.80), (.26, -.58)]
REC = [((.04, 0, -4.66), .105), ((.0, 0, -4.90), .135), ((-.01, 0, -5.12), .118), ((0, 0, -5.40), .092), ((0, 0, -6.30), .084)]
def _tuyau(P, n, r, ond=0, nb=1): C = spline(np.array(P), n); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(C, axis=0), axis=1))]; return [(tuple(c), float(r * (1 + ond * np.sin(s * nb) ** 2 * 1.0))) for c, s in zip(C, L)]
def _coque(d, Y, ep=.032, y0=.0): return _smax(np.abs(d + ep / 2) - ep / 2, y0 - Y, .012)
def _organe(P, X, Y, Z, quoi):
    if quoi == "bronches": d = _chaine(P, TRA) + .007 * np.sin(Z * 62) * (Z > -1.0); t = [_chaine(P, L) for L in BRO]; [d := _smin(d, q, .035) for q in t]; return d
    if quoi == "estomac": e = _chaine(P, EST, .10); e = e + .011 * np.sin(26 * X + 9 * Z + 2.2 * np.sin(5 * Z)) * smooth(.02, .14, Y); d = _smin(_chaine(P, OES), e, .07); return d
    if quoi == "intestin": return np.minimum(_chaine(P, _tuyau(GRE, 90, .088), .01), _chaine(P, _tuyau(COL, 70, .118, .26, 13), .02))
    if quoi == "rectum": return _chaine(P, REC, .04)
def _ouvre(d, P, X, Y, Z, k):
    """fait communiquer deux organes qui se suivent : l'intérieur de l'un traverse la paroi de l'autre"""
    for o in {"estomac": ["intestin"], "intestin": ["estomac", "rectum"], "rectum": ["intestin"]}.get(k, []): d = _smax(d, -(_organe(P, X, Y, Z, o) + .034), .01)
    return d
ZID = {"peau": (1, 0, 0), "nez": (0, 1, 0), "bouche": (0, 0, 1), "bronches": (1, 0, 0), "estomac": (0, 1, 0), "intestin": (0, 0, 1), "rectum": (1, 0, 0)}
PASSES = {"a": ("peau", "nez", "bouche"), "b": ("bronches", "estomac", "intestin"), "c": ("rectum",)}
_GEO = {}
def mannequin(coupe=1):
    """porcelaine blanche ; coupe : ouvert sur les muqueuses, sinon entier"""
    te = {}; PO = lin("#f1ece4"); CH = lin("#e6cfc4"); CA = lin("#8fa3a8"); c_ = lambda k, d=PO: lin(te[k]) if k in te else d; por = pbr("porcelaine", rough=.30, sss=.18, sssr=(.4, .3, .25), sc=.08, coat=.55, vcol=True); fin = min(PAS, .014)
    m2 = lambda X, Z, L: _lire(_poly(L), X, Z)
    def f(P, X, Y, Z):
        d = _corps(P, X, Y, Z)
        if not coupe: return d
        W = m2(X, Z, FENETRE); T = m2(X, Z, TORSE); d = _smax(d, -_smax(W, Y, .03), .03); d = _smax(d, -_smax(T, Y - .46, .10), .03)
        for L in (NEZ, BOUCHE): d = _smax(d, -_smax(m2(X, Z, L), Y - .17, .05), .015)
        la = _smax(_ell(P, (-.36, 0, .755), (.34, .5, .115)), -.045 - Y, .02); la = _smin(la, _ell(P, (-.17, .02, .66), (.13, .5, .15)), .06); d = np.minimum(d, _smax(la, -.05 - Y, .02))
        for q in ("bronches", "estomac", "rectum"): d = _smax(d, -_organe(P, X, Y, Z, q), .01)
        return d
    def zone(V):
        if not coupe: return np.zeros(len(V), int)
        X, Y, Z = V[:, 0], V[:, 1], V[:, 2]; W = m2(X, Z, FENETRE); T = m2(X, Z, TORSE); N, B = m2(X, Z, NEZ), m2(X, Z, BOUCHE); z = np.zeros(len(V), int); co = (W < .012) & (Y > -.09); z[co] = 1; z[co & (T < .02) & (Y > .03)] = 2; z[co & (N < .012) & (Y > .006)] = 3; z[co & (B < .012) & (Y > .006)] = 4; Q = V.astype(np.float32); z[co & (np.minimum(_ell(Q, (-.36, 0, .755), (.34, .5, .115)), _ell(Q, (-.17, .02, .66), (.13, .5, .15))) < .015) & (B < .01)] = 4; return z
    def coul(V):
        z = zone(V); C = np.stack([c_("peau"), CH, CA, c_("nez"), c_("bouche")])[z]; return C
    def ide(V):
        z = zone(V); return np.stack([ZID["peau"], (0, 0, 0), (0, 0, 0), ZID["nez"], ZID["bouche"]])[z].astype(float)
    _maille("corps", f, ((-3.1, 3.1), (-1.15, .62), (-9.1, 2.62)), PAS, por, coul, ide)
    if not coupe: return
    # poumons : tranches spongieuses, en retrait
    def g(P, X, Y, Z): d = np.minimum(m2(X, Z, POUMG), m2(X, Z, POUMD)); q = np.maximum(d + .16, 0); return _smax(np.sqrt(q * q + (Y - .06) ** 2) - .16, .05 - Y, .05)
    _maille("poumons", g, ((-1.05, 1.05), (.0, .30), (-2.05, -.4)), fin * 1.3, pbr("poumon", rough=.55, sss=.3, sssr=(.4, .2, .2), sc=.05, vcol=True, bump=(26, .6, .012)), lambda V: lin("#d9c3c0"))
    for k, (b, y0) in {"bronches": (((-.95, .95), (-.02, .16), (-1.85, .60)), 0), "estomac": (((-.5, .95), (-.02, .34), (-3.0, .62)), 0), "intestin": (((-1.0, 1.0), (-.02, .20), (-4.75, -2.6)), 0), "rectum": (((-.2, .2), (-.02, .18), (-5.98, -4.5)), 0)}.items():
        _maille(k, lambda P, X, Y, Z: _ouvre(_coque(_organe(P, X, Y, Z, k), Y, .030, np.maximum(np.interp(Z, [p[0][2] for p in OES][::-1], [p[0][1] for p in OES][::-1]).astype(np.float32) - .03, 0) if k == "estomac" else 0), P, X, Y, Z, k), b, fin, pbr("org", rough=.26, sss=.25, sssr=(.4, .25, .2), sc=.05, coat=.6, vcol=True), lambda V: c_(k), lambda V: np.array(ZID[k], float))
def _ident(c):
    """remplace tous les matériaux par la couleur d'identité (canal c seulement ne sert pas : les trois canaux portent trois zones)"""
    def b(nt, p): N, L = nt.nodes, nt.links; a = N.new("ShaderNodeVertexColor"); a.layer_name = "Id"; e = N.new("ShaderNodeEmission"); L.new(a.outputs[0], e.inputs[0]); L.new(e.outputs[0], N["Material Output"].inputs[0])
    return mat("ident", b)
def eclaireM(k=1.0): area((-6, -9, 8), 4, 1500 * k, (1, .95, .87)); area((9, -7, 1), 6, 430 * k, (.70, .92, 1)); area((5, 6, 7), 5, 1700 * k, (.65, .95, 1)); area((-7, 5, -3), 5, 900 * k, (.60, .95, .90)); area((0, -8, -9), 6, 260 * k, (.9, .85, .8))
def masques(sc, nom):
    """trois rendus sans ombre : chaque canal (rouge, vert, bleu) est le masque d'une zone"""
    m = _ident(0); sc.view_settings.view_transform = "Raw"; sc.cycles.samples = 12; sc.cycles.use_denoising = False; sc.world.node_tree.nodes["Background"].inputs[1].default_value = 0
    for o in list(bpy.data.objects):
        if o.type == "LIGHT": o.hide_render = True
        if o.type == "MESH" and o.data.materials: o.data.materials[0] = m
    for p, L in PASSES.items():
        for o in bpy.data.objects:
            if o.type == "MESH" and o.data.color_attributes.get("Id"):
                z = [k for k in ZID if k == o.name] or (["peau", "nez", "bouche"] if o.name == "corps" else []); ok = any(k in L for k in z); a = o.data.color_attributes["Id"]; n = len(o.data.vertices)
                if "_id" not in o: _GEO[o.name] = np.zeros(n * 4, np.float32); a.data.foreach_get("color", _GEO[o.name]); o["_id"] = 1
                q = _GEO[o.name].copy()
                if not ok: q.reshape(-1, 4)[:, :3] = 0
                a.data.foreach_set("color", q); o.data.update()
        fini(f"{nom}-{p}")
def i_corps():
    sc = reset(900, 1640, 64, True); cadre(sc, .32, (.62, .78, .84), .40); mannequin(); eclaireM(); c = camera(12.0, (0, -30, -3.2)); viser(c, (0, 0, -3.24)); noter("corps", sc, c, {"o": (0, 0, 0), "x": (1, 0, 0), "z": (0, 0, 1), "nez": (-1.0, 0, 1.12), "bouche": (-.92, 0, .885), "plaie": (-2.27, -.35, -4.3), "anus": (0, 0, -5.97), "ventre": (1.06, -.4, -3.3), "genou": (.80, -.5, -8.05), "bronches": (-.09, 0, -.4), "estomac": (.58, 0, -2.3), "intestin": (0, 0, -3.8), "rectum": (0, 0, -4.95), "nezi": (-.35, 0, 1.27), "bouchei": (-.4, 0, .85), "peau": (.6, -.5, -.4), "front": (-.3, -.5, 1.95)}); fini("corps"); masques(sc, "corps")

# ---------------------------------------------------------------- accueil : la porcelaine dans une lumière d'atelier (les couleurs sont posées ensuite, avec les masques)
def buste(nom, w, h, mm, loc, cib, ec, fs=1.4):
    sc = reset(w, h, 64); cadre(sc, .22, (.42, .62, .66), .34); flou(1500, 1000, E.OUTD / f"fl-{nom}.png", "#0f4a56", "#0a2c37", ("#1f7f86", "#2f9a94", "#7fd6c4", "#e9a35c"), 7, 44, 5, (.03, .16)); ecran(E.OUTD / f"fl-{nom}.png", *ec, .8); mannequin(); eclaireM(1.0); c = cam(loc, cib, mm, fs)
    noter(nom, sc, c, {"nez": (-1.0, 0, 1.12), "bouche": (-.92, 0, .885), "bronches": (-.44, 0, -1.42), "intestin": (.0, 0, -3.68), "peau": (1.45, -.45, -.62), "peaug": (-1.45, -.45, -.62), "tete": (-.05, 0, 2.5), "estomac": (.58, 0, -2.3)}); fini(nom); masques(sc, nom)
def i_hero(): buste("hero", 1800, 680, 44, (-1.2, -21, 1.2), (1.1, 0, -.42), (-18, 18, 14, -12, 12))
def i_herom(): buste("herom", 1150, 780, 58, (-1.6, -21, .8), (.0, 0, -.85), (-18, 18, 14, -12, 12))
def i_herop(): buste("herop", 900, 1050, 84, (-1.4, -21, .6), (-.05, 0, -1.15), (-18, 18, 14, -12, 12))

# ---------------------------------------------------------------- muqueuse des bronches : cellules en coupe, cils qui battent (motif qui se répète), voile de mucus
LAM, UPX = 3.0, 155                                            # longueur d'onde du battement ; pixels par unité, les mêmes pour toutes les images de cette scène
def _camB(larg, z): c = camera(larg, (0, -20, 5 + z)); viser(c, (0, 0, z)); return c
def lumB(k=1.0): area((-6, -9, 8), 4, 1300 * k, (1, .95, .87)); area((8, -7, 2), 6, 420 * k, (.72, .92, 1)); area((2, 7, 7), 5, 1500 * k, (.68, .95, 1)); area((0, -8, -6), 6, 260 * k, (1, .84, .74))
def _cel(s, p=.42, n=(56, 40)): v, f = sphere(*n); q = np.sign(v) * np.abs(v) ** p; return q / np.max(np.abs(q), axis=0) * s, f, v
def i_muqueuse():
    sc = reset(1400, 760, 72); cadre(sc, .12, (.55, .72, .76), .36); flou(1500, 1000, E.OUTD / "fl-muq.png", "#0f4a56", "#1c5f69", ("#2f9a94", "#7fd6c4", "#bfeee0"), 3, 40, 5, (.02, .10)); ecran(E.OUTD / "fl-muq.png", -9, 9, 9, -3, 7, .85); lumB(); rng = np.random.default_rng(5); K, N, G = [], [], []
    w, g = sphere(30, 22)
    for r in range(6):
        for i in range(-10, 11):
            x = i * .62 + (r % 2) * .31; y = .30 + r * .58; gob = (i * 7 + r * 3) % 9 == 0; q, f, v = _cel((.315, .30, .98)); b = bruit(v, 2.0, i * 9 + r + 200, 3); zt = .02 * b; c = (lin("#f0a795") if not gob else lin("#e9bf7a")) * (rng.uniform(.88, 1.08) * (1 + .16 * b))[:, None]; q += [x, y, -1.0 + rng.uniform(-.03, .03)]; K.append((q, f, c))
            if r == 0:
                zn = -1.42 + rng.uniform(-.14, .14); N.append((w * [.165, .10, .23] * (1 + .06 * bruit(w, 3, i + 40, 3))[:, None] + [x, -.02, zn], g))
                if gob:
                    for _ in range(26): a, e = rng.uniform(0, 6.28), rng.uniform(0, .20); G.append((w * rng.uniform(.045, .075) + [x + math.cos(a) * e, -.05 - rng.uniform(0, .05), -.42 + math.sin(a) * e * 1.7], g))
    V, F, C = join(K); obj("cel", V, F, pbr("celB", rough=.34, sss=.5, sssr=(.45, .2, .14), sc=.2, coat=.45, vcol=True, bump=(7, .3, .03)), np.clip(C, 0, 1)); obj("noy", *join(N), pbr("noyB", tuple(lin("#7c4590")), .42, sss=.4, coat=.3)); obj("gob", *join(G), pbr("gobB", tuple(lin("#f2dc6a")), .28, sss=.4, coat=.5))
    X, Z, f = grille(200, 40, -7, 7, -4.2, -1.92); P = np.c_[X, Z]; b = bruit(P, .9, 3, 4); obj("tis", np.c_[X, .10 * b + .02, Z], f, pbr("tisB", rough=.5, sss=.5, sssr=(.5, .2, .14), sc=.25, coat=.3, vcol=True, bump=(6, .5, .05)), np.clip(lin("#e08c7e") * (1 + .35 * b)[:, None], 0, 1)); obj("fdc", [(-7, .34, -2.1), (7, .34, -2.1), (7, .34, -.2), (-7, .34, -.2)], [(0, 1, 2, 3)], pbr("fdcB", tuple(lin("#c9796c")), .6)); obj("bas", *tube(np.c_[np.linspace(-7, 7, 80), np.full(80, -.10), -1.98 + .02 * np.sin(np.linspace(0, 20, 80))], .055, 10), pbr("basB", tuple(lin("#f7d9c6")), .4, sss=.4))
    c = _camB(1400 / UPX, .35); noter("muq", sc, c, {"o": (0, 0, 0), "h": (0, 0, 1), "d": (1, 0, 0), "b": (0, 0, -2)}); fini("muq")
def _cil(p, ph, seed, L=.56):
    """un cil au moment ph de son battement : coup droit et rapide vers la gorge (+x), retour lent et courbé"""
    ph %= 1; u = ph / .32 if ph < .32 else (ph - .32) / .68; e = u * u * (3 - 2 * u); a = math.radians(-50 + 100 * e if ph < .32 else 50 - 100 * e); k = 0 if ph < .32 else -1.25 * math.sin(math.pi * u); s = np.linspace(0, 1, 11); th = a * (1 if ph < .32 else .75) + k * (s - .35) * 1.0 + (0 if ph < .32 else a * .25); d = L / 10; return tube(np.c_[p[0] + np.r_[0, np.cumsum(np.sin(th[:-1]) * d)], np.full(11, p[1]), p[2] + np.r_[0, np.cumsum(np.cos(th[:-1]) * d)]], .017 * (1 - .45 * s), 6, cap=False)
def _raide(p, seed, L=.50):
    """un cil paralysé : couché, immobile"""
    r = np.random.default_rng(seed); a = r.choice([-1, 1]) * r.uniform(.75, 1.25); s = np.linspace(0, 1, 11); th = a * (.35 + .95 * s) + r.normal(0, .08); d = L / 10; return tube(np.c_[p[0] + np.r_[0, np.cumsum(np.sin(th[:-1]) * d)], np.full(11, p[1]), p[2] + np.r_[0, np.cumsum(np.cos(th[:-1]) * d)]], .018 * (1 - .4 * s), 6, cap=False)
def cils(nom, t, raide=0):
    w = round(LAM * UPX); sc = reset(w, 270, 32, True); cadre(sc, .12, (.62, .74, .78), .42); lumB(.9); K = []; n = 34; rng = np.random.default_rng(8); J = rng.uniform(-1, 1, (n, 9, 2))
    for r in range(8):
        for i in range(-n // 2, n + n // 2):
            j = J[i % n, r]; x = (i + .5 * (r % 2) + .25 * j[0]) * LAM / n - LAM / 2; p = (x, .10 + r * .34 + .06 * j[1], -.03); K.append(_raide(p, (i % n) * 50 + r) if raide else _cil(p, t - x / LAM + .05 * j[1], 0))
    obj("cils", *join(K), pbr("cil", tuple(lin("#f7c9a8" if not raide else "#c7a48c")), .38, sss=.4, sssr=(.4, .25, .15), sc=.05, coat=.3)); c = _camB(w / UPX, .62); noter(nom, sc, c, {"o": (0, 0, 0), "h": (0, 0, 1)}); fini(nom)
NC = 10
def i_cils():
    for i in range(NC) if "RES" not in os.environ else (0, 3): cils(f"ci{i}", i / NC)
    cils("cir", 0, 1)
def i_mucus():
    w = round(2 * LAM * UPX); sc = reset(w, 250, 48, True); cadre(sc, .15, (.7, .8, .8), .5); lumB(1.0); L = 2 * LAM; n, m = 420, 60; x = np.linspace(-L, L, n); k = 2 * np.pi / L; top = lambda x, y: 1.02 + .07 * np.sin(2 * k * x + y) + .05 * np.sin(3 * k * x + 2 * y + 1) + .03 * np.sin(7 * k * x + 3 * y); bas_ = lambda x, y: .46 + .05 * np.sin(3 * k * x + 2 + y) + .03 * np.sin(5 * k * x + y)
    A = np.linspace(-1, 1, 24); sec = [(-.02 - .14 * math.cos(a * math.pi / 2), (a + 1) / 2) for a in A]; V = np.array([(u, y, bas_(u, 0) + (top(u, 0) - bas_(u, 0)) * q) for u in x for y, q in sec] + [(u, y, top(u, y)) for u in x for y in np.linspace(.02, 3.0, m)]); a = len(sec); f = [(i * a + j, (i + 1) * a + j, (i + 1) * a + j + 1, i * a + j + 1) for i in range(n - 1) for j in range(a - 1)]; o = n * a; f += [(o + i * m + j, o + (i + 1) * m + j, o + (i + 1) * m + j + 1, o + i * m + j + 1) for i in range(n - 1) for j in range(m - 1)]; f += [(i * a + a - 1, (i + 1) * a + a - 1, o + (i + 1) * m, o + i * m) for i in range(n - 1)]
    obj("muc", V, f, voile("mucus", lin("#cfd257"), .40, .93, .16, (3.0, .25, .05), .3)); rng = np.random.default_rng(3); v, g = sphere(18, 12); B = []
    for i in range(26): u, z, q = rng.uniform(-L / 2, L / 2), rng.uniform(.58, .92), rng.uniform(.018, .05); B += [(v * q + [u + e, -.19, z], g) for e in (-L, 0, L)]
    obj("bul", *join(B), voile("bulle", lin("#f6f5c0"), .25, 1, .1, None, .1)); c = _camB(w / UPX, .60); noter("mucus", sc, c, {"o": (0, 0, 0), "h": (0, 0, 1)}); fini("mucus")

def i_raccord():
    """mucus : les reflets sont ajustés pour que le motif se répète sans trait, et le fond s'efface vers le haut (sans Blender)"""
    from PIL import Image
    I = np.asarray(Image.open(E.OUTD / "mucus.png").convert("RGBA")).astype(float); h, w = I.shape[:2]; n = 260; k = smooth(w - n, w - 1, np.arange(w))[None, :, None]
    I = I + (I[:, :1] - I[:, -1:]) * k; I[..., 3] *= smooth(0, 52, np.arange(h))[:, None]; Image.fromarray(np.clip(I, 0, 255).astype("uint8")).save(E.OUTD / "mucusr.png")

# ---------------------------------------------------------------- muqueuse de l'intestin, vue de près, et bactéries
SX, SY = 9, 5                                                  # places sur la muqueuse
def _pavage(x, y):
    """bord des cellules de la muqueuse : 0 entre deux cellules, puis de plus en plus grand vers le milieu"""
    from scipy.spatial import cKDTree
    rng = np.random.default_rng(12); K = np.array([((i + .5 * (j % 2)) * 1.42 + rng.uniform(-.16, .16), j * 1.12 + rng.uniform(-.14, .14)) for j in range(-7, 24) for i in range(-14, 15)]); d, _ = cKDTree(K).query(np.c_[x, y], k=2); return d[:, 1] - d[:, 0]
def _solI(x, y): P = np.c_[x, y]; c = _pavage(x, y); return .30 * bruit(P, .30, 3, 3) + .30 * np.sin(np.clip(c / .95, 0, 1) * math.pi / 2) ** .8 + .025 * bruit(P, 3.4, 6, 3)
def i_intestin():
    sc = reset(1400, 860, 72); cadre(sc, .12, (.75, .62, .58), .36); flou(1500, 1000, E.OUTD / "fl-int.png", "#5a1f28", "#a24a48", ("#d9786a", "#f0a58c", "#7a2c34", "#f6c9a0"), 9, 46, 0, (.04, .20)); ecran(E.OUTD / "fl-int.png", -26, 26, 24, -10, 16, .85); area((-8, -7, 10), 4, 2400, (1, .95, .87)); area((9, -6, 6), 6, 700, (.86, .93, 1)); area((-2, 16, 12), 7, 1500, (1, .82, .72))
    X, Y, f = grille(760, 640, -15, 15, -6, 20); z = _solI(X, Y); cel = _pavage(X, Y); P = np.c_[X, Y]; b = bruit(P, 1.1, 8, 4); d = bruit(P, 5, 4, 3); q = np.clip(.5 + .8 * b, 0, 1)[:, None]; C = lin("#e4877a") * (1 - q) + lin("#c4544f") * q; C = C * (1 + .16 * d)[:, None] * (.62 + .38 * smooth(.0, .22, cel))[:, None]; obj("sol", np.c_[X, Y, z], f, pbr("solI", rough=.46, sss=.55, sssr=(.5, .18, .12), sc=.3, coat=.12, vcol=True, bump=(9, .6, .05)), np.clip(C, 0, 1))
    c = cam((0, -14.5, 7.4), (0, 1.9, .55), 50, 2.2); pts = {}
    for r in range(SY):
        for i in range(SX): x = (i - (SX - 1) / 2) * 1.42 + (r % 2) * .71 - .35; y = -2.6 + r * 1.75; pts[f"{r}.{i}"] = (x, y, float(_solI(np.array([x]), np.array([y]))[0]) + .22); pts[f"u{r}.{i}"] = (x + 1, y, pts[f"{r}.{i}"][2])
    noter("intestin", sc, c, pts); fini("intestin")
def _vue(f, rz=0, rx=-26):
    def g(): e = empty(); e.rotation_euler = (math.radians(rx), 0, 0); f(e, rz)
    return g
def bacterie(col, L=.95, r=.36, pil=0, seed=1, rz=0, parent=None, flag=0, ph=0): from_ = __import__("microbes").ecoli(ph, 0, col, flag, pil, None, seed, r); from_.parent = parent; from_.rotation_euler = (0, 0, math.radians(rz)); return from_
def i_amies():
    for i, (c, rz) in enumerate((("#4fae4a", 12), ("#7cc142", -38), ("#2f9d6a", 62), ("#93c83e", 100))): seul(f"am{i}", 300, 300, 3.0, _vue(lambda e, a: bacterie(c, pil=1, seed=i + 2, rz=a, parent=e), rz), None, 40)
NM = 6
def i_mechantes(): boucle("me", NM, 460, 460, 4.4, lambda t: _vue(lambda e, a: bacterie("#8b3fd0", pil=1, seed=7, rz=a, parent=e, flag=1, ph=t), 24)(), 32)
def i_sprites():
    from microbes import grippe, chainette, batons
    def g1(): e = empty(); e.rotation_euler = (math.radians(-20), 0, 0); grippe(parent=e, col="#e0563a")
    seul("mi0", 240, 240, 2.6, lambda: batons([((0, 0, 0), (1, 0, .35), 1.0)], .34, "#5b7cf0", "b"), None, 40); seul("mi1", 240, 240, 2.12, g1, None, 40); seul("mi2", 240, 240, 2.4, lambda: chainette([(-.8, 0, -.45), (-.3, 0, .1), (.25, 0, .05), (.8, 0, .5)], .27, "#c84a9a", seed=3, nom="s"), None, 40)

# ---------------------------------------------------------------- loupe sur une peau intacte ; documents : aiguille, éternuement
def i_lpeau():
    import plaie as PL
    PL.PR = .0001; PL._trou = lambda x, y: np.zeros(np.broadcast(x, y).shape); PL._surf = lambda x, y: .16 * bruit(np.c_[x, y], .5, 3, 3) + .05 * bruit(np.c_[x, y], 3.2, 7, 3)
    sc = reset(520, 520, 56); cadre(sc, .10, (.42, .62, .66), .34); flou(900, 700, E.OUTD / "fl-lp.png", "#0f4a56", "#1c5f69", ("#2f9a94", "#7fd6c4"), 3, 26, 4, (.03, .14)); ecran(E.OUTD / "fl-lp.png", -26, 26, 16, -16, 18, .85); PL.peau(0, 0); PL.eclaire(); cam((6.2, -30, 6.0), (6.2, 0, -1.3), 118, .6); fini("lpeau")
def i_aiguille():
    from microbes import grippe, batons
    sc = reset(900, 560, 64); cadre(sc, .10, (.7, .8, .84), .45); flou(1200, 800, E.OUTD / "fl-ai.png", "#1a5560", "#0b2f3a", ("#2f9a94", "#7fd6c4", "#e9f7f2"), 6, 30, 0, (.03, .14)); ecran(E.OUTD / "fl-ai.png", -14, 14, 9, -9, 9, .85); area((-6, -9, 9), 4, 1700, (1, .96, .9)); area((9, -6, 2), 6, 700, (.75, .93, 1)); area((2, 7, 8), 5, 1500, (.8, .95, 1))
    x, y, z = (np.arange(a, b, .035, dtype=np.float32) for a, b in ((-3.6, 7), (-1.7, 1.7), (-1.7, 1.7))); X, Y, Z = np.meshgrid(x, y, z, indexing="ij"); q = np.hypot(Y, Z); d = np.maximum(q - 1.45, -(q - .92)); pl = (-(X + 3.0) * .36 + (Z + 1.45) * .93 - .2); d = _smax(d, pl, .06); V, F, _, _ = marching_cubes(d, 0, spacing=(.035,) * 3, gradient_direction="ascent"); e = empty(); obj("aig", V + [-3.6, -1.7, -1.7], F, pbr("acier", (.62, .66, .69), .26, metal=1, bump=(3, .12, .02)), parent=e); rng = np.random.default_rng(4); L = []
    for _ in range(4000):
        u, w = rng.uniform(-2.7, 4.6), rng.uniform(-2.6, -.4); n = np.array([0, math.cos(w), math.sin(w)]) if False else np.array([0, -math.cos(w + 1.57), math.sin(w + 1.57)]); p = np.array([u, n[1] * 1.6, n[2] * 1.6])
        if -(u + 3) * .36 + (p[2] + 1.45) * .93 > .15 or n[1] > -.15: continue
        if all(np.linalg.norm(p - o) > .74 for o, _, _ in L): L.append((p, n, len(L)))
        if len(L) > 20: break
    for p, n, i in L:
        if i % 5 == 4: g = empty(); grippe(parent=g, col="#e0563a"); g.parent = e; g.location = tuple(p); g.scale = (.20,) * 3
        else: a = rng.uniform(0, 3.14); t = np.array([math.cos(a), 0, 0]) + math.sin(a) * np.cross(n, [1, 0, 0]); batons([(tuple(p), tuple(t), .34)], .125, ("#5b7cf0", "#c84a9a", "#3f9fd6", "#8f63c9")[i % 5], f"r{i}", e)
    e.rotation_euler = (0, math.radians(-14), 0); cam((-1.2, -17, 1.6), (.25, 0, .1), 62, 1.6); fini("aiguille")
def i_eternue():
    global PROFIL
    PROFIL[12:23] = [(-.875, .955), (-.85, .91), (-.66, .87), (-.56, .78), (-.64, .69), (-.79, .66), (-.82, .60), (-.75, .545), (-.77, .44), (-.72, .35), (-.58, .31), (-.42, .32), (-.33, .20)]; _POLY.clear()
    sc = reset(900, 560, 64); cadre(sc, .2, (.42, .62, .66), .34); flou(1200, 800, E.OUTD / "fl-et.png", "#0f4a56", "#0a2c37", ("#1f7f86", "#2f9a94", "#7fd6c4"), 5, 34, 5, (.03, .14)); ecran(E.OUTD / "fl-et.png", -14, 10, 8, -8, 9, .8); mannequin(0); eclaireM(1.0); area((-9, 3, 4), 3, 900, (.8, .97, 1)); rng = np.random.default_rng(6); v, g = sphere(16, 12); B = []
    for i in range(1500): q = rng.random() ** .7; a, b = rng.normal(0, .15), rng.normal(0, .15); D = .22 + 5.2 * q; r_ = .008 + .030 * rng.random() ** 3; B.append((v * r_ + [-.72 - D, b * D, .79 + a * D - .02 * D * D], g))
    obj("gou", *join(B), pbr("gou", tuple(lin("#e4faf6")), .06, coat=1, trans=.75, ior=1.33)); from microbes import grippe; v, g = sphere(48, 32)
    for x, y_, z, r_ in ((-4.75, -1.6, 1.42, .30), (-3.55, -1.2, .42, .24), (-2.7, -1.0, 1.25, .17), (-4.2, -.6, -.42, .20), (-2.15, -.6, .55, .12)):
        obj("goutte", v * r_ + [x, y_, z], g, voile("goutte", lin("#bfeee8"), .10, .92, .05, None, 0))
        for k in range(3): e = empty(); grippe(parent=e, col="#e0563a"); t = k * 2.1 + x; pose(e, (x + r_ * .42 * math.cos(t), y_, z + r_ * .42 * math.sin(t)), 0, r_ * .27, 20 * k)
    cam((-2.0, -16, 1.5), (-2.0, 0, 1.05), 74, .9); fini("eternue")

# ---------------------------------------------------------------- après les rendus : un masque par zone, et l'accueil colorié (sans Blender)
VERT, ROUGE = "#43b86a", "#ea6257"
def _canaux(nom):
    from PIL import Image
    return {z: Image.open(E.OUTD / f"{nom}-{p}.png").convert("RGB").getchannel(i) for p, L in PASSES.items() for i, z in enumerate(L)}
def i_teintes():
    from PIL import Image, ImageChops, ImageFilter
    for z, m in _canaux("corps").items(): im = Image.new("RGBA", m.size, (255, 255, 255, 0)); im.putalpha(m.point(lambda v: 0 if v < 12 else v)); im.save(E.OUTD / f"z_{z}.png")
    for n in ("hero", "herom", "herop"):
        im = Image.open(E.OUTD / f"{n}.png").convert("RGB")
        for z, m in _canaux(n).items(): c = Image.new("RGB", im.size, VERT if z == "peau" else ROUGE); im = Image.composite(ImageChops.multiply(im, c), im, m.filter(ImageFilter.GaussianBlur(.7)))
        im.save(E.OUTD / f"{n}c.png")

IMG = {k[2:]: v for k, v in list(globals().items()) if k.startswith("i_") and v.__module__ == __name__}
if __name__ == "__main__":
    E.OUTD = pathlib.Path(sys.argv[1]); E.OUTD.mkdir(parents=True, exist_ok=True)
    for n in sys.argv[2:]: IMG[n]()
