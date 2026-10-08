"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { services } from "@/types/service.md";
import LogoLoop, { type LogoItem } from "@/components/common/LogoLoop";
import { ConnectButton } from "@/components/layout/LetsTalk";
import { SectionLabel } from "@/components/ui/reveal";

const serviceLogos: LogoItem[] = services.map((s) => ({
  title: s.title,
  node: (
    <span className="font-display text-outline text-5xl uppercase transition-colors duration-300 hover:text-petal md:text-7xl">
      {s.title}
    </span>
  ),
}));

const words = ["Design.", "Engineer.", "Animate.", "Ship."];

export default function ServicesHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const ringScale = useTransform(scrollYProgress, [0, 1], [1, 1.6]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative flex min-h-[100svh] flex-col overflow-hidden pt-32">
      {/* scroll-reactive orbit rings */}
      <motion.div
        aria-hidden
        style={{ rotate: ringRotate, scale: ringScale }}
        className="pointer-events-none absolute left-1/2 top-[45%] size-[900px] -translate-x-1/2 -translate-y-1/2"
      >
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="absolute rounded-full border border-fuchsia-500/15"
            style={{ inset: `${i * 14}%`, borderStyle: i === 1 ? "dashed" : "solid", transform: `rotate(${i * 120}deg)` }}
          >
            <span className="bg-accent-gradient absolute left-1/2 top-0 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_0_20px_4px_rgb(217_70_239/0.6)]" />
          </div>
        ))}
        <div className="absolute inset-[38%] rounded-full bg-fuchsia-600/25 blur-[80px]" />
      </motion.div>

      <motion.div style={{ y: contentY, opacity: contentOpacity }} className="relative z-10 mx-auto flex max-w-5xl flex-1 flex-col items-center justify-center px-6 text-center">
        <SectionLabel>Services · {services.length} ways to collaborate</SectionLabel>
        <h1 className="mt-8 text-[13vw] font-black leading-[0.9] tracking-[0.005em] md:text-[8.5rem]">
          {words.map((w, i) => (
            <motion.span
              key={w}
              initial={{ opacity: 0, y: 60, rotateX: -80 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.9, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformPerspective: 600 }}
              className={`mr-[0.18em] inline-block ${i === 1 ? "text-outline [--outline:#f9a8d4] [-webkit-text-stroke-width:1.5px]" : i === 2 ? "text-gradient animate-gradient" : "text-blush"}`}
            >
              {w}
            </motion.span>
          ))}
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-8 max-w-2xl text-lg text-mauve md:text-xl"
        >
          End-to-end partnership from first sketch to production launch — or a focused sprint exactly where you need it.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.8 }} className="mt-10">
          <ConnectButton />
        </motion.div>
      </motion.div>

      <div data-nav-fade className="relative z-10 py-10">
        <LogoLoop logos={serviceLogos} speed={45} direction="right" gap={64} logoHeight={80} fadeOut fadeOutColor="#09090b" ariaLabel="Services offered" />
      </div>
    </section>
  );
}
