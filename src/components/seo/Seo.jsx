import { site, absoluteUrl } from '@/config/site'

/**
 * Per-route metadata using React 19's native <title>/<meta>/<link> hoisting (no Helmet).
 * Canonical + og:url are emitted only when VITE_SITE_URL is configured (never guessed).
 * Prerendering (to put these in the initial HTML) is a separate, not-yet-approved step.
 */
export default function Seo({ title, description, path = '/', noindex = false, type = 'website', jsonLd }) {
  const fullTitle = title ? `${title} | ${site.shortName}` : `${site.name} (${site.shortName}) | ${site.tagline}`
  const url = absoluteUrl(path)
  return (
    <>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      {noindex ? <meta name="robots" content="noindex,follow" /> : <meta name="robots" content="index,follow,max-image-preview:large" />}
      {url && <link rel="canonical" href={url} />}
      <meta property="og:site_name" content={site.name} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      {url && <meta property="og:url" content={url} />}
      <meta property="og:locale" content="en" />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={fullTitle} />
      {description && <meta name="twitter:description" content={description} />}
      {[].concat(jsonLd || []).map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}
    </>
  )
}
