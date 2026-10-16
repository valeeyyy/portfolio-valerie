"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Fades/blurs content in whenever it enters the viewport and back out when it
 * leaves — `once: false` keeps it alive on every scroll pass and after refresh.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 40,
  amount = 0.3,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  amount?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: false, amount }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Small uppercase eyebrow with a glowing dot. */
export function SectionLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-blush/80",
        className
      )}
    >
      <span className="relative flex size-1.5">
        <span className="absolute inset-0 rounded-full bg-fuchsia-400 animate-pulse-ring" />
        <span className="relative size-1.5 rounded-full bg-fuchsia-400" />
      </span>
      {children}
    </div>
  );
}

const cleanWord = (word: string) => word.replace(/[^\w]/g, "").toLowerCase();

/**
 * Paragraph whose words light up one by one as it scrolls through the viewport.
 * Fully scrubbed, so it reverses on scroll-up and restores on refresh.
 * `highlight` takes words or multi-word phrases (punctuation and case are ignored);
 * every word of each matching phrase gets the pink gradient.
 */
export function ScrollRevealText({
  text,
  className,
  highlight = [],
}: {
  text: string;
  className?: string;
  highlight?: string[];
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  const cleaned = words.map(cleanWord);
  const highlighted = new Set<number>();
  for (const phrase of highlight) {
    const target = phrase.split(" ").map(cleanWord);
    for (let i = 0; i + target.length <= cleaned.length; i++) {
      if (target.every((t, j) => cleaned[i + j] === t)) target.forEach((_, j) => highlighted.add(i + j));
    }
  }

  return (
    <p ref={ref} className={cn("flex flex-wrap", className)}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        return (
          <Word
            key={i}
            progress={scrollYProgress}
            range={[start, end]}
            highlighted={highlighted.has(i)}
          >
            {word}
          </Word>
        );
      })}
    </p>
  );
}

function Word({
  children,
  progress,
  range,
  highlighted,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  highlighted: boolean;
}) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const y = useTransform(progress, range, [8, 0]);
  return (
    <span className="relative mr-[0.25em] mt-[0.1em]">
      <motion.span style={{ opacity, y }} className={cn("inline-block", highlighted && "text-gradient")}>
        {children}
      </motion.span>
    </span>
  );
}
