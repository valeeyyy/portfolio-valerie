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
- Tailwind CSS v4 via `@tailwindcss/postcss`. There is no `tailwind.config`: theme tokens, custom utilities (`glass`, `text-outline`, `cork`) and keyframes live in `src/app/globals.css` (`@theme inline` / `@utility`).
- Animation: `motion` (import from `motion/react`, not `framer-motion`), `three` for WebGL, `lenis` for smooth scroll.
- `lucide-react` v1 has **no brand icons** (GitHub, LinkedIn, etc.), so social links are text.
- Fonts: **Anton** (`next/font/google`, `--font-anton`) is the display face. `globals.css` applies it in its base layer to `h1`–`h3` and `.font-display`, uppercasing `h1`/`h2`. **Futura 100** (body/UI, Tailwind `font-sans`) is loaded from Adobe Fonts only when `NEXT_PUBLIC_ADOBE_FONTS_KIT_ID` is set (see `.env.example`). Otherwise the stack falls back to system Futura, then Jost. Anton has one weight and `font-synthesis-weight: none` is set, so `font-bold` etc. have no effect on headings. There is no handwritten face: small labels are uppercase, tracked `text-xs` sans.
- Visual language: **paper on a dark desk** (after jameschugh.com). **No gradients** in the page itself — no gradient backgrounds, text, buttons or glows (the `SplashCursor` fluid is the one deliberate exception). Home sections are solid paper sheets torn over one another (see the paper `TornEdge` note below); other pages use `TornEdge` from `components/ui/TornEdge.tsx` (a seeded ripped-paper SVG; put it first inside a `relative` section and pass the section's own colour, e.g. `className="text-deep"`; `jagged` gives a coarse, angular rip traced with a `--tear-line` fibre line). The one accent is solid brand pink (`bg-accent`, `text-on-accent`).
- Highlighted words use an oval highlighter: the `--brush-pink` SVG blob (a soft wave along the top that swells highest just right of centre, a near-flat bottom, rounded corners), drawn as its own layer that grows from the left (`scaleX`, via `useBrushDraw` / `brushLayerClass` in `components/ui/Marker.tsx`) so it animates on the compositor and never repaints the text. Headings use the default `Marker` from `Marker.tsx`; the hero's hollow "Valerie" uses `Marker` from `components/ui/BrushMarker.tsx` (covering most of the word: from about a fifth of the way down the caps to just under the baseline): the hero sets its `play` prop as the name starts rising and never unsets it, so that stroke draws in with the word, stays through scrolling, and only redraws on a refresh. The text always comes first: it draws only once its text is fully in view plus `delay` (set `delay` to cover the text's own entrance animation), wipes off when the text leaves, redraws on every pass in either scroll direction, and ignores hover. Keep it on key words only: the footer has none. The draw itself is the exported `useMarkerDraw` hook, which `ScrollRevealText` reuses for its highlights: solid per-word pieces in `--hl-1`/`--hl-2`/`--hl-3` (taken in turn per phrase), drawn once the phrase has lit up, rounded at the phrase's and each line's ends so a phrase can wrap.
- Buttons: "See my work" / "View all projects" use `ghostButtonClass` (`lib/styles.ts`) and "Let's Connect" uses `connectButtonClass`; both share one hover — ease up 2px over 300ms (the pink pills keep their colours and press down onto their ledge). Transition `translate`, not `transform`: Tailwind v4's translate utilities set the separate `translate` property. None are wrapped in `Magnetic` (its spring made them jitter under the cursor).
- Display headings mix treatments per word, poster-style (footer, "How I can help", "Selected projects", "From concept to creation", "Design. Develop. Deliver.", "Design meets code"): solid off-white, solid `text-petal`, hollow pink (`outlineTextClass` in `lib/styles.ts`), the odd smaller word, and one word on the oval `Marker`. `Magnetic` is still used on the project page's links.
- Polaroids (hero portrait, award cards) are wrapped in `PolaroidWiggle` (`components/ui/PolaroidWiggle.tsx`, the old gallery page's hover logic; CSS in `globals.css`): perfectly still at their tilt, they straighten and lift on hover and play a damped swing back on leave. Hover-capable pointers only.
- Themes: **dark is the default**; `.light` on `<html>` swaps every CSS variable in `globals.css` to a cream-paper palette. Never hard-code dark colours (`bg-zinc-950`, `text-white`, `#181818`…); use the tokens so both themes work:
  - surfaces: `bg-background`, `bg-deep` (alternate band), `bg-slab` (About band), `bg-surface`, `bg-surface-2` (nav pill, mobile menu, browser chrome), `bg-card` (service cards), `bg-paper` / `text-paper-ink` (polaroids — paper stays paper in both themes)
  - subtle overlays/borders: `bg-tint/5`, `border-tint/10`, `border-line`; shadows `var(--shadow-strong)`; marker colour `var(--marker)`
  - text: `text-blush` (headings & primary copy), `text-rose` (light pink: the About copy), `text-petal` (highlights, eyebrows), `text-mauve` (secondary copy), `text-on-accent` (on the pink buttons), the `text-outline` utility (hollow words use `[--outline:var(--outline-accent)]`)
  - the pink pill CTA class is `accentButtonClass` in `src/lib/styles.ts` (not in a `"use client"` module, so server components can import it); every "Let's Connect" button (navbar, hero, footer, mobile menu) uses `connectButtonClass` instead: deep pink `--accent-deep`, white text, its own ledge
  - a theme-only tweak: the `light:` variant (e.g. `text-pink-300 light:text-pink-400`); in JS, `useTheme()` from `components/layout/ThemeToggle.tsx`
- Theme switching: `ThemeToggle` (navbar, top right) stores the choice in `localStorage` and plays a circular View Transition reveal from the button (CSS in `globals.css`, `html.theme-transition`). An inline script in `layout.tsx` applies a saved light theme before first paint. Shared constants live in `src/lib/theme.ts`: a `"use client"` module can't export plain values to the server layout.
- All images are local files under `public/images/` (project shots in `public/images/projects/<slug>/`). A remote image would need an `images.remotePatterns` entry in `next.config.ts`.

## Architecture

**Content is data, not CMS.** All portfolio content lives in `src/types/projects.md.ts` (projects, awards, helpers `getProject`/`getNextProject`) and `src/types/service.md.ts` (the two services: Web Developer and UI/UX Designer). Import them as `@/types/projects.md` / `@/types/service.md`. Project detail pages (`src/app/projects/[slug]/page.tsx`) are prebuilt from this data via `generateStaticParams` with `dynamicParams = false`, so adding a project means adding an entry there. Service icons are stored as string keys (`ServiceIcon`) and mapped to lucide components in `components/common/Services.tsx`, because component references can't cross the server→client boundary.

**Root layout owns the persistent chrome.** `src/app/layout.tsx` mounts `SplashCursor` (the React Bits fluid cursor, fuchsia→pink palette), `NavigationBar` and `Footer` once. `NavigationBar` also owns the single site-wide Lenis instance. Below `md` its links move into a full-screen menu on a solid `bg-surface-2` that locks scroll while open (`setScrollLocked` in `lib/scroll.ts`). `src/app/template.tsx` re-mounts on each navigation to provide the page transition.

**Route pages are thin server components** composing client section components from `src/components/pages/<route>/`. Reusable pieces live in `components/common/` (project card, services cards, React Bits components) and `components/ui/` (scroll primitives).

**Animation conventions (a project requirement):** animations must be scroll-linked and replay on every pass and after a refresh — never run-once.
- Use `useScroll({ target, offset })` + `useTransform` for scrubbed effects, or `whileInView` with `viewport={{ once: false }}`.
- Shared helpers in `components/ui/reveal.tsx`: `Reveal`, `SectionLabel`, `ScrollRevealText`.
- `Magnetic` and `ConnectButton` are exported from `components/layout/LetsTalk.tsx`; `WHATSAPP_URL` (the WhatsApp link every "Let's Connect" CTA opens) is defined there too.

**Home page sections:** hero (taped polaroid portrait, tech-stack `LogoLoop`) → About (torn over the hero with a jagged rip; scrolls normally: folding heading, `ScrollRevealText`, counting stats) → Selected projects (featured projects as browser-window cards — `BrowserFrame` in `common/Project.tsx` — on a horizontal track driven by vertical scroll: the section pins on a runway one screen plus the track's travel tall, so scrolling down slides the cards sideways; cards turn in 3D toward the screen edges like the inside of a drum, with a progress bar and arrow buttons that scroll the page by one card via `scrollByY` in `lib/scroll.ts`; the first card sits on the content column's left edge and from `md` two cards fill the column) → Services (the two service cards, no "all services" link) → Awards (each award is a polaroid pinned to a dark cork board, resting toward the centre with even cork around them and a clear gap between them — side by side 3rem apart on desktop, stacked above and below the middle on smaller screens (board heights are sized to the measured card heights, so the cards never touch) — and draggable inside the board via Motion `drag` + `dragConstraints`, with a floating hint above it) → footer.

**Vendored React Bits components:** `common/LiquidEther.tsx`, `common/LogoLoop.tsx`, `ui/SplashCursor.tsx`, `ui/BlurText.tsx` and `ui/FoldText.tsx` come from the React Bits shadcn registry (`@react-bits` in `components.json`). They are kept close to upstream, with relaxed lint rules scoped to just these files in `eslint.config.mjs`. Gotchas:
- Their effects re-initialise when array/object props change identity, so pass **module-level constants** for `colors`, `PALETTE` and `BACK_COLOR`.
- Local patches to preserve when updating from upstream:
  - `SplashCursor`: a `PALETTE` prop, proper listener/RAF cleanup, an idle sleep (the sim stops ~3s after the last pointer input and wakes on the next) and a backing store capped at 1x DPR.
  - `LiquidEther`: output rendered at 1x DPR with antialiasing off; in `lightMode` the output shader emits straight (unpremultiplied) colour so the fluid doesn't grey a light page. (Currently unused.)
  - `BlurText`: replays on every viewport entry.
  - `FoldText` (`ui/FoldText.tsx`, GSAP): `trigger="scroll"` replays on every entry and resets on exit; in `char` mode a word's letters never wrap apart. It only folds back once the text has fully left the top of the screen (`end: 'bottom top'`), so a heading never vanishes while still visible. Its ScrollTrigger loses track of `position: sticky` text; for sticky text use `trigger="mount"` and re-key it on each `useInView` change.
- The hero's "Hello, I’m" line uses `BlurText`. The hero portrait is the `HERO_PHOTO` constant in `components/pages/home/HeroSection.tsx`.
- `LogoLoop` sets each `node` item's font-size from `logoHeight`, so set explicit text sizes on custom nodes (see `ReviewsSection`).

**Layout pitfalls:**
- Horizontal overflow from off-screen entrance offsets is clipped by `overflow-x: clip` on `html` and on specific containers. Use `clip`, not `hidden`, so `position: sticky` keeps working.
- The home page and footer alternate two paper sheets, each opening with the paper `TornEdge` from `components/ui/paper.tsx` (`tone` = the section's surface; a pale rim along the rip and a `--edge-shadow` cast upward): About `bg-surface` → Selected projects `bg-deep` → Services `bg-surface` → Awards `bg-deep` → footer `bg-surface`. Other pages still use `ui/TornEdge.tsx`.
- A `TornEdge` hangs above its section's top edge, so that section must not clip vertical overflow (`overflow-hidden`); `overflow-x-clip` is fine. It must also stack above the previous section: the home About and Selected projects sections are both `relative z-10` (the hero's marquee is `z-10` too, and equal z-index goes to the later section).
