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

def plak(n):
    y = suz(R.normal(size=n), 300, 5000) * .0035; i = R.integers(0, n - 200, int(n / SR * 9))
    for k in i: y[k:k + 90] += np.exp(-np.arange(90) / 14) * R.normal() * .035 * np.sin(np.arange(90) * R.uniform(.3, 1.2))
    return y * np.minimum(1, np.arange(n) / (.5 * SR)) * np.minimum(1, np.arange(n)[::-1] / (1.2 * SR))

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
        n = np.arange(s.a.shape[1]) / SR; kay = np.clip((n + .0011 * np.sin(2 * np.pi * .55 * n) + .00012 * np.sin(2 * np.pi * 6.3 * n)) * SR, 0, s.a.shape[1] - 1)
        for c in (0, 1): s.a[c] = np.interp(kay, np.arange(s.a.shape[1]), suz(s.a[c], 70, 6200))
        y = s.a[:, :s.n]; y[:, -int(SR * .9):] *= np.linspace(1, 0, int(SR * .9)) ** 1.5
        rms = np.sqrt((y ** 2).mean()); y = np.tanh(y * (.13 / rms)); y = y + plak(s.n); y *= .89 / max(.89, np.abs(y).max())
        with wave.open(f'{O}/{ad}.wav', 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y.T * 32767).astype('<i2').tobytes())

AK = {'Fm': (41, 56, 60, 65), 'Db': (37, 56, 61, 65), 'Ab': (44, 56, 60, 63), 'Eb': (39, 55, 58, 63), 'Bbm': (46, 58, 61, 65), 'C': (36, 55, 58, 64)}

def esl(k, t0, v, dizi, g=.15):
    """Vals eşliği: solda bas, ardından iki hafif akor."""
    for n, a in enumerate(dizi):
        t = t0 + n * 3 * v; d = AK[a]; k.koy(t, piyano(d[0], .42, 4), -.2)
        for i in (1, 2): [k.koy(t + i * v + .012 * j, piyano(m, g, 2.4), .12) for j, m in enumerate(d[1:])]

def ezgi(k, t0, v, N, g=.36):
    for b, m, s in N: k.koy(t0 + b * v + R.uniform(-.012, .018), piyano(m, g * s, 4), .1)

def yaylar(k, t, m, s, g=.11): [k.koy(t, yay(x, s, g), p) for x, p in zip(m, (-.3, .3, 0))]

# Zarf: bir mesajın sessizliği; 4. saniyede plak döner, 7.1'de mühür kalkar
k = Kayit(18); k.koy(.05, piyano(84, .16, 1)); k.koy(1.25, piyano(77, .09, 1)); v = .62
esl(k, 3.6, v, ['Fm', 'Db', 'Ab', 'Eb', 'Db', 'Ab'], .13); k.koy(14.8, piyano(44, .45, 4)); [k.koy(14.8 + .05 * i, piyano(m, .24, 4)) for i, m in enumerate((56, 63, 68, 72))]
ezgi(k, 3.6, v, [(0, 72, .8), (2, 73, .6), (3, 72, 1), (5, 68, .7), (6, 75, 1.1), (8, 72, .7), (9, 70, .9), (10, 72, .6), (11, 73, .7), (12, 77, 1.2), (14, 75, .7), (15, 72, 1), (16.5, 75, .6)])
yaylar(k, 7.1, (56, 60, 65), 4); yaylar(k, 10.8, (56, 61, 68), 4.6, .14); k.koy(7.15, tik(.6, 1500), 0, .4); k.koy(7.6, kagit(.9, .2), .1, .3); k.koy(9.3, kagit(1.4, .15), -.1, .3); k.yaz('zarf')

# İsim: tek ses, sonra yanına ikinci ses gelir
k = Kayit(17); v = .66
for n, m in enumerate((68, 72, 75, 72, 70, 68)): k.koy(.1 + n * .66, piyano(m, .36, 4), -.1)
esl(k, 4.7, v, ['Ab', 'Fm', 'Db', 'Eb'], .13)
N = [(0, 75, 1), (2, 72, .7), (3, 80, 1), (5, 77, .7), (6, 77, 1.1), (7.5, 75, .6), (8, 73, .7), (9, 72, 1), (10.5, 70, .7)]
ezgi(k, 4.7, v, N); ezgi(k, 4.7, v, [(b, m - (8 if m in (80, 72, 75) else 9), .6) for b, m, s in N if b >= 3])
yaylar(k, 6.1, (56, 60, 63), 6.4); k.koy(12.6, piyano(44, .45, 4)); [k.koy(12.6 + .06 * i, piyano(m, .26, 4), .1) for i, m in enumerate((56, 60, 68, 75))]; k.koy(5, kagit(.5, .08)); k.koy(6.2, kagit(.8, .08)); k.yaz('isim')

# Kırk yıl: sayfa çevirir gibi; her kart yeni bir ölçüde
k = Kayit(23); v = .75
esl(k, .1, v, ['Ab', 'Fm', 'Db', 'Eb', 'Ab', 'Fm', 'Db', 'Bbm', 'Db'], .13)
ezgi(k, .1, v, [(0, 72, 1), (2, 75, .7), (3, 80, 1), (5, 79, .6), (6, 77, 1), (8, 73, .6), (9, 75, 1), (10.5, 70, .6), (12, 72, 1), (13.5, 75, .6), (14, 77, .6), (15, 80, 1.1), (17, 77, .7), (18, 77, 1), (19.5, 73, .6), (20, 72, .6), (21, 70, 1), (22.5, 73, .7), (24, 77, 1), (25.5, 75, .7)])
yaylar(k, 7.4, (56, 60, 65), 5); yaylar(k, 11.9, (56, 61, 65), 5, .13); yaylar(k, 16.4, (53, 61, 68), 4)
for t in (7.35, 9.6, 11.85, 14.1, 16.35): k.koy(t, kagit(.65, .2), .15, .3)
for t in (3.8, 4.9): k.koy(t, kagit(.9, .06), .1, .1)
k.koy(20, piyano(44, .45, 4)); [k.koy(20 + .06 * i, piyano(m, .25, 4), .1) for i, m in enumerate((56, 60, 63, 72))]; k.yaz('kirkyil')

# Dede: az nota, uzun boşluk; el yazısı belirirken yaylar açılır
k = Kayit(23)
for t, m, g in [(.1, 65, 1), (.1, 41, 1), (1.3, 68, .8), (2.4, 72, .9), (3.6, 73, 1), (3.6, 37, 1), (4.9, 72, .7), (6.3, 70, 1), (6.3, 46, 1), (7.4, 73, .8), (8.3, 77, .7), (9.5, 76, 1), (9.5, 36, 1), (10.9, 72, .6)]: k.koy(t, piyano(m, .4 * g, 5))
esl(k, 13.3, .62, ['Db', 'Ab', 'Eb'], .12); ezgi(k, 13.3, .62, [(0, 77, 1.1), (1.5, 75, .7), (2, 73, .7), (3, 72, 1), (5, 75, .8), (6, 79, 1.1), (7.5, 77, .7)])
yaylar(k, 6.3, (53, 58, 61), 5.8, .07); yaylar(k, 12.3, (56, 61, 65), 6.6, .14); k.koy(12.2, kagit(.8, .2))
for t, s in ((13.5, .8), (14.5, .7), (15.4, 1.7)): k.koy(t, kagit(s, .08), .1, .1)
k.koy(18.9, piyano(44, .45, 4)); [k.koy(18.9 + .07 * i, piyano(m, .25, 4), .1) for i, m in enumerate((56, 60, 63, 68))]; k.yaz('dede')
