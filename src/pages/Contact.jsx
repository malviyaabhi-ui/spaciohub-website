import React, { useState } from 'react'
import SEO from '../components/SEO'
import { useModal } from '../components/ModalContext'
import Icon from '../components/Icon'
import { WhatsAppIcon, PHONE, MESSAGE } from '../components/WhatsApp'

// ── ZOHO CRM WEB-TO-LEAD ENDPOINT ──────────────────────────────
// TODO: Replace with your actual Zoho CRM Web-to-Lead URL
// Get it from: Zoho CRM → Setup → Developer Space → Web Forms
const ZOHO_ENDPOINT = 'https://crm.zoho.com/crm/WebToLeadForm'
const ZOHO_OWNER    = 'f50286470ec29985ecf20548fce7796304c10dc30b2fb8d7e31dc8272a48931e9dc92aa6a167a2430dbd788c52659e90'
const ZOHO_FORM_ID  = 'af29bad243ed773e55de31855ccd9b688e5d89e5bcc7a8aec633359f355c049f'

const PLANS    = ['Not sure yet', 'Basic', 'Pro', 'Max', 'Enterprise']
const SOURCES  = ['Google Search', 'LinkedIn', 'Referral', 'Social Media', 'Product Hunt', 'Other']

export default function Contact() {
  const { openModal } = useModal()
  const [form, setForm] = useState({ name:'', email:'', phone:'', company:'', message:'', plan:'', source:'' })
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    // Build form data for Zoho Web-to-Lead
    const data = new FormData()
    data.append('xnQsjsdp', ZOHO_FORM_ID)
    data.append('xmIwtLD', ZOHO_OWNER)
    data.append('actionType', 'TGVhZHM=')
    data.append('Last Name', form.name)
    data.append('Email', form.email)
    data.append('Phone', form.phone)
    data.append('Company', form.company)
    data.append('Description', form.message)
    data.append('Lead Source', form.source)
    data.append('LEADCF1', form.plan) // custom field: Plan Interest
    data.append('aG9uZXlwb3Q', '') // honeypot anti-spam

    try {
      // Submit to Zoho CRM
      await fetch(ZOHO_ENDPOINT, { method: 'POST', body: data, mode: 'no-cors' })
      setSent(true)
    } catch {
      setError('Something went wrong. Please email us directly at contact@spaciohub.com')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <SEO title="Contact SpacioHub — Talk to Our Team" description="Get in touch with the SpacioHub team. Book a demo, ask about pricing, or get help with your workspace setup." path="/contact" />
      <main style={{ paddingTop: 64, fontFamily: 'Inter,sans-serif' }}>

        {/* Hero */}
        <section style={{ background: 'linear-gradient(170deg,#f0fdf8,#fff 60%)', borderBottom: '1px solid #e2e8f0', padding: '72px 0 56px', textAlign: 'center' }}>
          <div className="container">
            <span className="tag">Contact Us</span>
            <h1 className="h1" style={{ marginBottom: 16 }}>Let's talk <span style={{ background: 'linear-gradient(135deg,#00c07a,#0F799B)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', fontWeight: 900 }}>workspaces</span></h1>
            <p className="lead" style={{ maxWidth: 460, margin: '0 auto' }}>Whether you're evaluating SpacioHub, need help with setup, or want a personalised demo — we're here.</p>
            <a
              href={`https://wa.me/${PHONE}?text=${MESSAGE}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-lg"
              style={{ marginTop: 28, background: '#25D366', color: '#fff', boxShadow: '0 8px 24px rgba(37,211,102,.25)' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#1ebe5a' }}
              onMouseLeave={e => { e.currentTarget.style.background = '#25D366' }}
            >
              <WhatsAppIcon size={20} /> Chat with us on WhatsApp
            </a>
            <p style={{ fontSize: 12, color: '#94a3b8', marginTop: 10 }}>+971 58 588 9306 · Mon–Fri, 9 AM–6 PM (Dubai time)</p>
          </div>
        </section>

        {/* Main */}
        <section style={{ padding: '64px 0', background: '#f8fafc' }}>
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

              {/* Left — info cards */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {[
                  { icon: 'mail', title: 'Email us', body: 'contact@spaciohub.com', sub: 'We reply within 24 hours', href: 'mailto:contact@spaciohub.com' },
                  { icon: 'message', title: 'WhatsApp', body: '+971 58 588 9306', sub: 'Quick questions? Chat now', href: 'https://wa.me/971585889306' },
                  { icon: 'mapPin', title: 'Our office', body: 'Riser Technologies LLC', sub: 'Office 312-88, Arkan Business Center, Al Khaimah Building, Port Saeed, Dubai, UAE', href: 'https://maps.google.com/?cid=15604378442525710975' },
                  { icon: 'calendar', title: 'Book a demo', body: 'See it live in 20 mins', sub: 'We\'ll walk you through everything', href: null, onClick: openModal },
                ].map(c => (
                  <div key={c.title} style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 14, padding: '20px 22px', display: 'flex', gap: 14, alignItems: 'flex-start', cursor: c.href || c.onClick ? 'pointer' : 'default', transition: 'all 0.2s' }}
                    onClick={c.onClick}
                    onMouseEnter={e => { if(c.href||c.onClick) e.currentTarget.style.borderColor='#00c07a' }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor='#e2e8f0' }}>
                    <Icon name={c.icon} size={24} color="#00c07a" />
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a', marginBottom: 2 }}>{c.title}</div>
                      {c.href ? (
                        <a href={c.href} target={c.href.startsWith('http')?'_blank':'_self'} rel="noreferrer"
                          style={{ fontSize: 13, color: '#00c07a', textDecoration: 'none', fontWeight: 600 }}>{c.body}</a>
                      ) : (
                        <div style={{ fontSize: 13, color: '#00c07a', fontWeight: 600 }}>{c.body}</div>
                      )}
                      <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 2 }}>{c.sub}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right — form */}
              <div className="md:col-span-2">
                <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 20, padding: '40px' }}>
                  {sent ? (
                    <div style={{ textAlign: 'center', padding: '40px 0' }}>
                      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'center' }}><Icon name="checkCircle" size={48} color="#00c07a" /></div>
                      <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', marginBottom: 12 }}>Message received!</h2>
                      <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.7, maxWidth: 340, margin: '0 auto 24px' }}>
                        Thanks for reaching out. Our team will get back to you within 24 hours. In the meantime, feel free to explore SpacioHub.
                      </p>
                      <a href="https://go.spaciohub.com" target="_blank" rel="noreferrer" className="btn btn-primary">Try it free for 14 days →</a>
                    </div>
                  ) : (
                    <>
                      <h2 style={{ fontSize: 20, fontWeight: 700, color: '#0f172a', marginBottom: 6 }}>Send us a message</h2>
                      <p style={{ fontSize: 13, color: '#94a3b8', marginBottom: 28 }}>Fill in the form and we'll be in touch shortly.</p>

                      <form onSubmit={handleSubmit}>
                        {/* Name + Email */}
                        <div className="form-row-2" style={{ marginBottom: 14 }}>
                          <div className="form-group" style={{ margin: 0 }}>
                            <label>Full Name *</label>
                            <input value={form.name} onChange={e=>set('name',e.target.value)} placeholder="Jane Smith" required />
                          </div>
                          <div className="form-group" style={{ margin: 0 }}>
                            <label>Work Email *</label>
                            <input type="email" value={form.email} onChange={e=>set('email',e.target.value)} placeholder="jane@company.com" required />
                          </div>
                        </div>

                        {/* Phone + Company */}
                        <div className="form-row-2" style={{ marginBottom: 14 }}>
                          <div className="form-group" style={{ margin: 0 }}>
                            <label>Phone Number</label>
                            <input value={form.phone} onChange={e=>set('phone',e.target.value)} placeholder="+971 50 000 0000" />
                          </div>
                          <div className="form-group" style={{ margin: 0 }}>
                            <label>Company Name</label>
                            <input value={form.company} onChange={e=>set('company',e.target.value)} placeholder="Acme Corp" />
                          </div>
                        </div>

                        {/* Plan + Source */}
                        <div className="form-row-2" style={{ marginBottom: 14 }}>
                          <div className="form-group" style={{ margin: 0 }}>
                            <label>Plan Interest</label>
                            <select value={form.plan} onChange={e=>set('plan',e.target.value)} style={{ color: form.plan ? '#0f172a' : '#9ca3af' }}>
                              <option value="">Select a plan...</option>
                              {PLANS.map(p => <option key={p} value={p}>{p}</option>)}
                            </select>
                          </div>
                          <div className="form-group" style={{ margin: 0 }}>
                            <label>How did you hear about us?</label>
                            <select value={form.source} onChange={e=>set('source',e.target.value)} style={{ color: form.source ? '#0f172a' : '#9ca3af' }}>
                              <option value="">Select...</option>
                              {SOURCES.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                          </div>
                        </div>

                        {/* Message */}
                        <div className="form-group">
                          <label>Message *</label>
                          <textarea value={form.message} onChange={e=>set('message',e.target.value)} placeholder="Tell us about your workspace — how many rooms, team size, what you're looking for..." required style={{ height: 100 }} />
                        </div>

                        {error && <p style={{ color: '#ef4444', fontSize: 13, marginBottom: 12 }}>{error}</p>}

                        <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
                          {loading ? 'Sending...' : 'Send message →'}
                        </button>

                        <p style={{ fontSize: 11, color: '#94a3b8', textAlign: 'center', marginTop: 12 }}>
                          We respect your privacy. No spam, ever. See our <a href="/privacy" style={{ color: '#94a3b8' }}>Privacy Policy</a>.
                        </p>
                      </form>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Office map */}
            <div style={{ marginTop: 32, background: '#fff', border: '1px solid #e2e8f0', borderRadius: 14, overflow: 'hidden' }}>
              <iframe
                title="Riser Technologies office on Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.4!2d55.3350694!3d25.2604811!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5d0022b518c3%3A0xd88de38497821a7f!2z2YXYsdmD2LIg2KfYsdmD2KfZhiDZhNmE2KfYudmF2KfZhCDZgdix2Lkg2KjZiNix2LPYudmK2K8!5e0!3m2!1sen!2sae!4v1797873475680!5m2!1sen!2sae"
                style={{ display: 'block', width: '100%', height: 360, border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
