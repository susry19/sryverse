"""nesne.py çıktılarını siteye hazırlar: python zemin.py <png klasörü>
   nesneler ve masa → webp; duvar → aynı gölgenin koyu ve açık tonu; doku → döşenebilir ince gren."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
G, C = Path(sys.argv[1]), Path('public/studio')
AD = {'insan': 'skillmatch', 'yapi': 'estatematch', 'hafiza': 'memories', 'metraj': 'metraj'}
for a, k in AD.items():
    i = Image.open(G / f'{a}.png'); i.resize((1200, 1200), Image.LANCZOS).save(C / f'nesne-{k}.webp', quality=84, alpha_quality=88, method=6)
    x0, y0, x1, y1 = i.getchannel('A').point(lambda v: 255 * (v > 40)).getbbox(); b = max(x1 - x0, y1 - y0) / 2 + 12; x, y = (x0 + x1) / 2, (y0 + y1) / 2
    i.crop((int(x - b), int(y - b), int(x + b), int(y + b))).resize((320, 320), Image.LANCZOS).save(C / f'nesne-{k}-m.webp', quality=80, alpha_quality=80, method=6)
m = Image.open(G / 'masa.png').convert('RGB'); m.save(C / 'masa.webp', quality=80, method=6); m.resize((900, 648), Image.LANCZOS).save(C / 'masa-m.webp', quality=76, method=6)

d = Image.open(G / 'duvar.png').convert('L').filter(ImageFilter.GaussianBlur(3)); L = np.asarray(d, np.float32) / 255
L = (L - np.percentile(L, 2)) / (np.percentile(L, 98) - np.percentile(L, 2)); L = np.clip(L, 0, 1)[..., None]
h = lambda s: np.array([int(s[i:i + 2], 16) for i in (1, 3, 5)], np.float32)
for ad, k, a in (('koyu', '#091410', '#15291f'), ('acik', '#dbd7ca', '#edeae1')):
    Image.fromarray(np.clip(h(k) + (h(a) - h(k)) * L + np.random.default_rng(3).normal(0, .8, L.shape), 0, 255).astype(np.uint8)).resize((1600, 1000), Image.LANCZOS).save(C / f'duvar-{ad}.webp', quality=72, method=6)

n = np.random.default_rng(1).normal(0, 1, (220, 220))
q = np.clip(np.round(np.abs(n) * 1.5) * 4, 0, 12).astype(np.uint8); v = np.where(n > 0, 255, 0).astype(np.uint8)
Image.merge('LA', [Image.fromarray(v), Image.fromarray(q)]).save(C / 'gren.png', optimize=True)
