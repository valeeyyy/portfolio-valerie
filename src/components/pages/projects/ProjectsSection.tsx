"use client";

import { motion } from "motion/react";
import { projects } from "@/types/projects.md";
import LiquidEther from "@/components/common/LiquidEther";
import Project from "@/components/common/Project";
import { useTheme } from "@/components/layout/ThemeToggle";
import Sparkles, { type SparkleSpot } from "@/components/ui/sparkles";

const ETHER_COLORS = ["#ec4899", "#d946ef", "#be185d"];
const ETHER_COLORS_LIGHT = ["#f9a8d4", "#f472b6", "#e879a8"];

// Same word treatment as the Services hero: blush → pink outline → gradient
const titleWords = [
  { text: "From", className: "text-blush" },
  { text: "concept", className: "text-blush" },
  { text: "to", className: "text-outline [--outline:var(--outline-accent)] [-webkit-text-stroke-width:1.5px]" },
  { text: "creation", className: "text-gradient animate-gradient" },
];

// Scattered wide around the heading, toward the screen edges and above/below the copy;
// mirrored loosely left/right. Only the two outer top ones show on small screens.
const headingSparkles: SparkleSpot[] = [
  { className: "left-[5%] top-[18%]", size: "size-6", delay: 0 },
  { className: "right-[5%] top-[22%] opacity-80", size: "size-4", delay: 0.12 },
  { className: "left-[3%] top-[56%] hidden lg:block", size: "size-8", delay: 0.05 },
  { className: "right-[4%] top-[50%] hidden lg:block", size: "size-7", delay: 0.1 },
  { className: "left-[24%] top-[16%] hidden opacity-80 lg:block", size: "size-4", delay: 0.08 },
  { className: "right-[26%] top-[14%] hidden lg:block", size: "size-5", delay: 0.15 },
  { className: "left-[14%] top-[84%] hidden lg:block", size: "size-5", delay: 0.12 },
  { className: "right-[15%] top-[86%] hidden opacity-80 lg:block", size: "size-6", delay: 0.06 },
];

/** Projects page: title + intro, then a 3-up grid of project cards over a React Bits LiquidEther field. */
export default function ProjectsSection() {
  const light = useTheme() === "light";
  return (
    <section className="relative isolate overflow-hidden px-6 pb-24 md:pb-32">
      {/* liquid ether backdrop */}
      <div className="absolute inset-0 -z-10 opacity-70">
        <LiquidEther colors={light ? ETHER_COLORS_LIGHT : ETHER_COLORS} lightMode={light} mouseForce={16} cursorSize={90} resolution={0.35} autoDemo autoSpeed={0.35} autoIntensity={1.8} />
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--background)_35%,transparent),var(--background)_85%)]" />

      <div className="mx-auto max-w-7xl">
        {/* intro fills the first screen, so the cards only arrive once you scroll */}
        <header className="relative -mx-6 flex min-h-[100svh] flex-col items-center justify-center px-6 pt-24 text-center">
          <Sparkles spots={headingSparkles} />
          <h1 className="relative max-w-5xl text-[14vw] leading-[0.9] tracking-[0.005em] md:text-[7.5rem]">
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
            className="relative mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-mauve md:text-xl"
          >
            Explore a selection of projects where ideas take shape through thoughtful design, technology, and a touch of creative experimentation.
          </motion.p>
        </header>

        {/* the navbar fades out as this grid nears the top, same timing as the home page */}
        <div data-nav-fade className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {projects.slice(0, 6).map((p, i) => (
            <Project key={p.slug} project={p} index={i} className="h-full" />
          ))}
        </div>
      </div>
    </section>
  );
}
