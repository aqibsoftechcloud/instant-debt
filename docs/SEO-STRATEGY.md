# Instant Debt (IDMS) - SEO & Rendering Strategy

Status: PROPOSAL for approval. Nothing implemented. Audience: global, English. Category: financial / debt consultancy.
Stack: React 19, Vite 8, JavaScript, Tailwind v4, React Router 7 (`createBrowserRouter` in `src/routes/router.jsx`).

Scope note: no live-site URL or business information has been provided yet. This document is therefore about **method and decisions**;
every business-specific item is marked **[NEEDS CONFIRMATION]**. No services, credentials, statistics or testimonials are assumed.

## 1. Position in one paragraph

A plain client-side React SPA is **not sufficient** for this site: crawlers other than Google render JS poorly or not at all (Bing is
inconsistent, and AI/answer-engine crawlers and social-link scrapers mostly do not execute JS), per-route `<title>`/meta/Open Graph tags must exist
in the *initial HTML*, and a YMYL (financial) site must be fast and crawlable without relying on a rendering queue. Recommendation: **keep Vite + React and add
build-time static prerendering (SSG) of every public route**, with a small amount of server/CDN configuration. Do not migrate to Next.js unless the
requirements in section 3.3 appear. Details and comparison below.

## 2. Rendering strategy options

### Option A - Vite SPA + build-time static prerendering (SSG)  **<- recommended**
Every public route is rendered to static HTML at build time (React `renderToString` against the same route tree), hydrated on the client.
Two ways to do it:
- **A1. Small custom prerender script** (Node, no new dependency): uses `react-dom/server` + React Router's `createStaticHandler`/`createStaticRouter`
  (both ship in the already-installed `react-router`), a route manifest (`src/seo/routes.js`) as the single source for titles/descriptions/JSON-LD/sitemap,
  and a Vite SSR build of the entry. ~150 lines we own and understand. Needs the client entry split into `entry-client.jsx` / `entry-server.jsx`.
- **A2. `vite-react-ssg`** (community plugin; adds 1-2 dependencies for it and head management). Less code, less control, ties routing to the plugin's API
  (would require changing how the router is created) and adds supply-chain surface. Choose only if the route count/complexity grows (e.g. a CMS-driven blog).

I recommend **A1**: no new libraries (matches "avoid unnecessary dependencies"), small route count, fully predictable. A short **spike (half a day)** must validate:
React Router static handler with our data-less routes, hydration without mismatch, GSAP/Lenis/`window` guarded for SSR (they only run in effects),
and `npm run build` still produces a deployable `dist/`. If the spike fails we fall back to A2. *I have not run this spike yet; this is a reasoned recommendation, not a tested result.*

Head tags: A1 writes route metadata into each generated `index.html` at build time (so crawlers and scrapers see it); on client navigation,
React 19's built-in `<title>`, `<meta>`, `<link>` elements update the head. No Helmet library needed.

### Option B - Pure static site generation with a different tool (Astro/11ty) with React islands
Best-in-class HTML and performance, but it is a **different architecture**, would discard the working Vite/React Router app, and splits the codebase between
Astro pages and React islands - conflicts with "preserve the existing architecture". Not recommended.

### Option C - Migrate to Next.js (static export or SSR)
Strongest built-in SEO tooling (Metadata API, `sitemap.ts`, `next/image`, ISR). Also: Skiper UI and Vengeance UI are authored for Next.js, so porting
their components would be easier. Costs: rewrite routing (React Router -> App Router), different build/deploy model (Node host or static export limits),
RSC/`"use client"` boundaries with GSAP/Lenis/Motion, bigger framework runtime, JS/JSX supported but ecosystem is TS-first. **Not approved; do not migrate.**
Reconsider only per 3.3.

### 3. Comparison

| Criterion | A. Vite + prerender (SSG) | B. Astro/11ty | C. Next.js |
|---|---|---|---|
| SEO effectiveness (crawlable HTML, meta per route) | High for static pages | Highest | High (highest with SSR/ISR) |
| Initial-load performance / Core Web Vitals | Good; full React bundle hydrates (mitigate with route-splitting) | Best (ships little JS) | Good; larger baseline runtime |
| Fits existing project | **Yes, additive** | No, rewrite | No, rewrite |
| Dev complexity | Low-medium (one-time prerender setup) | High (new stack) | Medium-high (migration + RSC rules) |
| Maintenance | Own ~150 lines of build tooling (or one plugin) | Two paradigms | Framework upgrades, Next conventions |
| Dynamic/personalised content | Client-side fetch only | Islands | Native SSR/ISR |
| Deployment | **Any static host/CDN** (Netlify, Cloudflare Pages, Vercel, S3+CDN) + SPA fallback/redirect rules | Static host | Node host or static export |
| New dependencies | **0** (A1) / 1-2 (A2) | many | many |
| Risk to the animation toolkit | Low (effects client-only) | Medium | Medium (client boundaries) |

### 3.3 When to reconsider Next.js (explicit triggers)
Need per-request SSR (geo-/user-personalised pages), a large CMS-driven catalogue (hundreds of pages), authenticated areas, or server actions for the lead form
on the same host. A form can be handled by a small serverless endpoint without any of this, so none of these applies today.

### 3.4 Honest caveats
- Prerendering gives crawlable HTML for **static** content. Content loaded after hydration via API (e.g. blog fetched client-side) is not prerendered - blog posts, if any, must be
  built from files/CMS at build time.
- GSAP reveal animations must not hide content by default (content visible in HTML; JS adds the animated enhancement) - otherwise crawlers/no-JS users see blanks and
  CLS/LCP suffer. This is already a rule in DESIGN-SYSTEM.md section 12.
- Hosting must serve real `404` status for unknown URLs (not `200` index.html) to avoid soft-404s; SPA fallback only for client-only routes we define.

## 4. Technical SEO checklist (per route, generated from `src/seo/routes.js`)

| Item | Approach |
|---|---|
| Prerendered HTML | A1/A2 above; verify with `curl` and "view-source" that `<h1>`, body copy, links and meta are present without JS |
| Title / meta description | Unique per route, from the manifest; titles ~50-60 chars, descriptions ~140-160, written from confirmed content (no invented claims) |
| Canonical | Absolute `<link rel="canonical">`, one host (decide `www` vs apex), HTTPS, no trailing-slash ambiguity (pick one, 301 the other), strip tracking params |
| `robots.txt` | `public/robots.txt`: allow all, disallow only non-public paths (e.g. `/thank-you` if it should not be indexed), `Sitemap:` line. Never disallow CSS/JS |
| XML sitemap | Generated at build from the manifest (`/sitemap.xml`), absolute canonical URLs, `lastmod` from real content dates only |
| Open Graph / Twitter | `og:title/description/url/type/site_name/image(+width/height/alt)`, `twitter:card=summary_large_image`; **1200x630 image per key page** (needs approved brand imagery); scrapers read static HTML, which is another reason prerendering is required |
| Robots meta | `index,follow` default; `noindex` on thank-you/confirmation, search/utility pages; `max-image-preview:large` |
| Semantic HTML | `header/nav/main/section/article/footer`, one `h1`, sequential headings, descriptive link text, `<address>`/`tel:`/`mailto:` for contact (only confirmed details) |
| Structured data (JSON-LD) | See section 5 |
| Breadcrumbs | Visible breadcrumb + `BreadcrumbList` JSON-LD on inner pages (2+ levels); not on home |
| Internal linking | Home -> every service page -> related services/FAQ -> contact; descriptive anchors; no orphan pages; footer lists all indexable pages |
| 404 | Real 404 status + helpful page with links; no soft-404 |
| Redirects | Single canonical host/protocol; legacy URLs of the existing site mapped with 301 (**needs the old URL list**) - protects any existing rankings |
| Images | AVIF/WebP, `srcset/sizes`, width/height, lazy below fold, meaningful `alt`, descriptive filenames; consider build-time image pipeline (e.g. `sharp` script) only when real assets exist |
| Fonts | Self-hosted WOFF2, subset, `font-display: swap`, preload 2 files max, metric-matched fallback |
| Mobile-first indexing | Same content/markup on mobile and desktop; no content hidden only on mobile; viewport meta without zoom lock |
| Security/trust signals | HTTPS + HSTS, valid certificate, security headers (CSP, `Referrer-Policy`, `X-Content-Type-Options`); these are hosting config, tracked in a deployment checklist |

## 5. Structured data (JSON-LD) - only with real, visible, verified data

Rule: **markup must match visible page content; nothing invented.** Each type below is `[NEEDS CONFIRMATION]` until the business data is supplied.

| Type | Where | Needs |
|---|---|---|
| `Organization` (or the most specific accurate subtype, e.g. `ProfessionalService`/`FinancialService` - choose after services are confirmed) | home (sitewide reference) | legal name, logo URL, official URLs, `sameAs` profiles, contact point (real phone/email), areas served (only if true) |
| `WebSite` | home | name, URL (no `SearchAction` unless site search exists) |
| `BreadcrumbList` | inner pages | route hierarchy |
| `Service` / `Offer`-less service description | each service page | confirmed service names + descriptions; **no price** unless real |
| `FAQPage` | FAQ page/section | real Q&A visible on the page (Google restricts FAQ rich results mostly to authoritative gov/health sites - treat as semantic help, not a rich-result promise) |
| `Review` / `AggregateRating` | **not used** unless genuine, verifiable, visible reviews exist; self-authored or fabricated review markup violates Google's policies and the brief |
| `Article` + `Person` author | blog/guides if created | real authors with credentials |

Validate with Google's Rich Results Test and the Schema.org validator in CI/manual QA. Do not add `LocalBusiness` or address markup unless a real public premises exists.

## 6. Performance / Core Web Vitals (budget and tactics)

Targets (75th percentile, mobile): **LCP < 2.5s, INP < 200ms, CLS < 0.1**; Lighthouse mobile >= 90 performance, 100 accessibility, 100 best-practices, 100 SEO as build gates.

- Initial JS budget: <= 170KB gzip for the home route before interaction (current empty app ~100KB gzip, mostly React + Router). GSAP (~30KB+ScrollTrigger),
  Motion (~20-35KB) and Lenis (~4KB) must be **code-split**: load animation code after first paint (`import()` in an effect / route-level lazy), never block LCP.
- LCP: hero text is HTML (fast); hero image `fetchpriority="high"`, preloaded, sized, AVIF; fonts preloaded; no render-blocking third-party scripts.
- INP: avoid long main-thread tasks, no scroll-handler layout reads, ScrollTrigger batched, Lenis on `requestAnimationFrame` via GSAP ticker only.
- CLS: reserve space for images/embeds/fonts; animate with transform/opacity only; no content injected above the fold after load.
- Third parties (analytics, chat, tag managers) are deferred, minimal, and consent-gated where required (section 8). Prefer a privacy-friendly analytics tool.
- Caching: hashed assets `immutable, max-age=1y`; HTML short/`must-revalidate`; Brotli compression; HTTP/2+; CDN.
- Measure with real-user data (CrUX / web-vitals library) after launch, not only lab Lighthouse.

## 7. International SEO (global audience)

Principles: **don't fake localisation.** Hreflang and country pages are *promises* to search engines that the content truly differs by market; wrong hreflang is worse than none.

- **Now (v1):** one English site, `<html lang="en">`, single canonical domain, **no hreflang** (no alternates exist), no country subfolders. Do not use `en-US`/`en-GB` unless
  the copy is actually regional. Language-neutral spelling and units; avoid regional idioms.
- **Keyword strategy (global):** target intent-led, country-agnostic topics (e.g. understanding debt options, how a consultation works, questions to ask a debt adviser) instead of
  region-specific legal terms, because legal terms differ by country (the same words name different legal products in different jurisdictions). Research must be done per
  *confirmed* target market with a tool (Search Console, Ahrefs/Semrush, Google Keyword Planner) - **I have not invented keyword volumes or lists, and none are included.**
  Output of that phase: topic map -> page map -> one primary intent per URL (no cannibalisation).
- **Search intent mapping:** informational (guides, FAQs), commercial investigation (service pages, process, how we work), transactional (book a consultation). Funnel every page to the single CTA.
- **Country landing pages:** create one **only when all are true:** the company really serves that country, the content differs materially (law/process/currency/language/contact
  details/disclosures), there is a unique local contact/proof, and someone owns maintaining it. Thin duplicated "debt help in {country}" pages are doorway-page spam and also a compliance risk.
- **Hreflang:** introduce only with real alternates, then: self-referencing + reciprocal tags, absolute URLs, valid ISO 639-1 / ISO 3166-1 codes, `x-default` for the selector/global page,
  listed in `<head>` or the sitemap consistently. URL pattern recommendation if ever needed: subfolders (`/en-gb/`, `/ar/`) on one domain; no automatic IP redirects (they block crawlers - suggest a banner instead).
- **Multilingual (future):** needs professionally translated (not machine-only) content, RTL support if relevant (Tailwind logical properties from the start help), translated metadata and sitemap alternates.
  Plan i18n only if the business confirms target languages.
- **Currency / location:** do not hard-code any currency, number format or phone format. Where amounts appear, format with `Intl.NumberFormat` using an explicit, stated currency;
  phone numbers in E.164 with country code; times with timezone and an international-friendly format; "contact hours" stated with timezone.
- **Geo signals:** rely on language, content, hreflang (when applicable) and local links/listings. Business listings (Google Business Profile) only where a real physical/service presence exists.

## 8. Financial / debt-consultancy compliance (YMYL)

I am not a lawyer and **this is not legal advice**. Requirements depend on the countries where the company operates or markets, the exact services offered, and how fees are charged.
**No registration, licence, certification, regulator affiliation, security guarantee, statistic or testimonial may appear on the site unless it is real, current and documented.**

Principles built into the design/SEO plan:
- **Honest claims only.** No "guaranteed debt-free", "reduce debt by X%", "stop creditor calls", "government-approved" or similar outcome/authority claims unless legally substantiated for that market. Debt-related
  advertising is among the most regulated copy categories; outcome claims and "too good to be true" language are the typical enforcement targets.
- **Who we are, plainly:** real company name, registered/legal entity details and jurisdiction, contact details, and (where applicable) regulator name + registration number with a verification link -
  **[NEEDS CONFIRMATION: whether any apply, per country]**. Their absence must not be papered over with look-alike badges.
- **Fees/process transparency:** explain how consultation works and what costs apply once confirmed; avoid pressure/urgency tactics (also hurts trust and may breach rules).
- **Required disclosures:** footer/disclaimer block (e.g. "information is general and not individual financial/legal advice", jurisdiction limitations) with wording supplied/approved by the business's legal counsel.
- **Legal pages:** Privacy Policy, Terms of Use, Cookie Policy - drafted/approved by counsel. Lead forms collect personal and potentially financial-distress information: collect minimum data,
  state purpose, retention, processors and rights; consent checkbox where required. Applicable regimes may include GDPR/UK GDPR, CCPA/CPRA and others depending on audience - **to be determined, not assumed**.
- **Cookies/analytics:** consent banner only as required by the audience's laws; no tracking before consent where required; keep third-party scripts minimal.
- **Reviews/testimonials:** only genuine, attributable, permissioned; label incentivised reviews; no fabricated or "composite" testimonials; follow platform rules for review markup.
- **Advertising/landing pages:** if paid campaigns are planned, ad platforms (Google, Meta) have financial-services/debt-specific verification and policy requirements that vary by country - check before launch.
- **Data security statements:** only describe security measures actually implemented (HTTPS/TLS is verifiable; "bank-level security" and similar are not allowed unless substantiated).
- **Accessibility** is also a compliance matter in many jurisdictions (WCAG 2.2 AA target, DESIGN-SYSTEM.md section 15).
- **E-E-A-T** (Google's quality guidance for YMYL): demonstrate Experience/Expertise/Authoritativeness/Trust through named, real people and credentials, an About page, sourcing, editorial dates,
  clear contact details - all only from true information.

Output expected before launch: a **compliance matrix** (country x service x requirement x owner) completed by the business with legal counsel.

## 9. Missing information needed (blocks audit, content plan, JSON-LD, compliance copy)

**Source & scope**
1. Live website URL and/or the screenshot (none has been received in this conversation) and access to any sitemap, analytics, Search Console data.
2. List of existing URLs worth keeping (for 301 redirects) and current rankings/traffic, if available.

**Business facts**
3. Legal company name, trading name, registered address/jurisdiction, year founded (only if the business wants it stated).
4. Actual services/offerings and how a consultation works (steps, duration, cost model, what clients receive).
5. Countries/regions served now and planned; languages; client-support hours/timezone.
6. Licences, registrations, memberships, certifications, regulator relationships (with numbers/verification links) - or confirmation that none exist.
7. Real proof: case studies, testimonials with consent, partner logos, awards, numbers (each with source/permission) - or confirmation that none are available.
8. Team: real people, roles, photos/bios the business wants to publish.

**Lead generation**
9. Primary conversion (form / call / WhatsApp / booking tool), the exact enquiry-form fields, where leads go (email/CRM), response-time promise (only if true), phone/email/WhatsApp to publish.
10. Required legal/consent wording, privacy policy owner, data-retention policy, any ad-campaign plans.

**Brand & assets**
11. Logo, brand colours/fonts if any (else DESIGN-SYSTEM proposal applies), photography/video, tone of voice, preferred domain (`www` vs apex), hosting/CDN, analytics/CRM tools in use.
12. Competitors/reference sites the client likes or wants to be compared against; target keywords or topics the business already cares about.

## 10. Proposed implementation order (after approval - not started)

1. Spike A1 prerender on the current placeholder routes; confirm hydration + build; fall back to A2 if it fails.
2. Route manifest `src/seo/routes.js` -> per-route head, `sitemap.xml`, `robots.txt`, canonical, OG defaults.
3. Layout semantics (landmarks, skip link, focus on route change), accessible nav/forms.
4. Fonts self-hosted, image pipeline conventions, code-split animation modules.
5. JSON-LD generator fed only by confirmed business data.
6. Lighthouse CI + axe in the build; Search Console/Bing Webmaster setup; Core Web Vitals monitoring.
7. Compliance matrix and legal pages signed off before launch.
