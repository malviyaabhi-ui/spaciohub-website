import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon'

// Home page "Connects with everything" section.
// SpacioHub sits in the middle; integrations are grouped by job on either side
// and joined to it with curved lines that light up one by one.
// All text renders as plain HTML so search engines and AI crawlers can read it.

const LOGO = 'https://svksiwnalmrjjnskycqb.supabase.co/storage/v1/object/public/assets/logo-no-background.png'

const L = {
  gcal: <svg viewBox="0 0 32 32" width="30" height="30"><rect width="32" height="32" rx="7" fill="#fff"/><rect x="6" y="8" width="20" height="18" rx="2" fill="#4285F4"/><rect x="6" y="8" width="20" height="6" rx="2" fill="#1a73e8"/><rect x="10" y="4" width="3" height="7" rx="1.5" fill="#1a73e8"/><rect x="19" y="4" width="3" height="7" rx="1.5" fill="#1a73e8"/><rect x="9" y="18" width="4" height="4" rx="1" fill="#fff"/><rect x="14" y="18" width="4" height="4" rx="1" fill="#fff"/></svg>,
  m365: <svg viewBox="0 0 32 32" width="30" height="30"><rect width="32" height="32" rx="7" fill="#fff"/><rect x="5" y="5" width="10" height="10" rx="1" fill="#F25022"/><rect x="17" y="5" width="10" height="10" rx="1" fill="#7FBA00"/><rect x="5" y="17" width="10" height="10" rx="1" fill="#00A4EF"/><rect x="17" y="17" width="10" height="10" rx="1" fill="#FFB900"/></svg>,
  ical: <svg viewBox="0 0 32 32" width="30" height="30"><rect width="32" height="32" rx="7" fill="#FF3B30"/><rect x="5" y="10" width="22" height="16" rx="2" fill="#fff"/><rect x="5" y="10" width="22" height="6" rx="2" fill="#FF3B30"/><rect x="10" y="5" width="3" height="6" rx="1.5" fill="#CC2D26"/><rect x="19" y="5" width="3" height="6" rx="1.5" fill="#CC2D26"/><text x="16" y="23" textAnchor="middle" fontSize="7" fontWeight="800" fill="#FF3B30">iCal</text></svg>,
  zoom: <svg viewBox="0 0 32 32" width="30" height="30"><rect width="32" height="32" rx="7" fill="#2D8CFF"/><rect x="5" y="10" width="16" height="12" rx="2" fill="#fff"/><path d="M23 13l5-3v12l-5-3V13z" fill="#fff"/></svg>,
  teams: <svg viewBox="0 0 40 40" width="30" height="30"><rect width="40" height="40" rx="9" fill="#5558AF"/><circle cx="25" cy="14" r="5" fill="#fff" opacity="0.9"/><rect x="16" y="20" width="18" height="11" rx="3" fill="#fff" opacity="0.9"/><circle cx="15" cy="16" r="4" fill="#fff"/><rect x="7" y="22" width="13" height="9" rx="2.5" fill="#fff" opacity="0.8"/></svg>,
  gsso: <svg viewBox="0 0 32 32" width="30" height="30"><rect width="32" height="32" rx="7" fill="#fff"/><path fill="#4285F4" d="M28 16.3c0-.9-.1-1.7-.2-2.5H16v4.7h6.7c-.3 1.5-1.2 2.8-2.5 3.6v3h4c2.3-2.2 3.8-5.3 3.8-8.8z"/><path fill="#34A853" d="M16 28c3.2 0 5.9-1.1 7.9-2.9l-4-3.1c-1.1.7-2.4 1.2-3.9 1.2-3 0-5.6-2-6.5-4.8H3.4v3.2C5.4 25.3 10.4 28 16 28z"/><path fill="#FBBC05" d="M9.5 18.4c-.2-.7-.4-1.5-.4-2.4 0-.9.1-1.7.4-2.4V10.4H3.4C2.5 12.2 2 14.1 2 16s.5 3.8 1.4 5.6l6.1-3.2z"/><path fill="#EA4335" d="M16 9.2c1.7 0 3.2.6 4.4 1.7l3.3-3.3C21.8 5.7 19.1 4.5 16 4.5c-5.6 0-10.6 3.2-12.6 7.9l6.1 3.2c.9-2.8 3.5-4.8 6.5-4.8z"/></svg>,
  msso: <svg viewBox="0 0 32 32" width="30" height="30"><rect width="32" height="32" rx="7" fill="#0078D4"/><rect x="7" y="7" width="8" height="8" rx="1" fill="#fff" opacity=".9"/><rect x="17" y="7" width="8" height="8" rx="1" fill="#fff" opacity=".9"/><rect x="7" y="17" width="8" height="8" rx="1" fill="#fff" opacity=".9"/><rect x="17" y="17" width="8" height="8" rx="1" fill="#fff" opacity=".9"/></svg>,
  door: <svg viewBox="0 0 32 32" width="30" height="30"><rect width="32" height="32" rx="7" fill="#ecfdf5"/><rect x="9" y="5" width="14" height="22" rx="2" fill="#0f172a"/><rect x="11" y="7" width="10" height="16" rx="1" fill="#1e293b"/><rect x="12" y="8.5" width="8" height="2" rx="1" fill="#00c07a"/><rect x="12" y="12.5" width="6" height="1.5" rx="0.75" fill="#334155"/><rect x="12" y="15.5" width="7" height="1.5" rx="0.75" fill="#334155"/></svg>,
  mail: <svg viewBox="0 0 32 32" width="30" height="30"><rect width="32" height="32" rx="7" fill="#ecfdf5"/><rect x="5" y="9" width="22" height="15" rx="2" fill="#00c07a"/><path d="M5 11l11 8 11-8" stroke="#fff" strokeWidth="1.5" fill="none"/></svg>,
}

const GROUPS = [
  { side: 'left', label: 'Calendars', items: [
    { id: 'gcal', name: 'Google Calendar', desc: 'Room calendars in Google Calendar', color: '#4285F4' },
    { id: 'm365', name: 'Microsoft 365', desc: 'Room calendars and Teams meetings in Outlook', color: '#0078D4' },
    { id: 'ical', name: 'iCal feed', desc: 'Each room’s live calendar in any app', color: '#FF3B30' },
  ]},
  { side: 'left', label: 'Sign-in', items: [
    { id: 'gsso', name: 'Google sign-in', desc: 'Staff use their Google accounts', color: '#34A853' },
    { id: 'msso', name: 'Microsoft sign-in', desc: 'Azure AD / Entra ID single sign-on', color: '#0078D4' },
  ]},
  { side: 'right', label: 'Video meetings', items: [
    { id: 'zoom', name: 'Zoom', desc: 'A Zoom link on every booking', color: '#2D8CFF' },
    { id: 'teams', name: 'Microsoft Teams', desc: 'Teams links for every booking', color: '#5558AF' },
  ]},
  { side: 'right', label: 'Built into SpacioHub', items: [
    { id: 'door', name: 'Door displays', desc: 'Live room panels on any tablet', color: '#00c07a' },
    { id: 'mail', name: 'Email alerts', desc: 'Confirmations and visitor arrivals', color: '#00c07a' },
  ]},
]
const ORDER = GROUPS.flatMap(g => g.items.map(i => i.id))
const BY_ID = Object.fromEntries(GROUPS.flatMap(g => g.items.map(i => [i.id, { ...i, side: g.side }])))

function Card({ item, state, cardRef }) {
  const on = state !== 'idle'
  return (
    <div ref={cardRef} className="imap-card" style={{
      borderColor: on ? item.color + (state === 'active' ? 'aa' : '55') : '#e2e8f0',
      boxShadow: state === 'active' ? `0 8px 28px ${item.color}26` : '0 1px 2px rgba(15,23,42,.04)',
    }}>
      <span className="imap-logo">{L[item.id]}</span>
      <span style={{ minWidth: 0, flex: 1 }}>
        <span className="imap-name">{item.name}</span>
        <span className="imap-desc">{item.desc}</span>
      </span>
      <span className="imap-status" aria-hidden="true" style={{ background: on ? item.color : '#e2e8f0', boxShadow: state === 'active' ? `0 0 0 4px ${item.color}22` : 'none' }} />
    </div>
  )
}

export default function IntegrationMap() {
  const wrap = useRef(null), hub = useRef(null), cards = useRef({})
  const [paths, setPaths] = useState({})
  const [active, setActive] = useState(null)
  const [done, setDone] = useState(() => new Set())
  const [inView, setInView] = useState(false)

  // Draw a smooth curve from each card's inner edge to the hub.
  useEffect(() => {
    const el = wrap.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const measure = () => {
      const box = el.getBoundingClientRect(), h = hub.current.getBoundingClientRect()
      if (window.innerWidth < 1100) { setPaths({}); return }
      const hy = h.top + h.height / 2 - box.top
      const next = {}
      for (const id of ORDER) {
        const c = cards.current[id]; if (!c) continue
        const r = c.getBoundingClientRect(), left = BY_ID[id].side === 'left'
        const x1 = (left ? r.right : r.left) - box.left, y1 = r.top + r.height / 2 - box.top
        const x2 = (left ? h.left : h.right) - box.left + (left ? -6 : 6)
        const y2 = hy + (y1 - hy) * 0.28
        const mx = (x1 + x2) / 2
        next[id] = `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`
      }
      setPaths(next)
    }
    measure()
    const ro = new ResizeObserver(measure); ro.observe(el)
    document.fonts?.ready?.then(measure)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold: 0.25 })
    if (wrap.current) obs.observe(wrap.current)
    return () => obs.disconnect()
  }, [])

  // Light the integrations up one by one, hold, then start again.
  useEffect(() => {
    if (!inView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setDone(new Set(ORDER)); return }
    let i = 0, t
    const step = () => {
      if (i < ORDER.length) {
        const id = ORDER[i]; setActive(id)
        t = setTimeout(() => { setDone(d => new Set(d).add(id)); i++; step() }, 650)
      } else {
        setActive(null)
        t = setTimeout(() => { setDone(new Set()); i = 0; t = setTimeout(step, 500) }, 3200)
      }
    }
    t = setTimeout(step, 400)
    return () => clearTimeout(t)
  }, [inView])

  const stateOf = id => active === id ? 'active' : done.has(id) ? 'done' : 'idle'
  const side = s => GROUPS.filter(g => g.side === s).map(g => (
    <div key={g.label} className="imap-group">
      <div className="imap-label">{g.label}</div>
      {g.items.map(item => <Card key={item.id} item={item} state={stateOf(item.id)} cardRef={n => { cards.current[item.id] = n }} />)}
    </div>
  ))

  return (
    <div ref={wrap} className="imap">
      <svg className="imap-lines" aria-hidden="true">
        {ORDER.map(id => {
          const d = paths[id]; if (!d) return null
          const s = stateOf(id), c = BY_ID[id].color
          return (
            <g key={id}>
              <path d={d} fill="none" stroke={s === 'idle' ? '#e2e8f0' : c} strokeOpacity={s === 'done' ? 0.45 : 1} strokeWidth={s === 'active' ? 2 : 1.5}
                strokeDasharray={s === 'active' ? '6 6' : s === 'idle' ? '3 5' : 'none'} className={s === 'active' ? 'imap-flow' : undefined} style={{ transition: 'stroke .35s, stroke-opacity .35s' }} />
              {s === 'active' && <circle r="4" fill={c}><animateMotion dur="0.65s" repeatCount="indefinite" path={d} /></circle>}
            </g>
          )
        })}
      </svg>

      <div className="imap-col imap-left">{side('left')}</div>

      <div className="imap-center">
        <div ref={hub} className="imap-hub">
          <div className="imap-ring" aria-hidden="true" />
          <img src={LOGO} alt="SpacioHub" width="164" height="164" style={{ width: 164, height: 164, objectFit: 'contain', position: 'relative' }} />
          <div className="imap-count">
            <Icon name={done.size === ORDER.length ? 'checkCircle' : 'refresh'} size={14} color={done.size === ORDER.length ? '#00c07a' : '#94a3b8'} />
            <span>{done.size === ORDER.length ? `All ${ORDER.length} connected` : `${done.size} of ${ORDER.length} connected`}</span>
          </div>
        </div>
      </div>

      <div className="imap-col imap-right">{side('right')}</div>

      <div className="imap-more">
        <Link to="/platform/integrations">See every integration and which plan includes it <span aria-hidden="true">→</span></Link>
      </div>

      <style>{`
        .imap { position: relative; display: grid; grid-template-columns: 1fr 220px 1fr; column-gap: 88px; align-items: center; max-width: 1040px; margin: 0 auto; }
        .imap-lines { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; }
        .imap-col { display: grid; gap: 28px; position: relative; z-index: 1; }
        .imap-group { display: grid; gap: 10px; }
        .imap-label { font-size: 12px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: #334155; padding-left: 2px; }
        .imap-right .imap-label { text-align: right; padding: 0 2px 0 0; }
        .imap-card { display: flex; align-items: center; gap: 12px; padding: 12px 14px; background: #fff; border: 1.5px solid #e2e8f0; border-radius: 14px; transition: border-color .35s, box-shadow .35s; }
        .imap-logo { display: flex; flex-shrink: 0; border-radius: 8px; box-shadow: 0 0 0 1px #f1f5f9; }
        .imap-logo svg { display: block; }
        .imap-name { display: block; font-size: 14px; font-weight: 700; color: #0f172a; line-height: 1.25; }
        .imap-desc { display: block; font-size: 12px; color: #64748b; line-height: 1.4; margin-top: 2px; }
        .imap-status { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; transition: background .35s, box-shadow .35s; }
        .imap-center { display: flex; justify-content: center; position: relative; z-index: 1; }
        .imap-hub { position: relative; width: 220px; display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 14px 18px 20px; background: #fff; border: 1.5px solid #d1fae5; border-radius: 28px; box-shadow: 0 24px 60px rgba(0,192,122,.14), 0 2px 6px rgba(15,23,42,.04); }
        .imap-ring { position: absolute; inset: -10px; border-radius: 36px; border: 1.5px solid rgba(0,192,122,.18); animation: imapPulse 2.8s ease-in-out infinite; }
        .imap-count { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 600; color: #475569; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 999px; padding: 5px 12px; font-variant-numeric: tabular-nums; position: relative; }
        .imap-more { grid-column: 1 / -1; text-align: center; margin-top: 40px; }
        .imap-more a { font-size: 14px; font-weight: 700; color: #009960; text-decoration: none; }
        .imap-more a:hover { text-decoration: underline; }
        .imap-flow { animation: imapFlow .6s linear infinite; }
        @keyframes imapFlow { to { stroke-dashoffset: -24; } }
        @keyframes imapPulse { 0%,100% { opacity: .5; transform: scale(1); } 50% { opacity: 1; transform: scale(1.02); } }
        /* Tablet: SpacioHub across the top, the four groups in two columns, no lines */
        @media (max-width: 1099px) {
          .imap { grid-template-columns: 1fr 1fr; column-gap: 20px; row-gap: 24px; max-width: 760px; align-items: start; }
          .imap-lines { display: none; }
          .imap-center { order: -1; grid-column: 1 / -1; }
          .imap-hub { width: 100%; flex-direction: row; justify-content: center; padding: 14px 18px; border-radius: 20px; gap: 18px; }
          .imap-hub img { width: 96px !important; height: 96px !important; }
          .imap-ring { display: none; }
          .imap-right .imap-label { text-align: left; padding-left: 2px; }
          .imap-more { margin-top: 8px; }
        }
        /* Phone: one column */
        @media (max-width: 639px) {
          .imap { grid-template-columns: 1fr; max-width: 520px; }
          .imap-hub { flex-direction: column; gap: 8px; }
          .imap-hub img { width: 88px !important; height: 88px !important; }
        }
        @media (prefers-reduced-motion: reduce) { .imap-ring, .imap-flow { animation: none; } }
      `}</style>
    </div>
  )
}
