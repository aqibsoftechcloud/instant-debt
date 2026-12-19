# Instant Debt (IDMS) - UI Toolkit

Stack: React 19, Vite 8, Tailwind CSS v4, JavaScript/JSX, React Router 7, Lucide, ESLint 9.
Rule: ONE design system. Tokens live in `src/index.css` only. Components are copied into `src/components/`.

## 1. UI UX Pro Max (Claude Code skill) - MIT
Installed with `npx ui-ux-pro-max-cli init --ai claude` into `.claude/skills/`
(bundle also adds: design, design-system, ui-styling, brand, banner-design, slides).
- Activate: restart Claude Code in this folder, run `/skills` to confirm, then invoke `/ui-ux-pro-max`
  or just ask for UI work (it auto-triggers on design tasks).
- Its search scripts (`.claude/skills/ui-ux-pro-max/scripts/*.py`) need Python 3 (not installed on this machine).
- Reinstall/update: `npx ui-ux-pro-max-cli init --ai claude`.

## 2. shadcn/ui CLI (JS mode)
`components.json`: `tsx: false`, style `new-york`, base `neutral`, Tailwind v4 (no config file), css `src/index.css`.
Aliases: `@` -> `src` (vite.config.js + jsconfig.json). `cn()` is in `src/lib/utils.js`.
Add a component: `npx shadcn@latest add <name>` (the CLI converts TSX to JSX because `tsx: false`).
Note: `npx shadcn init` hangs non-interactively, so setup was done manually.

## 3. Registries (in components.json)
| Namespace | URL | Usage |
|---|---|---|
| `@skiper-ui` | https://skiper-ui.com/r/{name}.json | `npx shadcn@latest add @skiper-ui/skiper40` |
| `@vengeanceui` | https://www.vengenceui.com/r/{name}.json | `npx shadcn@latest add @vengeanceui/glass-dock` |
Preview without writing: `npx shadcn@latest view @vengeanceui/glass-dock`.

### Licenses
- Skiper UI: free components free for personal/commercial use, **attribution to Skiper UI required** (not required with Pro). Some components are paid (Pro). Site terms forbid republishing/redistributing site content.
- Vengeance UI: MIT (github.com/Ashutoshx11/VengeanceUI).
- Animmaster Lib: paid, proprietary (see below). Not installed.

### Compatibility rules for registry components
- Source is TSX written for Next.js: strip `"use client"`, replace `next/link`/`next/image` with `react-router-dom` `Link` / `<img>`.
- They import `framer-motion`. We use `motion` (same library, renamed): change to `import { motion } from "motion/react"`, then `npm rm framer-motion` if the CLI installed it. Never keep both.
- Some need `gsap`, `@radix-ui/*`, `react-use-measure`, `three`, etc. - installed per component only.

## 4. Animation foundations (installed)
| Package | Version | License | Purpose |
|---|---|---|---|
| `motion` | 15.0.3 | MIT | React component/layout/gesture animation (`motion/react`) |
| `gsap` | 3.15.1 | GSAP Standard "no charge" license (free incl. commercial, ScrollTrigger included; cannot be used to build a competing visual-animation tool) | timelines, `gsap/ScrollTrigger` |
| `lenis` | 1.3.32 | MIT | smooth scrolling; sync with ScrollTrigger later via `lenis.on('scroll', ScrollTrigger.update)` |
| `clsx`, `tailwind-merge` | 2.1.1 / 3.7.3 | MIT | `cn()` |
| `tw-animate-css` | 1.5.0 | MIT | animation utilities used by shadcn |
`framer-motion` is not a direct dependency. It appears once in `npm ls` only because `motion` depends on it (same package, no duplicate). Nothing is implemented yet.

## 5. Animmaster Lib (https://animmasterlib.dev/) - NOT installed
Paid one-time packs ($4.99 PRO / $8 Premium), delivered as a Google Drive zip, no npm/CLI/registry. ~60% plain HTML/CSS/JS,
30% React, 10% Next.js. Site markets components as "rebuilt from top-tier websites" - confirm licensing/IP before use.
Name check: site brand is "Animmaster Lib" (you wrote "Animasterlib"). Awaiting your confirmation + purchase before copying anything.
Copy-paste workflow if approved: unzip -> pick component -> copy into `src/components/<name>/` -> port to JSX/React -> install only its deps.

## Copy-paste vs npm
- npm: react, react-router-dom, lucide-react, motion, gsap, lenis, clsx, tailwind-merge, tw-animate-css.
- Copy-paste (code lands in repo): shadcn/ui, Skiper UI, Vengeance UI, Animmaster Lib.
