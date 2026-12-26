import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../../components/SEO'

// Hardware product page — SpacioHub Tap (SPH-TAP-11), the meeting-table tablet.
// Specs: the SPH-TAP-11 specification of 12 Dec 2026. Keep "Option" on anything that costs extra.
// No certificates are listed until the Tap's own paperwork is in hand (SPA-462).
// The screens are the real /Tap screen of the SpacioHub app with made-up names and meetings.

const A = '/hardware/spaciohub-tap/'
const GRAD = { background: 'linear-gradient(135deg,#00c07a,#0F799B)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }
const Arrow = () => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
const Tick = () => <span className="check-ic"><svg viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.5 6l2.5 2.5 4.5-5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
const Ic = ({ children, size = 22 }) => <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>

// ── The screen in each state ─────────────────────────────────
const STATES = [
  { key: 'busy',    label: 'Meeting in progress', color: '#818cf8', desc: 'The time left, who booked it and what comes next. Add 15 or 30 minutes, or end early.' },
  { key: 'service', label: 'Ask for something',   color: '#00c07a', desc: 'Order coffee, report a fault or ask for supplies without leaving the room.' },
  { key: 'soon',    label: 'Starts soon',         color: '#f59e0b', desc: 'The card turns amber and counts down to the next meeting.' },
  { key: 'free',    label: 'Free',                color: '#06b6d4', desc: 'Sit down and book the room for 30 minutes or an hour with your email.' },
  { key: 'vip',     label: 'VIP meeting',         color: '#ef4444', desc: 'VIP and do-not-disturb meetings can’t be ended from the table.' },
  { key: 'arabic',  label: 'Arabic',              color: '#3b82f6', desc: 'One tap switches the screen between English and Arabic, right to left.' },
]

function ScreenShowcase() {
  const [i, setI] = useState(0)
  const [auto, setAuto] = useState(true)
  useEffect(() => {
    if (!auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI(n => (n + 1) % STATES.length), 4000)
    return () => clearInterval(t)
  }, [auto])
  const st = STATES[i]
  return (
    <section id="screen" style={{ background: '#0b1220', padding: '72px 0', overflow: 'hidden', scrollMarginTop: 64 }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <span className="tag reveal" style={{ color: '#3ee0a2' }}>On the screen</span>
          <h2 className="h2 reveal" style={{ color: '#fff' }}>The meeting, <span style={{ ...GRAD, fontWeight: 900 }}>at arm’s reach</span></h2>
          <p className="reveal" style={{ fontSize: 17, lineHeight: 1.7, color: 'rgba(255,255,255,0.7)', maxWidth: 580, margin: '12px auto 0' }}>Tap shows the room’s live SpacioHub schedule and gives the people at the table the few buttons they need.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: 32, alignItems: 'center' }}>
          <div role="group" aria-label="Choose a screen" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {STATES.map((s, n) => (
              <button key={s.key} type="button" aria-pressed={n === i} onClick={() => { setI(n); setAuto(false) }}
                style={{ display: 'flex', gap: 14, alignItems: 'flex-start', textAlign: 'left', padding: '14px 16px', borderRadius: 12, cursor: 'pointer', fontFamily: 'inherit',
                  background: n === i ? 'rgba(255,255,255,0.06)' : 'transparent', border: `1px solid ${n === i ? s.color + '66' : 'transparent'}`, transition: 'all .3s' }}>
                <span style={{ width: 12, height: 12, borderRadius: '50%', background: s.color, boxShadow: n === i ? `0 0 14px ${s.color}` : 'none', marginTop: 5, flex: 'none' }} />
                <span>
                  <span style={{ display: 'block', fontSize: 15, fontWeight: 700, color: n === i ? '#fff' : 'rgba(255,255,255,0.7)' }}>{s.label}</span>
                  {n === i && <span style={{ display: 'block', fontSize: 14, lineHeight: 1.55, color: 'rgba(255,255,255,0.7)', marginTop: 2 }}>{s.desc}</span>}
                </span>
              </button>
            ))}
          </div>
          <div className="md:col-span-2" style={{ position: 'relative', minWidth: 0 }}>
            <div aria-hidden="true" style={{ position: 'absolute', inset: '8% 6%', background: st.color, filter: 'blur(80px)', opacity: 0.3, borderRadius: '50%', transition: 'background .5s' }} />
            <div style={{ position: 'relative', aspectRatio: '1440/916' }}>
              {STATES.map((s, n) => (
                <img key={s.key} src={A + 'screens/' + s.key + '.webp'} alt={`SpacioHub Tap from the front, screen: ${s.label}`} aria-hidden={n !== i} loading="lazy" width="1440" height="916"
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', opacity: n === i ? 1 : 0, transition: 'opacity .6s' }} />
              ))}
            </div>
            <p style={{ position: 'relative', textAlign: 'center', fontSize: 13, color: 'rgba(255,255,255,0.65)', marginTop: 14 }}>Note: the camera above the screen is optional.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

const STEPS = [
  { img: 'who',      title: 'Say who is asking', text: 'Pick your name from the people in the meeting.' },
  { img: 'type',     title: 'Choose the type', text: 'Catering, a fault, or admin and supplies.' },
  { img: 'catering', title: 'Pick what you need', text: 'Your own menu, set up in SpacioHub.' },
  { img: 'done',     title: 'Follow its status', text: 'A ticket number and live updates, from received to done.' },
]

const BODY = [
  { img: 'side', alt: 'SpacioHub Tap from the side, showing the slim screen leaning back on its built-in stand', title: 'Stands on its own', text: 'The stand is part of the body, so there is no bracket to fit. The screen leans back so it is easy to read and tap from a chair.' },
  { img: 'underside', alt: 'Underside of SpacioHub Tap with its two non-slip pads shown in green', title: 'Stays where you put it', text: 'Non-slip pads grip the table, or fix it down with a mounting plate. The pads are shown in green here.' },
]

const FEATURES = [
  { title: 'Touch for everyone', text: 'The glass follows ten fingers at once, so several people can tap and scroll. No pen needed.',
    icon: <><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11"/><path d="M12 10.5a1.5 1.5 0 0 1 3 0V12a1.5 1.5 0 0 1 3 0v3a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-2.7L4 15a1.5 1.5 0 0 1 2.5-1.7L9 16"/></> },
  { title: 'Camera is optional', text: 'Order Tap with or without the 5 MP camera. Sensitive meeting rooms can go without one.',
    icon: <><path d="M4 7h3l1.5-2h7L17 7h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/></> },
  { title: 'No clashes', text: 'Extending checks the next booking first, so one meeting never runs over another.',
    icon: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M9 15.5l2 2 4-4"/></> },
  { title: 'Your room, your look', text: 'Use a photo of the room or your own pictures as the background.',
    icon: <><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m4 18 5-4 3 2 4-5 4 5"/></> },
  { title: 'Quiet after hours', text: 'Outside working hours the screen can show a quiet card or go dark.',
    icon: <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/> },
  { title: 'Works with the door', text: 'Extend a meeting at the table and a SpacioHub door display shows the new end time too.',
    icon: <><rect x="4" y="3" width="11" height="18" rx="1.5"/><path d="M12 12h.01M19 8v8"/></> },
]

const SPEC_GROUPS = [
  { title: 'Display', icon: <><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></>, rows: [
    ['Screen', '10.95" LCD, fully laminated'], ['Resolution', '1920 × 1200 (16:10)'], ['Touch', '10-point multi-touch'], ['Brightness', '280 nits, adjustable'], ['Contrast', '1500:1'], ['Refresh rate', '60 Hz'],
  ] },
  { title: 'Performance', icon: <><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></>, rows: [
    ['Processor', 'Rockchip RK3576S, 8-core'], ['Memory / storage', '4 GB RAM / 64 GB'], ['Operating system', 'Android 14'], ['Card slot', 'TF card, up to 128 GB'], ['Speakers', 'Two, 2 W each'], ['Microphones', 'Four, with echo cancellation'],
  ] },
  { title: 'Connectivity', icon: <path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01"/>, rows: [
    ['Wi-Fi', 'Wi-Fi 6'], ['Bluetooth', '5.4'], ['Ethernet', 'Gigabit RJ45'], ['Power over Ethernet', 'IEEE 802.3at (option)'], ['NFC and RFID', 'Badge reader (option)'], ['Power', '12 V / 1.5 A adapter'],
  ] },
  { title: 'Build', icon: <><path d="M21 16V8l-9-5-9 5v8l9 5 9-5z"/><path d="M3.3 7 12 12l8.7-5M12 22V12"/></>, rows: [
    ['Size', '259 × 163 × 112 mm'], ['Weight', '0.62 kg'], ['Material', 'ABS and PC, black'], ['Mounting', 'Built-in stand or fixed plate'], ['Camera', '5 MP (option)'], ['Operating temperature', '0 to 40 °C'],
  ] },
]
// Left to right, as printed on the back edge.
const PORTS = [['DC', '12 V power in'], ['Serial', 'Serial USB'], ['USB', 'USB-A'], ['Audio', '3.5 mm headphones'], ['Type-C', 'USB-C, OTG only'], ['Card', 'TF, up to 128 GB'], ['LAN', 'Gigabit RJ45'], ['Lock', 'Security lock slot']]
const OPTIONS = [
  ['Power over Ethernet', 'One network cable for power and data (IEEE 802.3at).'],
  ['NFC and RFID reader', 'For staff badges: NFC (ISO 14443, ISO 15693, MIFARE, FeliCa) and 125 kHz RFID.'],
  ['5 MP camera', 'Leave it out for rooms where cameras aren’t welcome.'],
  ['USB 3.0', 'A faster USB host port.'],
]

// Drawings from the datasheet's tap-in-the-box.svg, one per item so the labels stay readable on phones.
const IN_THE_BOX = [
  { label: '1 × SpacioHub Tap', box: '82 4 150 124', art: <><path d="M104 92 L112 30 Q113 26 117 26 L190 22 Q194 22 194 26 L186 84 Q185 88 181 88 L108 96 Q104 96 104 92Z"/><path d="M113 86 L120 34 L185 30 L178 82Z"/><path d="M176 88 L203 82 Q212 80 211 89 L210 94 Q209 99 203 100 L172 103"/></> },
  { label: '1 × Power adapter', box: '388 4 150 124', art: <><rect x="428" y="22" width="36" height="46" rx="7"/><path d="M428 34 L416 34 M428 50 L416 50"/><path d="M446 68 C446 100 396 82 396 104 C396 126 488 116 508 100"/><rect x="506" y="88" width="24" height="12" rx="3" transform="rotate(-20 506 94)"/></> },
  { label: '1 × User manual', box: '675 4 150 124', art: <><rect x="716" y="14" width="68" height="94" rx="2"/><path d="M730 28 L770 28 M736 34 L764 34"/><path d="M728 60 L732 48 L766 46 L770 58 Z"/><path d="M744 96 L756 96"/></> },
]

export default function SpacioHubTap() {
  return (
    <>
      <SEO
        title="SpacioHub Tap — 10.95in Meeting Room Table Tablet"
        description="SpacioHub Tap (SPH-TAP-11): a 10.95-inch tablet for the meeting table. See the time left, extend or end the meeting, and order coffee or IT help. English and Arabic. Request a quote for UAE, GCC and Africa."
        path="/hardware/spaciohub-tap"
        image="https://www.spaciohub.com/hardware/spaciohub-tap/logo-on-table.webp"
      />
      <main style={{ paddingTop: 64, fontFamily: 'Inter,sans-serif' }}>

        {/* ── Hero ───────────────────────────────────────────── */}
        <section style={{ position: 'relative', overflow: 'hidden', background: 'linear-gradient(170deg,#f0fdf8 0%,#fff 55%,#f8fafc 100%)', padding: '72px 0 64px', borderBottom: '1px solid #e2e8f0' }}>
          <div className="container" style={{ position: 'relative' }}>
            <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: 48, alignItems: 'center' }}>
              <div style={{ minWidth: 0 }}>
                <span className="tag animate-fade-up">Hardware · SPH-TAP-11</span>
                <h1 className="h1 animate-fade-up delay-1" style={{ marginBottom: 16 }}>SpacioHub <span style={{ ...GRAD, fontWeight: 900 }}>Tap</span></h1>
                <p className="lead animate-fade-up delay-2" style={{ marginBottom: 28, maxWidth: 500 }}>
                  The 10.95" tablet for the meeting table. See the time left, add 15 minutes, end early, or ask for coffee or IT help without leaving your seat.
                </p>
                <div className="animate-fade-up delay-3" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  <a href="#quote" className="btn btn-primary btn-lg" style={{ boxShadow: '0 8px 28px rgba(0,192,122,0.3)' }}>Request a quote <Arrow /></a>
                  <a href="#screen" className="btn btn-outline btn-lg">See the screens</a>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 animate-fade-up delay-4" style={{ gap: 12, marginTop: 32 }}>
                  {[['10.95"', '1920 × 1200', '#047857'], ['Wi-Fi 6', 'and Gigabit LAN', '#2563eb'], ['5 MP', 'camera, optional', '#7c3aed'], ['EN + AR', 'on the screen', '#b45309']].map(([v, l, c]) => (
                    <div key={l} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: '12px 14px' }}>
                      <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: -0.4, whiteSpace: 'nowrap', color: c }}>{v}</div>
                      <div style={{ fontSize: 13, color: '#64748b', marginTop: 2 }}>{l}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="animate-fade-up delay-2" style={{ position: 'relative', minWidth: 0 }}>
                <div aria-hidden="true" style={{ position: 'absolute', inset: '14% 12%', background: '#00c07a', filter: 'blur(90px)', opacity: 0.22, borderRadius: '50%' }} />
                <img src={A + 'front.webp'} alt="SpacioHub Tap meeting-table tablet with the SpacioHub logo on its screen" width="1400" height="1100" style={{ position: 'relative', width: '100%', height: 'auto', display: 'block', filter: 'drop-shadow(0 30px 40px rgba(15,23,42,.25))' }} />
              </div>
            </div>
          </div>
        </section>

        <ScreenShowcase />

        {/* ── Service requests ───────────────────────────────── */}
        <section style={{ background: '#fff', padding: '80px 0', borderBottom: '1px solid #e2e8f0' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: 40 }}>
              <span className="tag reveal">Request Service</span>
              <h2 className="h2 reveal">Coffee for eight, <span style={{ ...GRAD, fontWeight: 900 }}>without a phone call</span></h2>
              <p className="lead reveal" style={{ maxWidth: 560, margin: '12px auto 0' }}>Requests go straight to your service team in SpacioHub, and the table sees when someone is on it.</p>
            </div>
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" style={{ gap: 20, listStyle: 'none', margin: 0, padding: 0 }}>
              {STEPS.map((s, n) => (
                <li key={s.img} className="reveal" style={{ border: '1px solid #e2e8f0', borderRadius: 18, overflow: 'hidden', background: '#f8fafc' }}>
                  <img src={A + 'service/' + s.img + '.webp'} alt={`Tap screen: ${s.title}`} loading="lazy" width="720" height="1200" style={{ width: '100%', aspectRatio: '720/830', objectFit: 'cover', objectPosition: 'top', display: 'block' }} />
                  <div style={{ padding: '20px 20px 22px' }}>
                    <h3 style={{ fontSize: 17, fontWeight: 800, color: '#0f172a', marginBottom: 6 }}>{n + 1}. {s.title}</h3>
                    <p style={{ fontSize: 15, lineHeight: 1.6, color: '#475569' }}>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Features ───────────────────────────────────────── */}
        <section style={{ padding: '80px 0', background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
          <div className="container">
            <div style={{ textAlign: 'center', marginBottom: 40 }}>
              <span className="tag reveal">Built for the table</span>
              <h2 className="h2 reveal">Made to sit <span style={{ ...GRAD, fontWeight: 900 }}>where the meeting is</span></h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: 20, marginBottom: 20 }}>
              {BODY.map(b => (
                <div key={b.img} className="card reveal" style={{ padding: 0, overflow: 'hidden' }}>
                  <img src={A + b.img + '.webp'} alt={b.alt} loading="lazy" width="1200" height="800" style={{ width: '100%', height: 'auto', display: 'block' }} />
                  <div style={{ padding: '22px 26px 26px' }}>
                    <h3 style={{ fontSize: 20, fontWeight: 800, color: '#0f172a', marginBottom: 8 }}>{b.title}</h3>
                    <p style={{ fontSize: 15, lineHeight: 1.65, color: '#475569' }}>{b.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" style={{ gap: 20 }}>
              {FEATURES.map(f => (
                <div key={f.title} className="card reveal" style={{ padding: 26 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, display: 'grid', placeItems: 'center', background: '#ecfdf5', color: '#0F799B', marginBottom: 16 }}><Ic>{f.icon}</Ic></div>
                  <h3 style={{ fontSize: 18, fontWeight: 800, color: '#0f172a', marginBottom: 8 }}>{f.title}</h3>
                  <p style={{ fontSize: 15, lineHeight: 1.65, color: '#475569' }}>{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Back view and ports ────────────────────────────── */}
        <section style={{ padding: '80px 0', background: '#f0f1f5', borderBottom: '1px solid #e2e8f0' }}>
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: 48, alignItems: 'center' }}>
              <img src={A + 'rear.webp'} alt="Back of SpacioHub Tap, with the SpacioHub name on the case, ports along the back edge and a speaker at each end" loading="lazy" width="1200" height="800" style={{ width: '100%', height: 'auto', display: 'block' }} />
              <div style={{ minWidth: 0 }}>
                <span className="tag reveal">Round the back</span>
                <h2 className="h2 reveal" style={{ marginBottom: 12 }}>Cables stay <span style={{ ...GRAD, fontWeight: 900 }}>out of the way</span></h2>
                <p className="reveal" style={{ fontSize: 17, lineHeight: 1.7, color: '#475569', marginBottom: 24 }}>Every port sits on the back edge, behind the screen. There is a speaker at each end and a slot for a security lock.</p>
                <dl className="grid grid-cols-2 reveal" style={{ gap: 10, margin: 0 }}>
                  {PORTS.map(([p, d]) => (
                    <div key={p} style={{ padding: '10px 14px', background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10 }}>
                      <dt style={{ fontSize: 15, fontWeight: 700, color: '#0f172a' }}>{p}</dt>
                      <dd style={{ fontSize: 13, color: '#64748b', margin: 0 }}>{d}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* ── View from above | Specifications ───────────────────────── */}
        <section id="specs" style={{ padding: '80px 0', background: '#fff', borderBottom: '1px solid #e2e8f0', scrollMarginTop: 64 }}>
          <div className="container">
            <div style={{ marginBottom: 32 }}>
              <span className="tag reveal">Specifications</span>
              <h2 className="h2 reveal">What’s <span style={{ ...GRAD, fontWeight: 900 }}>inside</span></h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: 40, alignItems: 'start' }}>
              <div style={{ minWidth: 0 }}>
                <figure style={{ margin: 0 }}>
                  <div style={{ background: '#f0f1f5', border: '1px solid #e2e8f0', borderRadius: 16, padding: '36px 20px' }}>
                    <img src={A + 'top.webp'} alt="SpacioHub Tap from above, showing the SpacioHub name and the power button on the stand" loading="lazy" width="1200" height="431" style={{ width: '100%', height: 'auto', display: 'block' }} />
                  </div>
                  <figcaption style={{ fontSize: 14, color: '#64748b', marginTop: 10 }}>From above: the power button is on the stand.</figcaption>
                </figure>
                <h3 style={{ fontSize: 17, fontWeight: 800, color: '#0f172a', margin: '28px 0 10px' }}>Options you can add</h3>
                <div className="check-list">
                  {OPTIONS.map(([t, d]) => (
                    <div key={t} className="check-item"><Tick /><span className="check-text"><strong style={{ color: '#0f172a' }}>{t}.</strong> {d}</span></div>
                  ))}
                </div>
              </div>
              <div style={{ minWidth: 0 }}>
                <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: 12 }}>
                  {SPEC_GROUPS.map(gp => (
                    <div key={gp.title} className="reveal" style={{ border: '1px solid #e2e8f0', borderRadius: 14, overflow: 'hidden', background: '#fff' }}>
                      <h3 style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', background: 'linear-gradient(135deg,#ecfdf5,#eff6ff)', color: '#0F799B', fontSize: 14, fontWeight: 800, margin: 0 }}><Ic size={18}>{gp.icon}</Ic>{gp.title}</h3>
                      <dl style={{ margin: 0 }}>
                        {gp.rows.map(([k, v]) => (
                          <div key={k} style={{ padding: '9px 14px', borderTop: '1px solid #f1f5f9' }}>
                            <dt style={{ fontSize: 12, fontWeight: 600, color: '#64748b' }}>{k}</dt>
                            <dd style={{ fontSize: 14, fontWeight: 600, color: '#0f172a', margin: 0 }}>{v}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ))}
                </div>
                <p style={{ fontSize: 13, lineHeight: 1.6, color: '#64748b', marginTop: 14 }}>Product images are illustrative; the camera is an option. Specifications as of 12 December 2026 and may change.</p>
              </div>
            </div>

            <div className="reveal" style={{ marginTop: 40, border: '1px solid #e2e8f0', borderRadius: 16, background: '#f8fafc', padding: '26px 20px 28px' }}>
              <h3 style={{ fontSize: 17, fontWeight: 800, color: '#0f172a', textAlign: 'center', marginBottom: 18 }}>In the box</h3>
              <ul className="grid grid-cols-3" style={{ gap: 12, maxWidth: 720, margin: '0 auto', padding: 0, listStyle: 'none' }}>
                {IN_THE_BOX.map(b => (
                  <li key={b.label} style={{ textAlign: 'center', minWidth: 0 }}>
                    <svg viewBox={b.box} fill="none" stroke="#1c2a47" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true" style={{ width: '100%', maxWidth: 150, height: 'auto', display: 'block', margin: '0 auto 10px' }}>{b.art}</svg>
                    <span style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.35, color: '#14213d' }}>{b.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── Quote CTA ──────────────────────────────────────── */}
        <section id="quote" style={{ position: 'relative', overflow: 'hidden', padding: '80px 0', background: 'linear-gradient(150deg,#06121f 0%,#0b2a3a 55%,#063a33 100%)', scrollMarginTop: 64 }}>
          <div aria-hidden="true" style={{ position: 'absolute', width: 520, height: 520, left: -120, bottom: -220, background: '#00c07a', filter: 'blur(140px)', opacity: 0.25, borderRadius: '50%' }} />
          <div className="container" style={{ position: 'relative' }}>
            <div style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center' }}>
              <div>
                <span className="tag reveal" style={{ color: '#3ee0a2' }}>Request a quote</span>
                <h2 className="h2 reveal" style={{ color: '#fff', marginBottom: 14 }}>Put Tap on <span style={{ ...GRAD, fontWeight: 900 }}>your tables</span></h2>
                <p className="reveal" style={{ fontSize: 17, lineHeight: 1.7, color: 'rgba(255,255,255,0.75)', marginBottom: 26 }}>Tell us how many rooms you have and which options you need. We’ll reply with pricing and delivery details for the UAE, GCC and Africa.</p>
                <div className="reveal" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
                  <Link to="/contact" className="btn btn-primary btn-lg" style={{ boxShadow: '0 8px 28px rgba(0,192,122,0.35)', textDecoration: 'none' }}>Request a quote <Arrow /></Link>
                  <a href="/whatsapp" target="_blank" rel="noopener noreferrer" className="btn btn-lg" style={{ color: '#fff', border: '1.5px solid rgba(255,255,255,0.35)', background: 'rgba(255,255,255,0.06)', textDecoration: 'none' }}>Ask on WhatsApp</a>
                </div>
                <p className="reveal" style={{ marginTop: 22, fontSize: 15, lineHeight: 1.6, color: 'rgba(255,255,255,0.7)' }}>Need a screen for the door too? <Link to="/hardware/spaciohub-one" style={{ color: '#3ee0a2', fontWeight: 600, textDecoration: 'none' }}>See SpacioHub One →</Link></p>
              </div>
            </div>
          </div>
        </section>

      </main>
    </>
  )
}
