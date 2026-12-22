import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'

const SITE = 'SpacioHub'
const BASE_URL = 'https://www.spaciohub.com'
const DEFAULT_IMAGE = `${BASE_URL}/og-default.png`
const DEFAULT_DESC = 'SpacioHub is a smart workspace management platform for UAE & GCC businesses. Room booking, visitor management, door displays, AI scheduling & energy analytics. Cloud or on-premise. Free 14-day trial.'

export default function SEO({
  title,
  description = DEFAULT_DESC,
  image = DEFAULT_IMAGE,
  path,
  type = 'website',
  noIndex = false,
  jsonLd,
}) {
  // Pages that don't pass a path still get their own address, not the home page's.
  const { pathname } = useLocation()
  // Many page titles already name SpacioHub; don't add it a second time.
  const fullTitle = title
    ? (title.includes(SITE) ? title : `${title} | ${SITE}`)
    : `${SITE} — Room Booking & Workspace Management Software | Dubai, UAE`
  const url = `${BASE_URL}${path ?? pathname}`

  return (
    <Helmet>
      {/* Basic */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {/* A "not found" page has no address of its own, so no canonical. */}
      {!noIndex && <link rel="canonical" href={url} />}
      {noIndex && <meta name="robots" content="noindex,nofollow" />}

      {/* Open Graph */}
      <meta property="og:type"        content={type} />
      <meta property="og:title"       content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image"       content={image} />
      <meta property="og:url"         content={url} />
      <meta property="og:site_name"   content={SITE} />
      <meta property="og:locale"      content="en_AE" />

      {/* Twitter Card */}
      <meta name="twitter:card"        content="summary_large_image" />
      <meta name="twitter:title"       content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image"       content={image} />

      {/* Extra */}
      <meta name="theme-color" content="#0cb8b6" />

      {/* Page-specific structured data (Article, FAQPage, ...). "<" is escaped so
          the text can never close the script tag early. */}
      {jsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(jsonLd).replace(/</g, '\\u003c')}
        </script>
      )}
    </Helmet>
  )
}
