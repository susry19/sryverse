"""Heykelin eş yükselti çizgileri → public/studio/kontur.bin (96 çizgi × 80 nokta, uint16 x,y).
Çizgiler süs değildir: heykel.js'in de kullandığı alan-ic.png yükseklik alanından hesaplanır.
Kullanım: pip install numpy scipy pillow contourpy; python3 tools/studio/kontur.py"""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, gaussian_filter1d
from contourpy import contour_generator

K = Path(__file__).resolve().parents[2] / 'public/studio'
N, M = 96, 80
UST, PARCA = .72, 210  # figürün üst bölümü; daha uzun çizgi parçalara bölünür (piksel)
a = np.asarray(Image.open(K / 'alan-ic.png').convert('RGB'), float)
h, w = a.shape[:2]
z = (a[..., 0] * 256 + a[..., 1]) / 65535
m = np.asarray(Image.open(K / 'heykel.webp').convert('RGBA').resize((w, h)))[..., 3] / 255.
yum = gaussian_filter(m, 1.2)
f = gaussian_filter(z * m, 3) / np.maximum(gaussian_filter(m, 3), 1e-3)
f = np.where(yum > .5, f, np.nan)

def parcala(p):
    p = p[p[:, 1] < h * UST]
    if len(p) < 12: return []
    ad = np.hypot(*np.diff(p, axis=0).T); d = np.r_[0, np.cumsum(ad)]
    kes = [0, *(np.where(ad > 6)[0] + 1), len(p)]  # kırpmanın açtığı boşluklar
    cik = []
    for a_, b_ in zip(kes, kes[1:]):
        if b_ - a_ < 12: continue
        q, u = p[a_:b_], d[a_:b_] - d[a_]
        n = max(1, round(u[-1] / PARCA))
        for k in range(n):
            t = np.linspace(u[-1] * k / n, u[-1] * (k + 1) / n, M)
            l = np.c_[np.interp(t, u, q[:, 0]), np.interp(t, u, q[:, 1])]
            cik.append((gaussian_filter1d(l, 1.1, axis=0, mode='nearest'), u[-1] / n))
    return cik

hat = []
for lv in np.nanpercentile(f, np.linspace(3, 97, 20)):
    for p in contour_generator(z=np.ma.masked_invalid(f)).lines(lv): hat += parcala(p)
hat = [q for q in hat if q[1] > 45]
hat.sort(key=lambda q: -q[1])
sec = sorted([q[0] for q in hat[:N]], key=lambda p: p[:, 1].mean())
v = np.stack(sec) / [w - 1, h - 1]
(np.clip(v, 0, 1) * 65535).astype('<u2').tofile(K / 'kontur.bin')
print(len(hat), 'çizgiden', N, 'seçildi')
