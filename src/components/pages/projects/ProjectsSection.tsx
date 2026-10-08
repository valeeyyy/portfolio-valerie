"use client";

import { motion } from "motion/react";
import { projects } from "@/types/projects.md";
import LiquidEther from "@/components/common/LiquidEther";
import Project from "@/components/common/Project";

const ETHER_COLORS = ["#ec4899", "#d946ef", "#be185d"];

// Same word treatment as the Services hero: blush → pink outline → gradient
const titleWords = [
  { text: "From", className: "text-blush" },
  { text: "concept", className: "text-blush" },
  { text: "to", className: "text-outline [--outline:#f9a8d4] [-webkit-text-stroke-width:1.5px]" },
  { text: "creation", className: "text-gradient animate-gradient" },
];

/** Projects page: title + intro, then a 3-up grid of project cards over a React Bits LiquidEther field. */
export default function ProjectsSection() {
  return (
    <section className="relative isolate overflow-hidden px-6 pb-24 pt-36 md:pb-32 md:pt-44">
      {/* liquid ether backdrop */}
      <div className="absolute inset-0 -z-10 opacity-70">
        <LiquidEther colors={ETHER_COLORS} mouseForce={16} cursorSize={90} resolution={0.35} autoDemo autoSpeed={0.35} autoIntensity={1.8} />
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgb(9_9_11/0.35),#09090b_85%)]" />

      <div className="mx-auto max-w-7xl">
        <header className="mx-auto max-w-5xl text-center">
          <h1 className="text-[14vw] leading-[0.9] tracking-[0.005em] md:text-[7.5rem]">
            {titleWords.map((w, i) => (
              <motion.span
                key={w.text}
                initial={{ opacity: 0, y: 60, rotateX: -80 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.9, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformPerspective: 600 }}
                className={`mr-[0.18em] inline-block ${w.className}`}
              >
                {w.text}
              </motion.span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-mauve md:text-xl"
          >
            Explore a selection of projects where ideas take shape through thoughtful design, technology, and a touch of creative experimentation.
          </motion.p>
        </header>

        <div className="mt-20 grid gap-6 md:mt-28 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {projects.slice(0, 6).map((p, i) => (
            <Project key={p.slug} project={p} index={i} className="h-full" />
          ))}
        </div>
      </div>
    </section>
  );
}
