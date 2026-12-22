import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { useModal } from '../components/ModalContext'
import SEO from '../components/SEO'
import { POSTS } from './blogPosts'
import { RenderContent, PostCard } from './Blog'
import NotFound from './NotFound'

const BASE_URL = 'https://www.spaciohub.com'
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

// "March 28, 2026" -> "2026-03-28", for the Article structured data.
function isoDate(date) {
  const [month, day, year] = date.replace(',', '').split(' ')
  return `${year}-${String(MONTHS.indexOf(month) + 1).padStart(2, '0')}-${day.padStart(2, '0')}`
}

function articleData(post) {
  const url = `${BASE_URL}/blog/${post.slug}`
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.seoDescription || post.excerpt,
    datePublished: isoDate(post.date),
    image: `${BASE_URL}/og-default.png`,
    url,
    mainEntityOfPage: url,
    articleSection: post.category,
    author: { '@type': 'Organization', name: 'SpacioHub', url: BASE_URL },
    publisher: { '@id': `${BASE_URL}/#organization` },
  }
}

// One blog post on its own address: /blog/<slug>
export default function BlogPost() {
  const { slug } = useParams()
  const { openModal } = useModal()
  const post = POSTS.find(p => p.slug === slug)
  if (!post) return <NotFound />

  return (
    <>
      <SEO
        title={post.seoTitle || `${post.title} | SpacioHub`}
        description={post.seoDescription || post.excerpt}
        path={`/blog/${post.slug}`}
        type="article"
        jsonLd={articleData(post)}
      />
      <main style={{ paddingTop: 64, fontFamily: 'Inter,sans-serif' }}>
        {/* Article hero */}
        <div style={{ background: `linear-gradient(135deg,${post.bg},#fff)`, borderBottom: '1px solid #e2e8f0', padding: '56px 0 40px' }}>
          <div className="container" style={{ maxWidth: 800, margin: '0 auto' }}>
            <Link to="/blog" style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#64748b', fontSize: 13, fontFamily: 'Inter,sans-serif', marginBottom: 28, textDecoration: 'none' }}>
              ← Back to Blog
            </Link>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: post.color, textTransform: 'uppercase', letterSpacing: '1px' }}>{post.category}</span>
            </div>
            <h1 style={{ fontSize: 'clamp(28px,4vw,46px)', fontWeight: 900, color: '#0f172a', marginBottom: 20, lineHeight: 1.15, letterSpacing: -1 }}>{post.title}</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: post.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800, color: '#fff' }}>S</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a' }}>SpacioHub Team</div>
                <div style={{ fontSize: 12, color: '#94a3b8' }}><time dateTime={isoDate(post.date)}>{post.date}</time> · {post.readTime}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Article body */}
        <section style={{ padding: '48px 0 80px', background: '#fff' }}>
          <div className="container" style={{ maxWidth: 800, margin: '0 auto' }}>
            <RenderContent blocks={post.content} openModal={openModal} />

            {/* Bottom nav */}
            <div style={{ marginTop: 48, paddingTop: 24, borderTop: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <Link to="/blog" style={{ border: '1px solid #e2e8f0', borderRadius: 8, padding: '8px 20px', fontSize: 13, color: '#64748b', fontFamily: 'Inter,sans-serif', textDecoration: 'none' }}>
                All posts
              </Link>
              <div style={{ display: 'flex', gap: 8 }}>
                <a href="https://linkedin.com/company/spaciohub" target="_blank" rel="noreferrer" style={{ padding: '8px 16px', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 12, color: '#64748b', textDecoration: 'none', fontWeight: 600 }}>Share on LinkedIn</a>
                <a href="https://twitter.com/spaciohub" target="_blank" rel="noreferrer" style={{ padding: '8px 16px', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 12, color: '#64748b', textDecoration: 'none', fontWeight: 600 }}>Share on X</a>
              </div>
            </div>

            {/* Related posts */}
            <div style={{ marginTop: 56 }}>
              <h2 style={{ fontSize: 18, fontWeight: 800, color: '#0f172a', marginBottom: 20 }}>More from SpacioHub</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {POSTS.filter(p => p.slug !== post.slug).slice(0, 2).map(p => (
                  <PostCard key={p.slug} post={p} />
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
