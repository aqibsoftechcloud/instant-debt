# Instant Debt (IDMS) - Design System

Status: IMPLEMENTED (tokens in `src/index.css`, components in `src/components`). Colours are derived from the official IDMS logo (section 2). See docs/PROJECT-MAP.md for what exists.
Audience: global / international. Language: English. Category: financial / debt consultancy.
Goal: premium, Awwwards-inspired; build trust, explain services clearly, generate consultation enquiries.

## 0. Method and sources

- Primary design intelligence: **UI UX Pro Max** (`.claude/skills/ui-ux-pro-max`). Python is not installed on this machine, so its CLI
  (`search.py --design-system`) was NOT run. I read the skill's own data files directly instead:
  `colors.csv` (Banking/Traditional Finance, Legal Services), `typography.csv` (Classic Elegant), `fonts` (`google-fonts.csv`),
  `products.csv` (B2B Service -> "Accessible & Ethical + Minimalism & Swiss Style"), `landing.csv` (Trust & Authority,
  Social-Proof, Conversion-Optimized), and the skill's rule list (accessibility, forms, motion, layout).
  Once Python 3 is installed the CLI can be run to cross-check this document and persist a `design-system/MASTER.md`.
  **Do not persist a second copy** - this file stays the single source of truth.
- The skill's finance palettes use navy + *gold*. Gold is NOT used; the palette comes from the client logo (navy + red), see section 2.
- Contrast ratios below were computed (WCAG 2.x relative luminance), not estimated.
- Nothing here depends on business facts. Brand name, logo, photography and copy are TBD (see SEO-STRATEGY.md section 9).

## 1. Brand visual direction

**One idea: "quiet authority."** A navy world (logo indigo-navy) with a cool off-white editorial counterpart, one red accent (the logo red) used sparingly like a
ruled line or a signature. Confidence comes from scale (oversized serif display type), whitespace and restraint, not from decoration.

Principles
1. **Typography is the hero.** Giant serif headlines, small precise sans labels. Few components; large type does the work.
2. **Two surfaces, hard cuts.** Navy sections and off-white sections alternate with clean edges (no soft gradient blobs).
3. **Red is rare.** Max ~5% of any viewport: primary CTA, one highlighted word, thin rules, active states.
4. **Asymmetric but gridded.** 12-column grid, content deliberately off-centre, generous empty columns.
5. **Motion explains.** Animation reveals hierarchy or confirms input; never decorates.
6. **Trust before polish.** Clear services, plain-language process, visible contact path. No unverified claims.

Anti-patterns (from brief + skill): generic corporate template, card grids with big radii, glassmorphism, rainbow/AI gradients,
stock "handshake" imagery, emoji icons, parallax everywhere, autoplaying carousels, pale-grey-on-grey text.

## 2. Colour (derived from the official IDMS logo)

### 2.1 Extraction from the logo
Source: the logo supplied by the client (`IDMS GROUP - Instant Debt Management Services`, PNG, 248 x 93, transparent background).
Method: pixel-sampled the file (not eyeballed) and clustered the opaque pixels. The logo is flat colour with exactly **three** brand colours:

| Logo element | Exact HEX | Role in the brand |
|---|---|---|
| "ID" letters and "GROUP" | **`#293468`** | **Primary** - deep indigo-navy |
| "MS" letters and the swoosh | **`#D62221`** | **Accent** - signal red |
| "INSTANT DEBT MANAGEMENT SERVICES" tagline | **`#000000`** | Neutral text colour of the logo (pure black) |

There is no secondary hue in the logo; the secondary palette is therefore **neutrals derived from the logo navy's own hue** (230 deg). The logo has a transparent background, so it
works on white/light surfaces as supplied. On dark surfaces it needs the client's reversed/white logo version (**not supplied - needed**); the logo itself must not be recoloured, filtered or placed on a dark navy directly.
**Previously proposed navy `#0E1A33`, crimson `#B3213B` and off-white `#F7F4EE` are withdrawn** - none of them exists in the logo.

Observations: the old palette's crimson was muted; the real brand red is a bright, saturated signal red, and the real navy is lighter and more indigo than proposed.
So the site will feel a little more energetic and less "gold-and-leather" than first imagined - still premium when red is used sparingly.

### 2.2 Brand primitives (the logo colours are used exactly as extracted)
| Token | HEX | Origin | Use |
|---|---|---|---|
| `navy-600` | **`#293468`** | LOGO | brand primary: headings on light, primary-secondary buttons, links, key surfaces |
| `red-600` | **`#D62221`** | LOGO | brand accent: primary CTA fill, rules, one highlighted word, active states |
| `ink` | `#000000` | LOGO (tagline) | not used for body text (too harsh next to the indigo); reserved for exact logo reproduction. Text uses `navy-950` |

### 2.3 Derived shades (same hue as the logo; no new colours introduced)
Navy ramp = logo navy at hue 230 deg with lightness changed. Red ramp = logo red at hue 1 deg.

| Token | HEX | Use |
|---|---|---|
| `navy-950` | `#0C1022` | deepest dark surface (footer), **text colour on light** |
| `navy-900` | `#131934` | main dark section background |
| `navy-800` | `#1D2549` | raised dark surface, hover on dark |
| `navy-700` | `#232D58` | hairlines/dividers on dark |
| `navy-600` | `#293468` | **LOGO primary** |
| `navy-300` | `#9FA8D1` | muted accents on dark |
| `navy-200` | `#CACEE2` | disabled/borders (light) |
| `red-700` | `#9E1C1A` | red **text/links on light**, pressed/hover state |
| `red-600` | `#D62221` | **LOGO accent** |
| `red-300` | `#F2615F` | red **text/lines on dark** (logo red fails there) |
| `paper` | `#F7F7FB` | main light surface (cool off-white tinted with the navy hue) |
| `mist` | `#EAEBF3` | alternate light surface, input fill |
| `line` | `#D0D3E1` | hairline borders on light |
| `slate-600` | `#53586E` | secondary text on light |
| `slate-300` | `#A8AEC7` | secondary text on dark |
| `white` | `#FFFFFF` | modals/inputs, logo surround |

Why a cool paper (`#F7F7FB`) instead of the warm cream first proposed: warm cream next to an indigo + red logo looks muddy; a navy-tinted off-white keeps everything in one family.
Status colours (functional only, always icon + text): `success #1F7A55`, `warning #8A5A00`, `danger` = `red-700` `#9E1C1A` (distinct from the brand red by darkness plus icon).
(success/warning are functional colours outside the logo palette; their contrast on paper is 4.81 / 5.40.)

### 2.4 Verified contrast (WCAG 2.x, computed)
| Pair (text on background) | Ratio | Verdict |
|---|---|---|
| navy-600 `#293468` on white / paper / mist | 11.76 / 11.01 / 9.90 | AAA |
| navy-950 on paper | 17.66 | AAA (body text) |
| slate-600 on paper / mist | 6.58 / 5.91 | AA (body) |
| red-600 `#D62221` on white | 5.11 | AA |
| red-600 on paper | 4.78 | AA (normal text) |
| **red-600 on mist** | **4.30** | **fails AA for small text** -> use `red-700` there |
| red-700 on paper | 7.46 | AAA |
| white on red-600 (button label) | 5.11 | AA |
| white on navy-600 (button label) | 11.76 | AAA |
| paper on navy-900 / navy-950 | 16.16 / 17.66 | AAA |
| slate-300 on navy-900 / navy-950 | 7.85 / 8.58 | AAA |
| red-300 `#F2615F` on navy-900 / navy-950 | 5.47 / 5.98 | AA (text on dark) |
| **red-600 on navy-900** | **3.38** | fails for text; OK only for large (>= 24px) display/graphics |
| **red-600 on navy-600** | **2.30** | **never** red-on-brand-navy |
| line `#D0D3E1` on paper | 1.40 | decorative hairline only; input borders use `slate-600`/`navy-600` (>= 3:1) |

Rules: red is never text on navy; on dark use `red-300`. Never place red directly on `navy-600`. Body text is `navy-950`, not pure black.

### 2.5 Semantic tokens (what components use)
`--background`, `--foreground`, `--surface`, `--surface-inverse`, `--muted-foreground`, `--accent`, `--accent-foreground`, `--accent-on-dark`, `--border`, `--ring`,
plus the existing shadcn names (`--primary` = navy-600, `--ring` = red-600, `--destructive` = red-700, ...). The shadcn variables already in `src/index.css`
are re-pointed to these primitives so Skiper/Vengeance/shadcn components inherit the brand. One token layer, no second theme.
Sections switch surface via `data-surface="dark"` (re-maps semantic tokens to `navy-900/950`), not via a user dark-mode toggle (not required in v1).

### 2.6 Brand-colour usage ratio
~60% light surfaces (paper/mist/white), ~25% navy (dark sections + text), <= 5% red (CTA, rules, one highlighted word). Navy-600 (`#293468`) is the signature mid-tone: it is used for
headings, links and secondary buttons; the **darker derived navies are for large dark sections** where it gives better depth and keeps red/white text readable.

## 3. Typography

| Role | Family | Why |
|---|---|---|
| Display + headings | **Segoe UI stack** (client decision; replaced Fraunces) | Skill's "Classic Elegant / Editorial" direction; strong high-contrast shapes at huge sizes; italic for single-word emphasis |
| Body + UI | **Segoe UI stack** (client decision; replaced Inter) | Skill's validated neutral pairing; excellent legibility, tabular figures, wide language coverage |
| Optional label caps | Inter, 12-13px, uppercase, +0.08em | eyebrows, nav, form labels |

**Logo-informed type direction.** The logo pairs a classic serif wordmark (`IDMS`, high-ish contrast, sturdy, traditional) with a letter-spaced serif-caps tagline.
(Judged from a 248x93 PNG; I cannot identify the exact typeface at this size - the client should confirm whether it is a licensed font and whether brand guidelines exist.)
Consequences: a serif display face is the right character match; Fraunces is kept (set to low `SOFT` and no `WONK` so it reads classic, not quirky);
the tagline's style becomes the **eyebrow/label style** (small, uppercase, wide tracking) - in Fraunces or Inter caps at +0.1em; body/UI stays Inter. Headings in `navy-600` on light, `paper` on dark.
The logo is never recreated in live text or recoloured; it is placed as the supplied asset with clear space equal to the height of the "I" on all sides and a minimum width of ~120px (the supplied PNG would need an SVG/@2x source for crisp use).

Both are open-licence Google Fonts (SIL OFL) - verified present in the skill's `google-fonts.csv`.
Delivery: **self-host WOFF2 (subset latin), `font-display: swap`, preload only Fraunces roman + Inter roman.** Self-hosting adds no npm dependency
and avoids third-party requests (performance + privacy). Fallback stacks: `Georgia, "Times New Roman", serif` / `system-ui, sans-serif`,
with `size-adjust` metrics to avoid CLS. Alternative if Fraunces feels too soft in review: Playfair Display (also skill-validated) - decide at design review, not both.

Never use italic Fraunces for body text; max one emphasised (italic/red) phrase per heading.

### Scale (fluid, `clamp()`, 1.25 ratio on mobile -> ~1.333 desktop)
| Token | Mobile -> Desktop | Line-height | Weight/tracking | Use |
|---|---|---|---|---|
| `display-xl` | 44px -> 144px | 0.95 | Fraunces 400-500, -0.03em | hero headline only |
| `display` | 36px -> 96px | 1.0 | Fraunces 400-500, -0.025em | section statements |
| `h1` | 34px -> 64px | 1.05 | Fraunces 500, -0.02em | inner-page titles |
| `h2` | 28px -> 44px | 1.1 | Fraunces 500, -0.015em | |
| `h3` | 22px -> 28px | 1.2 | Fraunces 500 | |
| `h4` | 18px -> 20px | 1.3 | Inter 600 | |
| `lead` | 18px -> 22px | 1.5 | Inter 400 | intro paragraphs |
| `body` | **16px** -> 17px | 1.6 | Inter 400 | default; never below 16px on mobile |
| `small` | 14px | 1.5 | Inter 400/500 | captions, helper text |
| `eyebrow` | 12-13px | 1.2 | Inter 600, caps +0.08em | section labels |

Rules: measure 60-72 characters for prose (`max-w-[65ch]`); `text-wrap: balance` on headings; tabular numerals (`tabular-nums`) for any figures;
headings sequential h1->h6 (one h1 per page); `overflow-wrap:anywhere` for emails/URLs.

## 4. Spacing and sizing

4px base unit; use Tailwind's scale (`1 = 4px`). Allowed steps: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192.
- Component padding: 12-24. Gaps in groups: 8-16. Between blocks: 32-48.
- **Section vertical rhythm** (`--section-y`): 64px mobile / 96px tablet / 128-192px desktop. Navy<->paper cuts happen on section boundaries only.
- Touch targets >= 44x44px (>= 24px is the WCAG 2.2 minimum; we use 44 for primary controls), spacing between targets >= 8px.
- Icon sizes: 16 / 20 / 24 (Lucide, stroke 1.5, one style only; decorative icons `aria-hidden`).
- Use `min-h-dvh`, not `100vh`.

## 5. Grid, containers, breakpoints

Mobile-first. Tailwind v4 default breakpoints are kept (no custom values - fewer surprises with shadcn/registry components):

| Name | Min width | Design target | Columns | Gutter | Page margin |
|---|---|---|---|---|---|
| base | 0 | 375 | 4 | 16 | 20 |
| `sm` | 640 | 640 (large phone) | 4 | 16 | 24 |
| `md` | 768 | 768-820 (tablet) | 8 | 24 | 32 |
| `lg` | 1024 | 1024-1280 (small laptop) | 12 | 24 | 48 |
| `xl` | 1280 | 1440 (desktop) | 12 | 32 | 64 |
| `2xl` | 1536 | 1920 | 12 | 32 | 64 (content capped) |

Containers: `container-wide` 1440px (hero, image bleeds), `container` 1280px (default), `container-prose` 720px (articles, legal text).
Backgrounds may bleed full width; content never exceeds 1440px. No horizontal scroll at any width (QA at 320, 375, 768, 1024, 1440, 1920).
Use asymmetric column spans (e.g. headline `col-span-8`, supporting text `col-span-4 col-start-9`) on `lg+`; collapse to a single column on mobile.

## 6. Radius, borders, shadows

- **Radius:** sharp-by-default. `--radius: 2px` for controls, `0` for images/sections, `9999px` only for small pills (tags, status). No large rounded cards.
  (This replaces the neutral shadcn `0.625rem` default.)
- **Borders:** 1px hairlines carry structure: `line` on paper, `navy-700` on navy. Dividers and rules over boxes.
- **Shadows:** almost none. One allowed elevation for overlays (menus, dialogs): `0 24px 48px -16px rgb(10 18 34 / 0.35)`. Cards are separated by space and hairlines, not shadow.
- **Gradients:** none by default. Permitted: a single subtle navy-950 -> navy-900 vertical wash behind a hero image for text legibility. No red gradients, no mesh/AI gradients.
- Z-index scale: 0 / 10 (sticky) / 20 (nav) / 40 (overlay) / 100 (modal) / 1000 (toast).

## 7. Buttons

| Variant | Look | Use |
|---|---|---|
| **Primary** | red-600 fill, white text, 2px radius, 52px tall (44 min), uppercase-free Inter 600 16px, trailing Lucide arrow | the ONE main CTA per view: "Book a consultation" (wording to be confirmed) |
| **Secondary** | 1px navy-900 outline (paper outline on navy), transparent fill | alternative actions |
| **Ghost / link** | text + underline offset 4px, red-700 (red-300 on navy) | inline, tertiary |
| **Inverse** | paper fill, navy text | primary action over imagery/navy when red would clash |
| **Icon button** | 44x44, `aria-label` required | nav toggle, close |

States: hover = fill darkens one step (600 -> 700) + arrow shifts 4px; active = scale 0.98; focus-visible = 2px red-600 ring with 2px offset (3:1 vs background;
on navy use paper ring); disabled = 40% opacity + `disabled` attribute; loading = spinner replaces arrow, button disabled, label stays.
Only one primary button per section; never two red fills side by side.
Implementation: one `Button` (shadcn `cva`) with these variants; no one-off button styles in pages.

## 8. Forms (lead-generation critical)

- Visible label above every field (never placeholder-only); required marked; helper text persistent below.
- Fill `mist` (or white on paper), 1px `slate-600` border (>= 3:1), 2px radius, 52px height (>=44), 16px text (prevents iOS zoom).
- Focus: border navy-600 + 2px red-600 ring. Error: border danger + icon + message below the field (`aria-describedby`, `aria-invalid`), message states cause AND fix.
- Validate on blur, not per keystroke. After failed submit: focusable error summary at top, each item links to its field.
- Semantic input types (`email`, `tel`) + `autocomplete` attributes. Keep the enquiry form SHORT (target <= 4-5 fields; exact fields TBD with the client).
  Multi-step only if needed, with step indicator + back.
- Submit: loading state, then explicit success message with what happens next (no silent redirect). Consent checkbox + privacy-policy link adjacent to submit
  (wording depends on operating countries - see SEO-STRATEGY.md section 8).
- Honeypot / server-side validation for spam; avoid CAPTCHA that blocks assistive tech.
- Never ask for sensitive financial data (account numbers, IDs) in the first enquiry.

## 9. Navigation and footer

- **Header:** wordmark left, 4-6 text links, one primary CTA right. Transparent over hero (paper text on navy), switches to solid paper/navy after scroll;
  hides on scroll-down, returns on scroll-up. Height 72px desktop / 64px mobile. Current page marked (`aria-current="page"`, underline in red-600).
- **Mobile:** full-screen navy menu, large Fraunces links (staggered reveal), CTA pinned at bottom, close button 44x44, focus trapped, `Esc` closes.
  A persistent compact "Book a consultation" bar on mobile (not covering content; content gets matching bottom padding).
- **Skip link** first in DOM. Same nav on every page. No mega-menu unless service count demands it.
- **Footer:** navy-950. Sections: brand statement, primary links, service links, contact details (only confirmed ones), legal links (Privacy, Terms, Cookie),
  required regulatory/disclaimer block (text per operating countries - TBD), copyright. Large wordmark as typographic closing gesture is allowed.
  Final CTA band sits above the footer on every page.

## 10. Imagery and media

- Direction: editorial photography, desaturated and slightly cool to sit on navy; human, real, restrained. **No stock handshakes, piles of coins, or
  distressed-person clichés** (debt is sensitive; imagery must be dignified). Prefer architecture, desk/paper detail, real people/team (only if real and consented).
- All photography treated consistently (same grade); a 2-3% navy tint overlay where text sits on images.
- Formats: AVIF with WebP fallback via `<picture>`, `srcset`/`sizes`, explicit `width`/`height` or `aspect-ratio` (CLS < 0.1). Hero image `fetchpriority="high"`,
  not lazy; everything below the fold `loading="lazy" decoding="async"`.
- Budgets: hero <= 200KB, other images <= 120KB (display size, 2x max). Video only if essential: muted, no autoplay on mobile/low-power, poster required.
- Alt text describes meaning; decorative images `alt=""`. Icons: Lucide only.
- Image/asset needs are decided per section after the audit; none are generated or sourced yet.

## 11. Interaction states (global)

Hover (pointer devices only): links underline-offset grow, images scale 1.03 inside overflow-hidden frame (600ms), arrows translate 4px.
Focus-visible: 2px ring (red-600 on light, white on navy), never removed. Active: scale 0.98 / darker. Pointer cursor on all clickable elements.
Hover is never the only way to reveal content (touch parity). Custom cursors, if ever used, are desktop-only and non-essential.

## 12. Animation principles

Libraries (already installed, nothing duplicated): **Lenis** = scroll smoothing; **GSAP + ScrollTrigger** = scroll-linked and sequenced timelines;
**Motion (`motion/react`)** = React state/layout/presence animation and route transitions. One job each:

| Need | Tool |
|---|---|
| Smooth scroll | Lenis, single instance, driven by `gsap.ticker`; `lenis.on('scroll', ScrollTrigger.update)`; disabled under reduced motion |
| Section reveals, pinned/scrubbed storytelling, counters | GSAP + ScrollTrigger (`gsap.context` in `useLayoutEffect`/cleanup on unmount) |
| Component enter/exit, hover/tap, menu, accordion, layout, page transitions | Motion (`AnimatePresence`, `layout`) |

Principles
1. **Meaning over flourish.** Max 1-2 animated ideas per viewport. Every motion shows cause/effect, hierarchy or progress.
2. **Transform + opacity only.** Never animate width/height/top/left. No layout shift.
3. **Tokens, one rhythm:** durations `fast 150ms` (feedback), `base 300ms` (UI state), `slow 700-900ms` (reveals); exits ~65% of enters.
   Easing: `power3.out` / `cubic-bezier(.22,1,.36,1)` for arrivals, `power2.in` for exits. Stagger 40-60ms.
4. **Reveal once.** Headlines reveal by line (mask/translateY 100%->0), body fades up 16-24px. Don't re-trigger on scroll up.
5. **Page transitions** short (<= 500ms), directional, interruptible; focus moves to `<main>` / `<h1>` after navigation; scroll resets.
6. **Reduced motion is a first-class path:** `prefers-reduced-motion: reduce` -> no Lenis, no parallax/scrub, reveals become instant or simple fades. Test it.
7. **Never block input.** All animations interruptible; content is visible without JS (prerender renders final state; reveals are progressive enhancement
   so crawlers and no-JS users see everything).
8. **Performance:** register ScrollTrigger once, `will-change` only during animation, kill triggers on unmount, lazy-load GSAP-heavy sections by route,
   pause offscreen work. Mobile gets fewer/lighter effects (no scrubbed pins on small screens unless proven smooth).
9. No auto-rotating carousels; if unavoidable, pause control + stops on focus/reduced motion.
10. Parallax: subtle (<= 8% travel), hero imagery only.

## 13. Component guidelines (Skiper UI, Vengeance UI, shadcn)

- **Structure:** `src/components/ui/` = primitives (button, input, accordion, dialog; from shadcn/registries, restyled via tokens);
  `src/components/sections/` = page sections (composed, one folder each); `src/components/motion/` = reusable animation wrappers
  (`Reveal`, `SplitHeading`, `SmoothScrollProvider` (Lenis)); `src/layouts/` = shells; `src/lib/` = helpers; `src/hooks/` = hooks.
- **Adopt-and-adapt:** a registry component is a starting point. After `shadcn add`: convert Next imports to React Router, `framer-motion` -> `motion/react`,
  replace hard-coded colours/radii/fonts with tokens, strip unused variants, add props/aria. Record the source + licence in a header comment.
  Skiper UI free components require attribution to Skiper UI (see UI-TOOLKIT.md) - keep a `docs/ATTRIBUTIONS.md` entry when one is used.
- Add components only when a page needs them; no speculative installs. Prefer building simple sections from primitives + Tailwind; use registry
  components only where interaction complexity justifies it (e.g. accordion, marquee, magnetic button).
- Props over copy-paste variants; text content passed in (no hard-coded copy in components) so SEO/content stays editable.
- Each component: keyboard operable, labelled, responsive at 320px, works with reduced motion, no inline hex, no magic numbers.
- Accessible by default: native elements first (`button`, `a`, `details`); ARIA only to fill gaps.

## 14. Tailwind v4 implementation notes (for the build phase)

- Tokens live ONLY in `src/index.css`: primitives in `@theme` (`--color-navy-600`, `--font-display`, `--text-display-xl`, `--spacing-*` if extra, `--radius-*`,
  `--ease-out-expo`), semantic aliases in `:root` / `[data-surface="dark"]`, existing shadcn `@theme inline` map kept and re-pointed.
- No `tailwind.config.js` (v4). Utilities generated from tokens (`bg-navy-900`, `text-red-600`, `font-display`).
- Fluid type via `clamp()` inside `@theme` text tokens.
- Existing `components.json` (JS, alias `@`) is unchanged.

## 15. Accessibility (target: WCAG 2.2 AA)

- Contrast per section 2; large-text/ui-component 3:1 minimum; non-text borders on inputs >= 3:1 (use `slate-600` border on focus/error state or `navy-600`).
- Keyboard: logical order, visible focus never obscured by the sticky header (`scroll-padding-top` = header height), skip link, focus trap in menu/dialog, `Esc` closes.
- Semantics: landmarks (`header`, `nav`, `main`, `footer`), single h1, sequential headings, lists as lists, buttons vs links correct.
- Forms per section 8; errors announced (`aria-live`/`role="alert"`), autocomplete tokens, no CAPTCHA that blocks AT.
- Motion per section 12 (reduced-motion, no auto-playing moving content without pause).
- Targets >= 44px primary; zoom never disabled; text reflows at 400% / 320px; supports user text scaling.
- Images alt text; icon-only controls `aria-label`; decorative icons `aria-hidden`.
- Language `lang="en"`; plain-language copy (this is a stressed audience) - short sentences, no jargon without explanation.
- Verification plan: axe + Lighthouse a11y in CI, manual keyboard pass, screen-reader smoke test (NVDA/VoiceOver), reduced-motion pass.

## 16. Open decisions needing your input

1. Logo / wordmark: exists? (typographic placeholder otherwise - but not invented branding).
2. Fraunces vs Playfair Display at design review (one only).
3. Is a user-toggle dark mode wanted? (recommended: no, v1).
4. Real photography available? Otherwise art direction needs a sourcing plan (licensed editorial photography or commissioned shoot).
5. Reversed (white) logo version for dark sections, and the logo as SVG if available (the supplied PNG is 248x93, too small for hero use).


> **Font update (client decision):** the whole site now uses `font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif` (tokens `--font-display` and `--font-sans` in `src/index.css`). Fraunces and Inter are no longer used or shipped; the typography notes above describe the earlier choice. `font-medium` maps to weight 600 because Segoe UI has no 500 face.
