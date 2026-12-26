// Saves every public page as real HTML after `vite build`.
//
// Why: the site is a React app, so the raw HTML used to be an empty <div>.
// Google renders JavaScript (slowly); ChatGPT, Claude, Perplexity and most
// other crawlers do not, so they saw a blank page. Each page is now written
// to dist/<path>/index.html with its own text, title, description and canonical.
// The browser still starts the React app as before.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')

const { POSTS } = await import(pathToFileURL(path.join(root, 'src', 'pages', 'blogPosts.js')).href)

// Keep in step with the <Route>s in src/App.jsx and public/sitemap.xml.
// /help is left out: it only forwards visitors to the app's help pages
// (vercel.json sends /help to the app shell instead).
export const ROUTES = [
  '/',
  '/pricing',
  '/on-premises',
  '/roles',
  '/contact',
  '/platform/booking',
  '/platform/visitors',
  '/platform/door-display',
  '/hardware/spaciohub-one',
  '/hardware/spaciohub-tap',
  '/platform/signage',
  '/platform/analytics',
  '/platform/energy',
  '/platform/ai-booker',
  '/platform/integrations',
  '/use-cases/corporate',
  '/use-cases/coworking',
  '/use-cases/hotels',
  '/use-cases/resellers',
  '/blog',
  ...POSTS.map(p => `/blog/${p.slug}`),
  '/changelog',
  '/security',
  '/privacy',
  '/delete-account',
  '/terms',
  '/cookies',
]

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const { render } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href)

function page(url) {
  const { html, helmet } = render(url)
  const head = [helmet.title, helmet.meta, helmet.link, helmet.script].map(h => h.toString()).join('\n    ')
  let out = template
  // A page that sets its own robots rule (the "not found" page) replaces the default one.
  if (/<meta[^>]*name="robots"/.test(head)) out = out.replace(/<meta name="robots"[^>]*>\s*/, '')
  return out
    // Drop the home-page defaults that Helmet manages; this page's own tags replace them.
    .replace(/<title>[\s\S]*?<\/title>\s*/, '')
    .replace(/<(meta|link)\b[^>]*data-rh="true"[^>]*>\s*/g, '')
    .replace('</head>', `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`)
}

let failed = 0
for (const url of ROUTES) {
  try {
    const out = url === '/' ? path.join(dist, 'index.html') : path.join(dist, url, 'index.html')
    fs.mkdirSync(path.dirname(out), { recursive: true })
    fs.writeFileSync(out, page(url))
    console.log(`prerendered ${url}`)
  } catch (err) {
    failed++
    console.error(`prerender failed for ${url}: ${err.message}`)
  }
}

// The "not found" page. Vercel sends dist/404.html, with a 404 status, for any
// address that has no file of its own. Any path the site doesn't have will do here.
try {
  fs.writeFileSync(path.join(dist, '404.html'), page('/404'))
  console.log('prerendered 404.html')
} catch (err) {
  failed++
  console.error(`prerender failed for 404.html: ${err.message}`)
}
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
if (failed) {
  console.error(`${failed} page(s) failed to prerender`)
  process.exit(1)
}
