# IDMS - Project Map (living document)

Stack: React 19, Vite 8, JavaScript/JSX, Tailwind v4 (CSS tokens), React Router 7, Lucide, Motion, GSAP + ScrollTrigger, Lenis. No backend, no database, no CMS.

## Routes (`src/routes/router.jsx`)
| Route | Page | Notes |
|---|---|---|
| `/` | `pages/Home.jsx` | hero, services, testimonials, FAQ, final CTA |
| `/credit-card-settlement` | `pages/CreditCardSettlement.jsx` | `ServicePage` template + `content/services.js` |
| `/personal-loan-settlement` | `pages/PersonalLoanSettlement.jsx` | same template |
| `/blogs` | `pages/Blogs.jsx` | listing; no real articles yet |
| `/blogs/:slug` | `pages/BlogPost.jsx` | detail template; unknown slug -> 404 |
| `/contact` | `pages/Contact.jsx` | renders only contact channels present in `config/site.js` |
| `*` | `pages/NotFound.jsx` | noindex |
Secondary routes are lazy-loaded.

## Where things live
- Design tokens, fonts, utilities: `src/index.css` (fonts self-hosted in `src/assets/fonts`, OFL licences alongside). Logo (unmodified): `src/assets/brand/idms-logo.png`.
- Copy: `src/content/home.js`, `src/content/services.js`, `src/content/blog.js`. Components contain no hard-coded page copy.
- Site facts: `src/config/site.js` (contact channels - EMPTY until supplied; trust figures; `VITE_SITE_URL` for canonical/og:url). Navigation: `src/config/navigation.js`.
- Layout: `components/layout/{Header,ServicesMenu,MobileMenu,Footer,Logo}.jsx`, `layouts/MainLayout.jsx` (skip link, route focus/scroll, fade, MotionConfig reducedMotion, Lenis provider).
- Sections: `components/sections/{Hero,ServicesSection,Testimonials,FaqSection,CtaSection,ServicePage}.jsx`. UI: `components/ui/{Button,Accordion,Breadcrumbs,SectionHeading}.jsx`. Blog: `components/blog/BlogCard.jsx`.
- Forms: `components/forms/LeadForm.jsx` is the ONE reusable enquiry form (name, email, phone, nationality, required service). Used in the homepage hero (`source="home-hero"`) and on `/contact` (`source="contact-page"`). Options live in `content/forms.js` (Credit Card Settlement, Personal Loan Settlement); submission in `lib/submitLead.js`. Props: `source`, `heading`, `headingLevel`, `id`, `className`. Compact navy card, white fields, floating in-field labels.
- Motion: `components/motion/{Reveal,SmoothScrollProvider}.jsx` (Motion for reveals/UI, Lenis lazy + off under reduced-motion, GSAP ScrollTrigger lazy-loaded only for the hero arc).
- SEO: `components/seo/Seo.jsx` (React 19 native head tags; canonical/og:url only when `VITE_SITE_URL` set), `components/seo/jsonLd.js` (FAQPage, BreadcrumbList).

## Content provenance
- Supplied by IDMS (verbatim): hero text, trust figures, services, 4 testimonials (incl. the "IMDS" spelling in testimonial 1), 6 FAQs, final CTA.
- Drafted for IDMS review (general, hedged; no percentages/guarantees/named banks): all body copy on the two service pages, footer disclaimer, meta descriptions, process steps (only the "5-7 working days" and "no upfront fees" points are IDMS facts).

## Form delivery (needs a decision)
There is no backend. `submitLead()` POSTs JSON to `VITE_LEAD_ENDPOINT` (set at build time). Until that is set the form validates but tells the visitor the request was NOT sent (never a fake success). Payload: name, email, phone, nationality, service, serviceLabel, source, page, submittedAt.

## Open items
See the final implementation report: contact details, real blog content, reversed/SVG logo, favicon, OG image, site URL, legal pages, prerendering (not started, per SEO-STRATEGY.md), approval of drafted copy.
