"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { useEffect } from "react";
import { isHistoryNavigation, scrollToTopNow } from "@/lib/scroll";
import { outlineTextClass } from "@/lib/styles";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

// Per-word treatments, taken in turn (like the footer and section headings): solid, hollow pink, solid pink
const WORD_STYLES = ["", outlineTextClass, "text-petal"];

type Segment = { text: string; className: string; space: boolean };

/**
 * Splits a title into styled pieces, the "Rector Cup 2026" pattern: words take solid / hollow pink /
 * solid pink in turn. A one-word title (Floriene, EquiLife, Valey) stays fully solid in the theme's
 * heading colour (`text-blush`: blush white in dark, deep brown in light).
 */
function titleSegments(title: string): Segment[] {
  const words = title.split(" ");
  return words.map((text, i) => ({ text, space: i < words.length - 1, className: WORD_STYLES[i % WORD_STYLES.length] }));
}

/** One run of letters, each springing up from behind the word's clip line out of a slight 3D lean. */
function Letters({ text, start }: { text: string; start: number }) {
  return Array.from(text).map((char, ci) => (
    <motion.span
      key={ci}
      initial={{ y: "110%", rotateX: -70, opacity: 0 }}
      animate={{ y: "0%", rotateX: 0, opacity: 1 }}
      transition={{ duration: 0.9, delay: 0.15 + (start + ci) * 0.04, ease }}
      style={{ transformPerspective: 600, transformOrigin: "50% 100%" }}
      className="inline-block"
    >
      {char}
    </motion.span>
  ));
}

/**
 * Project title that assembles on load: each letter springs up from behind its own clip line,
 * tipping forward out of a slight 3D lean, with the word gaps preserved. The words mix treatments
 * (see `titleSegments`).
 */
export function DetailTitle({ title, className }: { title: string; className?: string }) {
  const segments = titleSegments(title);
  // each segment's first letter index across the whole title, for the stagger
  const starts = segments.map((_, i) => segments.slice(0, i).reduce((sum, seg) => sum + seg.text.length, 0));

  return (
    <h1 aria-label={title} className={className}>
      {segments.map((seg, si) => {
        const start = starts[si];
        return (
          <span key={si} aria-hidden className={cn("relative inline-flex overflow-hidden pb-[0.1em]", seg.space && "mr-[0.22em]")}>
            <span className={cn("relative inline-flex", seg.className)}>
              <Letters text={seg.text} start={start} />
            </span>
          </span>
        );
      })}
    </h1>
  );
}

/**
 * Image that wipes open from the bottom as it scrolls into view, the photo settling from a slight
 * zoom at the same time. Replays every time it re-enters, in either direction.
 * The unclipped outer box is what's observed: a fully clipped element never counts as in view.
 */
export function RevealImage({
  src,
  alt,
  sizes,
  priority,
  delay = 0,
  className,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div initial="hidden" whileInView="shown" viewport={{ once: false, amount: 0.25 }} className={cn("relative", className)}>
      <motion.div
        variants={{
          hidden: { clipPath: "inset(100% 0% 0% 0% round 1.25rem)" },
          shown: { clipPath: "inset(0% 0% 0% 0% round 1.25rem)", transition: { duration: 1.2, delay, ease } },
        }}
        className="absolute inset-0 overflow-hidden rounded-[1.25rem] border border-line bg-surface-2 shadow-[0_24px_50px_-28px_var(--shadow-strong)]"
      >
        <motion.div
          variants={{ hidden: { scale: 1.25 }, shown: { scale: 1, transition: { duration: 1.6, delay, ease } } }}
          className="absolute inset-0"
        >
          <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/**
 * Mounted on each detail page: unless it was reached with back/forward, snap to the very top,
 * cancelling any smooth scroll still gliding from the previous page.
 */
export function ScrollTopOnArrival() {
  useEffect(() => {
    if (isHistoryNavigation()) return;
    scrollToTopNow();
    // once more after the route's first paint, in case anything restored a position in between
    const raf = requestAnimationFrame(scrollToTopNow);
    return () => cancelAnimationFrame(raf);
  }, []);
  return null;
}
