"""Reklam müziklerini sentezler; örnek kayıt ya da hazır müzik kullanılmaz. Kullanım: python3 muzik.py <çıktı>"""
import sys, os, wave
import numpy as np
SR = 48000; R = np.random.default_rng(7); O = sys.argv[1]; os.makedirs(O, exist_ok=True)
f = lambda m: 440 * 2 ** ((m - 69) / 12)

def piyano(m, v=.5, s=3.2):
    t = np.arange(int(SR * s)) / SR; y = np.zeros_like(t)
    for k in range(1, 9):
        w = f(m) * k * np.sqrt(1 + .0004 * k * k)
        if w > 9000: break
        y += np.exp(-t * (1.0 + .55 * k) * (f(m) / 262) ** .35) * np.sin(2 * np.pi * w * t + k) / k ** 1.7
    return y * np.minimum(1, t / .006) * np.minimum(1, (s - t) / .2) * v

def pizz(m, v=.5, s=.7):
    t = np.arange(int(SR * s)) / SR
    y = sum(np.exp(-t * (7 + 5 * k)) * np.sin(2 * np.pi * f(m) * k * t) / k ** 1.3 for k in range(1, 7))
    return y * np.minimum(1, t / .003) * v

def yay(m, s, v=.12):
    t = np.arange(int(SR * s)) / SR; y = 0
    for d in (-.0016, 0, .0019):
        p = 2 * np.pi * f(m) * (1 + d) * t + .02 * np.sin(2 * np.pi * 5 * t) * f(m) / 40
        y = y + sum(np.sin(k * p + d * 900) / k ** 1.9 for k in range(1, 7))
    return y * np.sin(np.pi * np.clip(t / s, 0, 1)) ** .6 * v / 2

def suz(x, a, b):
    F = np.fft.rfft(x); q = np.fft.rfftfreq(len(x), 1 / SR); F *= np.exp(-(q / b) ** 4) * (1 - np.exp(-(q / a) ** 4)); return np.fft.irfft(F, len(x))

def kagit(s=.5, v=.3):
    t = np.arange(int(SR * s)) / SR; return suz(R.normal(size=len(t)), 1200, 7500) * np.sin(np.pi * t / s) ** 1.5 * (.6 + .4 * np.sin(38 * t) ** 2) * v

def tik(v=.3, b=2600):
    t = np.arange(int(SR * .06)) / SR; return suz(R.normal(size=len(t)), 500, b) * np.exp(-t * 110) * v * 2

def tok(v=.6):
    t = np.arange(int(SR * .4)) / SR; return np.sin(2 * np.pi * (52 * t + 1.6 * (1 - np.exp(-t * 32)))) * np.exp(-t * 11) * v

class Kayit:
    def __init__(s, sn): s.n = int(SR * sn); s.a = np.zeros((2, s.n + SR * 4)); s.k = np.zeros(s.n + SR * 4)
    def koy(s, t, y, pan=0., islak=.5):
        i = int(t * SR)
        if i < 0 or i >= s.n: return
        y = y[:s.a.shape[1] - i]; s.a[0, i:i + len(y)] += y * (1 - max(0, pan)); s.a[1, i:i + len(y)] += y * (1 + min(0, pan)); s.k[i:i + len(y)] += y * islak
    def yaz(s, ad):
        t = np.arange(int(SR * 2.6)) / SR; L = s.a.shape[1] + len(t); K = np.fft.rfft(s.k, L)
        for c in (0, 1):
            h = suz(R.normal(size=len(t)), 150, 5200) * np.exp(-t * 2.5); h /= np.sqrt((h ** 2).sum()); s.a[c] += .5 * np.fft.irfft(K * np.fft.rfft(h, L), L)[:s.a.shape[1]]
        y = s.a[:, :s.n]; y[:, -int(SR * .9):] *= np.linspace(1, 0, int(SR * .9)) ** 1.5
        rms = np.sqrt((y ** 2).mean()); y = np.tanh(y * (.15 / rms)) ; y *= .89 / max(.89, np.abs(y).max())
        with wave.open(f'{O}/{ad}.wav', 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y.T * 32767).astype('<i2').tobytes())

AK = {'Am': (45, 57, 60, 64), 'F': (41, 57, 60, 65), 'C': (48, 55, 60, 64), 'G': (43, 55, 59, 62), 'Dm': (50, 57, 62, 65), 'E': (40, 56, 59, 64), 'Em': (52, 55, 59, 64)}

# Zarf: vals; mühür 1.75'te kalkar, kart 7. saniyede telefona küçülür
k = Kayit(15); b = .42
for n, a in enumerate(['Am', 'F', 'C', 'G', 'Am', 'F', 'C', 'G', 'C', 'F', 'G', 'C']):
    t = n * 3 * b; d = AK[a]; k.koy(t, piyano(d[0], .5), -.2)
    for i in (1, 2): [k.koy(t + i * b, piyano(m, .17), .15) for m in d[1:]]
    if n > 3: k.koy(t, yay(d[2], 3 * b + .5), .2); k.koy(t, yay(d[3], 3 * b + .5, .09), -.2)
for t, m, v in [(0, 76, .4), (2, 74, .3), (3, 72, .4), (5, 69, .3), (6, 72, .35), (7, 76, .35), (8, 79, .4), (9, 78 + 1, .42), (11, 74, .3), (12, 76, .45), (14, 81, .4), (15, 79, .4), (17, 77, .35), (18, 76, .45), (20, 72, .35), (21, 74, .4), (23, 71, .3), (24, 79, .45), (26, 76, .35), (27, 77, .4), (29, 74, .35), (30, 74, .4), (31, 71, .35), (32, 74, .35), (33, 72, .5), (33, 84, .25)]: k.koy(t * b, piyano(m, v), .1)
k.koy(1.2, tik(.5), 0, .3); k.koy(1.78, tik(.9, 1500), 0, .4); k.koy(2.1, kagit(.8, .32), .1, .3); k.koy(3.6, kagit(1.3, .26), -.1, .3); k.koy(5.6, kagit(.7, .2), .1, .3)
for i in range(4): k.koy(9.4 + i * .75, kagit(.18, .22), 0, .3)
k.yaz('zarf')

# Kumaş: 100 vuruş, her iki vuruşta kesme (1.2 sn), ilk kesme 2.0'da
k = Kayit(13); b = .6; D = ['Am', 'F', 'C', 'G', 'Am', 'F', 'C', 'G', 'C']
for i, m in enumerate([69, 72, 76, 81]): k.koy(.05 + i * .3, pizz(m, .5), .2 * (-1) ** i)
k.koy(1.4, kagit(.6, .3)); k.koy(0, tok(.5))
for n, a in enumerate(D):
    t = 2 + n * 1.2
    if t >= 13: break
    d = AK[a]; k.koy(t, tok(.85), 0, .15); k.koy(t, piyano(d[0], .55, 1.6), 0, .3); k.koy(t, piyano(d[3] + 12, .3, 1.6), .2)
    for i, j in enumerate([1, 2, 3, 2, 3, 2, 1, 2]): k.koy(t + i * .15, pizz(d[j] + 12, .3 if i % 2 else .42), .35 * (-1) ** i)
    k.koy(t + .6, tik(.35, 6000), .2, .2); k.koy(t + .3, tik(.14, 7000), -.3, .1); k.koy(t + .9, tik(.18, 7000), -.3, .1); k.koy(t, yay(d[2], 1.4, .13))
k.yaz('kumas')

# Yaz: tuş sesleri .35'ten başlar, kapaklar 3.4'ten itibaren yarım saniyede bir değişir
k = Kayit(14)
for i in range(13): k.koy(.35 + i * .17, tik(.42, 3200), .1, .15); k.koy(.35 + i * .17, pizz([60, 64, 67, 72, 64, 67, 72, 76, 67, 72, 76, 79, 84][i], .3), -.1)
k.koy(0, piyano(48, .4)); k.koy(2.7, piyano(72, .3)); k.koy(2.7, piyano(76, .3)); k.koy(2.9, kagit(.5, .3))
for n, a in enumerate(['C', 'G', 'Am', 'F', 'C', 'G', 'F', 'C', 'F', 'G', 'C']):
    t = 3.4 + n; d = AK[a]
    if t >= 14: break
    k.koy(t, piyano(d[0], .5, 1.8), -.1, .3); k.koy(t, tok(.5), 0, .1); k.koy(t, yay(d[2], 1.2, .1), .2)
    for i, j in enumerate([1, 3, 2, 3, 1, 3, 2, 3]): k.koy(t + i * .125, pizz(d[j] + 12, .34 if i % 4 == 0 else .2), .3 * (-1) ** i)
    for u in (0, .5): k.koy(t + u, tik(.3 if u else .2, 5500), .2, .2)
for t, m in [(3.4, 79), (4.4, 74), (5.4, 76), (6.4, 77), (7.9, 79), (9.4, 83), (10.9, 84), (12.4, 88)]: k.koy(t, piyano(m, .4), .15)
k.yaz('yaz')

# Defter: yavaş piyano, 4.4'te açılır
k = Kayit(18)
for n, a in enumerate(['Am', 'Em', 'F', 'C', 'Dm', 'Am', 'F', 'G', 'C']):
    t = n * 2.2 - (.0 if n < 2 else 0); d = AK[a]
    if t >= 18: break
    k.koy(t, piyano(d[0], .45, 4), -.15)
    for i, j in enumerate([1, 2, 3, 2]): k.koy(t + .275 + i * .55, piyano(d[j], .17), .1)
    if n > 1: k.koy(t, yay(d[1], 2.8, .12), -.25); k.koy(t, yay(d[3], 2.8, .1), .25)
for t, m, v in [(0, 76, .42), (1.1, 72, .3), (2.2, 71, .4), (3.3, 67, .3), (4.4, 72, .45), (5.5, 77, .38), (6.6, 76, .45), (7.7, 72, .32), (8.8, 74, .42), (9.9, 77, .36), (11, 76, .42), (12.1, 81, .4), (13.2, 79, .42), (14.4, 83, .4), (15.4, 79, .3), (16, 84, .45)]: k.koy(t, piyano(m, v, 4), .1)
for i in range(3): k.koy(9.2 + i * .85, kagit(.75, .1), .1, .15)
k.koy(4.4, kagit(.4, .16)); k.koy(6.6, tik(.4)); k.koy(12.2, kagit(.6, .22)); k.yaz('defter')
