/**
 * Single source of truth for site-wide facts.
 * Only values supplied/verified by IDMS belong here. Empty = not yet provided; the UI then omits it.
 */
export const site = {
  name: 'Instant Debt Management Services',
  shortName: 'IDMS',
  tagline: 'Debt settlement in Dubai and the UAE',
  // Production domain via VITE_SITE_URL (see .env). Drives canonical, og:url, og:image and the Organization schema. No trailing slash.
  url: (import.meta.env.VITE_SITE_URL || '').replace(/\/$/, ''),
  locale: 'en',
  // Open Graph share image: path under /public (VITE_OG_IMAGE) plus the details declared in the og:image:* tags. File: public/og-image.jpg (1200x630 JPEG).
  ogImage: import.meta.env.VITE_OG_IMAGE || '',
  ogImageMeta: {
    type: 'image/jpeg',
    width: 1200,
    height: 630,
    alt: 'Instant Debt Settlement - Debt Settlement Services in Dubai and UAE',
  },
  // Brand name used for og:site_name and the Organization structured data (client-approved).
  brandName: 'Instant Debt Settlement',
  ogLocale: 'en_AE',

  // Contact channels. NOTHING here has been supplied yet - do not invent. Fill in to show them everywhere.
  contact: {
    phone: '', // e.g. '+971...'
    whatsapp: '971563455474', // wa.me number, digits only
    email: '',
    address: '',
    hours: '',
  },

  // LeadSyncPro (external CRM). The enquiry form submits here with a standard HTML form POST (no fetch/XHR, so no CORS).
  leadEndpoint: 'https://www.leadsyncpro.com/integration/idms/crm-sem.php',

  // Figures supplied by the client for the hero trust indicators. Reused on service pages (single source).
  trust: [
    { figure: '100%', label: 'Secure', detail: 'Confidential process' },
    { figure: '5000+', label: 'Happy clients', detail: '' },
    { figure: '15+ Years', label: 'Experience', detail: '' },
  ],
}

export const absoluteUrl = (path = '/') => (site.url ? `${site.url}${path}` : '')
