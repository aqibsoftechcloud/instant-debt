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
  showForm: true,
  formService: 'credit-card-settlement', // preselects the CRM-supported service (service_id 7)
  overviewImage: { src: '/service-images/overview-credit-card-settlement.webp', alt: 'A small group of professionals around a table reviewing paperwork and discussing options', width: 960, height: 720 },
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
  showForm: true,
  formService: 'personal-loan-settlement', // preselects the CRM-supported service (service_id 8)
  overviewImage: { src: '/service-images/overview-personal-loan-settlement.webp', alt: 'Hands signing a document at a desk while loan paperwork is reviewed', width: 960, height: 720 },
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
    to: '/loan-settlement',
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

export const loanSettlement = {
  slug: 'loan-settlement',
  path: '/loan-settlement',
  breadcrumb: 'Loan Settlement',
  showForm: true,
  overviewImage: { src: '/service-images/overview-loan-settlement.webp', alt: 'An adviser in a dark suit going through a loan document with a client', width: 960, height: 720 },
  meta: {
    title: 'Loan Settlement in Dubai',
    description:
      'Loan settlement support in Dubai and the UAE. IDMS helps you access personal loans, including salary transfer, PDC and business loans, through its network of financial partners.',
  },
  hero: {
    eyebrow: 'Loan Settlement',
    title: 'Loan Settlement in Dubai',
    lead: 'We assist in securing personal loans, including salary transfer loans, PDC loans and business loans, through our network of financial partners. Tell us about your situation and we will explain your options.',
  },
  distinction: {
    text: 'Already have a personal loan you are struggling to repay? See our',
    linkLabel: 'Personal Loan Settlement service',
    to: '/personal-loan-settlement',
  },
  intro: {
    eyebrow: 'Overview',
    heading: 'What is our loan settlement service?',
    paragraphs: [
      'IDMS helps you access the right loan product for your situation. We assist in securing personal loans, including salary transfer loans, PDC loans and business loans, through our network of financial partners.',
      'Which products you can access, and on what rates and terms, depends on each case: your circumstances, your documents and the lender’s own criteria. That is why we start by understanding your situation, then explain your options before you decide anything.',
    ],
  },
  challenges: {
    eyebrow: 'Why people come to us',
    heading: 'Common challenges when arranging a loan',
    intro: 'Finding a suitable loan on your own can be harder than it looks.',
    items: [
      { title: 'Too many products to compare', text: 'Salary transfer, PDC and business loans each work differently, and it is hard to know which one fits your situation.' },
      { title: 'Unsure what you may be eligible for', text: 'Lenders apply their own criteria, so it is difficult to know where to apply before you start.' },
      { title: 'Paperwork and requirements', text: 'Each lender asks for its own documents, and a missing or incorrect item can slow an application down.' },
      { title: 'Terms that are hard to compare', text: 'Rates, repayment periods and charges differ between lenders, which makes the real cost of a loan hard to judge.' },
      { title: 'Dealing with lenders one by one', text: 'Approaching several institutions yourself takes time and effort, particularly alongside work and family.' },
      { title: 'Needing straight answers', text: 'Without clear guidance, it is hard to tell what is realistic and what to ask for.' },
    ],
  },
  help: {
    eyebrow: 'How we help',
    heading: 'How IDMS helps with your loan',
    intro: 'We guide you from your first conversation through to the lender’s decision.',
    points: [
      { title: 'We start with your situation', text: 'Our consultants analyze your financial situation so the options we discuss reflect what you actually need and can manage.' },
      { title: 'Access through our network', text: 'We work through a network of financial partners to help you reach the loan products that may suit you.' },
      { title: 'Salary transfer, PDC and business loans', text: 'We assist with a range of personal and business loan products, depending on your case.' },
      { title: 'Competitive rates and flexible terms', text: 'We aim to help you access competitive rates and flexible terms. What is available depends on your case and the lender.' },
      { title: 'One-to-one support', text: 'You speak with our team directly, so you can ask questions and understand each step.' },
    ],
  },
  process: {
    eyebrow: 'The process',
    heading: 'Loan settlement process',
    intro: 'Every case is different, but this is how we generally work with you.',
    steps: [
      { title: 'Share your details', text: 'Complete the form on this page with your name, contact details, nationality and the service you need. It takes a minute.' },
      { title: 'Free consultation', text: 'Our team contacts you to understand your situation, answer your questions and explain how the process works.' },
      { title: 'Review your needs', text: 'We look at the type of loan you are after and the details we need to assess your case.' },
      { title: 'Explore your options', text: 'We explain the products and lenders that may suit you, so you can decide how to proceed.' },
      { title: 'Application with a partner lender', text: 'If you decide to proceed, we help you prepare and submit your application through our network of financial partners.' },
      { title: 'Lender decision and terms', text: 'The lender reviews your application and decides whether to approve it. If it does, the rate and terms are set out for you to review.' },
    ],
    footnote: 'Steps and timing vary by case and lender.',
  },
  benefits: {
    eyebrow: 'Balanced view',
    heading: 'Benefits and considerations',
    benefits: [
      'Help understanding which loan products may fit your situation',
      'Access to a network of financial partners',
      'Support with salary transfer, PDC and business loans',
      'One-to-one guidance from our team',
      'A confidential process',
    ],
    considerations: [
      'Approval is never guaranteed. The lender decides whether to lend, and on what terms.',
      'Rates, terms and the amount available depend on your individual case and the lender’s criteria.',
      'Taking on a loan is a financial commitment. Make sure the repayments are affordable for you.',
      'Service charges, if any, are explained before you commit.',
      'You may also wish to take independent legal or financial advice before making a decision.',
    ],
  },
  why: {
    eyebrow: 'Why IDMS',
    heading: 'Why choose IDMS',
    intro: 'A clear, personal approach, explained at every step.',
    points: [
      { title: 'Network of partners', text: 'We work with a network of financial partners to help you access suitable loan products.' },
      { title: 'Case-by-case approach', text: 'We analyze your case individually rather than applying a fixed formula.' },
      { title: 'Confidential', text: 'Your information is handled through a confidential process.' },
    ],
  },
  faqs: [
    { q: 'What loans can IDMS help me with?', a: 'We assist in securing personal loans, including salary transfer loans, PDC loans and business loans, through our network of financial partners. Availability depends on your individual case.' },
    { q: 'Is this the same as personal loan settlement?', a: 'No. This service is about accessing a loan. If you already have a personal loan and want to explore settling it, please see our Personal Loan Settlement service.' },
    { q: 'Will I definitely be approved?', a: 'No. The lender decides whether to approve an application and on what terms. We help you understand your options and prepare, but cannot guarantee an outcome.' },
    { q: 'What rates and terms can I expect?', a: 'We aim to help you access competitive rates and flexible terms. What you are offered depends on your circumstances and the lender’s criteria.' },
    { q: 'What do I need to get started?', a: 'Just complete the short form on this page. Our team will contact you, explain what is needed for your case and answer your questions.' },
    { q: 'Is my information kept confidential?', a: 'Yes. Your information is handled through a confidential process.' },
  ],
  cta: {
    heading: 'Talk through your loan options with our team',
    description: 'Speak with our team to understand your options and find a loan solution suited to your financial situation.',
  },
}

export const debtCounselling = {
  slug: 'debt-counselling',
  path: '/debt-counselling',
  breadcrumb: 'Debt Counselling',
  showForm: true,
  overviewImage: { src: '/service-images/overview-debt-counselling.webp', alt: 'Two men smiling as they talk through a financial consultation across a table', width: 960, height: 720 },
  meta: {
    title: 'Debt Counselling in Dubai',
    description:
      'Debt counselling in Dubai and the UAE. IDMS consultants analyze your financial situation and create a personalized action plan in one-on-one meetings, so you can regain control over your debt.',
  },
  hero: {
    eyebrow: 'Debt Counselling',
    title: 'Debt Counselling in Dubai',
    lead: 'Professional guidance for your financial journey. Our expert consultants analyze your financial situation and provide tailored strategies to help you regain control over your debt.',
  },
  distinction: {
    text: 'Already know the kind of debt you want to resolve? See our',
    linkLabel: 'Credit Card Settlement service',
    to: '/credit-card-settlement',
  },
  intro: {
    eyebrow: 'Overview',
    heading: 'What is debt counselling?',
    paragraphs: [
      'Debt counselling is a one-to-one conversation with a specialist who looks at your whole financial picture, helps you understand where you stand and sets out the options open to you.',
      'At IDMS we offer one-on-one meetings to understand your needs and create a personalized action plan. What is right for you depends on your income, your commitments and the debts you hold, which is why we start by listening before we recommend anything.',
    ],
  },
  challenges: {
    eyebrow: 'Why people come to us',
    heading: 'Signs you may benefit from debt counselling',
    intro: 'You do not need to be in crisis to ask for guidance. These are some of the situations that bring people to us.',
    items: [
      { title: 'Not sure where you stand', text: 'Several debts, balances and due dates make it hard to see the full picture or know where to begin.' },
      { title: 'Repayments are getting harder', text: 'A change in income or new expenses can make existing monthly payments difficult to keep up with.' },
      { title: 'Debt that keeps growing', text: 'Interest and charges can mean the amount owed barely falls, even when you keep paying.' },
      { title: 'Worry about missed payments', text: 'Falling behind can lead to extra charges and added stress, and it is hard to know what to do next.' },
      { title: 'Unsure which option fits', text: 'Settlement, restructuring or a repayment plan work differently, and the right one depends on your case.' },
      { title: 'Wanting a plan, not guesswork', text: 'Without clear, tailored guidance it is difficult to judge what is realistic for your situation.' },
    ],
  },
  help: {
    eyebrow: 'How we help',
    heading: 'How IDMS supports you',
    intro: 'Our counselling is built around your situation, not a one-size-fits-all formula.',
    points: [
      { title: 'We analyze your situation', text: 'Our expert consultants review your financial situation so that any advice reflects what you can realistically manage.' },
      { title: 'Tailored strategies', text: 'We provide strategies designed to help you regain control over your debt, based on your circumstances.' },
      { title: 'One-on-one meetings', text: 'You speak directly with a consultant, so you can explain your needs and ask questions in your own words.' },
      { title: 'A personalized action plan', text: 'We create an action plan for your case, so you know what to do next and why.' },
      { title: 'Clear options', text: 'Where it helps, we explain the services that may suit you, such as credit card or personal loan settlement, before you decide.' },
    ],
  },
  process: {
    eyebrow: 'The process',
    heading: 'Debt counselling process',
    intro: 'Every case is different, but this is how we generally work with you.',
    steps: [
      { title: 'Share your details', text: 'Complete the form on this page with your name, contact details, nationality and the service you need. It takes a minute.' },
      { title: 'Free consultation', text: 'Our team contacts you to understand your situation, answer your questions and explain how the process works.' },
      { title: 'One-on-one meeting', text: 'You meet with a consultant to talk through your income, commitments and debts, and what you want to achieve.' },
      { title: 'Review your situation', text: 'Our consultants analyze the details you share so that their advice is based on your actual circumstances.' },
      { title: 'Your personalized action plan', text: 'We set out tailored strategies and the options open to you, so you can decide how to move forward.' },
      { title: 'Next steps', text: 'If you decide to proceed with one of our services, we explain what is involved and any service charges before you commit.' },
    ],
    footnote: 'Steps and timing vary by case.',
  },
  benefits: {
    eyebrow: 'Balanced view',
    heading: 'Benefits and considerations',
    benefits: [
      'A clear view of your financial situation and options',
      'Tailored strategies instead of a generic plan',
      'One-on-one time with an expert consultant',
      'A personalized action plan for your case',
      'A confidential process',
    ],
    considerations: [
      'Counselling provides guidance. It does not by itself reduce or remove what you owe.',
      'The options available, and the outcome of any of them, depend on your individual case and your creditors.',
      'Some options, such as settlement, may affect your credit score and credit history.',
      'If you decide to proceed with a service, we explain any service charges before you commit.',
      'You may also wish to take independent legal or financial advice before making a decision.',
    ],
  },
  why: {
    eyebrow: 'Why IDMS',
    heading: 'Why choose IDMS',
    intro: 'A personal, transparent approach, explained at every step.',
    points: [
      { title: 'Expert consultants', text: 'Our consultants analyze your situation and provide strategies tailored to you.' },
      { title: 'Case-by-case approach', text: 'We look at your case individually rather than applying a fixed formula.' },
      { title: 'Confidential', text: 'Your information is handled through a confidential process.' },
    ],
  },
  faqs: [
    { q: 'What is debt counselling?', a: 'It is a one-to-one conversation with a consultant who reviews your financial situation, explains your options and helps you create a personalized action plan.' },
    { q: 'What happens in a one-on-one meeting?', a: 'We listen to your situation and needs, review the details you share and discuss strategies to help you regain control over your debt.' },
    { q: 'Will counselling reduce what I owe?', a: 'Counselling itself is guidance and advice. Whether a creditor agrees to different terms depends on your case and the creditor, and no outcome can be guaranteed.' },
    { q: 'Is debt counselling different from settlement?', a: 'Yes. Counselling helps you understand your position and choose a route. Settlement, such as credit card or personal loan settlement, is one possible route where we negotiate with your creditor.' },
    { q: 'Do I need to be behind on payments to get advice?', a: 'No. You can speak to us whenever you want clearer guidance on your debts, whether or not you have missed payments.' },
    { q: 'Is my information kept confidential?', a: 'Yes. Your information is handled through a confidential process.' },
  ],
  cta: {
    heading: 'Talk through your debt with a consultant',
    description: 'Speak with our team to understand your options and build a plan suited to your financial situation.',
  },
}
