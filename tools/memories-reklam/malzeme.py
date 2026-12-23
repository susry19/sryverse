"""Eski fotoğrafları (Met, CC0), kapak kesimini, albüm kâğıdını ve film tanesini hazırlar. Kullanım: python3 malzeme.py <M>"""
import sys, os, numpy as np
from PIL import Image, ImageFilter
M = sys.argv[1]; O = M + '/src/'; R = np.random.default_rng(3); Image.MAX_IMAGE_PIXELS = None
# ad: (Met nesne no, kırpma payları sol, üst, sağ, alt)
F = {'bahce': (283777, .045, .035, .05, .03), 'cift': (270306, .03, .02, .03, .03), 'bebek': (286173, .012, .012, .012, .012), 'kapi': (306249, .03, .03, .03, .03), 'portreler': (281929, .06, .0, .0, .0)}
for ad, (n, a, b, c, d) in F.items():
    i = Image.open(f'{M}/met/{n}.jpg').convert('L').convert('RGB'); w, h = i.size; i = i.crop((int(w * a), int(h * b), int(w * (1 - c)), int(h * (1 - d)))); i.thumbnail((1700, 1700))
    x = np.asarray(i.convert('L')).astype(float); p, q = np.percentile(x, (1, 99)); x = np.clip((x - p) / (q - p), 0, 1)[..., None]
    Image.fromarray(((np.array([34, 22, 16]) * (1 - x) + np.array([238, 219, 186]) * x)).astype('uint8')).save(O + f'eski-{ad}.jpg', quality=92); print(ad, i.size)
al = Image.open(O + 'raf-burgundy-heirloom.webp').getchannel('A')
for ad in ('y_04', 'y_06', 'y_13', 'c_burgundy-heirloom'):
    i = Image.open(f'{M}/rec/{ad}.jpg').convert('RGB'); m = al.resize(i.size, Image.LANCZOS).point(lambda v: 255 if v > 248 else 0).filter(ImageFilter.MinFilter(5)).filter(ImageFilter.GaussianBlur(1.6)); i.putalpha(m); i.save(O + f'kitap-{ad}.webp', quality=94)
def leke(h, w, r): return np.asarray(Image.fromarray((R.random((h // r + 2, w // r + 2)) * 255).astype('uint8')).resize((w, h), Image.BICUBIC)).astype(float) / 255 - .5
k = R.normal(size=(1100, 1100)); y = np.array([46, 34, 28])[None, None] * (1 + .10 * k + .22 * leke(1100, 1100, 140) + .16 * leke(1100, 1100, 9))[..., None]
Image.fromarray(np.clip(y, 0, 255).astype('uint8')).filter(ImageFilter.GaussianBlur(.7)).save(O + 'album-kagit.jpg', quality=90)
for n in range(4):
    g = np.asarray(Image.fromarray(np.clip(128 + 34 * R.normal(size=(600, 600)), 0, 255).astype('uint8')).filter(ImageFilter.GaussianBlur(.6)))
    Image.fromarray(g).save(O + f'tane-{n}.png')
