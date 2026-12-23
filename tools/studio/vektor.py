"""Teknoloji bölümündeki anlam eşleştirme örneğini (src/studio/vektor.json) üretir.

Kullanım: python3 tools/studio/vektor.py <all-MiniLM-L6-v2 ONNX klasörü>    (onnxruntime, tokenizers<0.23, numpy)
Sayılar gerçek model çıktısıdır; elle değiştirmeyin. Tokenizer 128'e doldurur: ortalama yalnız gerçek
belirteçler üzerinden alınmalıdır, yoksa benzerlikler şişer.
"""
import glob, json, sys
from pathlib import Path
import numpy as np, onnxruntime as ort
from tokenizers import Tokenizer

bul = lambda ad: glob.glob(f'{sys.argv[1]}/**/{ad}', recursive=True)[0]
tok, s = Tokenizer.from_file(bul('tokenizer.json')), ort.InferenceSession(bul('*.onnx'))
def vek(x):
    k = tok.encode(x); g = {'input_ids': k.ids, 'attention_mask': k.attention_mask, 'token_type_ids': k.type_ids}
    y = s.run(None, {i.name: np.array([g[i.name]], np.int64) for i in s.get_inputs()})[0][0]; m = np.array(k.attention_mask)[:, None]
    v = (y * m).sum(0) / m.sum(); return v / np.linalg.norm(v)

assert abs(vek('A man is eating food.') @ vek('A man is eating a piece of bread.') - .755) < .01, 'model beklenen değeri vermiyor'
P = ['Guest complaint handling', 'Revenue forecasting', 'Team leadership', 'Food safety']
A = ['Supervised a crew of twelve people', 'Kept hygiene records in the kitchen', 'Resolved customer problems at the front desk', 'Predicted hotel income by season']
p, a = [vek(x) for x in P], [vek(x) for x in A]
serit = lambda v: [int(round(x * 1000)) for x in v[:48]]
json.dump({'gerek': P, 'cv': A, 'cos': np.round(np.array(p) @ np.array(a).T, 2).tolist(), 'vg': [serit(v) for v in p], 'vc': [serit(v) for v in a]},
          open(Path(__file__).resolve().parents[2] / 'src/studio/vektor.json', 'w'), separators=(',', ':'))
