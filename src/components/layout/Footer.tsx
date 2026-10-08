"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ConnectButton } from "@/components/layout/LetsTalk";

const sitemap = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/#about", label: "About" },
];

// lucide-react v1 has no brand icons, so each channel is labelled by name
const contacts = [
  { label: "Phone", value: "+62 813-5773-5533", href: "tel:+6281357735533" },
  { label: "Email", value: "marsha.valerie.wibowo@gmail.com", href: "mailto:marsha.valerie.wibowo@gmail.com" },
  { label: "Instagram", value: "@marshavalerie_", href: "https://www.instagram.com/marshavalerie_/" },
  {
    label: "LinkedIn",
    value: "Marsha Valerie Wibowo",
    href: "https://www.linkedin.com/search/results/people/?keywords=Marsha%20Valerie%20Wibowo",
  },
];

// Same word treatment as "Design. Engineer. Animate. Ship." on the Services hero: blush → outline → gradient
const headingLines = [
  ["Have", "an", "idea?"],
  ["Let’s", "build", "it."],
];
const wordStyle = [
  "text-blush",
  "text-outline [--outline:#f9a8d4] [-webkit-text-stroke-width:1.5px]",
  "text-gradient animate-gradient",
];

const linkClass = "text-blush/80 decoration-petal decoration-1 underline-offset-[6px] transition-colors hover:text-blush hover:underline";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-zinc-950">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 pb-14 pt-20 md:grid-cols-2 lg:grid-cols-[1.7fr_0.6fr_1fr] lg:gap-12 lg:pt-24">
        {/* Heading + CTA */}
        <div className="md:col-span-2 lg:col-span-1">
          <h2 className="text-[13vw] leading-[0.9] tracking-[0.005em] md:text-7xl xl:text-[5.5rem]">
            {headingLines.map((line, li) => (
              <span key={li} className="block">
                {line.map((word, wi) => {
                  const i = li * line.length + wi;
                  return (
                    <motion.span
                      key={word}
                      initial={{ opacity: 0, y: 60, rotateX: -80 }}
                      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                      viewport={{ once: false, amount: 0.6 }}
                      transition={{ duration: 0.9, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] }}
                      style={{ transformPerspective: 600 }}
                      className={`mr-[0.18em] inline-block ${wordStyle[wi]}`}
                    >
                      {word}
                    </motion.span>
                  );
                })}
              </span>
            ))}
          </h2>
          <div className="mt-10">
            <ConnectButton />
          </div>
        </div>

        {/* Discover */}
        <nav aria-label="Footer">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-mauve">Discover</p>
          <ul className="space-y-3">
            {sitemap.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={`font-display text-2xl uppercase ${linkClass}`}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Get in touch */}
        <div>
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-mauve">Get in touch</p>
          <ul className="space-y-4">
            {contacts.map((c) => (
              <li key={c.label}>
                <p className="text-[0.7rem] uppercase tracking-[0.2em] text-petal">{c.label}</p>
                <a
                  href={c.href}
                  {...(c.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  className={`mt-1 inline-block text-base [overflow-wrap:anywhere] md:text-lg ${linkClass}`}
                >
                  {c.value}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5">
        <p className="mx-auto max-w-7xl px-6 py-6 text-center text-sm text-mauve/75 md:text-left">© 2026 Marsha Valerie. All rights reserved.</p>
      </div>
    </footer>
  );
}
