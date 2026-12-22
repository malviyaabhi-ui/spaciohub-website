import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useModal } from './ModalContext'
import Icon, { UaeFlag } from './Icon'

const LOGO = 'https://svksiwnalmrjjnskycqb.supabase.co/storage/v1/object/public/assets/logo-no-background.png'
const LANGUAGES = ['English', 'Arabic', 'French', 'German', 'Spanish']

const FL = ({ to, href, children }) => {
  const s = { display:'block', fontSize:13, color:'#64748b', textDecoration:'none', padding:'4px 0', transition:'color 0.15s' }
  const h = { onMouseEnter:e=>e.target.style.color='#00c07a', onMouseLeave:e=>e.target.style.color='#64748b' }
  if (href) return <a href={href} target={href.startsWith('http')?'_blank':'_self'} rel="noreferrer" style={s} {...h}>{children}</a>
  return <Link to={to} style={s} {...h}>{children}</Link>
}

const ColHead = ({ children }) => (
  <h4 style={{ fontSize:11, fontWeight:700, color:'#fff', marginBottom:16, letterSpacing:'1px', textTransform:'uppercase' }}>{children}</h4>
)

export default function Footer() {
  const { openModal } = useModal()
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [lang, setLang] = useState('English')
  const [langOpen, setLangOpen] = useState(false)

  return (
    <footer style={{ fontFamily:'Inter,sans-serif' }}>

      {/* ── MAIN ── */}
      <div style={{ background:'#0f172a', borderTop:'1px solid #1e293b' }}>
        <div className="container" style={{ padding:'64px 48px 48px' }}>

          {/* 5-col grid */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-10" style={{ marginBottom:48 }}>

            {/* Brand — col-span-2 */}
            <div className="md:col-span-2">
              <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:16 }}>
                <img src={LOGO} alt="SpacioHub" style={{ height:28, filter:'brightness(0) invert(1)' }} />
                <span style={{ fontSize:18, fontWeight:700, color:'#fff' }}>SpacioHub</span>
              </div>
              <p style={{ fontSize:13, color:'#64748b', lineHeight:1.8, maxWidth:260, marginBottom:24 }}>
                Smart workspace management for modern teams. Room booking, door displays, visitor management, and analytics in one platform.
              </p>
              <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
                <a href="mailto:contact@spaciohub.com" style={{ fontSize:12, color:'#475569', textDecoration:'none', display:'flex', alignItems:'center', gap:7, transition:'color 0.15s' }}
                  onMouseEnter={e=>e.currentTarget.style.color='#00c07a'} onMouseLeave={e=>e.currentTarget.style.color='#475569'}>
                  <Icon name="mail" size={14} /> contact@spaciohub.com
                </a>
                <a href="https://wa.me/971585889306" target="_blank" rel="noreferrer" style={{ fontSize:12, color:'#475569', textDecoration:'none', display:'flex', alignItems:'center', gap:7, transition:'color 0.15s' }}
                  onMouseEnter={e=>e.currentTarget.style.color='#00c07a'} onMouseLeave={e=>e.currentTarget.style.color='#475569'}>
                  <Icon name="phone" size={14} /> +971 58 588 9306
                </a>
                <span style={{ fontSize:12, color:'#475569', display:'flex', alignItems:'flex-start', gap:7, lineHeight:1.6 }}>
                  <span style={{ flexShrink:0, marginTop:2, display:'inline-flex' }}><Icon name="mapPin" size={14} /></span>
                  <span>Riser Technologies LLC<br />Office 312-88, Arkan Business Center<br />Al Khaimah Building, Port Saeed, Dubai, UAE</span>
                </span>
              </div>

              {/* Social links */}
              <div style={{ display:'flex', gap:10, marginTop:18 }}>
                {[
                  { href:'https://www.linkedin.com/showcase/spaciohub/', label:'SpacioHub on LinkedIn', hover:'#0a66c2', d:'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z' },
                  { href:'https://www.youtube.com/@risertechnologies', label:'Riser Technologies on YouTube', hover:'#ff0000', d:'M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z' },
                  { href:'https://www.instagram.com/risertechae/', label:'Riser Technologies on Instagram', hover:'#e1306c', d:'M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.72 3.72 0 0 1-1.38-.9 3.72 3.72 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.88 5.88 0 0 0-2.13 1.38A5.88 5.88 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.13a5.88 5.88 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.88 5.88 0 0 0 2.13-1.38 5.88 5.88 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.88 5.88 0 0 0-1.38-2.13A5.88 5.88 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z' },
                ].map(s => (
                  <a key={s.href} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} title={s.label}
                    style={{ width:34, height:34, borderRadius:'50%', background:'rgba(255,255,255,0.06)', display:'flex', alignItems:'center', justifyContent:'center', color:'#94a3b8', transition:'all 0.15s' }}
                    onMouseEnter={e=>{e.currentTarget.style.background=s.hover;e.currentTarget.style.color='#fff'}}
                    onMouseLeave={e=>{e.currentTarget.style.background='rgba(255,255,255,0.06)';e.currentTarget.style.color='#94a3b8'}}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={s.d} /></svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Platform */}
            <div>
              <ColHead>Platform</ColHead>
              <FL to="/platform/booking">Room Booking</FL>
              <FL to="/platform/visitors">Visitor Management</FL>
              <FL to="/platform/signage">Digital Signage</FL>
              <FL to="/platform/door-display">Door Display</FL>
              <FL to="/hardware/spaciohub-one">SpacioHub One</FL>
              <FL to="/platform/analytics">Analytics</FL>
              <FL to="/on-premises">On-Premises</FL>
              <FL to="/platform/ai-booker">AI Room Booker</FL>
              <FL to="/platform/energy">Energy Dashboard</FL>
              <FL to="/platform/integrations">Integrations</FL>
              <FL to="/pricing">Pricing</FL>
            </div>

            {/* Use Cases */}
            <div>
              <ColHead>Use Cases</ColHead>
              <FL to="/use-cases/corporate">Corporate Offices</FL>
              <FL to="/use-cases/coworking">Coworking Spaces</FL>
              <FL to="/use-cases/hotels">Hotels and Venues</FL>
              <FL to="/use-cases/resellers">SaaS Resellers</FL>
              <FL to="/roles">Who Its For</FL>
              <div style={{ marginTop:20 }}>
                <ColHead>Company</ColHead>
                <FL to="/contact">Contact Us</FL>
                <button onClick={openModal} style={{ display:'block', fontSize:13, color:'#00c07a', background:'none', border:'none', cursor:'pointer', padding:'4px 0', fontFamily:'Inter,sans-serif', fontWeight:600 }}>
                  Request Demo
                </button>
              </div>
            </div>

            {/* Resources */}
            <div>
              <ColHead>Resources</ColHead>
              <FL href="https://go.spaciohub.com">Sign In</FL>
              <FL href="https://go.spaciohub.com">Free Trial</FL>
              <FL to="/help">Help Centre</FL>
              <FL to="/blog">Blog</FL>
              <FL to="/changelog">Changelog</FL>
              <FL to="/security">Security</FL>
              <div style={{ marginTop:20 }}>
                <ColHead>Legal</ColHead>
                <FL to="/privacy">Privacy Policy</FL>
                <FL to="/terms">Terms of Use</FL>
                <FL to="/cookies">Cookie Policy</FL>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div style={{ paddingTop:32, borderTop:'1px solid #1e293b' }}>
            <div style={{ maxWidth:480 }}>
              <h4 style={{ fontSize:13, fontWeight:700, color:'#fff', marginBottom:6 }}>Stay in the loop</h4>
              <p style={{ fontSize:12, color:'#64748b', marginBottom:14 }}>Product updates, workspace tips, new features. No spam ever.</p>
              {subscribed ? (
                <div style={{ color:'#00c07a', fontSize:13, fontWeight:600, display:'flex', alignItems:'center', gap:6 }}>
                  <span>✓</span> You are subscribed. Thanks!
                </div>
              ) : (
                <form onSubmit={e=>{e.preventDefault();if(email){setSubscribed(true);setEmail('')}}} style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
                  <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="your@email.com" required
                    style={{ flex:1, minWidth:200, background:'#1e293b', border:'1px solid #334155', borderRadius:8, padding:'9px 14px', fontSize:13, color:'#fff', fontFamily:'Inter,sans-serif', outline:'none' }}
                    onFocus={e=>e.target.style.borderColor='#00c07a'} onBlur={e=>e.target.style.borderColor='#334155'} />
                  <button type="submit" style={{ background:'#00c07a', color:'#fff', border:'none', borderRadius:8, padding:'9px 20px', fontSize:13, fontWeight:600, cursor:'pointer', fontFamily:'Inter,sans-serif' }}>
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── BOTTOM BAR ── */}
      <div style={{ background:'#080f1e', borderTop:'1px solid #1e293b', padding:'12px 48px' }}>
        <div className="container" style={{ padding:0, display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:10 }}>
          <p style={{ fontSize:12, color:'#334155' }}>
            2026 SpacioHub by{' '}
            <a href="https://risertechnologies.net" target="_blank" rel="noreferrer" style={{ color:'#475569', textDecoration:'none' }}
              onMouseEnter={e=>e.target.style.color='#00c07a'} onMouseLeave={e=>e.target.style.color='#475569'}>
              Riser Technologies
            </a>. All rights reserved. · <UaeFlag /> Made in the UAE
          </p>
          <div style={{ display:'flex', alignItems:'center', gap:16 }}>
            <div style={{ position:'relative' }}>
              <button onClick={()=>setLangOpen(o=>!o)}
                style={{ display:'flex', alignItems:'center', gap:5, background:'#1e293b', border:'1px solid #334155', borderRadius:7, padding:'5px 10px', fontSize:11, color:'#94a3b8', cursor:'pointer', fontFamily:'Inter,sans-serif' }}>
                <Icon name="globe" size={12} /> {lang} ▾
              </button>
              {langOpen && (
                <div style={{ position:'absolute', bottom:'100%', right:0, marginBottom:4, background:'#1e293b', border:'1px solid #334155', borderRadius:10, overflow:'hidden', zIndex:9999, minWidth:130, boxShadow:'0 8px 24px rgba(0,0,0,0.4)' }}>
                  {LANGUAGES.map(l=>(
                    <button key={l} onClick={()=>{setLang(l);setLangOpen(false)}}
                      style={{ display:'block', width:'100%', padding:'8px 14px', fontSize:12, color:l===lang?'#00c07a':'#94a3b8', background:'none', border:'none', cursor:'pointer', fontFamily:'Inter,sans-serif', textAlign:'left' }}
                      onMouseEnter={e=>e.currentTarget.style.background='#0f172a'} onMouseLeave={e=>e.currentTarget.style.background='none'}>
                      {l}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <a href="https://go.spaciohub.com" target="_blank" rel="noreferrer"
              style={{ fontSize:12, color:'#334155', textDecoration:'none' }}
              onMouseEnter={e=>e.target.style.color='#00c07a'} onMouseLeave={e=>e.target.style.color='#334155'}>
              go.spaciohub.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
