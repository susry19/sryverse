"""Ürün dizinindeki dört hesaplamalı nesne ve stüdyo masası. Blender (bpy) ile ışın izlenir.
   Hepsi aynı kamerayı, ışığı, kaideyi ve malzeme takımını paylaşır; ışık soldan üstten gelir (heykeldeki gibi).
   python nesne.py <insan|yapi|hafiza|metraj|masa> <çıktı.png> <piksel> <örnek> [bas.glb]
   bas.glb: "Infinite, 3D Head Scan", Lee Perry-Smith, CC BY 3.0 (three.js deposundaki kopya). """
import sys, math, random
import bpy, bmesh
import numpy as np
from mathutils import Vector, Matrix
AD, CIK, PX, ORN = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); GLB = sys.argv[5] if len(sys.argv) > 5 else None
random.seed(7); np.random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True); SC = bpy.context.scene
TAU = math.tau

# ── malzemeler ──
def lin(h): return [((int(h[i:i + 2], 16) / 255 + .055) / 1.055) ** 2.4 if int(h[i:i + 2], 16) > 10 else int(h[i:i + 2], 16) / 3294.6 for i in (1, 3, 5)] + [1]
def mal(ad, renk, metal=0, puruz=.5, damar=None, kabart=0, olcek=4, ince=.06):
    m = bpy.data.materials.new(ad); m.use_nodes = True; n, l = m.node_tree.nodes, m.node_tree.links; b = n['Principled BSDF']
    b.inputs['Base Color'].default_value = lin(renk); b.inputs['Metallic'].default_value = metal; b.inputs['Roughness'].default_value = puruz
    if damar or kabart:
        k = n.new('ShaderNodeTexCoord'); g = n.new('ShaderNodeTexNoise'); g.inputs['Scale'].default_value = olcek; g.inputs['Detail'].default_value = 12; g.inputs['Roughness'].default_value = .62; l.new(k.outputs['Object'], g.inputs['Vector'])
        if damar:
            g.inputs['Distortion'].default_value = 1.4; r = n.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position = .5 - ince; r.color_ramp.elements[0].color = lin(renk); r.color_ramp.elements[1].position = .5; r.color_ramp.elements[1].color = lin(damar); e = r.color_ramp.elements.new(.5 + ince); e.color = lin(renk)
            l.new(g.outputs['Fac'], r.inputs['Fac']); l.new(r.outputs['Color'], b.inputs['Base Color'])
        if kabart:
            f = n.new('ShaderNodeTexNoise'); f.inputs['Scale'].default_value = olcek * 9; f.inputs['Detail'].default_value = 8; l.new(k.outputs['Object'], f.inputs['Vector'])
            u = n.new('ShaderNodeBump'); u.inputs['Strength'].default_value = kabart; u.inputs['Distance'].default_value = .02; l.new(f.outputs['Fac'], u.inputs['Height']); l.new(u.outputs['Normal'], b.inputs['Normal'])
    return m
ALTIN = mal('altin', '#c39a5c', 1, .27, kabart=.12, olcek=5); BRONZ = mal('bronz', '#6d4f2c', 1, .42, kabart=.3, olcek=5)
FIL = mal('fildisi', '#e6dfcd', 0, .42, kabart=.1, olcek=6); MERMER = mal('mermer', '#e4ddcc', 0, .36, damar='#c9c0ab', kabart=.06, olcek=2.2)
TAS = mal('tas', '#0a231b', 0, .2, damar='#2c5a49', olcek=1.3, ince=.012); CEK = mal('cek', '#27483a', .1, .46); KOYU = mal('koyu', '#0d2119', .25, .38); BETON = mal('beton', '#aeaa9b', 0, .84, kabart=.16, olcek=9)
MUM = mal('mum', '#5a1020', 0, .3, kabart=.25, olcek=3); KAGIT = mal('kagit', '#e2d6bc', 0, .9, kabart=.35, olcek=6)

# ── geometri yardımcıları ──
def ekle(o, m=None, ust=None):
    SC.collection.objects.link(o)
    if m: o.data.materials.append(m)
    if ust: o.parent = ust
    return o
def bos(ad='kok'): o = bpy.data.objects.new(ad, None); SC.collection.objects.link(o); return o
def tel(yollar, r, m, kapali=False, ust=None, cozum=3):
    """Noktalardan geçen ince metal tel(ler)."""
    c = bpy.data.curves.new('tel', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = cozum; c.use_fill_caps = True
    for y in yollar:
        s = c.splines.new('POLY'); s.points.add(len(y) - 1); s.use_cyclic_u = kapali
        for p, q in zip(s.points, y): p.co = (*q[:3], 1); p.radius = q[3] if len(q) > 3 else 1
    return ekle(bpy.data.objects.new('tel', c), m, ust)
def ag(v, f, m, ust=None, pah=0, puruzsuz=False, ad='ag'):
    me = bpy.data.meshes.new(ad); me.from_pydata([tuple(p) for p in v], [], f); me.validate(); o = ekle(bpy.data.objects.new(ad, me), m, ust)
    b = bmesh.new(); b.from_mesh(me); bmesh.ops.recalc_face_normals(b, faces=b.faces); b.to_mesh(me); b.free()
    if puruzsuz: me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    if pah: q = o.modifiers.new('pah', 'BEVEL'); q.width = pah; q.segments = 3; q.limit_method = 'ANGLE'
    return o
def kutu(a, b, m, ust=None, pah=.006):
    (x, y, z), (X, Y, Z) = a, b; v = [(x, y, z), (X, y, z), (X, Y, z), (x, Y, z), (x, y, Z), (X, y, Z), (X, Y, Z), (x, Y, Z)]
    return ag(v, [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], m, ust, pah)
def levha(nokta, z0, z1, m, ust=None, pah=0):
    n = len(nokta); v = [(*p, z0) for p in nokta] + [(*p, z1) for p in nokta]
    return ag(v, [tuple(range(n))[::-1], tuple(range(n, 2 * n))] + [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)], m, ust, pah)
def toplar(nok, r, m, ust=None):
    b = bmesh.new()
    for p in nok: bmesh.ops.create_uvsphere(b, u_segments=16, v_segments=10, radius=r * (p[3] if len(p) > 3 else 1), matrix=Matrix.Translation(p[:3]))
    me = bpy.data.meshes.new('top'); b.to_mesh(me); b.free(); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); return ekle(bpy.data.objects.new('top', me), m, ust)
def donel(profil, m, ust=None, n=160, ax=1, ay=1):
    """Profili (r, z) z ekseni çevresinde döndürür; ax, ay ile oval olur."""
    k = len(profil); v = [(r * ax * math.cos(TAU * i / n), r * ay * math.sin(TAU * i / n), z) for i in range(n) for r, z in profil]
    f = [(i * k + j, ((i + 1) % n) * k + j, ((i + 1) % n) * k + (j + 1) % k, i * k + (j + 1) % k) for i in range(n) for j in range(k)]
    return ag(v, f, m, ust, 0, True)
def kaide(ust=None):
    levha([(1.3 * math.cos(TAU * i / 200), 1.3 * math.sin(TAU * i / 200)) for i in range(200)], -.16, 0, TAS, ust, .018)
    for r, k in ((1.2, .006), (1.165, .003)): tel([[(r * math.cos(TAU * i / 200), r * math.sin(TAU * i / 200), 0) for i in range(200)]], k, ALTIN, True, ust)
    tel([[(a * math.cos(q), a * math.sin(q), .001) for a in (1.12 if i % 6 else 1.08, 1.165)] for i in range(72) for q in [TAU * i / 72]], .0025, ALTIN, False, ust)

# ── SkillMatch AI: kesit çizgileri ve anlam bağlarından insan formu ──
def insan(ust=None):
    once = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=GLB); yeni = [o for o in bpy.data.objects if o not in once]; o = max((q for q in yeni if q.type == 'MESH'), key=lambda q: len(q.data.vertices))
    dg = bpy.context.evaluated_depsgraph_get(); b = bmesh.new(); b.from_mesh(o.evaluated_get(dg).to_mesh()); b.transform(o.matrix_world)
    for q in yeni: bpy.data.objects.remove(q)
    bmesh.ops.remove_doubles(b, verts=b.verts, dist=1e-4)
    V = np.array([v.co[:] for v in b.verts]); lo, hi = V.min(0), V.max(0); k = 2.2 / (hi[2] - lo[2]); don = Matrix.Rotation(math.radians(20), 4, 'Z')
    b.transform(don @ Matrix.Scale(k, 4) @ Matrix.Translation((-(lo[0] + hi[0]) / 2, -(lo[1] + hi[1]) / 2 - .02 / k, -lo[2] + .02 / k)))
    on = (don @ Vector((0, -1, 0))).normalized()   # yüzün baktığı yön
    def kes(bm, nokta, yon):
        c = bm.copy(); r = bmesh.ops.bisect_plane(c, geom=c.verts[:] + c.edges[:] + c.faces[:], plane_co=nokta, plane_no=yon)['geom_cut']
        E = [e for e in r if isinstance(e, bmesh.types.BMEdge)]; kom = {}; [kom.setdefault(p, []).append(q) for e in E for p, q in ((e.verts[0], e.verts[1]), (e.verts[1], e.verts[0]))]
        yol, gor = [], set()
        for bas in sorted(kom, key=lambda v: len(kom[v])):
            if bas in gor: continue
            y, v = [bas], bas; gor.add(bas)
            while True:
                s = [q for q in kom[v] if q not in gor]
                if not s: break
                v = s[0]; gor.add(v); y.append(v)
            if len(y) > 5: yol.append(([tuple(p.co) for p in y], y[0] in kom[y[-1]]))
        c.free(); return yol
    n = 76; ince, kalin = [], []
    for i in range(n):
        z = .05 + (2.2 - .05) * i / (n - 1)
        for y, kap in kes(b, (0, 0, z), (0, 0, 1)): (kalin if i % 10 == 6 else ince).append(y + y[:1] if kap else y)
    tel(ince, .0042, FIL, ust=ust); tel(kalin, .007, ALTIN, ust=ust)
    # yüzün arkasındaki dolu çekirdek; geride açılır ve bağlar görünür
    c = b.copy(); bmesh.ops.bisect_plane(c, geom=c.verts[:] + c.edges[:] + c.faces[:], plane_co=on * -.02 , plane_no=on, clear_inner=True)
    for v in c.verts: v.co -= v.normal * .012
    me = bpy.data.meshes.new('cek'); c.to_mesh(me); c.free(); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); ekle(bpy.data.objects.new('cek', me), CEK, ust)
    kesit = [y + y[:1] if kap else y for y, kap in kes(b, on * -.02, on)]; tel(kesit, .011, ALTIN, ust=ust)
    # anlam bağları: başın içinden arkaya açılan ağ
    P = np.array([v.co[:] for v in b.verts]); ar = P[(P @ np.array(on) < -.1) & (P[:, 2] > 1.0)]; sec = ar[np.random.choice(len(ar), 60, False)]
    mer = np.array([0, 0, 1.62]) - np.array(on) * .15; ic = mer + np.random.normal(0, .2, (26, 3)); ic = ic[(ic @ np.array(on)) < -.08]
    dis = sec[:46] + (sec[:46] - mer) * np.random.uniform(.15, .8, (46, 1)); N = np.vstack([sec, ic, dis]); bag = set()
    for i, p in enumerate(N):
        for j in np.argsort(((N - p) ** 2).sum(1))[1:4]: bag.add((min(i, int(j)), max(i, int(j))))
    tel([[tuple(N[i]), tuple(N[j])] for i, j in bag], .0026, ALTIN, ust=ust)
    toplar([(*p, random.choice((.7, 1, 1, 1.7))) for p in N], .016, ALTIN, ust); b.free()

# ── EstateMatch: katları plandan türeyen, her katta biraz dönen yapı ──
def yapi(ust=None):
    pl = [(-.62, -.42), (-.2, -.42), (-.2, -.56), (.2, -.56), (.2, -.42), (.62, -.42), (.62, .1), (.5, .1), (.5, .42), (.14, .42), (.14, .3), (-.14, .3), (-.14, .42), (-.5, .42), (-.5, .1), (-.62, .1)]
    duv = [((-.2, -.42), (-.2, .1)), ((.2, -.42), (.2, .1)), ((-.5, .1), (-.06, .1)), ((.08, .1), (.5, .1)), ((-.62, -.16), (-.36, -.16)), ((.62, -.16), (.36, -.16)), ((-.14, .1), (-.14, .3)), ((.14, .1), (.14, .3))]
    kol = [(x, y) for x in (-.56, -.2, .2, .56) for y in (-.36, .04)] + [(x, .36) for x in (-.42, .42)] + [(-.16, -.5), (.16, -.5)]
    n, h, dolu = 17, .134, 12
    def don(k): a = math.radians(-14 + 104 * (k / n) ** 1.3); s = 1.06 - .5 * (k / n) + .12 * math.sin(k / n * math.pi); c, q = math.cos(a) * s, math.sin(a) * s; return lambda p: (p[0] * c - p[1] * q, p[0] * q + p[1] * c)
    for k in range(n + 1):
        T, z = don(k), .03 + k * h; q = [T(p) for p in pl]
        if k > dolu:   # üst katlar yeniden çizgiye döner
            tel([[(*p, z) for p in q]], .0062, ALTIN, True, ust); tel([[(*T(a), z), (*T(b), z)] for a, b in duv], .0035, ALTIN, ust=ust)
            tel([[(*don(k - 1)(p), z - h), (*T(p), z)] for p in pl[::2]], .0028, FIL, ust=ust); continue
        levha(q, z, z + .017, MERMER, ust, .003); tel([[(*p, z + .009) for p in q]], .0048, ALTIN, True, ust)
        if k == dolu: continue
        T2 = don(k + 1); tel([[(*T(p), z + .02), (*T2(p), z + h)] for p in kol], .0085, FIL, ust=ust)
        for a, b in duv:
            (x, y), (X, Y) = T(a), T(b); d = Vector((X - x, Y - y)); w = Vector((-d.y, d.x)).normalized() * .007
            levha([(x + w.x, y + w.y), (X + w.x, Y + w.y), (X - w.x, Y - w.y), (x - w.x, y - w.y)], z + .017, z + h * (.98 if (k + len(a)) % 3 else .5), KOYU if k % 2 else FIL, ust)
    # kaideye kazınmış plan: aynı çizimin büyüğü
    B = lambda p: (p[0] * 1.72, p[1] * 1.72 - .02)
    tel([[(*B(p), .003) for p in pl]], .005, ALTIN, True, ust); tel([[(*B(a), .003), (*B(b), .003)] for a, b in duv], .0035, ALTIN, ust=ust)
    tel([[(-1.14, y, .002), (1.14, y, .002)] for y in (-.68, .5)] + [[(x, -.9, .002), (x, .84, .002)] for x in (-.9, .9)], .0018, ALTIN, ust=ust)

# ── Memories: iç içe zaman halkaları, antik çerçeve, mühür ──
def hafiza(ust=None):
    g = bos('cerceve'); g.parent = ust; g.location = (0, 0, 1.2); g.rotation_euler = (math.radians(86), 0, math.radians(27)); ax, ay = .8, 1.0
    def cer(r, d, m, kal=1):
        p = [(r - .02 * kal, d), (r, d + .035 * kal), (r + .02 * kal, d + .03 * kal), (r + .035 * kal, d + .055 * kal), (r + .07 * kal, d + .066 * kal), (r + .1 * kal, d + .045 * kal), (r + .115 * kal, d + .052 * kal), (r + .14 * kal, d + .02 * kal), (r + .14 * kal, d - .03), (r - .02 * kal, d - .03)]
        donel(p, m, g, 220, ax, ay)
    cer(.92, .12, ALTIN, 1.15); cer(.96, -.2, MERMER, 1.0); cer(.98, -.46, BRONZ, 1.0); cer(1.0, -.7, MERMER, .9)
    n = 96; toplar([(.905 * ax * math.cos(TAU * i / n), .905 * ay * math.sin(TAU * i / n), .15) for i in range(n)], .0135, FIL, g)
    # volütler ve yapraklar
    vol, yap = [], []
    for i in range(20):
        a = TAU * (i + .5) / 20; c, s = math.cos(a), math.sin(a); mr = Vector((ax * 1.075 * c, ay * 1.06 * s, .15)); dis = Vector((c / ax, s / ay, 0)).normalized(); yan = Vector((-dis.y, dis.x, 0))
        for e in (-1, 1):
            y = []
            for q in range(34):
                u = q / 33; r = .085 * (1 - u) ** .8 + .006; t = u * 9.5; y.append((*(mr + dis * (.0 + r * math.sin(t) * .62) + yan * e * (.075 - r * math.cos(t) * .95) + Vector((0, 0, .02 + .02 * u))), 1.2 - .75 * u))
            vol.append(y)
        b = 1.5 if i in (4, 5, 14, 15) else 1
        for e in (-.75, -.38, 0, .38, .75): yap.append([(*(mr + (dis * math.cos(e) + yan * math.sin(e)) * (-.02 + u * .125 * b) + Vector((0, 0, .03 + .04 * math.sin(u * 3)))), 3 * math.sin(math.pi * min(1, u * .7 + .3)) ** .8 + .08) for u in np.linspace(0, 1, 9)])
    tel(vol, .0125, ALTIN, ust=g); tel(yap, .011, ALTIN, ust=g)
    # hafıza: her yılı bir halka olan ince kabartma levha
    R, A = 46, 200; v = [(0, 0, .02)]
    for i in range(1, R + 1):
        for j in range(A):
            a = TAU * j / A; r = i / R; dal = 1 + .035 * math.sin(3 * a + 1.2) * (1 - r) + .02 * math.sin(7 * a + r * 4) * (1 - r); x, y = r * dal * math.cos(a), r * dal * math.sin(a)
            v.append(((x * .97 - .12 * (1 - r)) * ax, (y * .97 + .1 * (1 - r)) * ay, .02 + .02 * (math.sin(r * 58 + 2.4 * math.sin(r * 9)) * .5 + .5) * (.4 + .6 * r)))
    f = [(0, 1 + j, 1 + (j + 1) % A) for j in range(A)] + [(1 + i * A + j, 1 + (i + 1) * A + j, 1 + (i + 1) * A + (j + 1) % A, 1 + i * A + (j + 1) % A) for i in range(R - 1) for j in range(A)]
    ag(v, f, FIL, g, 0, True)
    for r in (.3, .56, .8): tel([[((r * .97 * (1 + .035 * math.sin(3 * a + 1.2) * (1 - r)) * math.cos(a) - .12 * (1 - r)) * ax, (r * .97 * (1 + .035 * math.sin(3 * a + 1.2) * (1 - r)) * math.sin(a) + .1 * (1 - r)) * ay, .043) for a in np.linspace(0, TAU, 160, False)]], .004, ALTIN, True, g)
    # mum mühür ve kurdele
    mx, my = .5, -.8; m = bos('muhur'); m.parent = g; m.location = (mx, my, .27); K, L = [], 120
    prof = [(0, .03), (.1, .03), (.135, .035), (.15, .062), (.175, .066), (.2, .04), (.212, 0), (.2, -.02)]
    v = [((r * (1 + (.07 * math.sin(3 * a + 1) + .05 * math.sin(5 * a)) * (r / .21) ** 3)) * math.cos(a), (r * (1 + (.07 * math.sin(3 * a + 1) + .05 * math.sin(5 * a)) * (r / .21) ** 3)) * math.sin(a), z) for a in np.linspace(0, TAU, L, False) for r, z in prof]; k = len(prof)
    ag(v, [(i * k + j, ((i + 1) % L) * k + j, ((i + 1) % L) * k + j + 1, i * k + j + 1) for i in range(L) for j in range(k - 1)], MUM, m, 0, True)
    tel([[(.1 * math.cos(a), .1 * math.sin(a), .034) for a in np.linspace(0, TAU, 60, False)]], .005, MUM, True, m)
    tel([[(r * math.cos(a), r * math.sin(a), .034) for r in np.linspace(.012, .082, 6)] for a in np.linspace(0, TAU, 12, False)], .0055, MUM, ust=m); toplar([(0, 0, .034)], .016, MUM, m)
    for e in (-1, 1):
        S = [(e * (.03 + .1 * u) + .012 * math.sin(u * 5 + e), -.1 - .42 * u, -.03 + .03 * math.sin(u * 6 + e)) for u in np.linspace(0, 1, 24)]; v = [(x + q * .042, y + (.03 * abs(q) if i == 23 else 0), z) for i, (x, y, z) in enumerate(S) for q in (-1, 0, 1)]
        ag(v, [(i * 3 + j, i * 3 + j + 1, i * 3 + j + 4, i * 3 + j + 3) for i in range(23) for j in (0, 1)], MUM, m, 0, True).modifiers.new('k', 'SOLIDIFY').thickness = .004
    for x in (-.34, .34): tel([[(x, .38, 0), (x * .98, .3, .22), (x * .9, -.12, .42)]], .02, BRONZ, ust=ust)

# ── Metraj AI: betondan donatıya, donatıdan çizime dönen birleşim ──
def metraj(ust=None):
    g = bos('birlesim'); g.parent = ust; g.rotation_euler[2] = math.radians(28)
    tb, tk, te = [], [], []   # donatı, etriye, çizim telleri
    cer = lambda a, b: [[(a[0], a[1], z), (b[0], a[1], z), (b[0], b[1], z), (a[0], b[1], z), (a[0], a[1], z)] for z in (a[2], b[2])] + [[(x, y, a[2]), (x, y, b[2])] for x in (a[0], b[0]) for y in (a[1], b[1])]
    # temel
    kutu((-.72, -.72, .0), (.72, .72, .15), BETON, g, .01)
    v = [(-.72, -.72, .15), (.72, -.72, .15), (.72, .72, .15), (-.72, .72, .15), (-.27, -.27, .36), (.27, -.27, .36), (.27, .27, .36), (-.27, .27, .36)]
    ag(v, [(0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7), (4, 5, 6, 7)], BETON, g, .006)
    # kolon: altta beton, eğik kesitin üstünde donatı
    c = .19; u = [.98, 1.16, 1.34, 1.12]; k = [(-c, -c), (c, -c), (c, c), (-c, c)]
    ag([(*p, .36) for p in k] + [(*p, z) for p, z in zip(k, u)], [(3, 2, 1, 0), (4, 5, 6), (4, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], BETON, g, .005)
    tel([[(*p, z + .001) for p, z in zip(k, u)]], .005, ALTIN, True, g); q = c - .045
    for x in (-q, 0, q):
        for y in (-q, 0, q):
            if x or y: tb.append([(x, y, .5), (x, y, 2.42)])
    tk += [[(-q, -q, z), (q, -q, z), (q, q, z), (-q, q, z), (-q, -q, z)] for z in np.arange(1.0, 2.4, .085)]
    te += cer((-c, -c, .36), (c, c, 2.42))
    # kirişler: x yönünde beton biten, y yönünde yalnız donatı
    z0, z1, w = 1.62, 1.98, .14
    kutu((-1.02, -w, z0), (-.42, w, z1), BETON, g, .006); tel([[(-.42, -w, z0), (-.42, w, z0), (-.42, w, z1), (-.42, -w, z1)]], .005, ALTIN, True, g)
    for y in (-w + .04, w - .04):
        for z in (z0 + .045, z1 - .045): tb.append([(-.6, y, z), (1.08, y, z)])
    for x in (-w + .04, w - .04):
        for z in (z0 + .08, z1 - .08): tb.append([(x, -1.0, z), (x, .95, z)])
    e = lambda X, Y: [(X[0], Y[0]), (X[1], Y[0]), (X[1], Y[1]), (X[0], Y[1]), (X[0], Y[0])]
    tk += [[(x, a, b) for a, b in e((-w + .03, w - .03), (z0 + .035, z1 - .035))] for x in np.arange(-.36, 1.06, .1)]
    tk += [[(a, y, b) for a, b in e((-w + .03, w - .03), (z0 + .07, z1 - .07))] for y in np.arange(-.96, .94, .1)]
    te += cer((-.42, -w, z0), (1.08, w, z1)) + cer((-w, -1.0, z0), (w, .95, z1))
    # döşeme köşesi: ince plak ve hasır
    kutu((-1.02, w, z1 - .1), (-.42, .8, z1), BETON, g, .005); te += cer((-.42, w, z1 - .1), (.95, .8, z1))
    tk += [[(x, w, z1 - .04), (x, .82, z1 - .04)] for x in np.arange(-.36, .95, .13)] + [[(-.5, y, z1 - .035), (.97, y, z1 - .035)] for y in np.arange(.24, .8, .13)]
    # ölçü çizgileri
    ol = [[(1.0, -.95, .02), (1.0, -.95, 2.42)], [(-.72, -.9, .02), (.72, -.9, .02)]] + [[(.96, -.95, z), (1.06, -.95, z)] for z in (.02, .15, .36, z0, z1, 2.42)] + [[(x, -.95, .02), (x, -.84, .02)] for x in (-.72, -.27, .27, .72)] + [[(.96, -.95 - .03, z - .03), (1.04, -.95 + .03, z + .03)] for z in (.36, z0, z1)]
    tel(tb, .0165, ALTIN, ust=g); tel(tk, .0075, BRONZ, ust=g); tel(te, .003, FIL, ust=g); tel(ol, .0035, ALTIN, ust=g)

# ── Stüdyo masası: kâğıtta sitenin kontur çizgileri, pergel, mermer küre, donatılı numune ──
def masa():
    ag([(-9, -9, 0), (9, -9, 0), (9, 9, 0), (-9, 9, 0)], [(0, 1, 2, 3)], mal('masa', '#cfc9b9', 0, .62, damar='#bdb6a3', kabart=.12, olcek=.8, ince=.03))
    g = bos(); g.rotation_euler[2] = math.radians(-14); g.location = (.1, .15, 0); w, h, n = 1.72, 2.5, 40
    yuk = lambda x, y: .006 + .5 * max(0, x - 1.12) ** 2 * (1 + .3 * y) + .16 * max(0, -y - 1.75) ** 2 + .004 * math.sin(x * 3 + y * 2)
    v = [(x, y, yuk(x, y)) for y in np.linspace(-h, h, n) for x in np.linspace(-w, w, n)]
    ag(v, [(j * n + i, j * n + i + 1, (j + 1) * n + i + 1, (j + 1) * n + i) for j in range(n - 1) for i in range(n - 1)], KAGIT, g, 0, True).modifiers.new('k', 'SOLIDIFY').thickness = .003
    K = np.frombuffer(open('public/studio/kontur.bin', 'rb').read(), np.uint16).reshape(96, 80, 2) / 65535
    F = lambda k: [(-1.2 + 2.4 * a, 1.95 - 3.95 * b, yuk(-1.2 + 2.4 * a, 1.95 - 3.95 * b) + .005) for a, b in k]
    M = mal('murekkep', '#16362b', 0, .6); tel([F(k) for i, k in enumerate(K) if i % 12 != 6], .0032, M, ust=g); tel([F(k) for i, k in enumerate(K) if i % 12 == 6], .0055, ALTIN, ust=g)
    q = lambda *p: [(x, y, yuk(x, y) + .005) for x, y in p]; tel([q((-1.36, 2.1), (-1.36, -2.12)), q((-1.5, 1.95), (1.4, 1.95)), q((-1.5, -2.0), (1.4, -2.0))] + [q((-1.36, y), (-1.36 - (.1 if i % 5 else .18) * .6, y)) for i, y in enumerate(np.linspace(1.95, -2, 41))], .0025, M, ust=g)
    # pirinç pergel
    p = bos(); p.location = (1.3, -.55, .06); p.rotation_euler = (0, 0, math.radians(28))
    for e in (-1, 1): tel([[(0, 1.5, .05, 1.1), (e * .1, 1.1, .05, 1.3), (e * .3, .3, .04, 1), (e * .47, -.42, .01, .55), (e * .53, -.75, -.03, .12)]], .036, ALTIN, ust=p)
    toplar([(0, 1.52, .05)], .085, ALTIN, p); tel([[(0, 1.6, .05), (0, 1.86, .05, .8)]], .036, BRONZ, ust=p); tel([[(.31 * math.sin(a), 1.5 - 1.12 * math.cos(a) , .06) for a in np.linspace(-.27, .27, 12)]], .009, BRONZ, ust=p)
    m = toplar([(-1.95, 1.3, .42)], .42, MERMER); m.modifiers.new('s', 'SUBSURF').render_levels = 2
    # beton numune: kesilmiş köşesinden donatı çıkar
    b = bos(); b.location = (2.35, 1.35, 0); b.rotation_euler[2] = math.radians(24); kutu((-.36, -.36, 0), (.36, .36, .62), BETON, b, .012)
    tel([[(x, y, .5), (x, y, 1.12)] for x in (-.24, 0, .24) for y in (-.24, 0, .24) if x or y], .021, ALTIN, ust=b); tel([[(-.24, -.24, z), (.24, -.24, z), (.24, .24, z), (-.24, .24, z)] for z in (.74, .9)], .01, BRONZ, True, b)
# ── Bölüm zeminleri: soldan gelen ışıkta, kemer gölgesi düşen sıva duvar ──
def duvar():
    ag([(-9, 0, -6), (9, 0, -6), (9, 0, 6), (-9, 0, 6)], [(0, 1, 2, 3)], mal('siva', '#cfcabc', 0, .95, kabart=.5, olcek=.55))
    def kemer(x, w, z0, z1):   # açıklığın iki yanı: gölge düşüren dolu parçalar
        ic = [(x + w * math.cos(a), z1 + w * math.sin(a)) for a in np.linspace(math.pi, 0, 31)]; ust = z1 + 9
        P = [ic[:16] + [(x, ust), (x - w, ust)], ic[15:] + [(x + w, ust), (x, ust)], [(x + w, z0), (x + w + .34, z0), (x + w + .34, ust), (x + w, ust)]]
        for y in P: ag([(a, -2.6, b) for a, b in y], [tuple(range(len(y)))], KOYU).visible_camera = False
    for i in range(5): kemer(-8.2 + i * 2.5, 1.08, -9, 2.2)
# ── sahne ──
def isik(yer, hedef, guc, boy, renk):
    l = bpy.data.lights.new('i', 'AREA'); l.energy = guc; l.size = boy; l.color = renk; o = bpy.data.objects.new('i', l); o.location = yer; o.rotation_euler = (Vector(hedef) - Vector(yer)).to_track_quat('-Z', 'Y').to_euler(); SC.collection.objects.link(o)
def kamera(yer, hedef, mm):
    c = bpy.data.cameras.new('k'); c.lens = mm; o = bpy.data.objects.new('k', c); o.location = yer; o.rotation_euler = (Vector(hedef) - Vector(yer)).to_track_quat('-Z', 'Y').to_euler(); SC.collection.objects.link(o); SC.camera = o; return c
W = bpy.data.worlds.new('w'); SC.world = W; W.use_nodes = True; W.node_tree.nodes['Background'].inputs[0].default_value = (.16, .24, .2, 1); W.node_tree.nodes['Background'].inputs[1].default_value = .3
F = {'insan': insan, 'yapi': yapi, 'hafiza': hafiza, 'metraj': metraj}
if AD in F:
    kaide(); F[AD]()
    isik((-3.4, -3.2, 4.6), (0, 0, 1.1), 560, .9, (1, .88, .72)); isik((3.4, 2.4, 2.8), (0, 0, 1.2), 260, .8, (.7, 1, .86)); isik((1.5, -5, 1.0), (0, 0, 1), 16, 3, (1, .95, .88))
    kamera((0, -8.4, 2.6), (0, 0, 1.12), 88); en, boy = PX, PX
elif AD == 'masa':
    masa(); isik((-5.5, 3.4, 4.2), (0, 0, 0), 900, .5, (1, .9, .77)); isik((3, -4, 6), (0, 0, 0), 60, 4, (.8, 1, .9)); kamera((1.2, -5.4, 6.6), (.22, -.02, 0), 48); en, boy = PX, int(PX * .72); W.node_tree.nodes['Background'].inputs[1].default_value = .5
elif AD == 'duvar':
    duvar(); isik((-9, -11, 9), (0, 0, 0), 5200, .8, (1, 1, 1)); kamera((0, -20, 0), (0, 0, 0), 45); en, boy = PX, int(PX * .625); W.node_tree.nodes['Background'].inputs[0].default_value = (1, 1, 1, 1); W.node_tree.nodes['Background'].inputs[1].default_value = .35
R = SC.render; R.engine = 'CYCLES'; C = SC.cycles; C.device = 'CPU'; C.samples = ORN; C.use_denoising = True; C.max_bounces = 6; C.use_adaptive_sampling = True
R.film_transparent = AD != 'duvar'; R.resolution_x, R.resolution_y = en, boy; R.resolution_percentage = 100; R.image_settings.file_format = 'PNG'; R.image_settings.color_mode = 'RGBA'; R.image_settings.color_depth = '8'
SC.view_settings.view_transform = 'AgX'; SC.view_settings.look = 'AgX - Medium High Contrast'; R.filepath = CIK
bpy.ops.render.render(write_still=True)
