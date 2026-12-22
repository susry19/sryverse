"""Ana sayfanın (public/studio) görsellerini kaynaklarından üretir.

Kullanım: python3 tools/studio/varliklar.py <met klasörü> <memory-book deposu> <skillmatch deposu> <ekran klasörü>
Gerekenler: pillow numpy opencv-python-headless scipy

Müze eserleri The Metropolitan Museum of Art Open Access (CC0) arşivindendir:
https://storage.googleapis.com/gcs-public-data--met/<eser no>/0.jpg   (eser numaraları public/studio/KAYNAKLAR.md içinde)
"""
import sys, json
from pathlib import Path
import cv2, numpy as np
from PIL import Image
from scipy import ndimage as nd

MET, MB, SM, EK = map(Path, sys.argv[1:5])
OUT = Path(__file__).resolve().parents[2] / 'public/studio'
OUT.mkdir(exist_ok=True)

def kaydet(im, ad, w=None, q=80):
    if w and im.width > w: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    im.save(OUT / f'{ad}.webp', 'WEBP', quality=q, method=6)

met = lambda i: Image.open(MET / f'{i}.jpg').convert('RGB')
oran = lambda im, x0, y0, x1, y1: im.crop((int(im.width * x0), int(im.height * y0), int(im.width * x1), int(im.height * y1)))

# ── 1. Heykel: mask + kontur alanı ─────────────────────────────
def heykel():
    src = cv2.imread(str(MET / '254597.jpg')); H, W = 1240, 992
    im = cv2.resize(src, (W, H), interpolation=cv2.INTER_AREA)
    g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY)
    m = np.full((H, W), cv2.GC_PR_BGD, np.uint8); m[g > 125] = cv2.GC_PR_FGD
    poly = np.array([[350,120],[470,105],[560,190],[600,215],[745,195],[755,900],[770,1090],[310,1100],[300,960],[240,800],[230,620],[290,430],[350,300]])
    k = np.zeros_like(m); cv2.fillPoly(k, [poly], 1); k = cv2.erode(k, np.ones((25, 25)))
    m[k > 0] = cv2.GC_FGD; m[:60] = 0; m[:, :190] = 0; m[:, 800:] = 0; m[1125:] = 0
    cv2.grabCut(im, m, None, np.zeros((1, 65)), np.zeros((1, 65)), 6, cv2.GC_INIT_WITH_MASK)
    a = nd.binary_opening((m == 1) | (m == 3), iterations=2)
    l, n = nd.label(a); a = l == np.argmax(nd.sum(a, l, range(1, n + 1))) + 1
    a = nd.binary_fill_holes(a)
    # kırpma: heykelin çevresi
    x0, x1, y0, y1 = 170, 820, 60, 1130
    big = cv2.resize(src, (W * 2, H * 2), interpolation=cv2.INTER_AREA)[y0*2:y1*2, x0*2:x1*2]
    al = cv2.resize(nd.binary_erosion(a, iterations=1).astype(np.float32), (W * 2, H * 2), interpolation=cv2.INTER_CUBIC)[y0*2:y1*2, x0*2:x1*2]
    al = np.clip(cv2.GaussianBlur(al, (0, 0), 1.6), 0, 1)
    rgba = np.dstack([cv2.cvtColor(big, cv2.COLOR_BGR2RGB), (al * 255).astype(np.uint8)])
    im4 = Image.fromarray(rgba, 'RGBA')
    kaydet(im4, 'heykel', 1300, 84); kaydet(im4, 'heykel-m', 760, 80)
    # alan: içeride kabarıklık (negatif), dışarıda uzaklık (pozitif); 16 bit = R*256+G
    lum = cv2.GaussianBlur(g.astype(np.float32) / 255, (0, 0), 7)
    din, dout = nd.distance_transform_edt(a), nd.distance_transform_edt(~a)
    din = cv2.GaussianBlur(din.astype(np.float32), (0, 0), 6)
    ic = -(np.sqrt(np.maximum(din, 0) / 230) * .5 + (lum - .35) * .75 * np.clip(din / 30, 0, 1))
    def paket(f, ad, w):   # f: [-1.2 .. 1.8]
        f = cv2.resize(f.astype(np.float32), (w, round(f.shape[0] * w / f.shape[1])), interpolation=cv2.INTER_AREA)
        v = np.clip((f + 1.2) / 3 * 65535, 0, 65535).astype(np.uint16)
        Image.fromarray(np.dstack([v >> 8, v & 255, np.zeros_like(v)]).astype(np.uint8), 'RGB').save(OUT / f'{ad}.png', optimize=True)
    paket(np.where(a, ic, 0)[y0:y1, x0:x1], 'alan-ic', 300)
    # geniş dış alan: heykel yüksekliğinin 3x1.6 katı bir sahne
    h = y1 - y0; pad_x, pad_y = int(h * 1.7), int(h * .45)
    ap = np.pad(a[y0:y1, x0:x1], ((pad_y, 0), (pad_x, pad_x)))
    ap = np.vstack([ap, np.zeros((pad_y, ap.shape[1]), bool)])
    d = nd.distance_transform_edt(~ap).astype(np.float32) / h
    d = cv2.GaussianBlur(d, (0, 0), 10)
    paket(d, 'alan-dis', 360)
    print('sahne', x1 - x0, h, pad_x, pad_y)

# ── 2. Yaprak → plan → arayüz: nokta kümeleri ──────────────────
def donusum():
    yaprak = oran(met(286724), .055, .06, .955, .94)
    plan = oran(met(335928), .13, .315, .89, .915)
    ekran = Image.open(OUT.parent / 'screens/portfolio-grid.webp').convert('RGB')
    kaydet(yaprak, 'yaprak', 1300, 78); kaydet(plan, 'plan', 1300, 74)
    rng = np.random.default_rng(7); N, K = 7056, 84
    def ornek(im, agirlik, kutu):
        w = 520; im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        a = np.asarray(im).astype(np.float32); p = agirlik(a); p = p.ravel() / p.sum()
        i = rng.choice(p.size, N, replace=False, p=p); y, x = np.divmod(i, im.width)
        c = a[y, x]; X = (x + rng.random(N)) / im.width; Y = (y + rng.random(N)) / im.height
        o = np.lexsort((X,)); X, Y, c = X[o], Y[o], c[o]            # sütun dilimleri, sonra y: akışkan taşıma
        for s in range(0, N, K):
            q = np.argsort(Y[s:s+K]) + s; X[s:s+K], Y[s:s+K], c[s:s+K] = X[q], Y[q], c[q]
        x0, y0, x1, y1 = kutu
        return np.stack([x0 + X * (x1 - x0), y0 + Y * (y1 - y0)], 1), c
    def ag_yaprak(a):
        g = a.mean(2); g = (g - g.min()) / np.ptp(g); s = a[..., 0] - a[..., 2]
        m = cv2.GaussianBlur((s < 95).astype(np.float32) * (g > .45), (0, 0), 3) > .5
        m = nd.binary_fill_holes(m); l, n = nd.label(m); m = l == np.argmax(nd.sum(m, l, range(1, n + 1))) + 1
        ic = np.abs(g - cv2.GaussianBlur(g, (0, 0), 4)) + .02
        return ic ** 1.5 * m + 1e-9
    ag_plan = lambda a: np.clip(.62 - a.mean(2) / 255, 0, 1) ** 1.6 + 1e-9
    def ag_ekran(a):
        g = a.mean(2); e = np.hypot(cv2.Sobel(g, cv2.CV_32F, 1, 0), cv2.Sobel(g, cv2.CV_32F, 0, 1)); return np.clip(e, 0, 220) ** .9 + 1.5
    A = yaprak.width / yaprak.height
    # sahne 1.36:1; her görsel ortalanır
    S = 1.36
    def kutu(im):
        r = im.width / im.height
        return ((1 - r / S) / 2, 0, (1 + r / S) / 2, 1) if r < S else (0, (1 - S / r) / 2, 1, (1 + S / r) / 2)
    kutular = {'yaprak': kutu(yaprak), 'plan': kutu(plan), 'ekran': kutu(ekran)}
    sira = rng.permutation(N); pos = []; col = []
    for im, f, ad in ((yaprak, ag_yaprak, 'yaprak'), (plan, ag_plan, 'plan'), (ekran, ag_ekran, 'ekran')):
        p, c = ornek(im, f, kutular[ad]); pos.append(p[sira])
    buf = np.concatenate([np.clip(p * 65535, 0, 65535).astype('<u2').ravel() for p in pos]); buf.tofile(OUT / 'noktalar.bin')
    print('noktalar', N, buf.nbytes, json.dumps({k: [round(v, 4) for v in b] for k, b in kutular.items()}))

# ── 3. Portreler: gözler aynı çizgide ──────────────────────────
def portreler():
    P = {'547860': (.48, .31, .16), '547951': (.55, .345, .155), '437869': (.44, .28, .125), '547856': (.38, .395, .235),
         '267426': (.55, .40, .20), '437397': (.507, .365, .125), '435802': (.47, .165, .12), '547768': (.49, .405, .24)}
    for i, (cx, ey, e) in P.items():
        im = met(i); W, H = im.size; h = e / .265 * H; w = h * .62
        t = ey * H - .40 * h; l = min(max(cx * W - w / 2, 0), W - w) if w < W else (W - w) / 2
        kaydet(im.crop((int(l), int(t), int(l + w), int(t + h))).resize((480, 774), Image.LANCZOS), f'portre-{i}', None, 80)

# ── 4. Diğer müze eserleri ─────────────────────────────────────
def eserler():
    kaydet(oran(met(414811), .02, .02, .97, .55), 'roma', 1400, 66)
    kaydet(oran(met(262990), .01, .01, .99, .97), 'sutunlar', 1200, 72)
    kaydet(oran(met(337496), .03, .03, .97, .97), 'leonardo', 1000, 76)
    kaydet(met(191852).convert('L').convert('RGB'), 'rodin-el', 1500, 76)
    kaydet(oran(met(335928), .01, .01, .98, .94), 'quarenghi', 1400, 70)

# ── 5. Memories: Heirloom ve zarf kitleri, canlı ekranlar ──────
def memories():
    a, v = MB / 'web/public/atelier/heirloom', MB / 'web/public/vitrin'
    for ad in ('zarf-on', 'zarf-kapak', 'zarf-astar', 'kart', 'sade', 'cizgi'):
        kaydet(Image.open(a / 'burgundy-heirloom' / f'{ad}.webp'), f'mb-{ad}', 900, 80)
    kaydet(Image.open(a / 'burgundy-heirloom/kapak.webp'), 'mb-defter', 1000, 82)
    kaydet(Image.open(MB / 'web/public/davetiyeler/sule-serdar/img/cerceve.webp'), 'mb-cerceve', 700, 82)
    kaydet(Image.open(MB / 'web/public/davetiyeler/sule-serdar/img/muhur-altin.webp'), 'mb-muhur', 320, 82)
    for k in ('burgundy-heirloom', 'olive-heirloom', 'midnight-affair', 'film-archive', 'ivory-heritage', 'english-garden'):
        kaydet(Image.open(v / f'heirloom/{k}-1024.webp').convert('RGB'), f'kit-{k}', 760, 76)
    kaydet(Image.open(v / 'defter-1700.webp').convert('RGB'), 'mb-acik-defter', 1500, 76)
    kaydet(Image.open(v / 'acilis-2200.webp').convert('RGB'), 'mb-masa', 1600, 76)
    kaydet(Image.open(EK / 'inv1.png').convert('RGB'), 'mb-canli', 640, 80)
    kaydet(Image.open(EK / 'bk1.png').convert('RGB'), 'mb-sayfa', 640, 80)

def skillmatch():
    s = SM / 'backend/defense/static/shots'   # tezdeki canlı sistem, kurgusal aday verisi
    kaydet(oran(Image.open(s / 'score-why.jpg').convert('RGB'), 0, .02, .985, .80), 'sm-neden', None, 86)
    kaydet(oran(Image.open(s / 'interview.jpg').convert('RGB'), 0, 0, 1, .925), 'sm-mulakat', 1500, 80)
    kaydet(oran(Image.open(s / 'criteria.jpg').convert('RGB'), 0, 0, 1, .665), 'sm-kriter', None, 86)

heykel(); donusum(); portreler(); eserler(); memories(); skillmatch()
