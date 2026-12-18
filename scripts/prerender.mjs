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

// Keep in step with the <Route>s in src/App.jsx and public/sitemap.xml.
// /help is left out: it only forwards visitors to the app's help pages.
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
  const head = [helmet.title, helmet.meta, helmet.link].map(h => h.toString()).join('\n    ')
  return template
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
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
if (failed) {
  console.error(`${failed} page(s) failed to prerender`)
  process.exit(1)
}
