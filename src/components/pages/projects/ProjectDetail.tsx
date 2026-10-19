"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { useEffect } from "react";
import { isHistoryNavigation, scrollToTopNow } from "@/lib/scroll";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Project title that assembles on load: each letter springs up from behind its own clip line,
 * tipping forward out of a slight 3D lean, with the word gaps preserved.
 */
export function DetailTitle({ title, className }: { title: string; className?: string }) {
  const words = title.split(" ");
  let n = 0; // running letter index across words, for the stagger

  return (
    <h1 aria-label={title} className={className}>
      {words.map((word, wi) => (
        <span key={wi} aria-hidden className="mr-[0.22em] inline-flex overflow-hidden pb-[0.1em] last:mr-0">
          {Array.from(word).map((char, ci) => {
            const i = n++;
            return (
              <motion.span
                key={ci}
                initial={{ y: "110%", rotateX: -70, opacity: 0 }}
                animate={{ y: "0%", rotateX: 0, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.15 + i * 0.04, ease }}
                style={{ transformPerspective: 600, transformOrigin: "50% 100%" }}
                className="inline-block"
              >
                {char}
              </motion.span>
            );
          })}
        </span>
      ))}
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
