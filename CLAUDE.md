# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

- `npm run dev` — dev server (Turbopack)
- `npm run build` — production build; also generates the global `PageProps` / `LayoutProps` route types, so `npx tsc --noEmit` reports them missing until a build or `next dev` has run
- `npm run lint` — ESLint (flat config in `eslint.config.mjs`)

There is no test suite.

## Stack notes

- Next.js 16 App Router, React 19, TypeScript. `cacheComponents` is intentionally **off** in `next.config.ts`; the site is fully static (`○`/`●` routes).
- Tailwind CSS v4 via `@tailwindcss/postcss`. There is no `tailwind.config`: theme tokens, custom utilities (`text-gradient`, `bg-accent-gradient`, `glass`, `text-outline`) and keyframes live in `src/app/globals.css` (`@theme inline` / `@utility`).
- Animation: `motion` (import from `motion/react`, not `framer-motion`), `three` for WebGL, `lenis` for smooth scroll.
- `lucide-react` v1 has **no brand icons** (GitHub, LinkedIn, etc.), so social links are text.
- Fonts: **Anton** (`next/font/google`, `--font-anton`) is the display face. `globals.css` applies it in its base layer to `h1`–`h3` and `.font-display`, uppercasing `h1`/`h2`. **Futura 100** (body/UI, Tailwind `font-sans`) is loaded from Adobe Fonts only when `NEXT_PUBLIC_ADOBE_FONTS_KIT_ID` is set (see `.env.example`). Otherwise the stack falls back to system Futura, then Jost. Anton has one weight and `font-synthesis-weight: none` is set, so `font-bold` etc. have no effect on headings.
- Themes: **dark is the default**; `.light` on `<html>` swaps every CSS variable in `globals.css` to a warm beige/espresso palette. Accents (fuchsia/pink glows, `bg-accent-gradient` buttons) stay the same in both. Never hard-code dark colours (`bg-zinc-950`, `text-white`, `#09090b`…); use the tokens so both themes work:
  - surfaces: `bg-background`, `bg-surface`, `bg-surface-2` (footer, mobile menu, nav pill), `bg-deep` (home projects band), `bg-(image:--card-bg)` (cards)
  - subtle overlays/borders: `bg-tint/5`, `border-tint/10`, `border-line`; shadows `var(--shadow-strong)`
  - text: `text-blush` (headings & primary copy), `text-petal` (highlights, eyebrows), `text-mauve` (secondary copy), `text-on-accent` (on the pink gradient buttons), the `text-gradient` / `text-outline` utilities (hollow words use `[--outline:var(--outline-accent)]`)
  - a theme-only tweak: the `light:` variant (e.g. `text-pink-300 light:text-pink-400`); in JS, `useTheme()` from `components/layout/ThemeToggle.tsx`
- Theme switching: `ThemeToggle` (navbar, top right) stores the choice in `localStorage` and plays a circular View Transition reveal from the button (CSS in `globals.css`, `html.theme-transition`). An inline script in `layout.tsx` applies a saved light theme before first paint. Shared constants live in `src/lib/theme.ts`: a `"use client"` module can't export plain values to the server layout.
- All images are local files under `public/images/` (project shots in `public/images/projects/<slug>/`). A remote image would need an `images.remotePatterns` entry in `next.config.ts`.

## Architecture

**Content is data, not CMS.** All portfolio content lives in `src/types/projects.md.ts` (projects, awards, helpers `getProject`/`getNextProject`) and `src/types/service.md.ts` (the two services: Web Developer and UI/UX Designer). Import them as `@/types/projects.md` / `@/types/service.md`. Project detail pages (`src/app/projects/[slug]/page.tsx`) are prebuilt from this data via `generateStaticParams` with `dynamicParams = false`, so adding a project means adding an entry there. Service icons are stored as string keys (`ServiceIcon`) and mapped to lucide components in `components/common/Services.tsx`, because component references can't cross the server→client boundary.

**Root layout owns the persistent chrome.** `src/app/layout.tsx` mounts `SplashCursor`, `NavigationBar`, `LetsTalk` (the "Let's Connect" CTA, shown on every page) and `Footer` once. `NavigationBar` also owns the single site-wide Lenis instance. Below `md` its links move into a full-screen menu on a solid `bg-surface-2` that locks scroll while open (`setScrollLocked` in `lib/scroll.ts`). `src/app/template.tsx` re-mounts on each navigation to provide the page transition.

**Route pages are thin server components** composing client section components from `src/components/pages/<route>/`. Reusable pieces live in `components/common/` (project card, services cards, React Bits components) and `components/ui/` (scroll primitives).

**Animation conventions (a project requirement):** animations must be scroll-linked and replay on every pass and after a refresh — never run-once.
- Use `useScroll({ target, offset })` + `useTransform` for scrubbed effects, or `whileInView` with `viewport={{ once: false }}`.
- Shared helpers in `components/ui/reveal.tsx`: `Reveal`, `SectionLabel`, `ScrollRevealText`.
- `Magnetic` and `ConnectButton` are exported from `components/layout/LetsTalk.tsx`; `WHATSAPP_URL` (the WhatsApp link every "Let's Connect" CTA opens) is defined there too.

**Vendored React Bits components:** `common/LiquidEther.tsx`, `common/LogoLoop.tsx`, `ui/SplashCursor.tsx`, `ui/BlurText.tsx` and `ui/FoldText.tsx` come from the React Bits shadcn registry (`@react-bits` in `components.json`). They are kept close to upstream, with relaxed lint rules scoped to just these files in `eslint.config.mjs`. Gotchas:
- Their effects re-initialise when array/object props change identity, so pass **module-level constants** for `colors`, `PALETTE` and `BACK_COLOR`.
- Local patches to preserve when updating from upstream:
  - `SplashCursor`: a `PALETTE` prop, proper listener/RAF cleanup, an idle sleep (the sim stops ~3s after the last pointer input and wakes on the next) and a backing store capped at 1x DPR.
  - `LiquidEther`: output rendered at 1x DPR with antialiasing off; in `lightMode` the output shader emits straight (unpremultiplied) colour so the fluid doesn't grey a light page. Pages pass a lighter palette plus `lightMode` in the light theme.
  - `BlurText`: replays on every viewport entry.
  - `FoldText` (`ui/FoldText.tsx`, GSAP): `trigger="scroll"` replays on every entry and resets on exit; in `char` mode a word's letters never wrap apart.
- The hero's "Hello, I’m" line uses `BlurText`. The hero portrait is the `HERO_PHOTO` constant in `components/pages/home/HeroSection.tsx`.
- `LogoLoop` sets each `node` item's font-size from `logoHeight`, so set explicit text sizes on custom nodes (see `ReviewsSection`).

**Layout pitfalls:**
- Horizontal overflow from off-screen entrance offsets is clipped by `overflow-x: clip` on `html` and on specific containers. Use `clip`, not `hidden`, so `position: sticky` sections (home project stack, awards track) keep working.
