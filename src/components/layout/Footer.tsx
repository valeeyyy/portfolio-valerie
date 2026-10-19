"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ConnectButton, WHATSAPP_URL } from "@/components/layout/LetsTalk";
import { TornEdge } from "@/components/ui/paper";

const sitemap = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
];

// lucide-react v1 has no brand icons, so each channel is labelled by name
const contacts = [
  { label: "Phone", value: "+62 813-5773-5533", href: WHATSAPP_URL },
  { label: "Email", value: "marsha.valerie.wibowo@gmail.com", href: "mailto:marsha.valerie.wibowo@gmail.com" },
  { label: "Instagram", value: "@marshavalerie_", href: "https://www.instagram.com/marshavalerie_/" },
  {
    label: "LinkedIn",
    value: "Marsha Valerie Wibowo",
    href: "https://www.linkedin.com/search/results/people/?keywords=Marsha%20Valerie%20Wibowo",
  },
];

// Mixed treatments so the sign-off reads like a poster: solid words, hollow pink outlines, one solid pink
const OUTLINE = "text-outline [--outline:var(--outline-accent)] [-webkit-text-stroke-width:1.5px] md:[-webkit-text-stroke-width:2px]";
const headingLines = [
  [
    { text: "Have", className: "" },
    { text: "an", className: "" },
    { text: "idea?", className: OUTLINE },
  ],
  [
    { text: "Let’s", className: OUTLINE },
    { text: "build", className: "" },
    { text: "it.", className: "text-petal" },
  ],
];

const linkClass = "text-blush/80 decoration-petal decoration-1 underline-offset-[6px] transition-colors hover:text-blush hover:underline";

export default function Footer() {
  return (
    <footer className="relative bg-surface">
      <TornEdge tone="surface" variant={1} />
      <div className="mx-auto grid max-w-7xl gap-14 px-6 pb-14 pt-20 md:grid-cols-2 lg:grid-cols-[1.7fr_0.6fr_1fr] lg:gap-12 lg:pt-24">
        {/* Heading + CTA */}
        <div className="md:col-span-2 lg:col-span-1">
          <h2 className="text-[12vw] leading-[1.02] text-blush md:text-7xl xl:text-[5.5rem]">
            {headingLines.map((line, li) => (
              <span key={li} className="block">
                {line.map(({ text, className }, wi) => {
                  const i = li * line.length + wi;
                  return (
                    <motion.span
                      key={text}
                      initial={{ opacity: 0, y: 60, rotateX: -80 }}
                      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                      viewport={{ once: false, amount: 0.6 }}
                      transition={{ duration: 0.9, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] }}
                      style={{ transformPerspective: 600 }}
                      className={`mr-[0.2em] inline-block ${className}`}
                    >
                      {text}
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
          <p className="mb-5 font-display text-2xl text-blush">Discover</p>
          <ul className="space-y-3">
            {sitemap.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={`text-base md:text-lg ${linkClass}`}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Get in touch */}
        <div>
          <p className="mb-5 font-display text-2xl text-blush">Get in touch</p>
          <ul className="space-y-4">
            {contacts.map((c) => (
              <li key={c.label}>
                <p className="text-xs font-medium uppercase tracking-[0.15em] text-petal">{c.label}</p>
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

      <div className="border-t border-tint/5">
        <p className="mx-auto max-w-7xl px-6 py-6 text-center text-sm text-mauve/75 md:text-left">© 2026 Marsha Valerie. All rights reserved.</p>
      </div>
    </footer>
  );
}
