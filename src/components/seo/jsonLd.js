import { absoluteUrl } from '@/config/site'

export const faqJsonLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
})

export const breadcrumbJsonLd = (crumbs) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.label,
    ...(absoluteUrl(c.to) ? { item: absoluteUrl(c.to) } : {}),
  })),
})

/**
 * Client-approved Organization schema, emitted once on every page by Seo.jsx (no other Organization markup exists).
 */
export const organizationJsonLd = (siteUrl) => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Instant Debt Settlement',
  url: `${siteUrl}/`,
  areaServed: { '@type': 'Country', name: 'United Arab Emirates' },
  address: { '@type': 'PostalAddress', addressCountry: 'AE' },
})

/** BlogPosting for a published article. No author or dates are included because none have been supplied by IDMS. */
export const blogPostingJsonLd = ({ post, url, imageUrl, organizationName }) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: post.title,
  description: post.excerpt,
  ...(url ? { url, mainEntityOfPage: { '@type': 'WebPage', '@id': url } } : {}),
  ...(imageUrl ? { image: imageUrl } : {}),
  articleSection: post.category,
  inLanguage: 'en',
  publisher: { '@type': 'Organization', name: organizationName },
})
