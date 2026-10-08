"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { CONTACT_EMAIL } from "@/components/layout/LetsTalk";

const sitemap = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/#about", label: "About" },
];

const socials = [
  { href: "https://github.com", label: "GitHub" },
  { href: "https://linkedin.com", label: "LinkedIn" },
  { href: "https://dribbble.com", label: "Dribbble" },
  { href: "https://x.com", label: "X / Twitter" },
];

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["-18%", "0%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.2, 1]);

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-white/10 bg-zinc-950">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-10 pt-20 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
            Crafting interfaces that feel <span className="text-gradient">alive</span>.
          </p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="mt-6 inline-flex items-center gap-2 text-zinc-300 transition-colors hover:text-fuchsia-300">
            {CONTACT_EMAIL} <ArrowUpRight className="size-4" />
          </a>
          <p className="mt-3 text-sm text-zinc-500">Based in Jakarta · Working worldwide (GMT+7)</p>
        </div>

        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.2em] text-zinc-500">Sitemap</p>
          <ul className="space-y-2.5">
            {sitemap.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-zinc-300 transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.2em] text-zinc-500">Elsewhere</p>
          <ul className="space-y-2.5">
            {socials.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1 text-zinc-300 transition-colors hover:text-white"
                >
                  {l.label}
                  <ArrowUpRight className="size-3.5 opacity-0 transition-all group-hover:opacity-100" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <motion.p
        aria-hidden
        style={{ x, opacity }}
        className="text-outline select-none whitespace-nowrap px-4 text-[22vw] font-black leading-[0.8] tracking-[-0.06em]"
      >
        valerie.dev
      </motion.p>

      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 border-t border-white/5 px-6 py-6 text-sm text-zinc-500 md:flex-row">
        <p>© {new Date().getFullYear()} Valerie. All rights reserved.</p>
        <p>Designed &amp; built with Next.js, Motion &amp; React Bits.</p>
      </div>
    </footer>
  );
}
