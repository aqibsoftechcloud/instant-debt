/**
 * Single source of truth for site-wide facts.
 * Only values supplied/verified by IDMS belong here. Empty = not yet provided; the UI then omits it.
 */
export const site = {
  name: 'Instant Debt Management Services',
  shortName: 'IDMS',
  tagline: 'Debt settlement in Dubai and the UAE',
  // Set VITE_SITE_URL (e.g. https://example.com) at build time to enable canonical + og:url. No trailing slash.
  url: (import.meta.env.VITE_SITE_URL || '').replace(/\/$/, ''),
  locale: 'en',

  // Contact channels. NOTHING here has been supplied yet - do not invent. Fill in to show them everywhere.
  contact: {
    phone: '', // e.g. '+971...'
    whatsapp: '', // wa.me number, digits only
    email: '',
    address: '',
    hours: '',
  },

  // Where enquiry-form submissions are POSTed as JSON. Set VITE_LEAD_ENDPOINT at build time (e.g. a form service
  // or your own API). Empty = form validates but cannot deliver, and tells the visitor so (never a fake success).
  leadEndpoint: import.meta.env.VITE_LEAD_ENDPOINT || '',

  // Figures supplied by the client for the hero trust indicators. Reused on service pages (single source).
  trust: [
    { figure: '100%', label: 'Secure', detail: 'Confidential process' },
    { figure: '5000+', label: 'Happy clients', detail: '' },
    { figure: '15+ Years', label: 'Experience', detail: '' },
  ],
}

export const absoluteUrl = (path = '/') => (site.url ? `${site.url}${path}` : '')
