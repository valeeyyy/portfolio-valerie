"use client";

import { AnimatePresence, motion, useMotionTemplate, useScroll, useSpring, useTransform } from "motion/react";
import Lenis from "lenis";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CONTACT_EMAIL, ConnectButton, Magnetic } from "@/components/layout/LetsTalk";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/#about", label: "About" },
];

/**
 * Minimal navigation. At the top of the page it is a quiet, full-width bar;
 * as you scroll it is scrubbed into a compact frosted pill (and back again on
 * scroll-up). Also owns the site-wide Lenis smooth-scroll instance — it is
 * mounted once in the root layout, so it lives for the whole session.
 */
export default function NavigationBar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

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

  // 0 at the top → 1 after ~160px of scroll, smoothed with a spring
  const { scrollY } = useScroll();
  const progress = useSpring(useTransform(scrollY, [0, 160], [0, 1]), { stiffness: 260, damping: 34, mass: 0.4 });

  const maxWidth = useTransform(progress, [0, 1], ["1280px", "780px"]);
  const top = useTransform(progress, [0, 1], [0, 14]);
  const paddingY = useTransform(progress, [0, 1], [22, 10]);
  const paddingX = useTransform(progress, [0, 1], [24, 18]);
  const radius = useTransform(progress, [0, 1], [0, 999]);
  const bgAlpha = useTransform(progress, [0, 1], [0, 0.55]);
  const borderAlpha = useTransform(progress, [0, 1], [0, 0.08]);
  const shadowAlpha = useTransform(progress, [0, 1], [0, 0.4]);
  const blur = useTransform(progress, [0, 1], [0, 16]);
  const background = useMotionTemplate`rgb(24 24 27 / ${bgAlpha})`;
  const borderColor = useMotionTemplate`rgb(255 255 255 / ${borderAlpha})`;
  const boxShadow = useMotionTemplate`0 12px 40px -12px rgb(0 0 0 / ${shadowAlpha})`;
  const backdropFilter = useMotionTemplate`blur(${blur}px) saturate(140%)`;

  const isActive = (href: string) => (href === "/" ? pathname === "/" : !href.includes("#") && pathname.startsWith(href));

  return (
    <motion.header style={{ paddingTop: top }} className="fixed inset-x-0 top-0 z-[60] flex justify-center px-3">
      <motion.nav
        style={{
          maxWidth,
          paddingTop: paddingY,
          paddingBottom: paddingY,
          paddingLeft: paddingX,
          paddingRight: paddingX,
          borderRadius: radius,
          background,
          borderColor,
          boxShadow,
          backdropFilter,
          WebkitBackdropFilter: backdropFilter,
        }}
        className="flex w-full items-center justify-between border"
      >
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="group flex items-baseline gap-1 font-display text-xl uppercase tracking-[0.02em] text-blush"
        >
          Marsha Valerie
          <span className="size-1.5 rounded-full bg-fuchsia-400 transition-transform duration-500 group-hover:scale-150" />
        </Link>

        <ul className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "group relative py-1 text-xs font-medium uppercase tracking-[0.18em] transition-colors",
                  isActive(link.href) ? "text-petal" : "text-mauve hover:text-blush"
                )}
              >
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

        <div className="flex items-center gap-3">
          <Magnetic strength={0.25} className="hidden sm:inline-block">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="group relative inline-flex items-center gap-1.5 overflow-hidden rounded-full border border-white/15 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-blush transition-colors duration-500 hover:border-transparent hover:text-white"
            >
              <span className="bg-accent-gradient absolute inset-0 translate-y-full rounded-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" />
              <span className="relative">Let&apos;s Connect</span>
              <ArrowUpRight className="relative size-3.5 transition-transform duration-300 group-hover:rotate-45" />
            </a>
          </Magnetic>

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
              className="absolute h-[1.5px] w-6 bg-blush"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }}
              transition={{ duration: 0.3 }}
              className="absolute h-[1.5px] w-6 bg-blush"
            />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="glass absolute inset-x-3 top-[5.25rem] rounded-3xl p-3 md:hidden"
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
    </motion.header>
  );
}
