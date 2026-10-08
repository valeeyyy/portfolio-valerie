"use client";

import { AnimatePresence, motion } from "motion/react";
import Lenis from "lenis";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CONTACT_EMAIL, ConnectButton } from "@/components/layout/LetsTalk";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/#about", label: "About" },
];

/** Past this many px of scroll the bar turns into the floating pill. */
const PILL_THRESHOLD = 50;

/**
 * Section-aware navigation with three states:
 * - top: transparent, full-width bar
 * - pill: floating charcoal pill once scrolled past PILL_THRESHOLD
 * - hidden: slid out of view from the `#about` section downwards (restored on scroll-up)
 *
 * Also owns the site-wide Lenis smooth-scroll instance — it is mounted once in
 * the root layout, so it lives for the whole session.
 */
export default function NavigationBar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // Keyed by pathname so a stale "past about" from the home page never hides the bar elsewhere
  const [aboutState, setAboutState] = useState({ path: "", past: false });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, anchors: true });
    let raf = requestAnimationFrame(function loop(t) {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    });
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  // Top ↔ pill. setState bails out when the boolean doesn't change, so this only re-renders on a flip.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > PILL_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Hidden while the top edge of the viewport is inside #about or any section below it
  useEffect(() => {
    const about = document.getElementById("about");
    if (!about) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const past = entry.isIntersecting || entry.boundingClientRect.top < 0;
        setAboutState({ path: pathname, past });
        if (past) setMenuOpen(false);
      },
      // Shrink the root to a 0px line at the very top of the viewport
      { rootMargin: "0px 0px -100% 0px" }
    );
    observer.observe(about);
    return () => observer.disconnect();
  }, [pathname]);

  const hidden = aboutState.path === pathname && aboutState.past;
  const isActive = (href: string) => (href === "/" ? pathname === "/" : !href.includes("#") && pathname.startsWith(href));

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-60 flex justify-center transition-[padding,transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        scrolled ? "pt-4" : "pt-0",
        hidden && "pointer-events-none -translate-y-full opacity-0"
      )}
    >
      <nav
        className={cn(
          "flex w-full items-center justify-between border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:grid md:grid-cols-[1fr_auto_1fr]",
          scrolled
            ? "w-[90%] max-w-4xl rounded-full border-neutral-800 bg-neutral-900/90 px-6 py-2 shadow-[0_12px_40px_-12px_rgb(0_0_0/0.6)] backdrop-blur-md"
            : "max-w-[100vw] rounded-none border-transparent bg-transparent px-8 py-4"
        )}
      >
        <Link href="/" onClick={() => setMenuOpen(false)} aria-label="Marsha Valerie — home" className="shrink-0 justify-self-start">
          <Image src="/images/valerie-logo.webp" alt="Marsha Valerie" width={813} height={824} priority className="h-14 w-auto" />
        </Link>

        <ul className="hidden items-center gap-6 md:flex lg:gap-8">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="group relative py-1 font-display text-lg uppercase tracking-tight text-white">
                {link.label}
                <span
                  className={cn(
                    "absolute -bottom-0.5 left-0 h-px w-full origin-left bg-current transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isActive(link.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  )}
                />
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3 justify-self-end">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="hidden items-center rounded-full bg-pink px-6 py-2.5 font-display text-base uppercase leading-none tracking-tight text-black decoration-2 underline-offset-4 transition-[filter] duration-300 hover:underline hover:brightness-110 sm:inline-flex"
          >
            Let&apos;s Connect
          </a>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="relative grid size-10 place-items-center md:hidden"
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
              transition={{ duration: 0.3 }}
              className="absolute h-[1.5px] w-6 bg-white"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }}
              transition={{ duration: 0.3 }}
              className="absolute h-[1.5px] w-6 bg-white"
            />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="glass absolute inset-x-3 top-25 rounded-3xl p-3 md:hidden"
          >
            {links.map((link, i) => (
              <motion.div key={link.href} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={cn("block rounded-2xl px-4 py-3 font-display text-3xl uppercase", isActive(link.href) ? "text-gradient" : "text-blush")}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <div className="p-2 pt-4">
              <ConnectButton className="w-full justify-center" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
