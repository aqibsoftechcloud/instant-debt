// Navigation structure. Every service now has its own dedicated page.
export const serviceLinks = [
  { label: 'Debt Counselling', to: '/debt-counselling', desc: 'One-to-one guidance on your options' },
  { label: 'Loan Settlement', to: '/loan-settlement', desc: 'Access to loan products' },
  { label: 'Credit Card Settlement', to: '/credit-card-settlement', desc: 'Negotiated, affordability-based settlement' },
  { label: 'Personal Loan Settlement', to: '/personal-loan-settlement', desc: 'Settle an existing personal loan' },
]

export const mainLinks = [
  { label: 'Home', to: '/', end: true },
  { label: 'Credit Card Settlement', to: '/credit-card-settlement' },
  { label: 'Personal Loan Settlement', to: '/personal-loan-settlement' },
  { label: 'Blogs', to: '/blogs', match: ['/blogs'] },
  { label: 'Contact Us', to: '/contact' },
]

export const consultationCta = { label: 'Get Free Consultation', to: '/contact' }
