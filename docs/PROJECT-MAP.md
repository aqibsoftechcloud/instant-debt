# IDMS - Project Map (living document)

Stack: React 19, Vite 8, JavaScript/JSX, Tailwind v4 (CSS tokens), React Router 7, Lucide, Motion, GSAP + ScrollTrigger, Lenis. No backend, no database, no CMS.

## Routes (`src/routes/router.jsx`)
| Route | Page | Notes |
|---|---|---|
| `/` | `pages/Home.jsx` | hero, services, testimonials, FAQ, final CTA |
| `/credit-card-settlement` | `pages/CreditCardSettlement.jsx` | `ServicePage` template + `content/services.js` |
| `/personal-loan-settlement` | `pages/PersonalLoanSettlement.jsx` | same template |
| `/blogs` | `pages/Blogs.jsx` | listing of published articles (10); indexable and in the sitemap |
| `/blogs/:slug` | `pages/BlogPost.jsx` | detail template; unknown slug -> 404 |
| `/contact` | `pages/Contact.jsx` | renders only contact channels present in `config/site.js` |
| `*` | `pages/NotFound.jsx` | noindex |
Secondary routes are lazy-loaded.

## Where things live
- Design tokens, fonts, utilities: `src/index.css` (fonts self-hosted in `src/assets/fonts`, OFL licences alongside). Logo (unmodified): `src/assets/brand/idms-logo.png`.
- Copy: `src/content/home.js`, `src/content/services.js`, `src/content/blog.js`. Components contain no hard-coded page copy.
- Site facts: `src/config/site.js` (contact channels - EMPTY until supplied; trust figures; `VITE_SITE_URL` for canonical/og:url). Navigation: `src/config/navigation.js`.
- Layout: `components/layout/{Header,MobileMenu,Footer,Logo}.jsx`, `layouts/MainLayout.jsx` (skip link, route focus/scroll, fade, MotionConfig reducedMotion, Lenis provider).
- Sections: `components/sections/{Hero,ServicesSection,Testimonials,FaqSection,CtaSection,ServicePage}.jsx`. UI: `components/ui/{Button,Accordion,Breadcrumbs,SectionHeading}.jsx`. Blog: `components/blog/BlogCard.jsx`.
- Forms: `components/forms/LeadForm.jsx` is the ONE reusable enquiry form (name, email, phone, nationality, required service). Used in the homepage hero and on `/contact`. Options live in `content/forms.js` (Credit Card Settlement, Personal Loan Settlement); UTM/referrer capture in `lib/attribution.js`. Props: `heading`, `headingLevel`, `id`, `className`. Compact navy card, white fields, floating in-field labels.
- Motion: `components/motion/{Reveal,SmoothScrollProvider}.jsx` (Motion for reveals/UI, Lenis lazy + off under reduced-motion, GSAP ScrollTrigger lazy-loaded only for the hero arc).
- SEO: `components/seo/Seo.jsx` (React 19 native head tags; canonical/og:url only when `VITE_SITE_URL` set), `components/seo/jsonLd.js` (FAQPage, BreadcrumbList).

## Content provenance
- Supplied by IDMS (verbatim): hero text, trust figures, services, 4 testimonials (incl. the "IMDS" spelling in testimonial 1), 6 FAQs, final CTA.
- Drafted for IDMS review (general, hedged; no percentages/guarantees/named banks): all body copy on the two service pages, footer disclaimer, meta descriptions, process steps (only the "5-7 working days" and "no upfront fees" points are IDMS facts).

## Form delivery (needs a decision)
There is no backend of our own. The enquiry form does a standard HTML form POST (target: hidden iframe, no fetch/XHR, so no CORS) to LeadSyncPro: `site.leadEndpoint` in `config/site.js`. Fields: name, email, phone, nationality, service (+ honeypot `company`), hidden status=1, location_id=3, business_id=4, source_id=7, customer_type=new_customer, service_id (7 Credit Card Settlement / 8 Personal Loan Settlement), utm_source/campaign/medium/term and site_link. The browser cannot read the cross-origin response, so "success" means the POST was delivered (load event), with a 20s timeout showing an error.

## Open items
See the final implementation report: contact details, real blog content, reversed/SVG logo, favicon, OG image, site URL, legal pages, prerendering (not started, per SEO-STRATEGY.md), approval of drafted copy.

## Prerendering and deployment (Cloudflare Pages)
- `npm run build` = `vite build` (client) -> `vite build --ssr src/entry-server.jsx --outDir dist-ssr` -> `node scripts/prerender.mjs`.
- `scripts/prerender.mjs` renders every public route and published blog post to static HTML in `dist/` (`/x` -> `x.html`, `/` -> `index.html`), moves the head tags React hoists into `<head>`, and writes `404.html`, `sitemap.xml` (only indexable canonical URLs) and `robots.txt`. No Node runtime is needed after deployment.
- The client hydrates the prerendered markup (`src/main.jsx`). Browser-only values must be SSR-safe: use `useIsClient` / `useReducedMotionSsr` from `src/lib/ssrSafe.js`, never read `window`/`document` during render.
- Routes live in `src/routes/routes.jsx` (shared by client and server). Add new public static routes to `staticPaths` in `src/entry-server.jsx`.
- Cloudflare Pages: build command `npm run build`, output directory `dist`, Node 22 (`.node-version`), env `VITE_SITE_URL` + `VITE_OG_IMAGE` (also in `.env`). Do NOT add a catch-all `_redirects` SPA rule: it would turn the real 404 into a 200.

## Blog content format (src/content/blog.js)

- Ten client articles live in `posts`; add a post by adding an entry with `slug`, `title`, `category`, `image: cover(slug, alt)` and a `body` string.
- Body markup: `## ` h2, `### ` h3, `- ` bullet, `+ ` numbered item, `| a | b |` table row (first row is the header), blank line between paragraphs. Text is verbatim client copy.
- Covers: `public/blog-images/<slug>.webp` (1200x630, Unsplash photos; credits in `docs/BLOG-IMAGE-CREDITS.md`). Used for cards, the post header and og:image / twitter:image.
- Published posts are prerendered to `dist/blogs/<slug>.html` and listed in the sitemap automatically. No author or date is set, so none is output (BlogPosting JSON-LD omits both).
- Per-post meta overrides: see `docs/BLOG-META-PROPOSAL.md` (awaiting approval); add to `pageMeta` in `src/config/seo.js`.

## Service page imagery and forms

- Overview photos live in `public/service-images/overview-*.webp` (960x720, 4:3), home card photos in `card-*.webp` (800x400). Set per page via `overviewImage` in `src/content/services.js` and per card via `image` in `src/content/home.js`.
- `showForm: true` puts the hero LeadForm on a service page; `formService` preselects a service that has a LeadSyncPro id (credit-card-settlement = 7, personal-loan-settlement = 8). Debt Counselling and Loan Settlement have no CRM id, so no preselection.
- Radius tokens (`src/index.css`): control 6px (inputs), button 8px, card 12px, panel 16px (form containers).
