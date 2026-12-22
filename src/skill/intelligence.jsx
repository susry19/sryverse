import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useL } from './lang.js'
import { Tag, useSeen, okTusu, azHareket } from './bits.jsx'
import { REQ, POS, ADAY, AGIRLIK, KADRO, eslestir } from './data.js'

export const posAd = (L, p) => L(p.trAd || p.ad, p.ad)
const yuzde = (L, x) => L(`%${x}`, `${x}%`)

/* ── Sahne B: aday × pozisyon laboratuvarı ── */
export function Match() {
  const L = useL()
  const [ai, setA] = useState(0), [pi, setP] = useState(0), [hat, setHat] = useState([]), [odak, setOdak] = useState(null)
  const a = ADAY[ai], p = POS[pi], r = useMemo(() => eslestir(a, p), [a, p])
  const kap = useRef(null), [gorRef, gor] = useSeen(0.3)
  const dil = L(0, 1)
  /* CV satırından gereksinime çizilen dayanak hatları */
  useLayoutEffect(() => {
    const olc = () => {
      const k = kap.current; if (!k) return
      const o = k.getBoundingClientRect(), y = []
      if (window.matchMedia('(min-width: 1024px)').matches) {
        [...r.var_, ...(r.yil ? ['@' + p.id] : [])].forEach(q => {
          const s = k.querySelector(`[data-cv="${r.kanit[q]}"]`)?.getBoundingClientRect(), h = k.querySelector(`[data-req="${q}"]`)?.getBoundingClientRect()
          if (s && h) y.push([q, s.right - o.left, s.top + s.height / 2 - o.top, h.left - o.left, h.top + h.height / 2 - o.top])
        })
      }
      setHat(y)
    }
    olc(); const ro = new ResizeObserver(olc); ro.observe(kap.current); return () => ro.disconnect()
  }, [r, p, dil])
  const kullanilan = new Set([...r.var_.map(q => r.kanit[q]), ...(r.yil ? [0] : [])])
  return (
    <section id="intelligence" className="sk-sec sk-pearl" aria-labelledby="sk-m-h">
      <div className="sk-w">
        <div className="sk-head">
          <h2 id="sk-m-h">{L(<>Skor adayın değil,<br /><em>ilişkinin.</em></>, <>The score belongs<br /><em>to the relationship.</em></>)}</h2>
          <p className="sk-lead">{L('Aynı insan bir pozisyonda zayıf, başka birinde güçlü olabilir. Bir aday ve bir pozisyon seçin; dayanakların nasıl yer değiştirdiğini izleyin.', 'The same person can be weak for one role and strong for another. Pick a candidate and a position, then watch the evidence shift.')}</p>
        </div>
        <div className="sk-lab" ref={gorRef}>
          <div className="sk-lab__sec">
            <div role="tablist" aria-label={L('Aday seçin', 'Choose a candidate')} className="sk-people">
              {ADAY.map((x, k) => {
                const en = POS.map(q => eslestir(x, q).skor)
                return (
                  <button key={x.id} role="tab" type="button" aria-selected={k === ai} tabIndex={k === ai ? 0 : -1} onKeyDown={okTusu(ADAY.length, ai, setA)} onClick={() => setA(k)}>
                    <b>{x.ad}</b><small>{x.rol[dil]}</small>
                    <span className="sk-mini" aria-hidden="true">{en.map((s, q) => <i key={q} className={q === pi ? 'is-now' : ''} style={{ '--h': s / 100 }} />)}</span>
                  </button>)
              })}
            </div>
            <Tag kind="demo" />
          </div>
          <div className="sk-lab__g" ref={kap}>
            <svg className="sk-lab__svg" aria-hidden="true">{hat.map(([q, x1, y1, x2, y2]) => <path key={a.id + p.id + q} className={`${gor ? 'is-on' : ''}${odak && odak !== q ? ' is-dim' : ''}`} pathLength="1" d={`M${x1} ${y1} C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}`} />)}</svg>
            <div className={`sk-cv${gor ? ' is-on' : ''}`} key={a.id}>
              <p className="sk-cv__k">{L('Özgeçmiş', 'Curriculum vitae')}</p>
              <h3>{a.ad}</h3><p className="sk-cv__r">{a.rol[dil]}</p>
              <ul>{a.cv.map(([m], k) => <li key={k} style={{ '--i': k }}><span data-cv={k} className={kullanilan.has(k) ? 'is-used' : ''}>{m[dil]}</span></li>)}</ul>
            </div>
            <div className="sk-req">
              <div role="tablist" aria-label={L('Pozisyon seçin', 'Choose a position')} className="sk-tabs">
                {POS.map((x, k) => <button key={x.id} role="tab" type="button" aria-selected={k === pi} tabIndex={k === pi ? 0 : -1} onKeyDown={okTusu(POS.length, pi, setP)} onClick={() => setP(k)}>{posAd(L, x)}</button>)}
              </div>
              <div className="sk-score" aria-live="polite">
                <strong>{yuzde(L, r.skor)}</strong>
                <p>{L(`${a.ad} ile ${posAd(L, p)} eşleşmesi`, `${a.ad} matched with ${posAd(L, p)}`)}<small>{L(`Deneyim ${yuzde(L, Math.round(r.den * 100))}, ağırlık ${AGIRLIK.deneyim}. Zorunlu yetkinlik ${yuzde(L, Math.round(r.yet * 100))}, ağırlık ${AGIRLIK.yetkinlik}.`, `Experience ${Math.round(r.den * 100)}%, weight ${AGIRLIK.deneyim}. Required skills ${Math.round(r.yet * 100)}%, weight ${AGIRLIK.yetkinlik}.`)}</small></p>
              </div>
              <h4>{L('Güçlü', 'Strong')}</h4>
              <ul className="sk-ev">
                {r.yil > 0 && <li data-req={'@' + p.id} onMouseEnter={() => setOdak('@' + p.id)} onMouseLeave={() => setOdak(null)}><b>{L(`${r.yil} yıl deneyim`, `${r.yil} ${r.yil > 1 ? 'years' : 'year'} of experience`)}</b><span>{L(`CV’deki deneyim kaydından. Beklenen en az ${p.yil} yıl.`, `From the CV’s work history. At least ${p.yil} expected.`)}</span></li>}
                {r.var_.map(q => <li key={q} data-req={q} onMouseEnter={() => setOdak(q)} onMouseLeave={() => setOdak(null)}><b>{REQ[q][dil]}</b><span>“{a.cv[r.kanit[q]][0][dil]}”</span></li>)}
                {!r.yil && !r.var_.length && <li><span>{L('CV’de bu pozisyon için dayanak bulunamadı.', 'No supporting evidence for this position in the CV.')}</span></li>}
              </ul>
              {(r.yok.length > 0 || !r.yil) && <>
                <h4 className="is-chk">{L('Doğrulanacak', 'To be verified')}</h4>
                <ul className="sk-ev sk-ev--c">
                  {!r.yil && <li><b>{L('İlgili deneyim', 'Relevant experience')}</b><span>{L('CV’de bu role ait deneyim kaydı yok.', 'The CV shows no history in this role.')}</span></li>}
                  {r.yok.map(q => <li key={q}><b>{REQ[q][dil]}</b><span>{L('CV’nin hiçbir bölümünde geçmiyor. Mülakatta sorun.', 'Not mentioned anywhere in the CV. Ask in the interview.')}</span></li>)}
                </ul></>}
            </div>
          </div>
        </div>
      </div>
    </section>)
}

/* ── Sahne C: AI Asistan ── */
const SORU = L => {
  const st = POS[0], uy = ADAY.map(a => [a, eslestir(a, st)]).filter(([, r]) => r.skor >= 50).sort((x, y) => y[1].skor - x[1].skor)
  return [
    { s: L('Bugün kaç açık pozisyon var?', 'How many positions are open today?'), c: L(`Yetkiniz kapsamında ${KADRO.length} pozisyonda açık kadro var.`, `${KADRO.length} positions have open headcount within your scope.`), bar: KADRO },
    { s: L('Mülakat bekleyen adayları göster.', 'Show candidates waiting for an interview.'), c: L('2 aday mülakat bekliyor.', '2 candidates are waiting for an interview.'), sat: [['Emre D.', 'Steward', L('İK mülakatı', 'HR interview')], ['Murat D.', L('Komi', 'Commis Waiter'), L('Teknik mülakat', 'Technical interview')]] },
    { s: L('Onay bekleyen talepler hangileri?', 'Which requests are pending approval?'), c: L('2 pozisyon talebi onay bekliyor.', '2 position requests are pending approval.'), sat: [['Waiter', L('Bütçe dışı', 'Out of budget'), L('Finans (FC) onayında', 'With finance (FC)')], ['Room Attendant', L('Bütçe içi', 'In budget'), L('Departman müdüründe', 'With department manager')]] },
    { s: L('Steward pozisyonu için uygun adayları göster.', 'Show suitable candidates for the Steward position.'), c: L(`${uy.length} aday eşleşiyor. Gerekçeleri yanlarında.`, `${uy.length} candidates match. Reasons included.`), sat: uy.map(([a, r]) => [a.ad, yuzde(L, r.skor), L('Doğrulanacak: ', 'To verify: ') + r.yok.map(q => REQ[q][L(0, 1)]).join(', ')]), is: L('Kısa listeye ekle', 'Add to shortlist') },
  ]
}
export function Assistant() {
  const L = useL(), Q = SORU(L)
  const [log, setLog] = useState([{ k: 0 }]), [yaz, setYaz] = useState(false), [is, setIs] = useState('')
  const akis = useRef(null), zm = useRef(0)
  useEffect(() => () => clearTimeout(zm.current), [])
  useEffect(() => { const e = akis.current; e.scrollTo({ top: e.scrollHeight, behavior: azHareket() ? 'auto' : 'smooth' }) }, [log, yaz, is])
  const sor = k => { if (yaz) return; setIs(''); setLog(x => [...x.slice(-3), { k }]); setYaz(true); zm.current = setTimeout(() => setYaz(false), azHareket() ? 0 : 850) }
  const mx = Math.max(...KADRO.map(x => x[1]))
  return (
    <section className="sk-sec sk-forest" aria-labelledby="sk-a-h">
      <div className="sk-w sk-as">
        <div>
          <h2 id="sk-a-h">{L(<>Veriyi aramayın.<br /><em>Sorun.</em></>, <>Stop searching<br />for data. <em>Ask.</em></>)}</h2>
          <p className="sk-lead">{L('Asistan yalnızca yetkiniz kapsamındaki kayıtlarla yanıt verir. Bir işlem gerekiyorsa önce sizden onay ister.', 'The assistant answers only from records within your permissions. If an action is needed, it asks for your approval first.')}</p>
          <ul className="sk-qs">{Q.map((q, k) => <li key={k}><button type="button" onClick={() => sor(k)} disabled={yaz}>{q.s}</button></li>)}</ul>
          <Tag kind="demo" on="dark" />
        </div>
        <div className="sk-chat">
          <div className="sk-chat__h"><i aria-hidden="true" />SkillMatch AI {L('Asistan', 'Assistant')}</div>
          <div className="sk-chat__l" ref={akis} aria-live="polite" tabIndex={0} role="log" aria-label={L('Asistan yanıtları', 'Assistant replies')}>
            <div className="sk-msg">{L('Merhaba! Yetkiniz kapsamında aday, pozisyon, mülakat ve kadro sorularınızı yanıtlarım.', 'Hello! I can answer questions about candidates, positions, interviews and headcount within your permissions.')}</div>
            {log.map(({ k }, n) => {
              const q = Q[k], son = n === log.length - 1
              return (
                <div key={n} className="sk-turn">
                  <div className="sk-msg sk-msg--u">{q.s}</div>
                  {son && yaz ? <div className="sk-msg sk-dots" aria-label={L('Yanıtlanıyor', 'Replying')}><i /><i /><i /></div> : (
                    <div className="sk-msg"><b>{q.c}</b>
                      {q.bar && <ul className="sk-bars">{q.bar.map(([t, v]) => <li key={t}><span>{t}</span><i style={{ '--v': v / mx }} /><em>{v.toLocaleString(L('tr-TR', 'en-GB'), { minimumFractionDigits: 1 })} FTE</em></li>)}</ul>}
                      {q.sat && <ul className="sk-rows">{q.sat.map(s => <li key={s[0]}><strong>{s[0]}</strong><span>{s[1]}</span><small>{s[2]}</small></li>)}</ul>}
                      {q.is && son && (is === 'ok' ? <p className="sk-ok">{L('Onayınız alındı. Bu bir demo olduğu için kayıt yapılmadı.', 'Approval received. This is a demo, so nothing was saved.')}</p>
                        : is === 'sor' ? <div className="sk-conf"><p>{L('2 aday kısa listeye eklenecek. Onaylıyor musunuz?', '2 candidates will be added to the shortlist. Do you approve?')}</p><button type="button" onClick={() => setIs('ok')}>{L('Onayla', 'Approve')}</button><button type="button" onClick={() => setIs('')}>{L('Vazgeç', 'Cancel')}</button></div>
                          : <button type="button" className="sk-do" onClick={() => setIs('sor')}>{q.is}</button>)}
                    </div>)}
                </div>)
            })}
          </div>
          <p className="sk-chat__f">{L('Başka bir örnek soru seçin. Bu demo canlı verilere bağlanmaz.', 'Pick another sample question. This demo never touches live data.')}</p>
        </div>
      </div>
    </section>)
}

/* ── Sahne D: sesli ön görüşme ── */
const ENV = [0.19,0.2,0.18,0.2,0.21,0.22,0.24,0.61,0.66,0.61,0.62,0.42,0.43,0.41,0.35,0.21,0.22,0.25,0.23,0.47,0.27,0.77,0.62,0.15,0.58,0.48,0.23,0.39,0.45,0.33,0.55,0.52,0.49,0.4,0.25,0.45,0.35,0.15,0.15,0.16,0.13,0.28,0.33,0.32,0.35,0.34,0.31,0.27,0.28,0.29,0.28,0.27,0.27,0.27,0.24,0.25,0.27,0.71,0.33,0.33,0.26,0.14,0.11,0.11,0.12,0.13,0.39,0.45,0.18,0.26,0.15,0.73,0.51,0.59,0.33,0.53,0.23,0.43,0.19,0.38,0.33,0.32,0.24,0.38,0.27,0.22,0.19,0.23,0.19,0.17,0.17,0.18,0.17,0.18,0.21,0.26,0.31,0.35,0.36,0.38,0.35,0.34,0.34,0.33,0.3,0.3,0.32,0.69,0.44,0.39,0.52,0.59,0.62,0.21,0.18,0.16,0.17,0.18,0.17,0.18,0.19,0.63,0.6,0.8,1,0.65,0.57,0.23,0.53,0.33,0.52,0.27,0.42,0.36,0.41,0.45,0.55,0.49,0.2,0.2,0.2,0.19,0.19,0.19,0.19,0.18,0.18,0.18,0.22,0.26,0.29,0.35,0.35,0.38,0.34,0.34,0.33,0.45,0.64,0.45,0.16,0.21,0.41,0.63,0.47,0.42,0.47,0.35,0.4,0.36,0.35,0.26,0.15]
const SURE = 19.4
const SOZ = L => [
  { b: 0.4, s: 4, k: 'ai', m: L('Merhaba Emre. Kaç yıllık bulaşıkhane deneyiminiz var?', 'Hello Emre. How many years of dishwashing experience do you have?') },
  { b: 5.4, s: 9.6, k: 'ad', m: L('Sekiz yıl. Son iki yıldır vardiya planlamasını da ben yapıyorum.', 'Eight years. For the last two I have also planned the shifts.') },
  { b: 10.5, s: 14.4, k: 'ai', m: L('Teşekkürler. Gece vardiyasında çalışabilir misiniz?', 'Thank you. Could you work the night shift?') },
  { b: 15.2, s: 18, k: 'ad', m: L('Evet, iki yıl gece ekibindeydim.', 'Yes, I was on the night team for two years.') },
]
const BULGU = L => [[9.8, L('Deneyim: 8 yıl', 'Experience: 8 years'), 1], [10.4, L('Vardiya planlama', 'Shift planning'), 1], [17.4, L('Gece vardiyası', 'Night shift'), 3], [18, L('Gece ekibi: 2 yıl', 'Night team: 2 years'), 3]]
export function Voice() {
  const L = useL(), S = SOZ(L), B = BULGU(L)
  const [mod, setMod] = useState('hazir') /* hazir · ses · sessiz · dur · bitti */
  const [t, setT] = useState(0), [hata, setHata] = useState(false)
  const ses = useRef(null), cnv = useRef(null), saat = useRef(0), modR = useRef(mod), son = useRef('sessiz')
  modR.current = mod
  const akiyor = mod === 'ses' || mod === 'sessiz'
  useEffect(() => {
    const c = cnv.current, x = c.getContext('2d'); let raf = 0, once = 0, sonT = -1
    const sakin = azHareket()
    const ciz = (z) => {
      const W = c.clientWidth, H = c.clientHeight, d = Math.min(2, window.devicePixelRatio || 1)
      if (c.width !== Math.round(W * d)) { c.width = W * d; c.height = H * d }
      if (!x || !W) return
      x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, H)
      const s = saat.current, i = Math.floor(s * 10), e = modR.current === 'hazir' ? 0.2 : modR.current === 'bitti' ? 0.03 : Math.max(0, (ENV[i] ?? 0.15) - 0.14) * 1.15 + 0.03
      const ad = s >= 5 && s < 10.2 || s >= 15
      for (let k = 0; k < 5; k++) {
        x.beginPath(); x.lineWidth = k ? 0.8 : 1.6; x.strokeStyle = k === 0 ? (ad ? '#B9966A' : '#E9EDE5') : `rgba(${ad ? '185,150,106' : '120,145,125'},${0.75 - k * 0.12})`
        for (let q = 0; q <= W; q += 3) { const u = q / W, w = Math.pow(Math.sin(u * Math.PI), 2.2); const y = H / 2 + Math.sin(u * (9 + k * 2.3) - z * (0.0032 + k * 0.0006) * (ad ? -1 : 1) + k) * w * e * H * (0.46 - k * 0.05); q ? x.lineTo(q, y) : x.moveTo(q, y) }
        x.stroke()
      }
    }
    const kare = z => {
      const m = modR.current
      if (m === 'ses') saat.current = ses.current.currentTime
      else if (m === 'sessiz') { saat.current += Math.min(0.1, (z - once) / 1000); if (saat.current >= SURE) { saat.current = SURE; setMod('bitti') } }
      once = z
      const y = Math.floor(saat.current * 5) / 5; if (y !== sonT) { sonT = y; setT(y) }
      ciz(sakin ? 0 : z); raf = requestAnimationFrame(kare)
    }
    const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) { once = performance.now(); raf = requestAnimationFrame(kare) } else if (modR.current === 'ses') { ses.current.pause(); setMod('dur') } })
    io.observe(c); return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [])
  const basla = async (m) => {
    setHata(false); if (mod === 'bitti' || mod === 'hazir') saat.current = 0
    son.current = m
    if (m === 'ses') {
      try { ses.current.currentTime = saat.current; await ses.current.play() } catch { setHata(true); setMod('sessiz'); return }
    }
    setMod(m)
  }
  const dur = () => { ses.current.pause(); setMod('dur') }
  const suan = mod === 'hazir' ? null : S.filter(s => t >= s.b).pop()
  const bitti = mod === 'bitti'
  return (
    <section className="sk-sec sk-deep sk-vo" aria-labelledby="sk-v-h">
      <div className="sk-w">
        <div className="sk-head">
          <h2 id="sk-v-h">{L(<>İlk görüşme,<br /><em>bir konuşma kadar doğal.</em></>, <>A first interview,<br /><em>as natural as talking.</em></>)}</h2>
          <div><Tag kind="dev" on="dark" /><p className="sk-lead">{L('Sesli AI ön görüşme henüz yayında değil. Aşağıdaki kayıt, üzerinde çalıştığımız deneyimin temsili bir örneğidir.', 'AI voice pre-interviews are not live yet. The recording below illustrates the experience we are building.')}</p></div>
        </div>
        <div className={`sk-call${akiyor ? ' is-on' : ''}`} data-k={suan?.k}>
          <div className="sk-call__p sk-call__p--ai"><i aria-hidden="true" /><b>SkillMatch AI</b><small>{L('Sesli asistan', 'Voice assistant')}</small></div>
          <canvas ref={cnv} aria-hidden="true" />
          <div className="sk-call__p sk-call__p--ad"><i aria-hidden="true">ED</i><b>Emre D.</b><small>{L('Steward başvurusu', 'Steward applicant')}</small></div>
        </div>
        <p className={`sk-call__m${suan?.k === 'ad' ? ' is-ad' : ''}`} aria-live="polite">
          {suan ? <span key={suan.b}>{suan.m}</span> : <span className="is-idle">{L('Dinlemek için başlatın. Ses yalnızca siz isterseniz çalar.', 'Press start to listen. Sound plays only when you ask for it.')}</span>}
        </p>
        <div className="sk-call__c">
          {akiyor ? <button type="button" className="sk-btn sk-btn--p" onClick={dur}>{L('Duraklat', 'Pause')}</button>
            : mod === 'dur' ? <button type="button" className="sk-btn sk-btn--p" onClick={() => basla(son.current)}>{L('Devam et', 'Resume')}</button>
              : <><button type="button" className="sk-btn sk-btn--p" onClick={() => basla('ses')}>{bitti ? L('Yeniden dinle', 'Listen again') : L('Sesli başlat', 'Start with sound')}</button><button type="button" className="sk-btn" onClick={() => basla('sessiz')}>{L('Sessiz izle', 'Watch silently')}</button></>}
          <div className="sk-call__bar" role="progressbar" aria-label={L('Görüşme ilerleyişi', 'Interview progress')} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(t / SURE * 100)}><i style={{ transform: `scaleX(${Math.min(1, t / SURE)})` }} /></div>
          <span className="sk-call__z">0:{String(Math.min(19, Math.floor(t))).padStart(2, '0')} / 0:19</span>
        </div>
        {hata && <p role="alert" className="sk-err">{L('Ses oynatılamadı; altyazılı olarak devam ediyor.', 'Audio could not play; continuing with captions.')}</p>}
        <div className={`sk-sum${bitti ? ' is-full' : ''}`}>
          <div><h3>{L('Görüşmeden çıkanlar', 'What the call surfaced')}</h3>
            <ul>{B.map(([z, m, k]) => <li key={m} className={t >= z ? 'is-on' : ''}><b>{m}</b><span>{t >= z ? `“${S[k].m}”` : ''}</span></li>)}</ul></div>
          <div><h3>{L('Özet', 'Summary')}</h3>
            <p>{bitti ? L('Aday 8 yıl steward deneyimi ve gece vardiyası geçmişi belirtti. Kimyasal dozajlama konuşulmadı; yüz yüze görüşmede sorulması önerilir. İlerletme kararı İK’dadır.', 'The candidate reported 8 years as a steward and night shift history. Chemical dosing was not discussed; ask about it in person. Moving forward is HR’s decision.') : L('Özet, görüşme bitince burada oluşur.', 'The summary appears here when the call ends.')}</p></div>
        </div>
        <audio ref={ses} src="/sk/film/ongorusme.m4a" preload="none" onEnded={() => { saat.current = SURE; setMod('bitti') }} />
      </div>
    </section>)
}
