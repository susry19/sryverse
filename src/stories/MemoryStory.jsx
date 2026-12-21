import { useState } from 'react'
import { Scene, Eye, H, P, Fx, Metrics } from './parts.jsx'

/* The Memory Book — kişiye özel dijital anı defteri.
   Ürün ayrı bir adreste çalışır; buradaki mini tasarımcı yalnızca tanıtım amaçlıdır,
   hiçbir veri göndermez. Gerçek tasarım ekranı MEMORY_URL adresindedir. */
export const MEMORY_URL = 'https://memories.sryverse.com'
const DESIGN_URL = `${MEMORY_URL}/tasarla`

const FEATURES = [
  { h: 'Gerçek deftere yazar gibi', p: 'iPad ve kalemle el yazısı; misafirin telefonunda parmakla. Her not kendi sayfasında, kendi mürekkebiyle kalır.' },
  { h: 'Fotoğraf, video, sesli mesaj', p: 'Misafirler anılarına fotoğraf çeker, kısa video ya da ses kaydı bırakır; filtre ve çerçeve seçer.' },
  { h: 'Hepsi sizin albümünüzde', p: 'Parolayla girilen albüm panelinde tüm anıları görür, favorilersiniz; PDF kitap ve tam yedek indirirsiniz.' },
]

const CONCEPTS = [
  { id: 'nisan', label: 'Nişan', hint: 'Ayşe & Mehmet' },
  { id: 'dugun', label: 'Düğün', hint: 'Ayşe & Mehmet' },
  { id: 'kina', label: 'Kına', hint: 'Ayşe’nin Kınası' },
  { id: 'dogum', label: 'Doğum günü', hint: 'Elif 30 Yaşında' },
  { id: 'baby', label: 'Baby shower', hint: 'Deniz’i Beklerken' },
  { id: 'mezuniyet', label: 'Mezuniyet', hint: 'Can Mezun Oluyor' },
]

const COLORS = [
  { id: 'bordo', label: 'Bordo', a: '#7a1f38', b: '#4a101d', gold: '#c9ab6e' },
  { id: 'sampanya', label: 'Şampanya', a: '#8a7350', b: '#5c4a2c', gold: '#ead9b4' },
  { id: 'zeytin', label: 'Zeytin', a: '#46583c', b: '#283524', gold: '#c9b77c' },
  { id: 'gece', label: 'Gece mavisi', a: '#27375e', b: '#131c36', gold: '#c5c9d6' },
  { id: 'gul', label: 'Gül kurusu', a: '#96505e', b: '#6b3442', gold: '#e6c9b0' },
  { id: 'siyah', label: 'Siyah', a: '#3a3836', b: '#191817', gold: '#cfc7b8' },
]

const STEPS = [
  { id: '01', n: 'Tasarla', d: 'Konsepti, isimleri, tarihi ve defter rengini seçin; kapak, sayfa ve masa kartı anında şekillenir.' },
  { id: '02', n: 'Kodunu al', d: 'Bizimle iletişime geçin; size tek kullanımlık erişim kodunuzu iletelim.' },
  { id: '03', n: 'Bağlantı ve QR', d: 'Defteriniz açılır: misafir bağlantısı, iPad bağlantısı ve baskıya hazır masa kartları hazırdır.' },
  { id: '04', n: 'Anıları topla', d: 'Misafirler QR’ı okutur ya da iPad’e yazar. Uygulama indirmek gerekmez.' },
  { id: '05', n: 'Sakla', d: 'Etkinlikten sonra tüm anılar albümünüzde; PDF kitap ve yedek olarak iner.' },
]

/* ── Mini tasarımcı: yalnızca bu sayfada çalışan canlı kapak ── */
function MiniDesigner() {
  const [concept, setConcept] = useState(CONCEPTS[0])
  const [color, setColor] = useState(COLORS[0])
  const [name, setName] = useState('')
  const shown = name.trim() || concept.hint
  // Uzun isimler kapağa sığsın
  const size = Math.max(1.05, Math.min(2.1, 26 / Math.max(10, shown.length)))

  return (
    <div className="pmb">
      <div className="pmb__stage">
        <div className="pmb__book" style={{ '--mb-a': color.a, '--mb-b': color.b, '--mb-gold': color.gold }}>
          <div className="pmb__pages" />
          <div className="pmb__cover">
            <span className="pmb__brand" lang="en">THE MEMORY BOOK</span>
            <span className="pmb__name" style={{ fontSize: `${size}rem` }}>{shown}</span>
            <span className="pmb__rule" />
            <span className="pmb__kind">{concept.label}</span>
            <span className="pmb__ribbon pmb__ribbon--v" />
            <span className="pmb__ribbon pmb__ribbon--h" />
            <span className="pmb__knot" />
          </div>
        </div>
      </div>

      <div className="pmb__form">
        <span className="pmb__lbl">Konsept</span>
        <div className="pmb__chips">
          {CONCEPTS.map(c => (
            <button key={c.id} type="button" className={`pmb__chip${c.id === concept.id ? ' pmb__chip--on' : ''}`} aria-pressed={c.id === concept.id} onClick={() => setConcept(c)}>
              {c.label}
            </button>
          ))}
        </div>

        <label className="pmb__lbl" htmlFor="pmb-name">Kapakta görünecek isim</label>
        <input id="pmb-name" className="pmb__input" type="text" maxLength={40} autoComplete="off" placeholder={concept.hint} value={name} onChange={e => setName(e.target.value)} />

        <span className="pmb__lbl">Defter rengi</span>
        <div className="pmb__colors">
          {COLORS.map(c => (
            <button key={c.id} type="button" className={`pmb__color${c.id === color.id ? ' pmb__color--on' : ''}`} aria-pressed={c.id === color.id} aria-label={c.label} title={c.label} onClick={() => setColor(c)}>
              <i style={{ background: `linear-gradient(135deg, ${c.a}, ${c.b})`, borderColor: c.gold }} />
            </button>
          ))}
        </div>

        <a className="pbtn pbtn--solid pmb__go" href={DESIGN_URL} target="_blank" rel="noopener noreferrer">
          Tam tasarım ekranını aç <span>→</span>
        </a>
        <p className="pmb__note">Buradaki önizleme yalnızca fikir verir. Gerçek ekranda sayfayı ve masa kartını da görürsünüz.</p>
      </div>
    </div>
  )
}

export default function MemoryStory({ onDemo }) {
  return (
    <>
      <Scene>
        <Fx><Eye>The Memory Book · Dijital Anı Defteri</Eye></Fx>
        <Fx delay={60}>
          <H>Misafirleriniz yazsın,<br /><em>anılar sizde kalsın.</em></H>
        </Fx>
        <Fx delay={120}>
          <P>
            Nişan, düğün, kına, doğum günü… The Memory Book, etkinliğinize özel hazırlanan dijital
            anı defteridir. Misafirler masadaki QR kodu okutur ya da iPad’e kalemle yazar; el yazısı,
            fotoğraf, video ve sesli mesajlar tek bir defterde toplanır.
          </P>
        </Fx>
        <Fx delay={180}>
          <Metrics items={[
            { v: '8 konsept', l: 'nişandan doğum gününe' },
            { v: '6 renk', l: 'kadife kapak seçeneği' },
            { v: '1 QR', l: 'uygulama indirmeden giriş' },
          ]} />
        </Fx>
        <Fx delay={240}>
          <div className="pcta-row">
            <a className="pbtn pbtn--solid" href={DESIGN_URL} target="_blank" rel="noopener noreferrer">
              Defterini tasarla <span>→</span>
            </a>
            <a className="pbtn pbtn--ghost" href={MEMORY_URL} target="_blank" rel="noopener noreferrer">
              Memory Book sitesine git <span>↗</span>
            </a>
            <button className="pbtn pbtn--ghost" onClick={onDemo}>
              İletişime geç <span>→</span>
            </button>
          </div>
        </Fx>
      </Scene>

      <Scene>
        <Fx><Eye>Neler yapar</Eye></Fx>
        <Fx delay={60}><H>Kâğıt defterin sıcaklığı,<br /><em>dijitalin kalıcılığı.</em></H></Fx>
        <Fx delay={120}>
          <div className="pprobs">
            {FEATURES.map((x, i) => (
              <div key={i} className="pprob">
                <h4 className="pprob__h">{x.h}</h4>
                <p className="pprob__p">{x.p}</p>
              </div>
            ))}
          </div>
        </Fx>
        <Fx delay={180}>
          <div className="ptags">
            {['iPad + kalem', 'Telefon (QR)', 'Özel / paylaşılan not', 'PDF kitap', 'Tam yedek', 'Baskıya hazır masa kartı'].map(t => <span key={t} className="ptag">{t}</span>)}
          </div>
        </Fx>
      </Scene>

      <Scene>
        <Fx><Eye>Kendiniz deneyin</Eye></Fx>
        <Fx delay={60}><H>İsmi yazın,<br /><em>defter şekillensin.</em></H></Fx>
        <Fx delay={120}><MiniDesigner /></Fx>
      </Scene>

      <Scene>
        <Fx><Eye>Nasıl çalışır</Eye></Fx>
        <Fx delay={60}><H>Tasarımdan albüme<br /><em>beş adım.</em></H></Fx>
        <Fx delay={120}>
          <div className="pflow">
            {STEPS.map((s, i) => (
              <div key={s.id} className={`pstep${i === 0 ? ' pstep--on' : ''}`}>
                <span className="pstep__id">{s.id}</span>
                <h4 className="pstep__n">{s.n}</h4>
                <p className="pstep__d">{s.d}</p>
              </div>
            ))}
          </div>
        </Fx>
        <Fx delay={180}>
          <P>
            Tasarlamak ve önizlemek ücretsizdir. Defterinizi açmak için erişim kodu gerekir;
            kodunuz yoksa bizimle iletişime geçmeniz yeterli.
          </P>
        </Fx>
        <Fx delay={240}>
          <div className="pcta-row">
            <a className="pbtn pbtn--solid" href={DESIGN_URL} target="_blank" rel="noopener noreferrer">
              Defterini tasarla <span>→</span>
            </a>
            <button className="pbtn pbtn--ghost" onClick={onDemo}>
              Erişim kodu için iletişime geç <span>→</span>
            </button>
          </div>
        </Fx>
      </Scene>
    </>
  )
}
