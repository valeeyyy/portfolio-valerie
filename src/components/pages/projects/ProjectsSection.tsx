"use client";

import { motion } from "motion/react";
import { projects } from "@/types/projects.md";
import Project from "@/components/common/Project";
import Marker from "@/components/ui/Marker";
import Sparkles, { type SparkleSpot } from "@/components/ui/sparkles";
import TornEdge from "@/components/ui/TornEdge";
import { outlineTextClass } from "@/lib/styles";

// Mixed treatments, all the same size: solid "From", hollow pink "concept", solid pink "to", and
// "creation" solid on the marker stroke
const titleWords = [
  { text: "From", marked: false, className: "" },
  { text: "concept", marked: false, className: outlineTextClass },
  { text: "to", marked: false, className: "text-petal" },
  { text: "creation", marked: true, className: "" },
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

/** Projects page: title + intro filling the first screen, then the project cards on a torn deep band. */
export default function ProjectsSection() {
  return (
    <>
      <section className="relative px-6">
        {/* intro fills the first screen, so the cards only arrive once you scroll */}
        <header className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col items-center justify-center pb-16 pt-24 text-center">
          <Sparkles spots={headingSparkles} />
          <h1 className="relative max-w-5xl text-[14vw] leading-[0.95] text-blush md:text-[7rem]">
            {titleWords.map((w, i) => (
              <motion.span
                key={w.text}
                initial={{ opacity: 0, y: 60, rotateX: -80 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.9, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformPerspective: 600 }}
                className={`mr-[0.2em] inline-block last:mr-0 ${w.className}`}
              >
                {/* short delay: the word has nearly landed by the time it reads as fully on screen */}
                {w.marked ? <Marker delay={0.35}>{w.text}</Marker> : w.text}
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
      </section>

      <section className="relative bg-deep px-6 pb-24 pt-20 md:pb-32 md:pt-24">
        <TornEdge className="text-deep" />
        {/* the navbar fades out as this grid nears the top, same timing as the home page */}
        <div data-nav-fade className="mx-auto grid max-w-7xl gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
          {projects.slice(0, 6).map((p, i) => (
            <Project key={p.slug} project={p} index={i} className="h-full" />
          ))}
        </div>
      </section>
    </>
  );
}
