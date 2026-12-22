import { useEffect, useRef, useState } from 'react'
import { useL } from './lang.js'
import { Tag, Shot, useSeen, okTusu, azHareket } from './bits.jsx'
import { REQ, POS, ADAY, eslestir } from './data.js'

/* ── Sahne E: insan karar merkezi ── */
export function Decision() {
  const L = useL(), dil = L(0, 1)
  const [s, setS] = useState(1), [ai, setAi] = useState(0), [puan, setPuan] = useState({}), [ned, setNed] = useState(''), [kar, setKar] = useState(null)
  const p = POS[0], grup = [0, 1, 3].map(i => ADAY[i]), a = grup[ai]
  const sek = [L('Aday 360', 'Candidate 360'), L('Karşılaştırma', 'Comparison'), L('Mülakat notu', 'Interview score'), L('Gerekçe', 'Reasoning')]
  const boy = [L('Deneyim uyumu', 'Experience fit'), L('İletişim', 'Communication'), L('Motivasyon', 'Motivation'), L('Pozisyon uyumu', 'Position fit')]
  const sec = k => { setAi(k); setKar(null); setNed('') }
  const r = eslestir(a, p), notlar = puan[a.id] || {}
  return (
    <section className="sk-sec sk-ivory" aria-labelledby="sk-d-h">
      <div className="sk-w">
        <div className="sk-head">
          <h2 id="sk-d-h">{L(<>Sistem gösterir.<br /><em>İnsan karar verir.</em></>, <>The system shows.<br /><em>People decide.</em></>)}</h2>
          <p className="sk-lead">{L('Eşleşme yalnızca yetkinlik, deneyim ve pozisyon gereksinimlerinden hesaplanır. Ad, cinsiyet ve fotoğraf değerlendirmeye girmez. Hiçbir aday otomatik elenmez veya işe alınmaz.', 'Matching uses only skills, experience and position requirements. Name, gender and photo are never scored. No candidate is rejected or hired automatically.')}</p>
        </div>
        <div className="sk-dc">
          <div className="sk-dc__t">
            <div role="tablist" className="sk-tabs" aria-label={L('Karar merkezi görünümleri', 'Decision center views')}>{sek.map((x, k) => <button key={x} id={`sk-dt${k}`} role="tab" type="button" aria-controls="sk-dp" aria-selected={k === s} tabIndex={k === s ? 0 : -1} onKeyDown={okTusu(4, s, setS)} onClick={() => setS(k)}>{x}</button>)}</div>
            <Tag kind="demo" />
          </div>
          <div id="sk-dp" role="tabpanel" aria-labelledby={`sk-dt${s}`} className="sk-dc__p" key={s}>
            {s === 0 && <div className="sk-360"><Shot id="disc" alt={L('Aday 360, değerlendirme testleri', 'Candidate 360, assessment tests')} /><div><h3>{L('Başvuru, test, not ve mülakat aynı profilde.', 'Application, tests, notes and interviews in one profile.')}</h3><p>{L('Aday testi telefonundan çözer, İK sonucu Aday 360’ta görür. Ürünün kendi notu nettir: sonuçlar karar değil, ön görüşmede yorum desteğidir.', 'Candidates complete tests on their phone and HR sees results in Candidate 360. The product says it plainly: results are not a decision, they support the conversation.')}</p></div></div>}
            {s === 1 && <div className="sk-cmpw" tabIndex={0} role="region" aria-label={L('Aday karşılaştırma tablosu', 'Candidate comparison table')}><table className="sk-cmp"><thead><tr><th scope="col">{L('Steward gereksinimi', 'Steward requirement')}</th>{grup.map((g, k) => <th scope="col" key={g.id} className={k === ai ? 'is-now' : ''}><button type="button" onClick={() => sec(k)} aria-pressed={k === ai}>{g.ad}</button></th>)}</tr></thead>
              <tbody><tr><th scope="row">{L('En az 2 yıl deneyim', 'At least 2 years')}</th>{grup.map((g, k) => <td key={g.id} className={k === ai ? 'is-now' : ''}>{g.yil[p.id] ? L(`${g.yil[p.id]} yıl`, `${g.yil[p.id]} yr`) : <i>{L('Doğrulanacak', 'To verify')}</i>}</td>)}</tr>
                {p.req.map(q => <tr key={q}><th scope="row">{REQ[q][dil]}</th>{grup.map((g, k) => { const e = eslestir(g, p); return <td key={g.id} className={k === ai ? 'is-now' : ''}>{q in e.kanit ? L('CV’de var', 'In CV') : <i>{L('Doğrulanacak', 'To verify')}</i>}</td> })}</tr>)}
                <tr className="is-sum"><th scope="row">{L('Eşleşme', 'Match')}</th>{grup.map((g, k) => <td key={g.id} className={k === ai ? 'is-now' : ''}>{L('%', '')}{eslestir(g, p).skor}{L('', '%')}</td>)}</tr></tbody></table></div>}
            {s === 2 && <div className="sk-iv"><div><h3>{L(`${a.ad} için puanınız`, `Your score for ${a.ad}`)}</h3>{boy.map((b, k) => <fieldset key={b}><legend>{b}</legend>{[1, 2, 3, 4, 5].map(n => <label key={n}><input type="radio" name={`${a.id}-${k}`} checked={notlar[k] === n} onChange={() => setPuan(x => ({ ...x, [a.id]: { ...notlar, [k]: n } }))} /><span>{n}</span></label>)}</fieldset>)}
              <p className="sk-note" aria-live="polite">{Object.keys(notlar).length ? L(`${Object.keys(notlar).length}/4 boyut puanlandı, ortalama ${(Object.values(notlar).reduce((x, y) => x + y, 0) / Object.keys(notlar).length).toFixed(1).replace('.', ',')}.`, `${Object.keys(notlar).length}/4 dimensions scored, average ${(Object.values(notlar).reduce((x, y) => x + y, 0) / Object.keys(notlar).length).toFixed(1)}.`) : L('Puanlanmayan boyut “Değerlendirilmedi” olarak kalır.', 'Unscored dimensions stay “Not assessed”.')}</p></div>
              <Shot id="rapor-mulakat" alt={L('İK Mülakat Raporu', 'HR interview report')} /></div>}
            {s === 3 && <div className="sk-why"><strong>{L(`Neden %${r.skor}?`, `Why ${r.skor}%?`)}</strong><p>{a.ad}, Steward</p><ul>{r.var_.map(q => <li key={q}><b>{REQ[q][dil]}</b>“{a.cv[r.kanit[q]][0][dil]}”</li>)}{r.yok.map(q => <li key={q} className="is-c"><b>{REQ[q][dil]}</b>{L('Doğrulanacak. Mülakat planına soru olarak eklenebilir.', 'To verify. Can be added to the interview plan as a question.')}</li>)}</ul></div>}
          </div>
          <div className="sk-kar">
            <div className="sk-kar__w"><span>{L('Aday', 'Candidate')}</span>{grup.map((g, k) => <button type="button" key={g.id} aria-pressed={k === ai} onClick={() => sec(k)}>{g.ad}</button>)}</div>
            {kar ? <p className="sk-kar__ok" role="status"><b>{L(`Karar sizin: ${a.ad}, ${kar}.`, `Your decision: ${a.ad}, ${kar}.`)}</b> {L('Gerekçe', 'Reason')}: “{ned}” <button type="button" onClick={() => setKar(null)}>{L('Değiştir', 'Change')}</button></p>
              : <form onSubmit={e => e.preventDefault()}><label htmlFor="sk-ned">{L('Gerekçeniz', 'Your reason')}</label><input id="sk-ned" value={ned} onChange={e => setNed(e.target.value)} maxLength={120} placeholder={L('Örn. gece vardiyası deneyimi doğrulandı', 'E.g. night shift experience confirmed')} />
                {[L('Teknik mülakata ilet', 'Send to technical interview'), L('Beklet', 'Hold')].map(k => <button key={k} type="button" className="sk-btn sk-btn--s" disabled={ned.trim().length < 3} onClick={() => setKar(k)}>{k}</button>)}</form>}
            <small>{L('Gerekçe yazılmadan karar düğmeleri açılmaz.', 'Decision buttons stay locked until you write a reason.')}</small>
          </div>
        </div>
      </div>
    </section>)
}

/* ── Sahne F: kurumsal yapı ── */
const ORG = [
  { ad: 'Otel A', en: 'Hotel A', d: [['Culinary', [['Steward', ['Emre D.', 'Kerem A.']], ['Demi Chef de Partie', ['Aday 03']]]], ['F&B Service', [['Waiter', ['Murat D.']]]], ['Housekeeping', [['Room Attendant', ['Selin A.', 'Aday 07']]]]] },
  { ad: 'Otel B', en: 'Hotel B', d: [['F&B Service', [['Waiter', ['Aday 11', 'Aday 12']], ['Bartender', ['Aday 14']]]], ['Housekeeping', [['Room Attendant', ['Aday 16']]]]] },
  { ad: 'Otel C', en: 'Hotel C', d: [['Culinary', [['Commis', ['Aday 21']], ['Sous Chef', ['Aday 22']]]], ['Front Office', [['Receptionist', ['Aday 24', 'Aday 25']]]]] },
  { ad: 'Otel D', en: 'Hotel D', d: [['Housekeeping', [['Room Attendant', ['Aday 31']]]]] },
]
export function Enterprise() {
  const L = useL()
  const [rol, setRol] = useState(0), [y, setY] = useState([0, 0, 0]), [dis, setDis] = useState(false)
  const kap = useRef(null), [hat, setHat] = useState([])
  const rol_ = [
    [L('Merkez İK', 'Group HR'), L('Tüm otelleri, departmanları ve ortak aday havuzunu görür.', 'Sees every hotel, department and the shared pool.')],
    [L('Otel A İK', 'Hotel A HR'), L('Otel A’nın tamamını yönetir. Diğer oteller kapsam dışıdır.', 'Manages all of Hotel A. Other hotels are out of scope.')],
    [L('Departman Müdürü', 'Department Manager'), L('Yalnızca kendi departmanının pozisyonlarını ve adaylarını görür.', 'Sees only their own department’s positions and candidates.')],
  ]
  const acik = (s, i) => rol === 0 || (s === 0 ? i === 0 : y[0] === 0 && (rol === 1 || s !== 1 || i === 0))
  const rolSec = k => { setRol(k); if (k) setY([0, 0, 0]) }
  const o = ORG[y[0]], d = o.d[y[1]], ps = d[1][y[2]]
  const kol = [
    [L('İşletmeler', 'Properties'), ORG.map(x => L(x.ad, x.en)), i => setY([i, 0, 0])],
    [L('Departmanlar', 'Departments'), o.d.map(x => x[0]), i => setY([y[0], i, 0])],
    [L('Pozisyonlar', 'Positions'), d[1].map(x => x[0]), i => setY([y[0], y[1], i])],
    [L('Adaylar', 'Candidates'), ps[1].map(x => L(x, x.replace('Aday', 'Candidate'))), null],
  ]
  useEffect(() => {
    const olc = () => {
      const k = kap.current, b = k.getBoundingClientRect(), q = s => { const e = k.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [r.left - b.left, r.right - b.left, r.top + r.height / 2 - b.top] }
      const c = [q('[data-n="g"]'), q(`[data-n="0-${y[0]}"]`), q(`[data-n="1-${y[1]}"]`), q(`[data-n="2-${y[2]}"]`)], out = []
      if (window.matchMedia('(min-width: 900px)').matches) {
        for (let i = 0; i < 3; i++) if (c[i] && c[i + 1]) out.push([c[i][1], c[i][2], c[i + 1][0], c[i + 1][2]])
        ps[1].forEach((_, i) => { const e = q(`[data-n="3-${i}"]`); if (e && c[3]) out.push([c[3][1], c[3][2], e[0], e[2]]) })
      }
      setHat(out)
    }
    olc(); const ro = new ResizeObserver(olc); ro.observe(kap.current); return () => ro.disconnect()
  }, [y, ps, L])
  const yol = dis ? [[L('Talep', 'Request'), L('kadro planından', 'from the plan')], [L('Departman Müdürü', 'Department Manager'), L('ilk onay', 'first approval')], [L('Finans (FC)', 'Finance (FC)'), L('bütçe kontrolü', 'budget check')], [L('Genel Müdür', 'General Manager'), L('nihai onay', 'final approval')], [L('İK', 'HR'), L('pozisyonu açar', 'opens the position')]]
    : [[L('Talep', 'Request'), L('kadro planından', 'from the plan')], [L('Departman Müdürü', 'Department Manager'), L('ilk onay', 'first approval')], [L('İK', 'HR'), L('pozisyonu açar', 'opens the position')]]
  return (
    <section id="cozumler" className="sk-sec sk-pearl" aria-labelledby="sk-e-h">
      <div className="sk-w">
        <div className="sk-head">
          <h2 id="sk-e-h">{L(<>Tek grup, çok lokasyon,<br /><em>net sınırlar.</em></>, <>One group, many sites,<br /><em>clear boundaries.</em></>)}</h2>
          <p className="sk-lead">{L('Yapıda gezinin, ardından rolü değiştirin. Kapsam dışındaki kayıtlar kapanır.', 'Walk through the structure, then change the role. Records outside its scope close.')}</p>
        </div>
        <div className="sk-org">
          <div className="sk-org__r"><div className="sk-tabs" role="group" aria-label={L('Rol', 'Role')}>{rol_.map((r, k) => <button type="button" key={k} aria-pressed={k === rol} onClick={() => rolSec(k)}>{r[0]}</button>)}</div><p aria-live="polite">{rol_[rol][1]}</p><Tag kind="demo" /></div>
          <div className="sk-org__g" ref={kap}>
            <svg aria-hidden="true">{hat.map((h, i) => <path key={i + '-' + y.join() + rol} pathLength="1" d={`M${h[0]} ${h[1]} C${(h[0] + h[2]) / 2} ${h[1]} ${(h[0] + h[2]) / 2} ${h[3]} ${h[2]} ${h[3]}`} />)}</svg>
            <div className="sk-col"><h3>{L('Grup', 'Group')}</h3><span className="sk-node is-now" data-n="g">{L('Merkez', 'Head office')}</span></div>
            {kol.map(([h, l, f], s) => <div className="sk-col" key={s}><h3>{h}</h3>{l.map((x, i) => f
              ? <button type="button" key={x} data-n={`${s}-${i}`} className={`sk-node${y[s] === i ? ' is-now' : ''}`} aria-pressed={y[s] === i} disabled={!acik(s, i)} onClick={() => f(i)}>{x}{!acik(s, i) && <small>{L('kapsam dışı', 'out of scope')}</small>}</button>
              : <span key={x} data-n={`${s}-${i}`} className="sk-node sk-node--c">{x}</span>)}</div>)}
          </div>
          <p className="sk-org__n">{L('Ortak havuzda aday, önce başvurduğu otelindir. Diğer oteller eşleşmeyi görür, detaylar 7 gün kilitli kalır. Bu sürede adım atılmazsa aday onlara da açılır.', 'In the shared pool, a candidate belongs first to the hotel they applied to. Others see the match while details stay locked for 7 days. If no step is taken, the candidate opens up to them too.')}</p>
        </div>
        <div className="sk-app">
          <div><h3>{L('Onay yolu bütçeye göre değişir.', 'The approval path follows the budget.')}</h3><div className="sk-tabs" role="group" aria-label={L('Bütçe durumu', 'Budget status')}><button type="button" aria-pressed={!dis} onClick={() => setDis(false)}>{L('Bütçe içi', 'In budget')}</button><button type="button" aria-pressed={dis} onClick={() => setDis(true)}>{L('Bütçe dışı', 'Out of budget')}</button></div></div>
          <ol key={String(dis)}>{yol.map((a, i) => <li key={a[0]} style={{ '--i': i }}><b>{a[0]}</b><span>{a[1]}</span></li>)}</ol>
        </div>
      </div>
    </section>)
}

/* ── Sahne G: otomasyon ── */
export function Automation() {
  const L = useL()
  const T = [L('Tetikleyici', 'Trigger'), L('Koşul', 'Condition'), L('İşlem', 'Action'), L('Sonuç', 'Result')]
  const A = [
    [L('Pozisyon talebi', 'Position request'), [L('Kadro planından yeni talep açılır.', 'A new request opens from the workforce plan.'), L('Talep bütçe dışında mı?', 'Is it out of budget?'), L('Evetse finans ve genel müdür onayına yönlenir.', 'If so, it routes to finance and the general manager.'), L('Onay tamamlanınca İK pozisyonu açar.', 'Once approved, HR opens the position.')]],
    [L('Mülakat daveti', 'Interview invitation'), [L('Aday kısa listeye alınır.', 'A candidate is shortlisted.'), L('İletişim bilgisi tam mı?', 'Are contact details complete?'), L('Davet metni taslak olarak hazırlanır.', 'An invitation draft is prepared.'), L('İK düzenler, onaylar ve gönderir.', 'HR edits, approves and sends it.')]],
    [L('Aday bildirimi', 'Candidate alert'), [L('7 günlük aday kilidi dolmak üzere.', 'A 7-day candidate lock is about to expire.'), L('Başvurduğu otel adım attı mı?', 'Has the first hotel taken a step?'), L('Hayırsa “Bana hatırlat” diyen otel bilgilendirilir.', 'If not, hotels that asked for a reminder are told.'), L('Aday diğer otellere açılır.', 'The candidate opens to other hotels.')]],
  ]
  const [k, setK] = useState(0), [n, setN] = useState(-1), [tur, setTur] = useState(0), [ref, gor] = useSeen(0.4)
  useEffect(() => {
    if (!gor) return
    if (azHareket()) { setN(3); return }
    setN(-1); let i = -1
    const z = setInterval(() => { i++; setN(i); if (i >= 3) clearInterval(z) }, 1050)
    return () => clearInterval(z)
  }, [k, gor, tur])
  return (
    <section className="sk-sec sk-forest" aria-labelledby="sk-g-h">
      <div className="sk-w" ref={ref}>
        <div className="sk-head">
          <h2 id="sk-g-h">{L(<>Tekrar eden adımlar<br /><em>kendiliğinden ilerler.</em></>, <>Repeated steps<br /><em>move on their own.</em></>)}</h2>
          <p className="sk-lead">{L('Bir akış seçin ve ilerleyişini izleyin. Karar gerektiren her noktada akış durur ve bir insanı bekler.', 'Choose a flow and follow it. Wherever a decision is needed, it stops and waits for a person.')}</p>
        </div>
        <div className="sk-au__t"><div role="tablist" className="sk-tabs" aria-label={L('Otomasyon örnekleri', 'Automation examples')}>{A.map((a, i) => <button key={i} role="tab" type="button" aria-selected={i === k} tabIndex={i === k ? 0 : -1} onKeyDown={okTusu(3, k, setK)} onClick={() => setK(i)}>{a[0]}</button>)}</div><button type="button" className="sk-link" onClick={() => setTur(x => x + 1)}>{L('Yeniden oynat', 'Replay')}</button><Tag kind="rep" on="dark" /></div>
        <ol className="sk-au" style={{ '--n': Math.max(0, n) / 3 }}>{A[k][1].map((m, i) => <li key={k + '-' + i} className={i === n ? 'is-now' : i < n ? 'is-done' : ''}><span>{T[i]}</span><p>{m}</p></li>)}</ol>
      </div>
    </section>)
}
