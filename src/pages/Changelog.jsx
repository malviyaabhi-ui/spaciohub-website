import React, { useEffect, useMemo, useState } from 'react'
import SEO from '../components/SEO'

const UPDATES = [
  { date: 'November 2026', version: 'v3.0', tag: 'Major', color: '#8b5cf6', bg: '#f5f3ff', items: ['SpacioHub app for iPhone and Android: book rooms, invite visitors and manage your workspace from your phone', 'Scan the code on a room door to check in, and take a visitor photo when you register them', 'Push reminders for meetings, booking changes and room orders', 'Unlock with Face ID, Touch ID or fingerprint', 'Mira, the AI assistant, built into the app and the web app', 'Delete your account yourself from the app or the web', 'SpacioHub One: our own 10.95" door panel with an RGB LED status bar, NFC & RFID, camera and PoE', 'Door display: new VIP Meeting, Do Not Disturb, Reserved and Under Maintenance statuses', 'Protected VIP meetings that only attendees can end', 'Emergency broadcast to every door display'] },
  { date: 'September 2026', version: 'v2.7', tag: 'Improved', color: '#3b82f6', bg: '#eff6ff', items: ['Account deletion page: bookings and visitor records are anonymised, not deleted'] },
  { date: 'May 2026', version: 'v2.6', tag: 'Improved', color: '#3b82f6', bg: '#eff6ff', items: ['Sign-in moved to auth.spaciohub.com'] },
  { date: 'April 2026', version: 'v2.5', tag: 'New', color: '#00c07a', bg: '#ecfdf5', items: ['Digital Signage: playlists, schedules and emergency alerts', 'Energy Dashboard', 'On-premises deployment option', 'Security page with the licensing model', 'Live demo tab in the Request Demo window', 'Help Centre moved to go.spaciohub.com/Help'] },
  { date: 'March 2026', version: 'v2.4', tag: 'New', color: '#00c07a', bg: '#ecfdf5', items: ['AI Room Booker — book rooms in plain language', 'Integrations page with falling logo hero animation', 'Plan Finder quiz on Pricing page', 'Mobile-responsive design across all pages'] },
  { date: 'February 2026', version: 'v2.3', tag: 'Improved', color: '#3b82f6', bg: '#eff6ff', items: ['Door Display page — full interactive tablet demo', 'Analytics page with weekly report mockup', 'Pricing table redesign with sticky header', 'SEO meta tags on all pages'] },
  { date: 'January 2026', version: 'v2.2', tag: 'New', color: '#00c07a', bg: '#ecfdf5', items: ['Visitor Management — interactive 3-screen kiosk demo', 'Use case pages — Corporate, Coworking, Hotels, Resellers', 'Nav mega menu with spotlight cards', 'Room calendar feeds for Google Calendar and Outlook'] },
  { date: 'December 2025', version: 'v2.1', tag: 'Fix', color: '#f59e0b', bg: '#fefce8', items: ['Improved no-show auto-release reliability', 'Fixed Zoom link generation on recurring bookings', 'Door display offline mode improvements', 'Performance improvements across dashboard'] },
  { date: 'November 2025', version: 'v2.0', tag: 'Major', color: '#8b5cf6', bg: '#f5f3ff', items: ['Full platform rewrite — faster and more reliable', 'New visual time grid for room booking', 'Door display PWA — works on any tablet', 'Utilisation analytics dashboard launched'] },
  { date: 'October 2025', version: 'v1.9', tag: 'New', color: '#00c07a', bg: '#ecfdf5', items: ['Visitor kiosk — self check-in with badge printing', 'Room service portal for facilities requests', 'Email OTP login — no passwords required', 'Booking confirmation emails with branded templates'] },
  { date: 'September 2025', version: 'v1.8', tag: 'Improved', color: '#3b82f6', bg: '#eff6ff', items: ['Door display now supports guest booking without login', 'Improved room search with floor and capacity filters', 'Admin panel — bulk room management', 'Faster dashboard load times'] },
  { date: 'August 2025', version: 'v1.7', tag: 'Fix', color: '#f59e0b', bg: '#fefce8', items: ['Fixed iCal feed sync on recurring bookings', 'Resolved badge printing alignment on A4 paper', 'Admin analytics CSV export now includes tags', 'Notification email delivery improvements'] },
  { date: 'July 2025', version: 'v1.6', tag: 'New', color: '#00c07a', bg: '#ecfdf5', items: ['Zoom integration — auto-generate meeting links on booking', 'Booking tags — categorise meetings by type', 'Floor plan upload in room settings', 'Kiosk mode — full-screen check-in experience'] },
  { date: 'June 2025', version: 'v1.5', tag: 'Improved', color: '#3b82f6', bg: '#eff6ff', items: ['Role-based permissions — Admin, Member, Guest', 'Visitor pre-registration by host', 'Booking approval workflows for controlled rooms', 'RBAC — Super Admin with multi-tenant support'] },
  { date: 'May 2025', version: 'v1.4', tag: 'New', color: '#00c07a', bg: '#ecfdf5', items: ['Analytics dashboard — room utilisation and no-show rates', 'iCal feed for Google Calendar and Outlook', 'Amenities management per room', 'Door display PIN configuration'] },
  { date: 'April 2025', version: 'v1.3', tag: 'Major', color: '#8b5cf6', bg: '#f5f3ff', items: ['SpacioHub v1 — initial platform launch', 'Room booking with visual time grid', 'Door display panel on tablet', 'Multi-tenant architecture', 'Invite-based organisation onboarding'] },
]

const FILTERS = ['All', 'Major', 'New', 'Improved', 'Fix']
const LAUNCH_CHIPS = ['Mira AI', 'Scan-to-check-in', 'Push reminders', 'Face ID & fingerprint', 'Visitor photo']

const Apple = () => <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.7-1-2.7-4.1zM13.9 4.9c.7-.9 1.2-2 1-3.2-1 .1-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.5z"/></svg>
const Play = () => <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#00d47e" d="M3.6 1.8 13.3 12l-9.7 10.2c-.4-.2-.6-.7-.6-1.2V3c0-.5.2-1 .6-1.2z"/><path fill="#ffc400" d="m16.6 8.7-3.3 3.3 3.3 3.3 3.9-2.2c.9-.5.9-1.7 0-2.2z"/><path fill="#ff3a44" d="M13.3 12 3.6 22.2c.3.2.8.2 1.2 0l11.8-6.9z"/><path fill="#48a0f8" d="M3.6 1.8c.4-.2.9-.2 1.2 0l11.8 6.9-3.3 3.3z"/></svg>

function Phone({ children, style, notch }) {
  return (
    <div style={{ position: 'absolute', width: 210, height: 430, borderRadius: 36, padding: 9, background: 'linear-gradient(145deg,#1e293b,#020617)', boxShadow: '0 40px 80px -30px rgba(0,0,0,.7), inset 0 0 0 1.5px rgba(255,255,255,.12)', ...style }}>
      <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 28, overflow: 'hidden', background: '#f8fafc' }}>
        {notch === 'island'
          ? <div style={{ position: 'absolute', top: 8, left: '50%', transform: 'translateX(-50%)', width: 64, height: 18, borderRadius: 12, background: '#020617', zIndex: 2 }} />
          : <div style={{ position: 'absolute', top: 9, left: '50%', transform: 'translateX(-50%)', width: 10, height: 10, borderRadius: '50%', background: '#020617', zIndex: 2 }} />}
        {children}
      </div>
    </div>
  )
}

const Room = ({ name, meta, status, c }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#fff', borderRadius: 10, padding: '7px 9px', boxShadow: '0 1px 2px rgba(15,23,42,.06)' }}>
    <span style={{ width: 4, alignSelf: 'stretch', borderRadius: 4, background: c }} />
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 10.5, fontWeight: 700, color: '#0f172a' }}>{name}</div>
      <div style={{ fontSize: 8.5, color: '#64748b' }}>{meta}</div>
    </div>
    <span style={{ fontSize: 8, fontWeight: 700, color: c, background: c + '1a', padding: '2px 6px', borderRadius: 20 }}>{status}</span>
  </div>
)

function AppPhones() {
  return (
    <div className="cl-phones" aria-hidden="true">
      {/* Android: door check-in */}
      <Phone style={{ left: 0, top: 40, transform: 'rotate(-7deg)' }}>
        <div style={{ height: '100%', background: 'linear-gradient(170deg,#0b2a3a,#0F799B)', color: '#fff', padding: '34px 14px 14px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ fontSize: 9, opacity: .75, letterSpacing: '.12em', textTransform: 'uppercase' }}>Check in</div>
          <div style={{ fontSize: 15, fontWeight: 800, margin: '4px 0 14px' }}>Scan the door code</div>
          <div className="cl-scan" style={{ position: 'relative', width: 128, height: 128, borderRadius: 18, border: '2px solid rgba(255,255,255,.5)', display: 'grid', placeItems: 'center', overflow: 'hidden' }}>
            <svg viewBox="0 0 21 21" width="84" height="84" shapeRendering="crispEdges">{[[0,0],[14,0],[0,14]].map(([x,y],i)=>(<g key={i}><rect x={x} y={y} width="7" height="7" fill="#fff"/><rect x={x+1} y={y+1} width="5" height="5" fill="#0F799B"/><rect x={x+2} y={y+2} width="3" height="3" fill="#fff"/></g>))}{[9,11,8,12,10,16,18,9,13,17,15,19,11,14,8].map((v,i)=><rect key={i} x={v} y={(i*5)%13+8} width="2" height="2" fill="#fff"/>)}</svg>
            <span className="cl-beam" />
          </div>
          <div style={{ marginTop: 16, fontSize: 11, fontWeight: 700 }}>Voyager · 2nd floor</div>
          <div style={{ fontSize: 9, opacity: .75 }}>Your meeting starts in 2 min</div>
          <div style={{ marginTop: 'auto', width: '100%', background: '#00c07a', borderRadius: 12, padding: '9px 0', fontSize: 11, fontWeight: 800 }}>Checked in</div>
        </div>
      </Phone>
      {/* iPhone: today + Mira */}
      <Phone notch="island" style={{ left: 150, top: 0, transform: 'rotate(5deg)', zIndex: 2 }}>
        <div style={{ height: '100%', padding: '34px 12px 12px', display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div><div style={{ fontSize: 8.5, color: '#64748b' }}>Monday</div><div style={{ fontSize: 15, fontWeight: 800, color: '#0f172a' }}>Today</div></div>
            <span style={{ width: 24, height: 24, borderRadius: '50%', background: 'linear-gradient(135deg,#0F799B,#00c07a)', display: 'grid', placeItems: 'center', color: '#fff', fontSize: 9, fontWeight: 800 }}>AM</span>
          </div>
          <Room name="Voyager" meta="10:00 – 11:00 · 8 seats" status="Free" c="#00c07a" />
          <Room name="Horizon" meta="Board review · 12 seats" status="In use" c="#ef4444" />
          <Room name="Atlas" meta="Starts 11:30 · 6 seats" status="Soon" c="#f59e0b" />
          <div style={{ marginTop: 'auto', background: 'linear-gradient(135deg,#0b2a3a,#0F799B)', borderRadius: 14, padding: 10, color: '#fff' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 9, fontWeight: 800 }}><span className="cl-dot" />Mira</div>
            <div style={{ fontSize: 9.5, lineHeight: 1.4, marginTop: 4, opacity: .92 }}>Voyager is free at 10. Book it for your 4-person sync?</div>
            <div style={{ display: 'flex', gap: 5, marginTop: 7 }}><span style={{ fontSize: 8.5, fontWeight: 800, background: '#00c07a', padding: '4px 9px', borderRadius: 20 }}>Book it</span><span style={{ fontSize: 8.5, fontWeight: 700, background: 'rgba(255,255,255,.15)', padding: '4px 9px', borderRadius: 20 }}>Other times</span></div>
          </div>
        </div>
      </Phone>
      {/* floating push notification */}
      <div className="cl-push">
        <span style={{ width: 26, height: 26, borderRadius: 8, background: 'linear-gradient(135deg,#0F799B,#00c07a)', flex: 'none', display: 'grid', placeItems: 'center' }}><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/></svg></span>
        <div><div style={{ fontSize: 10.5, fontWeight: 800, color: '#0f172a' }}>SpacioHub</div><div style={{ fontSize: 10, color: '#475569' }}>Board review in Horizon starts in 10 min</div></div>
      </div>
    </div>
  )
}

export default function Changelog() {
  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState(UPDATES[0].version)
  const list = useMemo(() => filter === 'All' ? UPDATES : UPDATES.filter(u => u.tag === filter), [filter])

  useEffect(() => {
    const onScroll = () => {
      let cur = list[0] && list[0].version
      for (const u of list) { const el = document.getElementById('v-' + u.version); if (el && el.getBoundingClientRect().top <= 170) cur = u.version }
      if (cur) setActive(cur)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [list])

  const go = v => { const el = document.getElementById('v-' + v); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 130, behavior: 'smooth' }) }

  return (
    <>
      <SEO title="Changelog — SpacioHub Product Updates" description="See what's new in SpacioHub: the iPhone and Android app, SpacioHub One, product updates, new features and fixes." path="/changelog" />
      <style>{`
        .cl-hero{position:relative;overflow:hidden;background:radial-gradient(900px 420px at 85% 20%,rgba(0,192,122,.28),transparent 60%),radial-gradient(700px 400px at 10% 100%,rgba(15,121,155,.45),transparent 60%),linear-gradient(160deg,#061a26,#0b2a3a 55%,#0d3b4f);color:#fff}
        .cl-hero-grid{display:grid;grid-template-columns:1.05fr 1fr;gap:40px;align-items:center;padding-block:48px 40px}
        .cl-phones{position:relative;height:470px;width:380px;margin:0 auto;animation:clFloat 6s ease-in-out infinite}
        @keyframes clFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        .cl-beam{position:absolute;left:8px;right:8px;height:2px;background:#00e08f;box-shadow:0 0 12px 3px rgba(0,224,143,.7);animation:clBeam 2.4s ease-in-out infinite}
        @keyframes clBeam{0%,100%{top:12%}50%{top:86%}}
        .cl-dot{width:6px;height:6px;border-radius:50%;background:#00e08f;box-shadow:0 0 0 0 rgba(0,224,143,.7);animation:clPulse 1.8s infinite}
        @keyframes clPulse{70%{box-shadow:0 0 0 7px rgba(0,224,143,0)}100%{box-shadow:0 0 0 0 rgba(0,224,143,0)}}
        .cl-push{position:absolute;right:-34px;top:26px;z-index:3;display:flex;gap:8px;align-items:center;width:200px;padding:9px 11px;border-radius:14px;background:rgba(255,255,255,.95);backdrop-filter:blur(8px);box-shadow:0 18px 40px -12px rgba(0,0,0,.45);animation:clPush 6s ease-in-out infinite}
        @keyframes clPush{0%,8%{opacity:0;transform:translateY(-12px)}16%,80%{opacity:1;transform:none}92%,100%{opacity:0;transform:translateY(-6px)}}
        .cl-store{display:inline-flex;align-items:center;gap:9px;padding:8px 16px 8px 13px;border-radius:12px;background:#000;border:1px solid rgba(255,255,255,.22);color:#fff;line-height:1.1}
        .cl-store small{display:block;font-size:9.5px;opacity:.75}.cl-store b{font-size:15px;font-weight:700}
        .cl-body{display:grid;grid-template-columns:200px 1fr;gap:40px;align-items:start}
        .cl-rail{position:sticky;top:96px;max-height:calc(100vh - 120px);overflow:auto}
        .cl-rail button{display:flex;width:100%;align-items:center;gap:10px;padding:7px 10px;border:0;background:none;border-radius:10px;cursor:pointer;text-align:left;font:inherit;color:#64748b;transition:background .2s,color .2s}
        .cl-rail button:hover{background:#eef6f8}
        .cl-rail button.on{background:linear-gradient(90deg,rgba(15,121,155,.12),rgba(0,192,122,.08));color:#0f172a}
        .cl-items{display:grid;grid-template-columns:1fr 1fr;gap:8px 20px}
        .cl-card{background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:18px 20px;transition:box-shadow .25s,transform .25s;scroll-margin-top:140px}
        .cl-card:hover{box-shadow:0 18px 40px -22px rgba(15,121,155,.45);transform:translateY(-2px)}
        .cl-filters{display:flex;gap:6px;flex-wrap:wrap}
        .cl-filters button{border:1px solid #e2e8f0;background:#fff;color:#475569;font:600 12.5px Inter,sans-serif;padding:6px 13px;border-radius:100px;cursor:pointer}
        .cl-filters button.on{background:#0b2a3a;border-color:#0b2a3a;color:#fff}
        @media (max-width:900px){
          .cl-hero-grid{grid-template-columns:1fr;gap:12px;padding-block:36px 20px}
          .cl-phones{transform:scale(.78);transform-origin:top center;height:380px;animation:none}
          .cl-body{grid-template-columns:1fr;gap:16px}
          .cl-rail{position:sticky;top:64px;z-index:5;display:flex;gap:6px;overflow-x:auto;max-height:none;background:#f8fafc;padding:8px 0;margin:0 -4px}
          .cl-rail .yr{display:none}
          .cl-rail button{width:auto;flex:none;padding:6px 12px;border:1px solid #e2e8f0;background:#fff}
          .cl-rail button .dt{display:none}
          .cl-items{grid-template-columns:1fr}
          .cl-push{right:-6px}
        }
        @media (prefers-reduced-motion:reduce){.cl-phones,.cl-beam,.cl-dot,.cl-push{animation:none}}
      `}</style>
      <main style={{ paddingTop: 64, fontFamily: 'Inter,sans-serif' }}>
        <section className="cl-hero">
          <div className="container cl-hero-grid">
            <div style={{ minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
                <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: '.14em', textTransform: 'uppercase', color: '#5eead4' }}>Changelog</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11.5, fontWeight: 800, color: '#06281f', background: 'linear-gradient(90deg,#5eead4,#00e08f)', padding: '4px 11px', borderRadius: 100 }}><span className="cl-dot" style={{ background: '#06281f' }} />Just launched · November 2026</span>
              </div>
              <h1 style={{ fontSize: 'clamp(32px,4.6vw,54px)', fontWeight: 900, letterSpacing: '-1.5px', lineHeight: 1.04, margin: '0 0 14px', textWrap: 'balance' }}>
                SpacioHub is now on <span style={{ background: 'linear-gradient(90deg,#5eead4,#00e08f)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>iPhone and Android</span>
              </h1>
              <p style={{ fontSize: 16.5, lineHeight: 1.6, color: 'rgba(255,255,255,.8)', margin: '0 0 20px', maxWidth: 520 }}>Book rooms, check in at the door, invite visitors and ask Mira, all from your phone.</p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 18 }}>
                <span className="cl-store"><Apple /><span><small>Download on the</small><b>App Store</b></span></span>
                <span className="cl-store"><Play /><span><small>Get it on</small><b>Google Play</b></span></span>
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {LAUNCH_CHIPS.map(t => <span key={t} style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,.9)', background: 'rgba(255,255,255,.08)', border: '1px solid rgba(255,255,255,.16)', padding: '4px 10px', borderRadius: 100 }}>{t}</span>)}
              </div>
            </div>
            <AppPhones />
          </div>
        </section>

        <section style={{ padding: '36px 0 72px', background: '#f8fafc' }}>
          <div className="container cl-body">
            <nav className="cl-rail" aria-label="Versions">
              {list.map((u, i) => {
                const yr = u.date.split(' ')[1]
                const showYr = i === 0 || list[i - 1].date.split(' ')[1] !== yr
                return (
                  <React.Fragment key={u.version}>
                    {showYr && <div className="yr" style={{ fontSize: 11, fontWeight: 800, letterSpacing: '.12em', color: '#94a3b8', margin: i ? '14px 10px 4px' : '0 10px 4px' }}>{yr}</div>}
                    <button className={active === u.version ? 'on' : ''} onClick={() => go(u.version)}>
                      <span style={{ width: 8, height: 8, borderRadius: '50%', background: u.color, flex: 'none' }} />
                      <span style={{ fontSize: 13, fontWeight: 800 }}>{u.version}</span>
                      <span className="dt" style={{ fontSize: 12, marginLeft: 'auto' }}>{u.date.split(' ')[0].slice(0, 3)}</span>
                    </button>
                  </React.Fragment>
                )
              })}
            </nav>

            <div style={{ minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', marginBottom: 16 }}>
                <h2 style={{ fontSize: 22, fontWeight: 900, letterSpacing: '-.4px', color: '#0f172a', margin: 0 }}>Every release <span style={{ color: '#94a3b8', fontWeight: 700, fontSize: 15 }}>· {UPDATES.length} since launch</span></h2>
                <div className="cl-filters" role="group" aria-label="Filter releases">
                  {FILTERS.map(f => <button key={f} className={filter === f ? 'on' : ''} onClick={() => setFilter(f)}>{f}</button>)}
                </div>
              </div>
              <div style={{ display: 'grid', gap: 12 }}>
                {list.map(u => (
                  <article key={u.version} id={'v-' + u.version} data-v={u.version} className="cl-card" style={{ borderLeft: `4px solid ${u.color}` }}>
                    <header style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
                      <span style={{ fontSize: 17, fontWeight: 900, color: '#0f172a' }}>{u.version}</span>
                      <span style={{ fontSize: 11, fontWeight: 700, color: u.color, background: u.bg, padding: '2px 10px', borderRadius: 100 }}>{u.tag}</span>
                      <span style={{ fontSize: 12.5, color: '#94a3b8', marginLeft: 'auto' }}>{u.date}</span>
                    </header>
                    <ul className="cl-items" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                      {u.items.map(item => (
                        <li key={item} style={{ display: 'flex', gap: 8, fontSize: 13, color: '#374151', lineHeight: 1.5 }}>
                          <svg viewBox="0 0 16 16" width="14" height="14" style={{ flex: 'none', marginTop: 3 }} aria-hidden="true"><circle cx="8" cy="8" r="7" fill={u.bg} /><path d="m5 8.2 2 2 4-4.2" fill="none" stroke={u.color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
