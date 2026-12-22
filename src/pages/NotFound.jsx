import React from 'react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'

// Shown for any address the site doesn't have. The build saves it as
// dist/404.html, which Vercel sends with a real 404 status.
export default function NotFound() {
  return (
    <>
      <SEO
        title="Page not found | SpacioHub"
        description="This page doesn't exist on spaciohub.com."
        noIndex
      />
      <main style={{ paddingTop: 64, fontFamily: 'Inter,sans-serif' }}>
        <section style={{ background: 'linear-gradient(170deg,#f0fdf8 0%,#ffffff 60%,#f8fafc 100%)', padding: '120px 0 140px', textAlign: 'center' }}>
          <div className="container">
            <span className="tag">404</span>
            <h1 className="h1" style={{ fontSize: 'clamp(32px,5vw,52px)', marginBottom: 16 }}>Page not found</h1>
            <p className="lead" style={{ maxWidth: 480, margin: '0 auto 36px' }}>
              We couldn't find that page. It may have moved, or the address may be mistyped.
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/" className="btn btn-primary btn-lg">Go to the home page</Link>
              <Link to="/blog" className="btn btn-lg" style={{ border: '1.5px solid #e2e8f0', color: '#0f172a', textDecoration: 'none' }}>Read the blog</Link>
              <Link to="/contact" className="btn btn-lg" style={{ border: '1.5px solid #e2e8f0', color: '#0f172a', textDecoration: 'none' }}>Contact us</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
