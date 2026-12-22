/* POST /api/demo: SkillMatch demo formunu ve ana sayfadaki iletişim formunu e-posta olarak
   iletir (Vercel fonksiyonu). kaynak 'anasayfa' ise sektör yerine konu istenir ve şirket boş olabilir.
   Gerekli ortam değişkenleri (Vercel > Settings > Environment Variables):
     RESEND_API_KEY   Resend API anahtarı
     DEMO_TO_EMAIL    Taleplerin düşeceği adres
     DEMO_FROM_EMAIL  Resend'de doğrulanmış alan adından gönderen adres
   Eksikse 503 döner; form bunu ziyaretçiye açıkça söyler ve başka yol sunar. */
const EPOSTA = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/
const ORTAK = { ad: 120, sirket: 160, eposta: 200, mesaj: 4000 }

export default async function handler(req, res) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'method_not_allowed' }) }
  const b = req.body && typeof req.body === 'object' ? req.body : {}
  if (b.web) return res.status(200).json({ ok: true }) /* bot tuzağı alanı */
  const ana = b.kaynak === 'anasayfa', SINIR = { ...ORTAK, [ana ? 'urun' : 'sektor']: 80 }
  const f = {}
  for (const k in SINIR) {
    f[k] = String(b[k] ?? '').trim()
    if ((!f[k] && !(ana && k === 'sirket')) || f[k].length > SINIR[k]) return res.status(400).json({ error: 'invalid', field: k })
  }
  if (!EPOSTA.test(f.eposta)) return res.status(400).json({ error: 'invalid', field: 'eposta' })
  if (b.onay !== true) return res.status(400).json({ error: 'invalid', field: 'onay' })

  const { RESEND_API_KEY, DEMO_TO_EMAIL, DEMO_FROM_EMAIL } = process.env
  if (!RESEND_API_KEY || !DEMO_TO_EMAIL || !DEMO_FROM_EMAIL) return res.status(503).json({ error: 'not_configured' })
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: DEMO_FROM_EMAIL, to: [DEMO_TO_EMAIL], reply_to: f.eposta,
        subject: `${ana ? 'Web sitesi talebi' : 'SkillMatch demo talebi'}: ${f.sirket || f.ad}`.replace(/[\r\n]+/g, ' '),
        text: `Ad Soyad: ${f.ad}\nŞirket: ${f.sirket || '-'}\nE-posta: ${f.eposta}\n${ana ? `Konu: ${f.urun}` : `Sektör: ${f.sektor}`}\nDil: ${b.dil === 'en' ? 'en' : 'tr'}\n\n${f.mesaj}`,
      }),
    })
    if (!r.ok) { console.error('resend', r.status); return res.status(502).json({ error: 'send_failed' }) }
    return res.status(200).json({ ok: true })
  } catch (e) { console.error('resend', e); return res.status(502).json({ error: 'send_failed' }) }
}
