import { site, absoluteUrl } from '@/config/site'
import { pageMeta } from '@/config/seo'
import { organizationJsonLd } from './jsonLd'

/**
 * Per-route metadata using React 19's native <title>/<meta>/<link> hoisting (no Helmet).
 * Canonical + og:url are emitted only when VITE_SITE_URL is configured (never guessed).
 * In production these tags are prerendered into each page's static HTML (scripts/prerender.mjs) and adopted by React on hydration.
 */
export default function Seo({ title, description, path: pathProp, noindex = false, canonical = true, type = 'website', image, imageAlt, jsonLd }) {
  const fullTitle = title ? `${title} | ${site.shortName}` : `${site.name} (${site.shortName}) | ${site.tagline}`
  const path = pathProp ?? '/'
  // Pages with no route of their own (e.g. the 404) get no canonical / og:url rather than pointing at the homepage.
  const url = pathProp === undefined ? '' : absoluteUrl(path)
  // Approved per-page <title> / meta description (src/config/seo.js) override only those two tags; other tags are unchanged.
  // og:image needs both the production domain and an image path (the post's own cover, else the site-wide image).
  const imagePath = image || site.ogImage
  const ogImage = imagePath ? absoluteUrl(imagePath) : ''
  const ogImageAlt = imageAlt || site.ogImageMeta.alt
  const approved = pathProp === undefined ? undefined : pageMeta[pathProp]
  const metaTitle = approved?.title ?? fullTitle
  const metaDescription = approved?.description ?? description
  const ogTitle = approved?.og?.title ?? metaTitle
  const ogDescription = approved?.og?.description ?? metaDescription
  return (
    <>
      <title>{metaTitle}</title>
      {metaDescription && <meta name="description" content={metaDescription} />}
      {noindex ? <meta name="robots" content="noindex,follow" /> : <meta name="robots" content="index,follow,max-image-preview:large" />}
      {url && canonical && <link rel="canonical" href={url} />}
      <meta name="geo.region" content="AE" />
      <meta name="geo.placename" content="United Arab Emirates" />
      <meta property="og:site_name" content={site.brandName} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={ogTitle} />
      {ogDescription && <meta property="og:description" content={ogDescription} />}
      {url && <meta property="og:url" content={url} />}
      {ogImage && (
        <>
          <meta property="og:image" content={ogImage} />
          {ogImage.startsWith('https://') && <meta property="og:image:secure_url" content={ogImage} />}
          <meta property="og:image:type" content={/\.webp($|\?)/i.test(imagePath) ? 'image/webp' : /\.png($|\?)/i.test(imagePath) ? 'image/png' : site.ogImageMeta.type} />
          <meta property="og:image:width" content={String(site.ogImageMeta.width)} />
          <meta property="og:image:height" content={String(site.ogImageMeta.height)} />
          <meta property="og:image:alt" content={ogImageAlt} />
        </>
      )}
      <meta property="og:locale" content={site.ogLocale} />
      <meta name="twitter:card" content={ogImage ? 'summary_large_image' : 'summary'} />
      <meta name="twitter:title" content={ogTitle} />
      {ogDescription && <meta name="twitter:description" content={ogDescription} />}
      {ogImage && <meta name="twitter:image" content={ogImage} />}
      {ogImage && <meta name="twitter:image:alt" content={ogImageAlt} />}
      {[].concat(site.url ? organizationJsonLd(site.url) : [], jsonLd || []).map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
      ))}
    </>
  )
}
