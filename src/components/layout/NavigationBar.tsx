"use client";

import { AnimatePresence, motion, useMotionValue, useTransform } from "motion/react";
import Lenis from "lenis";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ConnectButton, WHATSAPP_URL } from "@/components/layout/LetsTalk";
import { connectButtonClass } from "@/lib/styles";
import ThemeToggle from "@/components/layout/ThemeToggle";
import { clearHistoryNavigation, markHistoryNavigation, setLenis, setScrollLocked } from "@/lib/scroll";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
];

/** Past this many px of scroll the bar turns into the floating pill. */
const PILL_THRESHOLD = 50;
/**
 * The bar fades out, scrubbed by scroll, while the `[data-nav-fade]` element (the home and Services
 * heroes' scrolling marquee, or the Projects page's card grid) travels from FADE_START to FADE_END px
 * below the top of the viewport. Pages without one behave as if it sat at FALLBACK_ANCHOR of the first
 * screen, so the bar fades at about the same scroll depth everywhere.
 */
const FADE_START = 360;
const FADE_END = 100;
const FALLBACK_ANCHOR = 0.95;

/**
 * Section-aware navigation with three states:
 * - top: transparent, full-width bar
 * - pill: floating charcoal pill once scrolled past PILL_THRESHOLD
 * - faded: scroll-scrubbed fade-out as the hero marquee approaches, staying hidden below it (reverses on scroll-up)
 *
 * Below `md` the links move into a full-screen menu on a solid surface (same as the footer), which
 * locks page scroll while open. The theme toggle sits at the top right in every state.
 *
 * Also owns the site-wide Lenis smooth-scroll instance — it is mounted once in
 * the root layout, so it lives for the whole session.
 */
export default function NavigationBar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // 0 = fully shown, 1 = fully faded out
  const fade = useMotionValue(0);
  const opacity = useTransform(fade, [0, 1], [1, 0]);
  const y = useTransform(fade, [0, 1], [0, -28]);
  const pointerEvents = useTransform(fade, (v) => (v > 0.9 ? "none" : "auto"));

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, anchors: true });
    setLenis(lenis);
    let raf = requestAnimationFrame(function loop(t) {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    });
    return () => {
      cancelAnimationFrame(raf);
      setLenis(null);
      lenis.destroy();
    };
  }, []);

  // Remember back/forward navigations so pages that reset scroll on arrival leave restoration alone.
  // The pathname effect runs after the new page's own effects, so the flag only lives for one arrival.
  useEffect(() => {
    window.addEventListener("popstate", markHistoryNavigation);
    return () => window.removeEventListener("popstate", markHistoryNavigation);
  }, []);
  useEffect(() => clearHistoryNavigation(), [pathname]);

  // Top ↔ pill, plus the scroll-scrubbed fade toward the marker (re-queried per route) or the fallback
  // anchor. Scroll events can outnumber frames, so the layout read runs at most once per frame;
  // setState bails out when the value doesn't change, so this only re-renders on a flip.
  useEffect(() => {
    const target = document.querySelector<HTMLElement>("[data-nav-fade]");
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > PILL_THRESHOLD);
      const top = target ? target.getBoundingClientRect().top : window.innerHeight * FALLBACK_ANCHOR - window.scrollY;
      const progress = Math.min(1, Math.max(0, (FADE_START - top) / (FADE_START - FADE_END)));
      fade.set(progress);
      if (progress >= 1) setMenuOpen(false);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname, fade]);

  // Lock the page under the open mobile menu; close it on Escape or once the viewport reaches the desktop layout.
  useEffect(() => {
    if (!menuOpen) return;
    setScrollLocked(true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const desktop = window.matchMedia("(min-width: 768px)");
    const onDesktop = () => desktop.matches && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      setScrollLocked(false);
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [menuOpen]);

  // the floating pill only once scrolled, and never over the open menu
  const pill = scrolled && !menuOpen;

  const isActive = (href: string) => (href === "/" ? pathname === "/" : !href.includes("#") && pathname.startsWith(href));

  return (
    <motion.header
      style={{ opacity, y, pointerEvents }}
      className={cn(
        "fixed inset-x-0 top-0 z-60 flex justify-center transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        pill ? "pt-3 md:pt-4" : "pt-0"
      )}
    >
      <nav
        className={cn(
          "flex w-full items-center justify-between border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:grid md:grid-cols-[1fr_auto_1fr]",
          pill
            ? "w-[calc(100%-1.5rem)] max-w-4xl rounded-full border-line bg-surface-2/95 py-1.5 pl-4 pr-2 shadow-[0_16px_40px_-14px_var(--shadow-strong)] backdrop-blur-md sm:w-[90%] sm:py-2 sm:pl-6 sm:pr-3"
            : "max-w-[100vw] rounded-none border-transparent bg-transparent px-4 py-3 sm:px-8 sm:py-4"
        )}
      >
        <Link href="/" onClick={() => setMenuOpen(false)} aria-label="Marsha Valerie — home" className="shrink-0 justify-self-start">
          <Image
            src="/images/valerie-logo.webp"
            alt="Marsha Valerie"
            width={813}
            height={824}
            priority
            className={cn("w-auto transition-[height] duration-500", pill ? "h-12 sm:h-14" : "h-14 sm:h-16 md:h-[4.5rem]")}
          />
        </Link>

        <ul className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "group relative inline-flex py-1.5 font-display text-xl uppercase leading-none text-blush transition-opacity",
                  !isActive(link.href) && "opacity-85 hover:opacity-100"
                )}
              >
                {link.label}
                {/* underline: always on for the current page, grows in on hover for the others */}
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-blush transition-transform duration-300",
                    isActive(link.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  )}
                />
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 justify-self-end sm:gap-3">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(connectButtonClass, "hidden px-4 py-2 text-sm sm:inline-flex")}
          >
            Let&apos;s Connect
          </a>

          <ThemeToggle />

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
            className="relative grid size-10 place-items-center md:hidden"
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
              transition={{ duration: 0.3 }}
              className="absolute h-[1.5px] w-6 bg-blush"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }}
              transition={{ duration: 0.3 }}
              className="absolute h-[1.5px] w-6 bg-blush"
            />
          </button>
        </div>
      </nav>

      {/* mobile menu: a full-screen, fully opaque sheet behind the bar (logo, toggle and close stay on top) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-0 -z-10 flex h-svh flex-col overflow-y-auto border-b border-line bg-surface-2 px-6 pb-8 pt-24 sm:pt-28 md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {links.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + 0.06 * i, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-line"
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between py-5 font-display text-5xl leading-none",
                      isActive(link.href) ? "text-petal" : "text-blush"
                    )}
                  >
                    {link.label}
                    <span aria-hidden className="text-base font-sans tracking-[0.2em] text-mauve">
                      0{i + 1}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-auto pt-10"
            >
              <ConnectButton className="w-full justify-center" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
