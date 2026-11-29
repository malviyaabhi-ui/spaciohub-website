import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../../components/SEO'
import PanelViewer3D from '../../components/PanelViewer3D'

// Hardware product page — SpacioHub One (SPH-ONE-10)
// Specs below are the published SPH-ONE-10 specs; keep them verbatim.

const ZOHO_ENDPOINT = 'https://crm.zoho.com/crm/WebToLeadForm'
const ZOHO_OWNER    = 'f50286470ec29985ecf20548fce7796304c10dc30b2fb8d7e31dc8272a48931e9dc92aa6a167a2430dbd788c52659e90'
const ZOHO_FORM_ID  = 'af29bad243ed773e55de31855ccd9b688e5d89e5bcc7a8aec633359f355c049f'

const A = '/hardware/spaciohub-one/'
const GRAD = { background: 'linear-gradient(135deg,#00c07a,#0F799B)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }
const Arrow = () => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>

const R = A + 'renders/'
const GALLERY = [
  { src: R + 'angle-left-free.webp',         alt: 'SpacioHub One from the left, room free, green light bar', fit: 'contain' },
  { src: R + 'front-vip.webp',               alt: 'SpacioHub One front view, VIP meeting, cyan light bar', fit: 'contain' },
  { src: R + 'angle-right-starts-soon.webp', alt: 'SpacioHub One from the right, Starts soon, amber light bar', fit: 'contain' },
  { src: R + 'side-right.webp',              alt: 'Right side: speaker grille, power button and LED edge', fit: 'contain' },
  { src: R + 'side-left.webp',               alt: 'Left side: speaker grille and LED edge', fit: 'contain' },
  { src: R + 'top.webp',                     alt: 'Top edge with microphone array and LED bar', fit: 'contain' },
  { src: R + 'back.webp',                    alt: 'Rear housing with speaker, bracket slots and port bay', fit: 'contain' },
  { src: R + 'ports-edge.webp',              alt: 'Bottom port bay: DC, USB, USB 3.0, audio, Type-C, card slot, RJ45 PoE', fit: 'contain' },
  { src: R + 'rj45.webp',                    alt: 'One RJ45 cable for PoE power and data', fit: 'cover' },
]

const STATES = [
  { key: 'free',        label: 'Free',           color: '#00c07a', desc: 'Anyone can walk up and book. No login needed.' },
  { key: 'starts-soon', label: 'Starts soon',    color: '#f59e0b', desc: 'Amber warns the current occupant to wrap up.' },
  { key: 'in-use',      label: 'In use',         color: '#ef4444', desc: 'Live meeting with End now and +15 / +30 extend.' },
  { key: 'vip',         label: 'VIP meeting',    color: '#06b6d4', desc: 'Only the organiser or an attendee can end it.' },
  { key: 'dnd',         label: 'Do not disturb', color: '#8b5cf6', desc: 'Tells everyone the room must not be interrupted.' },
  { key: 'reserved',    label: 'Reserved',       color: '#3b82f6', desc: 'Held by an admin, so nobody grabs it.' },
]

function StatusShowcase() {
  const [i, setI] = useState(0)
  const [auto, setAuto] = useState(true)
  useEffect(() => {
    if (!auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI(n => (n + 1) % STATES.length), 3500)
    return () => clearInterval(t)
  }, [auto])
  const st = STATES[i]
  return (
    <section style={{ background: '#0b1220', padding: '72px 0', overflow: 'hidden' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <span className="tag reveal" style={{ color: st.color, transition: 'color .4s' }}>LED status bar</span>
          <h2 className="h2 reveal" style={{ color: '#fff' }}>One glance from <span style={{ color: st.color, transition: 'color .4s' }}>down the hall</span></h2>
          <p className="reveal" style={{ fontSize: 17, lineHeight: 1.7, color: 'rgba(255,255,255,0.65)', maxWidth: 560, margin: '12px auto 0' }}>The light bar around the panel takes the room's status colour, and the screen shows exactly what's happening.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: 32, alignItems: 'center' }}>
          <div role="tablist" aria-label="Room states" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {STATES.map((s, n) => (
              <button key={s.key} role="tab" aria-selected={n === i} onClick={() => { setI(n); setAuto(false) }}
                style={{ display: 'flex', gap: 14, alignItems: 'flex-start', textAlign: 'left', padding: '14px 16px', borderRadius: 12, cursor: 'pointer', fontFamily: 'inherit',
                  background: n === i ? 'rgba(255,255,255,0.06)' : 'transparent', border: `1px solid ${n === i ? s.color + '66' : 'transparent'}`, transition: 'all .3s' }}>
                <span style={{ width: 12, height: 12, borderRadius: '50%', background: s.color, boxShadow: n === i ? `0 0 14px ${s.color}` : 'none', marginTop: 5, flex: 'none' }} />
                <span>
                  <span style={{ display: 'block', fontSize: 15, fontWeight: 700, color: n === i ? '#fff' : 'rgba(255,255,255,0.6)' }}>{s.label}</span>
                  {n === i && <span style={{ display: 'block', fontSize: 13, color: 'rgba(255,255,255,0.55)', marginTop: 2 }}>{s.desc}</span>}
                </span>
              </button>
            ))}
          </div>
          <div style={{ gridColumn: 'span 2', position: 'relative', aspectRatio: '1340/900', maxWidth: '100%' }}>
            <div style={{ position: 'absolute', inset: '10% 8%', background: st.color, filter: 'blur(70px)', opacity: 0.35, borderRadius: '50%', transition: 'background .5s' }} />
            {STATES.map((s, n) => (
              <img key={s.key} src={R + 'front-' + s.key + '.webp'} alt={`SpacioHub One showing ${s.label}`} loading={n ? 'lazy' : 'eager'} width="1340" height="900"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', opacity: n === i ? 1 : 0, transition: 'opacity .6s' }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const SPECS = [
  ['Display',          '10.95" touchscreen · 1920 × 1200'],
  ['Touch',            '10-point multi-touch'],
  ['Brightness',       '350 nits'],
  ['Processor',        'Rockchip RK3576S'],
  ['Memory / Storage', '4 GB RAM / 64 GB'],
  ['OS',               'Android 14'],
  ['Camera',           'Built-in camera'],
  ['NFC / RFID',       'Built-in NFC & RFID reader'],
  ['Wireless',         'Wi-Fi 2.4/5 GHz · Bluetooth'],
  ['Ethernet',         'RJ45 · PoE'],
  ['Power',            '12 V ⎓ 2 A · PoE 48 V 0.5 A'],
  ['Mounting',         'Wall-mount bracket included'],
  ['Colour',           'Black'],
  ['Dimensions',       '260 × 171 × 22 mm'],
  ['Compliance',       'CE (RED 2014/53/EU) · RoHS · WEEE'],
  ['Manufacturer',     'Shenzhen Electron Technology Co., Ltd.'],
]

const PORTS = [['DC', '12 V in'], ['Serial', ''], ['USB', 'USB-A'], ['⏻', 'Power / reset'], ['Type-C', 'USB-C'], ['Card', 'Card slot'], ['LAN', 'RJ45 · PoE']]

const FEATURES = [
  { tag: 'LED status bar', title: 'Seen from down the hall',
    text: 'A light bar wraps the whole bezel and takes the room’s status colour.',
    points: ['Full-perimeter RGB light bar', 'Follows the status set in SpacioHub'] },
  { tag: 'Power over Ethernet', title: 'One cable, power and data',
    text: 'Run one Ethernet line from a PoE switch. No socket needed at the door.',
    points: ['PoE 48 V · 0.5 A, or 12 V DC', 'Wi-Fi 2.4 / 5 GHz and Bluetooth'] },
  { tag: 'NFC, RFID & scan to book', title: 'Tap a badge or scan',
    text: 'Badge tap confirms the booking. Guests scan the code, register or book.',
    points: ['Built-in NFC & RFID reader', 'Visitor and guest booking at the door'] },
]


// ── Exploded view built from the real render layers ─────────
const E = A + 'explode/'
const LAYERS = [
  { key: 'screen', z: 3, label: '10.95" touchscreen', sub: '1920 × 1200 · 10-point touch · 350 nits' },
  { key: 'ring',   z: 2, label: 'RGB LED light bar',  sub: 'Takes the room status colour' },
  { key: 'frame',  z: 1, label: 'Front frame',        sub: 'Built-in camera · NFC & RFID' },
  { key: 'back',   z: 0, label: 'Rear housing',       sub: 'RK3576S · PoE port bay · speakers' },
]
// ── Animated feature visuals (pure SVG + CSS, no images) ─────
const FX_CSS = `
@keyframes sh1ring{0%,22%{stroke:#00c07a}25%,47%{stroke:#f59e0b}50%,72%{stroke:#ef4444}75%,97%{stroke:#06b6d4}100%{stroke:#00c07a}}
@keyframes sh1glow{0%,22%{fill:#00c07a}25%,47%{fill:#f59e0b}50%,72%{fill:#ef4444}75%,97%{fill:#06b6d4}100%{fill:#00c07a}}
@keyframes sh1flow{to{stroke-dashoffset:-28}}
@keyframes sh1pulse{0%{opacity:.9;transform:scale(.35)}100%{opacity:0;transform:scale(1.6)}}
@keyframes sh1tap{0%,15%{transform:translate(-46px,18px) rotate(-14deg)}40%,70%{transform:translate(0,0) rotate(-8deg)}100%{transform:translate(-46px,18px) rotate(-14deg)}}
@keyframes sh1ok{0%,38%{opacity:0}45%,72%{opacity:1}80%,100%{opacity:0}}
@keyframes sh1lit{0%,10%{stroke:#334155}30%,100%{stroke:#00c07a}}
.sh1-card{transition:transform .3s,box-shadow .3s}
.sh1-card:hover{transform:translateY(-6px);box-shadow:0 24px 50px -20px rgba(15,23,42,.35)}
.sh1-spec{transition:background .2s}
.sh1-spec:hover{background:#f0fdf8 !important}
@media (prefers-reduced-motion: reduce){.sh1-fx *{animation:none !important}}
`
function LedFx() {
  return (
    <svg viewBox="0 0 280 150" width="100%" height="100%" className="sh1-fx" aria-hidden="true">
      <ellipse cx="140" cy="78" rx="100" ry="46" style={{ animation: 'sh1glow 8s infinite' }} opacity=".18" filter="url(#sh1b)" />
      <defs><filter id="sh1b"><feGaussianBlur stdDeviation="14" /></filter></defs>
      <rect x="62" y="30" width="156" height="98" rx="12" fill="#0f172a" strokeWidth="5" style={{ animation: 'sh1ring 8s infinite' }} />
      <rect x="72" y="40" width="136" height="78" rx="5" fill="#1e293b" />
      <rect x="80" y="50" width="44" height="7" rx="2" fill="#64748b" />
      <rect x="80" y="62" width="30" height="9" rx="4.5" style={{ animation: 'sh1glow 8s infinite' }} />
      <rect x="132" y="50" width="68" height="58" rx="4" fill="#334155" />
      <rect x="80" y="96" width="36" height="8" rx="2" fill="#94a3b8" />
    </svg>
  )
}
function PoeFx() {
  return (
    <svg viewBox="0 0 280 150" width="100%" height="100%" className="sh1-fx" aria-hidden="true">
      <rect x="18" y="58" width="72" height="34" rx="6" fill="#1e293b" stroke="#334155" />
      {[0, 1, 2, 3].map(i => <rect key={i} x={26 + i * 15} y="66" width="11" height="9" rx="1.5" fill="#0b1220" stroke="#475569" strokeWidth=".8" />)}
      <circle cx="74" cy="84" r="2.4" fill="#00c07a" />
      <text x="54" y="108" textAnchor="middle" fontSize="9" fontWeight="700" fill="#64748b" fontFamily="Inter,sans-serif">PoE SWITCH</text>
      <path d="M68 70 C 120 20, 150 130, 190 75" fill="none" stroke="#cbd5e1" strokeWidth="6" strokeLinecap="round" />
      <path d="M68 70 C 120 20, 150 130, 190 75" fill="none" stroke="#00c07a" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="6 8" style={{ animation: 'sh1flow 0.9s linear infinite' }} />
      <rect x="186" y="44" width="78" height="56" rx="8" fill="#0f172a" stroke="#00c07a" strokeWidth="3" />
      <rect x="193" y="51" width="64" height="42" rx="3" fill="#1e293b" />
      <text x="225" y="76" textAnchor="middle" fontSize="10" fontWeight="800" fill="#00c07a" fontFamily="Inter,sans-serif">ON</text>
      <text x="225" y="118" textAnchor="middle" fontSize="9" fontWeight="700" fill="#64748b" fontFamily="Inter,sans-serif">1 × CAT6</text>
    </svg>
  )
}
function NfcFx() {
  return (
    <svg viewBox="0 0 280 150" width="100%" height="100%" className="sh1-fx" aria-hidden="true">
      <rect x="96" y="22" width="150" height="104" rx="12" fill="#0f172a" strokeWidth="4" style={{ animation: 'sh1lit 4s infinite' }} />
      <rect x="106" y="32" width="130" height="84" rx="5" fill="#1e293b" />
      <g style={{ transformOrigin: '150px 82px' }}>
        {[0, 1.3, 2.6].map(d => <circle key={d} cx="150" cy="82" r="22" fill="none" stroke="#00c07a" strokeWidth="2" style={{ transformOrigin: '150px 82px', animation: `sh1pulse 4s ${d * 0.5}s infinite` }} />)}
      </g>
      <g style={{ animation: 'sh1ok 4s infinite' }}>
        <circle cx="200" cy="56" r="13" fill="#00c07a" />
        <path d="M193 56l5 5 9-10" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x="200" y="88" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff" fontFamily="Inter,sans-serif">Checked in</text>
      </g>
      <g style={{ transformOrigin: '150px 82px', animation: 'sh1tap 4s ease-in-out infinite' }}>
        <rect x="112" y="64" width="62" height="40" rx="6" fill="url(#sh1card)" />
        <text x="120" y="80" fontSize="8" fontWeight="800" fill="#fff" fontFamily="Inter,sans-serif" letterSpacing=".6">SPACIOHUB</text>
        <text x="120" y="92" fontSize="7" fill="rgba(255,255,255,.8)" fontFamily="Inter,sans-serif">Staff badge</text>
      </g>
      <defs><linearGradient id="sh1card" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#00c07a" /><stop offset="1" stopColor="#0F799B" /></linearGradient></defs>
    </svg>
  )
}
const FX = { 'LED status bar': LedFx, 'Power over Ethernet': PoeFx, 'NFC, RFID & scan to book': NfcFx }

const SPEC_GROUPS = [
  { title: 'Display', icon: <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>, keys: ['Display', 'Touch', 'Brightness'] },
  { title: 'Performance', icon: <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>, keys: ['Processor', 'Memory / Storage', 'OS', 'Camera'] },
  { title: 'Connectivity', icon: <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01"/></svg>, keys: ['NFC / RFID', 'Wireless', 'Ethernet', 'Power'] },
  { title: 'Build', icon: <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8l-9-5-9 5v8l9 5 9-5z"/><path d="M3.3 7 12 12l8.7-5M12 22V12"/></svg>, keys: ['Mounting', 'Colour', 'Dimensions', 'Compliance', 'Manufacturer'] },
]

function ExplodedView() {
  const [open, setOpen] = useState(false)
  const [auto, setAuto] = useState(true)
  const ref = React.useRef(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    let t
    const io = new IntersectionObserver(([e]) => {
      clearInterval(t)
      if (e.isIntersecting && auto && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setOpen(true); t = setInterval(() => setOpen(o => !o), 3800)
      }
    }, { threshold: 0.4 })
    io.observe(el)
    return () => { io.disconnect(); clearInterval(t) }
  }, [auto])
  const gap = 70
  const layerStyle = z => ({ position: 'absolute', inset: 0, transform: `translateZ(${open ? z * gap : z * 2}px)`, transition: 'transform 1.2s cubic-bezier(.2,.8,.2,1)' })
  return (
    <section style={{ background: '#fff', padding: '72px 0', borderBottom: '1px solid #e2e8f0', overflow: 'hidden' }}>
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: 32, alignItems: 'center' }}>
          <div>
            <span className="tag reveal">Inside the panel</span>
            <h2 className="h2 reveal" style={{ marginBottom: 20 }}>Four layers, <span style={{ ...GRAD, fontWeight: 900 }}>22 mm deep</span></h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {LAYERS.map((l, n) => (
                <div key={l.key} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: '10px 12px', borderRadius: 10, background: '#f8fafc', border: '1px solid #e2e8f0' }}>
                  <span style={{ flex: 'none', width: 22, height: 22, borderRadius: 6, background: l.key === 'ring' ? '#00c07a' : '#0f172a', color: '#fff', fontSize: 12, fontWeight: 800, display: 'grid', placeItems: 'center' }}>{n + 1}</span>
                  <span><span style={{ display: 'block', fontSize: 14, fontWeight: 700, color: '#0f172a' }}>{l.label}</span><span style={{ fontSize: 12, color: '#64748b' }}>{l.sub}</span></span>
                </div>
              ))}
            </div>
            <button type="button" className="btn btn-outline" onClick={() => { setAuto(false); setOpen(o => !o) }} style={{ marginTop: 18 }}>{open ? 'Assemble' : 'Take it apart'}</button>
          </div>
          <div ref={ref} style={{ gridColumn: 'span 2', position: 'relative', aspectRatio: '1311/871', maxWidth: '100%', perspective: 2200 }} aria-label="Exploded view of SpacioHub One" role="img">
            <div style={{ position: 'absolute', inset: '6% 10%', transformStyle: 'preserve-3d', transform: open ? 'rotateX(55deg) rotateZ(-32deg) scale(.82)' : 'rotateX(0) rotateZ(0) scale(1)', transition: 'transform 1.2s cubic-bezier(.2,.8,.2,1)' }}>
              <img src={E + 'back.webp'} alt="" style={{ ...layerStyle(0), width: '100%', height: '100%', filter: 'drop-shadow(0 30px 30px rgba(15,23,42,.25))' }} />
              <img src={E + 'frame.webp'} alt="" style={{ ...layerStyle(1), width: '100%', height: '100%' }} />
              <div style={{ ...layerStyle(2), background: '#00c07a', WebkitMaskImage: `url(${E}ring.png)`, maskImage: `url(${E}ring.png)`, WebkitMaskSize: '100% 100%', maskSize: '100% 100%', filter: 'drop-shadow(0 0 12px rgba(0,192,122,.8))' }} />
              <img src={E + 'screen.webp'} alt="" style={{ ...layerStyle(3), width: '100%', height: '100%' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function QuoteForm() {
  const [f, setF] = useState({ name: '', company: '', email: '', phone: '', country: '', qty: '', message: '' })
  const [state, setState] = useState('idle')
  const set = (k, v) => setF(p => ({ ...p, [k]: v }))
  const submit = async e => {
    e.preventDefault()
    setState('sending')
    const d = new FormData()
    d.append('xnQsjsdp', ZOHO_FORM_ID); d.append('xmIwtLD', ZOHO_OWNER); d.append('actionType', 'TGVhZHM=')
    d.append('Last Name', f.name); d.append('Email', f.email); d.append('Phone', f.phone); d.append('Company', f.company)
    d.append('Description', `Hardware quote: SpacioHub One (SPH-ONE-10)\nPanels: ${f.qty || 'n/a'}\nCountry: ${f.country || 'n/a'}\n\n${f.message}`)
    d.append('aG9uZXlwb3Q', '')
    try { await fetch(ZOHO_ENDPOINT, { method: 'POST', body: d, mode: 'no-cors' }); setState('sent') }
    catch { setState('error') }
  }
  if (state === 'sent') return (
    <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: 14, padding: 32, textAlign: 'center' }}>
      <h3 style={{ fontSize: 20, fontWeight: 800, color: '#0f172a', marginBottom: 8 }}>Request received</h3>
      <p className="body">We'll send pricing for SpacioHub One within one working day.</p>
    </div>
  )
  return (
    <form onSubmit={submit} className="card" style={{ padding: 32 }}>
      <div className="grid grid-cols-1 md:grid-cols-2" style={{ columnGap: 14 }}>
        <div className="form-group"><label htmlFor="q-name">FULL NAME *</label><input id="q-name" required value={f.name} onChange={e => set('name', e.target.value)} placeholder="Alex Johnson" /></div>
        <div className="form-group"><label htmlFor="q-company">COMPANY *</label><input id="q-company" required value={f.company} onChange={e => set('company', e.target.value)} placeholder="Acme Corp" /></div>
        <div className="form-group"><label htmlFor="q-email">EMAIL *</label><input id="q-email" type="email" required value={f.email} onChange={e => set('email', e.target.value)} placeholder="alex@company.com" /></div>
        <div className="form-group"><label htmlFor="q-phone">PHONE</label><input id="q-phone" type="tel" value={f.phone} onChange={e => set('phone', e.target.value)} placeholder="+971 50 000 0000" /></div>
        <div className="form-group"><label htmlFor="q-country">COUNTRY *</label>
          <select id="q-country" required value={f.country} onChange={e => set('country', e.target.value)}>
            <option value="" disabled>Select country</option>
            {['United Arab Emirates','Saudi Arabia','Qatar','Kuwait','Bahrain','Oman','Nigeria','Kenya','Egypt','South Africa','Other'].map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="form-group"><label htmlFor="q-qty">NUMBER OF PANELS</label><input id="q-qty" type="number" min="1" value={f.qty} onChange={e => set('qty', e.target.value)} placeholder="10" /></div>
      </div>
      <div className="form-group"><label htmlFor="q-msg">ABOUT YOUR ROOMS</label><textarea id="q-msg" rows={4} value={f.message} onChange={e => set('message', e.target.value)} placeholder="e.g. 12 meeting rooms over two floors, PoE switches already installed" /></div>
      {state === 'error' && <p style={{ color: '#dc2626', fontSize: 13, marginBottom: 12 }}>Something went wrong. Email us at contact@spaciohub.com.</p>}
      <button type="submit" className="btn btn-primary btn-lg" disabled={state === 'sending'} style={{ width: '100%', justifyContent: 'center' }}>
        {state === 'sending' ? 'Sending…' : 'Request a quote'} <Arrow />
      </button>
    </form>
  )
}

export default function SpacioHubOne() {
  const [active, setActive] = useState(0)
  const g = GALLERY[active]

  return (
    <>
      <SEO
        title="SpacioHub One — 10.95in PoE Meeting Room Door Display"
        description="SpacioHub One (SPH-ONE-10): 10.95-inch 1920×1200 meeting room panel with LED status bar, NFC & RFID, camera, PoE and Android 14. Built for SpacioHub. Request a quote for UAE, GCC and Africa."
        path="/hardware/spaciohub-one"
      />
      <main style={{ paddingTop: 64, fontFamily: 'Inter,sans-serif' }}>

        {/* ── Hero: copy + key specs | 3D clip ───────────────── */}
        <section style={{ position: 'relative', overflow: 'hidden', background: 'linear-gradient(170deg,#f0fdf8 0%,#fff 55%,#f8fafc 100%)', padding: '72px 0 64px', borderBottom: '1px solid #e2e8f0' }}>
          <video autoPlay muted loop playsInline poster={A + 'hero-bg-poster.jpg'} aria-hidden="true"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}>
            <source src={A + 'hero-bg.mp4'} type="video/mp4" />
          </video>
          <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg,rgba(255,255,255,.94) 0%,rgba(255,255,255,.86) 45%,rgba(255,255,255,.55) 100%)' }} />
          <div className="container" style={{ position: 'relative' }}>
            <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: 48, alignItems: 'center' }}>
              <div>
                <span className="tag animate-fade-up">Hardware · SPH-ONE-10</span>
                <h1 className="h1 animate-fade-up delay-1" style={{ marginBottom: 16 }}>SpacioHub <span style={{ ...GRAD, fontWeight: 900 }}>One</span></h1>
                <p className="lead animate-fade-up delay-2" style={{ marginBottom: 28, maxWidth: 500 }}>
                  The 10.95" door display built for SpacioHub. Live room schedules, an LED status bar you can read from down the hall, NFC check-in, and power over a single network cable.
                </p>
                <div className="animate-fade-up delay-3" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <a href="#quote" className="btn btn-primary btn-lg" style={{ boxShadow: '0 8px 28px rgba(0,192,122,0.3)' }}>Request a quote <Arrow /></a>
                  <a href="/spaciohub-pad/" className="btn btn-outline btn-lg">Explore it in 3D</a>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 animate-fade-up delay-4" style={{ gap: 12, marginTop: 32 }}>
                  {[['10.95"', '1920 × 1200', '#00c07a'], ['RK3576S', 'Android 14', '#3b82f6'], ['4+64 GB', 'RAM + storage', '#8b5cf6'], ['PoE', '48 V · one cable', '#f59e0b']].map(([v, l, c]) => (
                    <div key={l} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '12px 14px' }}>
                      <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: -0.6, color: c }}>{v}</div>
                      <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>{l}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="animate-fade-up delay-2" style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', inset: '14% 12%', background: '#ef4444', filter: 'blur(90px)', opacity: 0.22, borderRadius: '50%' }} />
                <img src={R + 'angle-left-in-use.webp'} alt="SpacioHub One showing a meeting in progress, red light bar lit" width="1600" height="1200" style={{ position: 'relative', width: '100%', height: 'auto', display: 'block', filter: 'drop-shadow(0 30px 40px rgba(15,23,42,.25))' }} />
              </div>
            </div>
          </div>
        </section>

        {/* ── LED states: list | glass-door shot ─────────────── */}
        <StatusShowcase />

        <ExplodedView />

        {/* ── Interactive 3D on glass ─────────────────────────── */}
        <PanelViewer3D />

        {/* ── Three features side by side ────────────────────── */}
        <style>{FX_CSS}</style>
        <section style={{ padding: '72px 0', background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: 36 }}>
              <span className="tag reveal">Built for the door</span>
              <h2 className="h2 reveal">Everything a <span style={{ ...GRAD, fontWeight: 900 }}>room panel needs</span></h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: 20 }}>
              {FEATURES.map(ft => (
                <div key={ft.tag} className="card reveal sh1-card" style={{ padding: 0, overflow: 'hidden' }}>
                  <div style={{ height: 150, background: 'linear-gradient(160deg,#f0fdf8,#eef2f7)', borderBottom: '1px solid #e2e8f0' }}>{React.createElement(FX[ft.tag])}</div>
                  <div style={{ padding: 24 }}>
                    <span className="tag" style={{ marginBottom: 8 }}>{ft.tag}</span>
                    <h3 style={{ fontSize: 20, fontWeight: 800, letterSpacing: -0.5, color: '#0f172a', marginBottom: 8 }}>{ft.title}</h3>
                    <p className="body" style={{ fontSize: 14, marginBottom: 14 }}>{ft.text}</p>
                    <div className="check-list">
                      {ft.points.map(p => <div key={p} className="check-item"><span className="check-ic"><svg viewBox="0 0 12 12" fill="none"><path d="M2.5 6l2.5 2.5 4.5-5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></span><span className="check-text">{p}</span></div>)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Gallery | Specifications ───────────────────────── */}
        <section id="specs" style={{ padding: '72px 0', background: '#fff', borderBottom: '1px solid #e2e8f0', scrollMarginTop: 64 }}>
          <div className="container">
            <div style={{ marginBottom: 32 }}>
              <span className="tag reveal">Specifications</span>
              <h2 className="h2 reveal">Every angle, <span style={{ ...GRAD, fontWeight: 900 }}>every spec</span></h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: 40, alignItems: 'start' }}>
              <div style={{ minWidth: 0 }}>
                <div style={{ background: '#eff1f7', border: '1px solid #e2e8f0', borderRadius: 16, aspectRatio: '4/3', maxWidth: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                  <img key={g.src} src={g.src} alt={g.alt} className="animate-fade-in" style={{ width: g.fit === 'cover' ? '100%' : 'auto', height: g.fit === 'cover' ? '100%' : 'auto', maxWidth: '92%', maxHeight: '92%', objectFit: g.fit, ...(g.fit === 'cover' ? { maxWidth: '100%', maxHeight: '100%' } : {}) }} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: "repeat(auto-fill,minmax(64px,1fr))", gap: 8, marginTop: 10 }}>
                  {GALLERY.map((img, i) => (
                    <button key={img.src} onClick={() => setActive(i)} aria-label={img.alt} aria-pressed={i === active}
                      style={{ aspectRatio: '1', padding: 4, borderRadius: 10, cursor: 'pointer', background: '#eff1f7', border: i === active ? '2px solid #00c07a' : '1px solid #e2e8f0' }}>
                      <img src={img.src} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: 6 }} />
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ minWidth: 0 }}>
                <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: 12 }}>
                  {SPEC_GROUPS.map(gp => (
                    <div key={gp.title} className="reveal" style={{ border: '1px solid #e2e8f0', borderRadius: 14, overflow: 'hidden', background: '#fff' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', background: 'linear-gradient(135deg,#ecfdf5,#eff6ff)', color: '#0F799B', fontSize: 12, fontWeight: 800, letterSpacing: '.08em', textTransform: 'uppercase' }}>{gp.icon}{gp.title}</div>
                      {SPECS.filter(([k]) => gp.keys.includes(k)).map(([k, v]) => (
                        <div key={k} className="sh1-spec" style={{ padding: '9px 14px', borderTop: '1px solid #f1f5f9', background: '#fff' }}>
                          <div style={{ fontSize: 11, fontWeight: 600, color: '#94a3b8' }}>{k}</div>
                          <div style={{ fontSize: 14, fontWeight: 600, color: '#0f172a' }}>{v}</div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', marginTop: 12, border: '1px solid #e2e8f0', borderRadius: 12, overflow: 'hidden' }}>
                  {PORTS.map(([p, d]) => (
                    <div key={p} style={{ padding: '10px 4px', textAlign: 'center', borderLeft: '1px solid #f1f5f9' }}>
                      <div style={{ fontSize: 12, fontWeight: 700, color: '#0f172a' }}>{p}</div>
                      <div style={{ fontSize: 10, color: '#94a3b8' }}>{d || 'Port'}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Quote CTA: copy + panel | form ─────────────────── */}
        <section id="quote" style={{ position: 'relative', overflow: 'hidden', padding: '80px 0', background: 'linear-gradient(150deg,#06121f 0%,#0b2a3a 55%,#063a33 100%)', scrollMarginTop: 64 }}>
          <div aria-hidden="true" style={{ position: 'absolute', width: 520, height: 520, left: -120, bottom: -220, background: '#00c07a', filter: 'blur(140px)', opacity: 0.25, borderRadius: '50%' }} />
          <div aria-hidden="true" style={{ position: 'absolute', width: 420, height: 420, right: -100, top: -160, background: '#0F799B', filter: 'blur(140px)', opacity: 0.3, borderRadius: '50%' }} />
          <div className="container" style={{ position: 'relative' }}>
            <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: 48, alignItems: 'center' }}>
              <div>
                <span className="tag reveal" style={{ color: '#3ee0a2' }}>Request a quote</span>
                <h2 className="h2 reveal" style={{ color: '#fff', marginBottom: 14 }}>Kit out every <span style={{ ...GRAD, fontWeight: 900 }}>meeting room</span></h2>
                <p className="reveal" style={{ fontSize: 17, lineHeight: 1.7, color: 'rgba(255,255,255,0.72)', marginBottom: 22 }}>Tell us how many rooms you have and where. We'll send panel pricing, a SpacioHub plan and installation options for the UAE, GCC and Africa.</p>
                <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {['Panel pricing and a SpacioHub plan in one quote', 'Works with your existing PoE switches', 'Runs the SpacioHub door display out of the box'].map(p => (
                    <div key={p} className="check-item"><span className="check-ic"><svg viewBox="0 0 12 12" fill="none"><path d="M2.5 6l2.5 2.5 4.5-5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></span><span className="check-text" style={{ color: 'rgba(255,255,255,0.85)' }}>{p}</span></div>
                  ))}
                </div>
                <div className="reveal" style={{ position: 'relative', marginTop: 28, maxWidth: 460 }}>
                  <div aria-hidden="true" style={{ position: 'absolute', inset: '15% 10%', background: '#00c07a', filter: 'blur(60px)', opacity: 0.35, borderRadius: '50%' }} />
                  <img src={R + 'angle-left-free.webp'} alt="SpacioHub One showing a free room with its green light bar" loading="lazy" width="1600" height="1200" style={{ position: 'relative', width: '100%', height: 'auto', display: 'block', filter: 'drop-shadow(0 30px 40px rgba(0,0,0,.45))' }} />
                </div>
                <p className="reveal" style={{ marginTop: 18, fontSize: 14, color: 'rgba(255,255,255,0.6)' }}>Already have tablets? The same display runs on any iPad or Android tablet. <Link to="/platform/door-display" style={{ color: '#3ee0a2', fontWeight: 600, textDecoration: 'none' }}>See Door Display →</Link></p>
              </div>
              <div className="reveal" style={{ boxShadow: '0 40px 80px -30px rgba(0,0,0,.6)', borderRadius: 16 }}><QuoteForm /></div>
            </div>
          </div>
        </section>

      </main>
    </>
  )
}
