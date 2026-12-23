// Client-approved <title> and <meta name="description"> text per page, used verbatim (no brand suffix added).
// Optional `og` overrides the Open Graph title/description for that page only (otherwise they match title/description).
// Keyed by route path. Pages not listed here keep the default behaviour in components/seo/Seo.jsx.
export const pageMeta = {
  '/': {
    title: 'Debt Settlement in Dubai & UAE',
    og: {
      title: 'Debt Settlement Services in UAE & Dubai | IDMS',
      description: 'Explore credit card settlement, personal loan settlement and debt counselling services across Dubai and the UAE.',
    },
    description:
      'Looking for debt settlement in Dubai or the UAE? IDMS provides credit card settlement, personal loan settlement and debt counselling support to help you explore suitable debt solutions.',
  },
  '/credit-card-settlement': {
    title: 'Credit Card Settlement in Dubai & UAE',
    description:
      'Struggling with credit card debt in Dubai or the UAE? IDMS offers credit card settlement guidance, debt negotiation and repayment support based on your financial situation.',
  },
  '/personal-loan-settlement': {
    title: 'Personal Loan Settlement in Dubai & UAE',
    description:
      'Need help managing personal loan debt in Dubai or the UAE? Explore personal loan settlement, debt negotiation and repayment solutions with IDMS.',
  },
  '/debt-counselling': {
    title: 'Debt Counselling in Dubai & UAE',
    description:
      'Get professional debt counselling in Dubai and across the UAE. IDMS helps you understand your financial situation and explore debt management, restructuring and settlement options.',
  },
  '/blogs': {
    title: 'Debt Settlement Blogs',
    description:
      'Read expert insights on debt settlement, credit card debt, personal loans, debt management and financial solutions in Dubai and across the UAE.',
  },
  '/contact': {
    title: 'Contact For Debt Settlement Services in Dubai & UAE',
    description:
      'Contact IDMS for credit card settlement, personal loan settlement and debt counselling services in Dubai and across the UAE. Get in touch with our team today.',
  },
}
