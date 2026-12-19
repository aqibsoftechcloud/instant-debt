/**
 * Dedicated service pages. Draft copy for IDMS review.
 * Company facts used here are ONLY those supplied by IDMS (no upfront fees, 5-7 working day initial plan,
 * major UAE banks subject to eligibility, affordability-based negotiation, trust figures in site config).
 * Everything else is general, hedged explanation of how settlement works - no percentages, guarantees or named banks.
 */

const sharedConsiderations = [
  'A settlement is never guaranteed. The creditor decides whether to agree, and on what terms.',
  'Settlement may affect your credit score and credit history. The impact depends on your repayment history, how the creditor reports and the terms agreed.',
  'Eligibility depends on your individual case, and the amount you may save depends on your total debt, your situation and the creditor’s willingness to negotiate.',
  'Service charges apply if you decide to proceed. We explain them before you commit.',
  'You may also wish to take independent legal or financial advice before making a decision.',
]

export const creditCardSettlement = {
  slug: 'credit-card-settlement',
  path: '/credit-card-settlement',
  breadcrumb: 'Credit Card Settlement',
  meta: {
    title: 'Credit Card Debt Settlement in Dubai',
    description:
      'Credit card debt settlement in Dubai and the UAE. IDMS negotiates with creditors based on your affordability and explains the process before discussing fees.',
  },
  hero: {
    eyebrow: 'Credit Card Settlement',
    title: 'Credit Card Debt Settlement in Dubai',
    lead: 'IDMS experts negotiate with creditors to settle credit card debts based on your affordability. Start with a conversation about your situation and the options open to you.',
  },
  intro: {
    eyebrow: 'Overview',
    heading: 'What is credit card settlement?',
    paragraphs: [
      'Credit card settlement is an arrangement between a cardholder and the card issuer to resolve an outstanding balance on agreed terms, instead of continuing with payments that have become difficult to sustain.',
      'Whether a bank agrees to a settlement, and on what terms, depends on each case: the amount owed, the cardholder’s financial situation and the bank’s own policies. That is why a settlement should be based on what you can realistically afford, and why it helps to have an experienced team handling the conversation.',
    ],
  },
  challenges: {
    eyebrow: 'The problem',
    heading: 'Common credit card debt challenges',
    intro: 'Credit card debt rarely builds up overnight. These are some of the pressures that make balances hard to manage.',
    items: [
      { title: 'Balances that keep growing', text: 'Interest and fees are added to unpaid balances, so the amount owed can rise even while you keep paying.' },
      { title: 'Minimum payments that go nowhere', text: 'When most of each payment covers interest and charges, the balance itself falls very slowly.' },
      { title: 'Several cards, several due dates', text: 'Managing multiple issuers makes it easy to miss a payment and add late charges.' },
      { title: 'A change in income', text: 'A reduced salary, a change of job or unexpected expenses can make existing repayments unaffordable.' },
      { title: 'Pressure from reminders and calls', text: 'Repeated contact from collections teams adds stress, and it is hard to know how to respond.' },
      { title: 'Not knowing your options', text: 'Without clear information it is difficult to judge what to ask the bank for, or what is realistic.' },
    ],
  },
  help: {
    eyebrow: 'How we help',
    heading: 'How IDMS helps negotiate with creditors',
    intro: 'IDMS experts negotiate with creditors to settle credit card debts based on your affordability.',
    points: [
      { title: 'We start with your situation', text: 'Our consultants analyze your financial situation so that any proposal reflects what you can realistically manage.' },
      { title: 'We deal with the bank for you', text: 'Our team communicates directly with banks and credit card companies to seek favorable terms.' },
      { title: 'Settlement based on affordability', text: 'We work towards a settlement arrangement that fits your circumstances, not a one-size-fits-all plan.' },
      { title: 'Clarity before any fees', text: 'We first explain the whole process and what we can achieve. Only after you are fully informed and decide to proceed do we discuss our service charges.' },
      { title: 'Experience with UAE banks', text: 'We work with major banks and financial institutions in the UAE, subject to individual case eligibility.' },
    ],
  },
  process: {
    eyebrow: 'The process',
    heading: 'Credit card settlement process',
    intro: 'Every case is different, but this is how we generally work with you.',
    steps: [
      { title: 'Free consultation', text: 'Tell us about your situation. We listen, answer your questions and explain how credit card settlement works.' },
      { title: 'Share your details', text: 'We ask for the details we need about your cards and outstanding balances so we can assess your case.' },
      { title: 'Case review and initial plan', text: 'After receiving all the necessary details, you can receive an initial settlement plan within 5–7 working days.' },
      { title: 'Understand your options and our charges', text: 'We explain what we can achieve and the potential implications. Only when you decide to proceed do we discuss service charges.' },
      { title: 'Negotiation with the creditor', text: 'We negotiate with your card issuer on your behalf, based on what you can afford. Timelines depend on your case and the bank’s preferences.' },
      { title: 'Agreement', text: 'If the bank agrees terms, the arrangement is set out so you know what is to be paid and when.' },
    ],
    footnote: 'Steps and timing vary by case and creditor.',
  },
  benefits: {
    eyebrow: 'Balanced view',
    heading: 'Benefits and considerations',
    benefits: [
      'A structured way to approach your bank, based on your affordability',
      'Specialists handle the negotiation and communication with creditors',
      'A clear explanation of the process before you commit',
      'No upfront service fees',
      'A confidential process',
    ],
    considerations: sharedConsiderations,
  },
  why: {
    eyebrow: 'Why IDMS',
    heading: 'Why choose IDMS',
    intro: 'A transparent approach, explained at every step before you commit.',
    points: [
      { title: 'No upfront fees', text: 'We do not ask for service fees upfront. We explain everything first.' },
      { title: 'Case-by-case approach', text: 'We analyze your case individually rather than applying a fixed formula.' },
      { title: 'Confidential', text: 'Your information is handled through a confidential process.' },
    ],
  },
  faqs: [
    { q: 'What is credit card settlement?', a: 'Credit card settlement is an arrangement in which the cardholder and the card issuer agree terms to resolve an outstanding balance. Whether the issuer agrees, and on what terms, depends on the individual case.' },
    { q: 'Which banks can you negotiate with?', a: 'We work with major banks and financial institutions in the UAE, subject to individual case eligibility. Whether a particular bank agrees to settle is the bank’s decision.' },
    { q: 'How long until I receive an initial plan?', a: 'After receiving all the necessary details, you can receive an initial settlement plan within 5–7 working days. The actual settlement timeline depends on individual cases and bank preferences.' },
    { q: 'Will settling a credit card affect my credit score?', a: 'It may. The impact depends on your existing repayment history, creditor reporting practices and the terms of the settlement. Our team helps you understand the potential implications before proceeding.' },
    { q: 'Do I have to pay anything upfront?', a: 'No, we do not ask for service fees upfront. We first explain the entire process. Only after you are fully informed and decide to proceed do we discuss our service charges.' },
    { q: 'How much could I save?', a: 'It depends on your total debt, your financial situation and the creditor’s willingness to negotiate. We assess each case individually and cannot promise a specific amount.' },
  ],
  cta: {
    heading: 'Talk through your credit card debt with our team',
    description: 'Speak with our team to understand your options and explore a settlement solution suited to your financial situation.',
  },
}

export const personalLoanSettlement = {
  slug: 'personal-loan-settlement',
  path: '/personal-loan-settlement',
  breadcrumb: 'Personal Loan Settlement',
  meta: {
    title: 'Personal Loan Settlement in Dubai',
    description:
      'Personal loan settlement in Dubai and the UAE. IDMS helps you work towards a settlement with your lender based on affordability, and explains the process before discussing fees.',
  },
  hero: {
    eyebrow: 'Personal Loan Settlement',
    title: 'Personal Loan Settlement in Dubai',
    lead: 'Struggling to keep up with a personal loan? IDMS helps you explore a settlement with your lender, based on what you can realistically afford.',
  },
  distinction: {
    text: 'This page is about settling a personal loan you already have. If you are looking for new loan arrangements, see our',
    linkLabel: 'Loan Settlement service',
    to: '/#services',
  },
  intro: {
    eyebrow: 'Overview',
    heading: 'What is personal loan settlement?',
    paragraphs: [
      'Personal loan settlement is an arrangement between a borrower and a lender to resolve an existing loan on agreed terms, typically when the original repayment schedule is no longer affordable.',
      'It is different from taking out a new loan or refinancing: the aim is to resolve a loan you already have, not to borrow more. Whether a lender agrees, and on what terms, depends on the individual case, including the amount owed, your circumstances and the lender’s policies.',
    ],
  },
  challenges: {
    eyebrow: 'The problem',
    heading: 'Common personal loan repayment challenges',
    intro: 'A loan that was manageable at the start can become a burden when circumstances change.',
    items: [
      { title: 'Instalments that no longer fit your income', text: 'A reduced salary, a change of job or new responsibilities can make a fixed monthly instalment hard to meet.' },
      { title: 'More than one loan or facility', text: 'Repaying several loans, cards or banking facilities at once stretches a monthly budget quickly.' },
      { title: 'Interest and charges that slow progress', text: 'When a large share of each payment goes to interest and charges, the outstanding amount falls slowly.' },
      { title: 'Missed instalments and the charges that follow', text: 'Once payments fall behind, late charges can add to what is owed and make catching up harder.' },
      { title: 'Uncertainty about what the bank will accept', text: 'It is hard to know what to ask for, or what a lender is likely to agree to, without experience.' },
      { title: 'Dealing with the lender alone', text: 'Negotiating by yourself, while under financial pressure, is stressful and easy to get wrong.' },
    ],
  },
  help: {
    eyebrow: 'How we help',
    heading: 'How IDMS helps with personal loan settlement',
    intro: 'We help you explore a settlement arrangement with your lender, based on your affordability.',
    points: [
      { title: 'We start with your situation', text: 'Our consultants analyze your financial situation and review your loan so any proposal reflects what you can realistically manage.' },
      { title: 'We communicate with the lender', text: 'Our team communicates directly with banks and financial institutions to seek favorable terms.' },
      { title: 'Settlement based on affordability', text: 'We work towards an arrangement that fits your circumstances.' },
      { title: 'Clarity before any fees', text: 'We first explain the whole process and what we can achieve. Only after you are fully informed and decide to proceed do we discuss our service charges.' },
      { title: 'Experience with UAE banks', text: 'We work with major banks and financial institutions in the UAE, subject to individual case eligibility.' },
    ],
  },
  process: {
    eyebrow: 'The process',
    heading: 'Personal loan settlement process',
    intro: 'Every case is different, but this is how we generally work with you.',
    steps: [
      { title: 'Free consultation', text: 'Tell us about your situation. We listen, answer your questions and explain how personal loan settlement works.' },
      { title: 'Share your details', text: 'We ask for the details we need about your loan and outstanding amount so we can assess your case.' },
      { title: 'Case review and initial plan', text: 'After receiving all the necessary details, you can receive an initial settlement plan within 5–7 working days.' },
      { title: 'Understand your options and our charges', text: 'We explain what we can achieve and the potential implications. Only when you decide to proceed do we discuss service charges.' },
      { title: 'Negotiation with the lender', text: 'We negotiate with your lender on your behalf, based on what you can afford. Timelines depend on your case and the bank’s preferences.' },
      { title: 'Agreement', text: 'If the lender agrees terms, the arrangement is set out so you know what is to be paid and when.' },
    ],
    footnote: 'Steps and timing vary by case and lender.',
  },
  benefits: {
    eyebrow: 'Balanced view',
    heading: 'Benefits and considerations',
    benefits: [
      'A structured way to approach your lender, based on your affordability',
      'Specialists handle the negotiation and communication with the lender',
      'A clear explanation of the process before you commit',
      'No upfront service fees',
      'A confidential process',
    ],
    considerations: ['A settlement resolves an existing loan; it does not provide new funds.', ...sharedConsiderations],
  },
  why: {
    eyebrow: 'Why IDMS',
    heading: 'Why choose IDMS',
    intro: 'A transparent approach, explained at every step before you commit.',
    points: [
      { title: 'No upfront fees', text: 'We do not ask for service fees upfront. We explain everything first.' },
      { title: 'Case-by-case approach', text: 'We analyze your case individually rather than applying a fixed formula.' },
      { title: 'Confidential', text: 'Your information is handled through a confidential process.' },
    ],
  },
  faqs: [
    { q: 'What is personal loan settlement?', a: 'It is an arrangement between a borrower and a lender to resolve an existing personal loan on agreed terms. Whether the lender agrees, and on what terms, depends on the individual case.' },
    { q: 'Is this the same as getting a new loan?', a: 'No. This service is about settling a personal loan you already have. If you are looking for loan arrangements, please see our Loan Settlement service or contact our team.' },
    { q: 'Which banks can you work with?', a: 'We work with major banks and financial institutions in the UAE, subject to individual case eligibility. Whether a particular lender agrees to settle is the lender’s decision.' },
    { q: 'How long until I receive an initial plan?', a: 'After receiving all the necessary details, you can receive an initial settlement plan within 5–7 working days. The actual settlement timeline depends on individual cases and bank preferences.' },
    { q: 'Will settling a personal loan affect my credit score?', a: 'It may. The impact depends on your existing repayment history, creditor reporting practices and the terms of the settlement. Our team helps you understand the potential implications before proceeding.' },
    { q: 'Do I have to pay anything upfront?', a: 'No, we do not ask for service fees upfront. We first explain the entire process. Only after you are fully informed and decide to proceed do we discuss our service charges.' },
  ],
  cta: {
    heading: 'Talk through your personal loan with our team',
    description: 'Speak with our team to understand your options and explore a settlement solution suited to your financial situation.',
  },
}
