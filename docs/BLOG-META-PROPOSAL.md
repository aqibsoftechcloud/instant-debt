# Blog meta titles and descriptions: proposal for client approval

The client supplied the ten articles but **no meta titles or descriptions**. Until these are approved, each post uses an interim fallback:

- Title: `<article title> | IDMS` (long titles are likely to be truncated in search results)
- Description: the first sentence(s) of the article, verbatim (post 6 is 194 characters, over the usual ~155)

These are proposals only. They are **not** in the code. Once approved, add them to `pageMeta` in `src/config/seo.js`, keyed by `/blogs/<slug>`. The title is then used exactly, with no suffix, like the six approved pages.

Limits aimed for: title up to about 60 characters, description up to about 155. The wording stays within what the articles say. It makes no outcome guarantees and no statistics claims.

| # | Slug | Proposed title | Chars | Proposed description | Chars |
|---|------|----------------|-------|----------------------|-------|
| 1 | how-does-debt-settlement-work-in-dubai | How Debt Settlement Works in Dubai: UAE Guide | 45 | Learn how debt settlement works in Dubai: the steps involved, who it can suit and what to expect. A clear guide for UAE residents. | 130 |
| 2 | personal-loan-settlement-in-dubai-process-eligibility-benefits | Personal Loan Settlement in Dubai: Process & Benefits | 53 | Understand personal loan settlement in Dubai: how the process works, who may be eligible and the potential benefits. | 116 |
| 3 | credit-card-settlement-in-dubai-reduce-outstanding-debt | Credit Card Settlement in Dubai: Reduce Your Debt | 49 | See how credit card settlement in Dubai can help reduce outstanding card debt, and what the process involves. | 109 |
| 4 | unable-to-pay-personal-loan-in-dubai-debt-settlement-options | Can't Pay Your Personal Loan in Dubai? Your Options | 51 | Struggling with personal loan payments in Dubai? Explore the debt settlement options available and how to approach them. | 121 |
| 5 | debt-consolidation-vs-debt-settlement-in-dubai | Debt Consolidation vs Debt Settlement in Dubai | 46 | Compare debt consolidation and debt settlement in Dubai side by side, and see which approach may fit your situation. | 117 |
| 6 | negotiate-with-banks-credit-card-debt-settlement-uae | Negotiating Credit Card Debt Settlement with UAE Banks | 54 | Find out how to negotiate with your bank for a credit card debt settlement in the UAE, and what to prepare first. | 114 |
| 7 | what-happens-if-you-default-on-a-personal-loan-in-dubai | What Happens If You Default on a Personal Loan in Dubai? | 57 | Understand what can happen if you default on a personal loan in Dubai, and the options that may be open to you. | 111 |
| 8 | combine-payments-multiple-loans-credit-cards-dubai | Combine Payments on Multiple Loans & Cards in Dubai | 51 | Paying several loans and credit cards each month? Learn how people in Dubai combine payments and the options to consider. | 122 |
| 9 | things-not-to-do-when-settling-debt-in-dubai | 7 Things Not to Do When Settling Debt in Dubai | 46 | Avoid common mistakes when settling debt in Dubai. Read the seven things not to do before you start negotiating. | 112 |
| 10 | ways-to-eliminate-debt-in-dubai | Ways to Eliminate Debt in Dubai | 31 | Explore practical ways to eliminate debt in Dubai, from setting a monthly budget to getting help managing your debt. | 112 |

## Notes for the client

1. Post 9: the "7" comes from the client's own article title.
2. Post 10: the description follows the article's own steps (monthly budget; getting help to manage your debt).
3. Post 8 (source text, not meta): the article says "Using the example above… five banks", but no example precedes it in the supplied text. It is published verbatim. Please confirm whether text is missing.
4. The client articles have no author or publication date, so the BlogPosting structured data omits both. Google may report missing optional fields. Supply a real author and dates to add them.
5. Cover images are generated, branded illustrations (navy, with the white IDMS logo and a topic icon). They are not photographs. The alt text describes each cover.
