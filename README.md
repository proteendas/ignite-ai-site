# IgniteAI Studio — Marketing Site

![Next.js](https://img.shields.io/badge/Next.js-14_App_Router-black?logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38BDF8?logo=tailwindcss&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)

The public marketing site for **[IgniteAI Studio](https://github.com/proteendas/ignite-ai-studio)** — a self-hosted, provider-agnostic RAG and agent platform. This repo is the *front door*: 9 statically-generated pages (home, features, IgniteAI Browser, product usage guides, setup docs, changelog, roadmap, pricing, contact) built from scratch on Next.js, TypeScript, and Tailwind, with no UI kit underneath.

**[Try the live product demo →](http://ec2-3-27-197-137.ap-southeast-2.compute.amazonaws.com/)** · **[Product source →](https://github.com/proteendas/ignite-ai-studio)**

---

## Screenshots

| Dark (default) | Light |
|---|---|
| ![Hero, dark theme](docs/screenshots/hero-dark-desktop.png) | ![Hero, light theme](docs/screenshots/hero-light-desktop.png) |

| Features (alternating layout) | Mobile |
|---|---|
| ![Features page](docs/screenshots/features-desktop.png) | <img src="docs/screenshots/hero-dark-mobile.png" width="260" alt="Mobile hero" /> |

---

## Why this repo exists

The actual product (`ignite-ai-studio`) is a Next.js app with no marketing page at all — its root route just redirects signed-out visitors straight to `/login`. Everything here is a from-scratch landing site built to represent that product honestly: every feature claim, screenshot mockup, changelog date, and environment-variable name on this site is sourced from the real product's `/specs` folder, README, and `docker-compose*.yml` — nothing is placeholder copy.

## Design system

This isn't a page built one section at a time — it's a small token-driven design system applied consistently across 8 routes. The goal was systems thinking over one-off styling: change a CSS variable once, and it's correct everywhere.

### Color tokens

Every color in the site resolves through CSS custom properties (`app/globals.css`), which Tailwind's config re-exports as theme colors (`tailwind.config.ts`). No component ever hardcodes a hex value.

| Token | Dark (default) | Light | Used for |
|---|---|---|---|
| `--paper` | `#0a0a0b` | `#faf8f6` | Page background |
| `--ink` | `#f5f5f4` | `#17171a` | Primary text |
| `--bone` | `#17171a` | `#ffffff` | Card surfaces |
| `--brand` | `#ed1515` | `#ed1515` | Accent — constant across themes |
| `--deep-bg` | `#000000` | `#000000` | Full-bleed showcase panels — constant across themes |

Two things make this worth calling out:

- **Theme switching costs zero extra utility classes.** A component just writes `bg-paper text-ink` — light/dark is resolved entirely by which class sits on `<html>` (`.light` or nothing), toggled by [`ThemeProvider`](components/layout/ThemeProvider.tsx) and persisted to `localStorage`, with an inline `<script>` in `app/layout.tsx` that applies the stored preference *before* hydration to avoid a flash of the wrong theme.
- **`--brand` and `--deep-*` never change with the theme.** The accent red and the near-black "showcase" panels (stats grid, CTA banners) stay constant in both modes — matching the real product's own brand constitution, which mandates a "dark-mode-first, red/black" identity regardless of a user's light-mode preference.

### Typography & spacing

- **Type**: [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) for everything, [JetBrains Mono](https://www.jetbrains.com/lp/mono/) for code — both self-hosted via `next/font/google` (zero layout shift, no external font request at runtime).
- **Scale**: headings use `clamp()` (e.g. `clamp(34px, 6vw, 58px)`) instead of fixed breakpoint jumps, so type scales continuously between mobile and desktop rather than snapping.
- **Rhythm**: a handful of reusable primitives — `.ig-container` (max-width + fluid padding), `.ig-section` (fluid vertical padding via `clamp()`) — keep every page's spacing consistent without repeating magic numbers.

### Motion: scroll reveal, from scratch

Content fades and rises into view on scroll via a single `<Reveal>` client component ([`components/layout/Reveal.tsx`](components/layout/Reveal.tsx)) — no animation library:

```tsx
const observer = new IntersectionObserver(
  ([entry]) => {
    if (entry.isIntersecting) {
      setRevealed(true);
      observer.unobserve(entry.target);
    }
  },
  { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
);
```

The component only toggles a `data-revealed` attribute; the actual transition (opacity + transform, `prefers-reduced-motion`-aware) lives entirely in CSS. That separation is what caught a real bug during development: the `left`/`right` reveal variants applied a `translateX(±32px)` *before* the element scrolled into view, which is harmless on desktop's multi-column layout but pushed full-width mobile blocks past the viewport edge — causing a brief horizontal scrollbar on `/features`, `/how-to-use`, and `/contact`. Found it with a headless-browser sweep (see [Verification](#verification) below), fixed it by scoping the horizontal offset to `sm:` and up so mobile always falls back to the safe vertical-only reveal.

Other motion primitives built the same way: `.ig-marquee` (CSS `@keyframes` infinite scroll for the provider-logo strip), `.ig-dock` (a macOS-dock-style screen switcher on the homepage), and a numbered step-switcher (`StepShowcase`) — all plain CSS transitions driven by React state, no dependency added for any of it.

### Component architecture

```
components/
├── layout/     → Navbar, Footer, ThemeProvider/Toggle, Reveal   (site chrome + primitives)
├── ui/         → Button, DemoButton, FaqAccordion, ContactForm, Marquee, CodeBlock, FeatureCard/Row
├── sections/   → PillarTabs, StepShowcase, MockupDock            (composed, page-specific interactions)
└── mockups/    → DashboardMockup, ChatMockup, ContentGeneratorMockup, SettingsMockup
```

- **`ui/`** are dumb, reusable primitives — a `<Button variant="primary" size="lg">` looks the same whether it's in the hero or the footer.
- **`sections/`** compose those primitives into an interactive block used on one or two pages (e.g. the click-to-switch pillar tabs on the homepage).
- **`mockups/`** are stylized, illustrative recreations of the real product's screens (Dashboard, Chat, Content Generator, Settings) — built from the actual feature spec, not real screenshots or fabricated data, and reused across the homepage, `/features`, and `/how-to-use` instead of being redrawn per page.

### Content as data, not JSX

Every page's copy lives in `lib/content/*.ts` (features, changelog, roadmap, FAQ, how-to guides) as typed arrays, imported into thin page components that just map over them. `/whats-new` and `/roadmap` are `.map()` calls over a `ChangelogEntry[]` and `RoadmapGroup[]` — adding a release or a roadmap item is a data change, not a JSX change.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router), React 18, TypeScript (strict) |
| Styling | Tailwind CSS 3, CSS custom properties for theming |
| Icons | Bootstrap Icons |
| Fonts | `next/font/google` (Plus Jakarta Sans, JetBrains Mono) |
| Animation | Native `IntersectionObserver` + CSS transitions — no animation library |
| Forms | Native `<form>` + a Next.js Route Handler (`app/api/contact/route.ts`) |

No component library, no CSS-in-JS runtime, no animation package — everything above is hand-built to keep the bundle small and the design system fully owned.

## Project structure

```
app/                    → routes (App Router), one folder per page + layout.tsx + globals.css
components/
  layout/               → Navbar, Footer, Reveal, ThemeProvider/Toggle
  ui/                    → Button, FaqAccordion, ContactForm, Marquee, CodeBlock, cards
  sections/              → homepage-specific interactive compositions
  mockups/               → illustrative product-screen recreations
lib/
  site-config.ts         → site-wide constants (nav, demo URL, creator info)
  content/*.ts            → typed content data per page (features, changelog, roadmap, FAQ, docs)
  format.ts               → small date-formatting helper
docs/screenshots/        → README images
```

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (static export of all 8 routes)
```

The only environment variables are the **IgniteAI Browser download links** used by `/browser`. Copy `.env.example` to `.env.local` and paste a Google Drive share link per platform (`NEXT_PUBLIC_BROWSER_DOWNLOAD_MAC`, `…_WIN`, `…_LINUX`, or one `NEXT_PUBLIC_BROWSER_DOWNLOAD_URL` for all). Drive share links are converted to direct-download links at build time ([`lib/downloads.ts`](lib/downloads.ts)), and platforms without a link show "Coming soon". Because they are `NEXT_PUBLIC_*` values, rebuild after changing them.

## Verification

Before calling this done, I ran a headless-Chromium pass (Playwright) across every route at mobile (375px), tablet (768px), and desktop (1440px):

- ✅ `npm run build` — 0 type errors, 0 lint errors, all 8 routes prerendered
- ✅ 0 browser console errors on any route, at any viewport
- ✅ 0 horizontal overflow on any route (after the scroll-reveal fix above)
- ✅ Theme toggle, mobile nav, FAQ accordion, and the mockup dock all interact correctly

## Known limitations

- The contact form's API route (`app/api/contact/route.ts`) validates and logs the message server-side but doesn't send an email yet — there's no mail/CRM provider wired up.
- Testimonials on the homepage are explicitly labeled illustrative — this is a young project, so they're framed as representative early feedback rather than attributed quotes.

## Design credit

The layout rhythm, spacing scale, and motion patterns (scroll reveal, marquee, alternating feature sections, numbered step-switchers) were adapted from [Open Design](https://open-design.ai/)'s marketing site as a reference design system, then reimplemented from scratch in this codebase and re-themed entirely around IgniteAI Studio's own dark, red/black brand identity. No code, copy, or assets were copied — only the structural design language.

## About

Built by **[Proteen Das](https://github.com/proteendas)**. Reach out at `prot.das15@gmail.com`.
