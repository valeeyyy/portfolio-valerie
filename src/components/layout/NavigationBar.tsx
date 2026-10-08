"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Lenis from "lenis";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { ConnectButton } from "@/components/layout/LetsTalk";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/#about", label: "About" },
];

/**
 * Floating pill navigation. Hides while scrolling down, returns on scroll-up,
 * and owns the site-wide Lenis smooth-scroll instance (it is mounted once in
 * the root layout, so it lives for the whole session).
 */
export default function NavigationBar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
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

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 240 && !menuOpen);
    setScrolled(y > 24);
  });

  const isActive = (href: string) => (href === "/" ? pathname === "/" : !href.includes("#") && pathname.startsWith(href));

  return (
    <motion.header
      animate={{ y: hidden ? -110 : 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-[60] flex justify-center px-4 pt-4"
    >
      <nav
        className={cn(
          "flex w-full max-w-5xl items-center justify-between rounded-full px-3 py-2 transition-all duration-500 md:px-4",
          scrolled ? "glass shadow-lg shadow-black/40" : "border border-transparent"
        )}
      >
        <Link href="/" className="group flex items-center gap-2 pl-2 text-lg font-bold tracking-tight text-white">
          <span className="bg-accent-gradient grid size-8 place-items-center rounded-xl text-sm font-black shadow-[0_0_20px_-4px_rgb(217_70_239/0.8)] transition-transform duration-500 group-hover:rotate-[20deg]">
            V
          </span>
          valerie<span className="text-fuchsia-400">.</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "relative block rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  isActive(link.href) ? "text-white" : "text-zinc-400 hover:text-white"
                )}
              >
                {isActive(link.href) && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.07]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ConnectButton size="sm" className="hidden sm:inline-flex" />
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-full border border-white/10 text-white md:hidden"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="glass absolute inset-x-4 top-[4.75rem] rounded-3xl p-3 md:hidden"
          >
            {links.map((link, i) => (
              <motion.div key={link.href} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "block rounded-2xl px-4 py-3 text-2xl font-semibold tracking-tight",
                    isActive(link.href) ? "text-gradient" : "text-white"
                  )}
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
