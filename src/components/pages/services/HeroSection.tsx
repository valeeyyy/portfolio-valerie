"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import LogoLoop, { type LogoItem } from "@/components/common/LogoLoop";
import Marker from "@/components/ui/Marker";
import Sparkles, { type SparkleSpot } from "@/components/ui/sparkles";
import { outlineTextClass } from "@/lib/styles";

// What the two roles cover, as an outlined marquee under the hero
const offerings = ["Web Development", "UI/UX Design", "Responsive Websites", "Web Apps", "Wireframing", "Prototyping", "User Research"];
const serviceLogos: LogoItem[] = offerings.map((title) => ({
  title,
  node: (
    <span className="font-display text-outline text-5xl [-webkit-text-stroke-width:1.5px] transition-colors duration-300 hover:text-petal md:text-7xl">
      {title}
    </span>
  ),
}));

// Solid pink, hollow pink, then solid on the marker stroke
const words = [
  { text: "Design.", className: "text-petal" },
  { text: "Develop.", className: outlineTextClass },
  { text: "Deliver.", className: "" },
];

// Same placement as the Projects heading, measured against the first screen: wide toward the screen
// edges and above/below the copy, mirrored loosely left/right. Only the two outer top ones show on small
// screens. The bottom pair sits higher than on Projects (72–74% vs 84–86%) so it stays clear of the marquee.
const headingSparkles: SparkleSpot[] = [
  { className: "left-[5%] top-[18%]", size: "size-6", delay: 0 },
  { className: "right-[5%] top-[22%] opacity-80", size: "size-4", delay: 0.12 },
  { className: "left-[3%] top-[56%] hidden lg:block", size: "size-8", delay: 0.05 },
  { className: "right-[4%] top-[50%] hidden lg:block", size: "size-7", delay: 0.1 },
  { className: "left-[24%] top-[16%] hidden opacity-80 lg:block", size: "size-4", delay: 0.08 },
  { className: "right-[26%] top-[14%] hidden lg:block", size: "size-5", delay: 0.15 },
  { className: "left-[14%] top-[72%] hidden lg:block", size: "size-5", delay: 0.12 },
  { className: "right-[15%] top-[74%] hidden opacity-80 lg:block", size: "size-6", delay: 0.06 },
];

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
            className="absolute rounded-full border border-tint/10"
            style={{ inset: `${i * 14}%`, borderStyle: i === 1 ? "dashed" : "solid", transform: `rotate(${i * 120}deg)` }}
          />
        ))}
      </motion.div>

      {/* sparkles across the first screen like the Projects heading, drifting out with the copy */}
      <motion.div aria-hidden style={{ y: contentY, opacity: contentOpacity }} className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[100svh]">
        <Sparkles spots={headingSparkles} />
      </motion.div>

      <motion.div style={{ y: contentY, opacity: contentOpacity }} className="relative z-10 mx-auto flex max-w-5xl flex-1 flex-col items-center justify-center px-6 text-center">
        <h1 className="text-[13vw] leading-[0.95] text-blush md:text-[8rem]">
          {words.map((w, i) => (
            <motion.span
              key={w.text}
              initial={{ opacity: 0, y: 60, rotateX: -80 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.9, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformPerspective: 600 }}
              className={`mr-[0.2em] inline-block last:mr-0 ${w.className}`}
            >
              {i === words.length - 1 ? <Marker delay={1.3}>{w.text}</Marker> : w.text}
            </motion.span>
          ))}
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-8 max-w-2xl text-lg text-mauve md:text-xl"
        >
          From interactive prototypes to clean, high-performance code, I build complete digital experiences that captivate users and execute flawlessly.
        </motion.p>
      </motion.div>

      <div data-nav-fade className="relative z-10 py-10">
        <LogoLoop logos={serviceLogos} speed={45} direction="right" gap={64} logoHeight={80} fadeOut fadeOutColor="var(--background)" ariaLabel="Services offered" />
      </div>
    </section>
  );
}
