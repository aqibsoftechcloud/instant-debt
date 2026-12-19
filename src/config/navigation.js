// Navigation structure. Debt Counselling / Loan Settlement have no dedicated pages yet,
// so they point at the homepage services section (never a broken link).
export const serviceLinks = [
  { label: 'Debt Counselling', to: '/#services', desc: 'One-to-one guidance on your options' },
  { label: 'Loan Settlement', to: '/#services', desc: 'Access to loan products' },
  { label: 'Credit Card Settlement', to: '/credit-card-settlement', desc: 'Negotiated, affordability-based settlement' },
  { label: 'Personal Loan Settlement', to: '/personal-loan-settlement', desc: 'Settle an existing personal loan' },
]

export const mainLinks = [
  { label: 'Home', to: '/', end: true },
  { label: 'Services', children: serviceLinks, match: ['/credit-card-settlement', '/personal-loan-settlement'] },
  { label: 'Blogs', to: '/blogs', match: ['/blogs'] },
  { label: 'Contact Us', to: '/contact' },
]

export const consultationCta = { label: 'Get Free Consultation', to: '/contact' }
