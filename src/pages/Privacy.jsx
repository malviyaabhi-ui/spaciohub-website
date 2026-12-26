import React from 'react'
import SEO from '../components/SEO'
import policy from './privacyPolicy.html?raw'

// The policy text lives in privacyPolicy.html: the only copy. Change the date below when it changes.
const CSS = `
.policy h2{font-size:20px;font-weight:700;color:#0f172a;margin:40px 0 12px}
.policy h2:first-child{margin-top:0}
.policy p{font-size:15px;color:#374151;line-height:1.75;margin-bottom:16px}
.policy ul{margin:0 0 16px 24px;list-style:disc}
.policy li{font-size:15px;color:#374151;line-height:1.7;margin-bottom:6px}
.policy a{color:#007a4d;text-decoration:underline}
`

export default function Privacy() {
  return (
    <>
      <SEO title="Privacy Policy — SpacioHub" description="SpacioHub Privacy Policy — how we collect, use, and protect your data." path="/privacy" />
      <style>{CSS}</style>
      <main style={{ paddingTop: 64, fontFamily: 'Inter,sans-serif' }}>
        <section style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0', padding: '64px 0' }}>
          <div className="container" style={{ maxWidth: 760, margin: '0 auto' }}>
            <span className="tag">Legal</span>
            <h1 className="h1" style={{ marginBottom: 12 }}>Privacy Policy</h1>
            <p style={{ fontSize: 14, color: '#64748b' }}>Last updated: December 27, 2026</p>
          </div>
        </section>
        <section style={{ padding: '64px 0', background: '#fff' }}>
          <div className="container" style={{ maxWidth: 760, margin: '0 auto' }}>
            <p style={{ fontSize: 15, color: '#374151', lineHeight: 1.75, marginBottom: 40 }}>
              SpacioHub is a workspace management platform. We take your privacy seriously. This policy explains what data we collect, how we use it, and your rights.
            </p>
            <div className="policy" dangerouslySetInnerHTML={{ __html: policy }} />
          </div>
        </section>
      </main>
    </>
  )
}
