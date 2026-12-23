/* Geçiş denetimi: iki sürümün sahne kutularını karşılaştırır. Çizgi motoru (cizgi.js) zamanını yalnızca bu
   kutulardan hesaplar; kutular ve motor aynıysa geçişler de aynıdır.
   node tools/studio/kutular.cjs <eski adres> <yeni adres>   (vite preview ile iki yapı açıkken) */
const { chromium } = require('playwright')
const EN = [[1920, 1080], [1440, 900], [1280, 720], [1100, 800], [768, 1024], [390, 844], [360, 740]]
const olc = async (b, adres, [w, h], yol) => {
  const p = await b.newPage({ viewport: { width: w, height: h } }); await p.goto(adres + yol); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(700)
  const o = await p.evaluate(() => {
    const o = {}, k = (n, e) => { const r = e.getBoundingClientRect(); o[n] = [r.left, r.top + scrollY, r.width, r.height] }
    document.querySelectorAll('.zn [data-yer]').forEach(e => k('yer:' + e.dataset.yer, e)); document.querySelectorAll('.zn [data-satir]').forEach(e => k('satır:' + e.id, e))
    document.querySelectorAll('.zn > [data-ton]').forEach(e => k('bölüm:' + (e.id || 'açılış'), e)); document.querySelectorAll('.zn .bel').forEach((e, i) => k('açılma:' + i, e)); return o
  }); await p.close(); return o
}
;(async () => {
  const [eski, yeni] = process.argv.slice(2), b = await chromium.launch(); let en = 0, n = 0
  await Promise.all(EN.map(async e => { for (const yol of ['/', '/en']) {
    const [A, B] = await Promise.all([olc(b, eski, e, yol), olc(b, yeni, e, yol)])
    for (const k in A) { const d = Math.max(...A[k].map((v, i) => Math.abs(v - (B[k] || [])[i]))); n++; en = Math.max(en, d); if (!(d <= 1)) console.log(e.join('×'), yol, k, d.toFixed(1), 'px') }
  } })); console.log(`${n} kutu, en büyük fark ${en.toFixed(2)} px`); await b.close()
})()
