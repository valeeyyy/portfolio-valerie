"use client";

import { motion, type MotionProps, type Variants } from "motion/react";
import { cn } from "@/lib/utils";

export interface SparkleSpot {
  /** Absolute position (plus any visibility/opacity classes) inside a `relative` parent. */
  className: string;
  /** Size utility for the glyph, e.g. "size-6". */
  size: string;
  /** Pop-in delay in seconds. */
  delay: number;
}

/** Four-point sparkle glyph. */
function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 0C12.6 6.6 17.4 11.4 24 12C17.4 12.6 12.6 17.4 12 24C11.4 17.4 6.6 12.6 0 12C6.6 11.4 11.4 6.6 12 0Z" />
    </svg>
  );
}

/**
 * Sparkle pop: bursts in from nothing with a spin and an overshoot, replaying on every scroll pass.
 * The static wrapper is what's observed, so the scaling sparkle can't flicker itself out of view.
 */
const sparkleTrigger = { initial: "hidden", whileInView: "shown", viewport: { once: false, amount: 1 } } as const;
const sparklePop: Variants = {
  hidden: { opacity: 0, scale: 0, rotate: -120 },
  shown: (delay: number) => ({
    opacity: 1,
    scale: [0, 1.5, 1],
    rotate: 0,
    transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1], scale: { duration: 0.75, delay, times: [0, 0.55, 1] } },
  }),
};

/** Once a sparkle has popped in and settled, it floats on a loop. */
const floatLoop: MotionProps = {
  animate: { y: [0, -12, 0], rotate: [0, 14, 0], scale: [1, 1.08, 1] },
  transition: { duration: 3.2, delay: 0.9, ease: "easeInOut", repeat: Infinity },
};

/** Glowing pink sparkles that pop in on scroll and then float. Place inside a `relative` parent. */
export default function Sparkles({ spots }: { spots: SparkleSpot[] }) {
  return spots.map((sp, i) => (
    <motion.span key={i} {...sparkleTrigger} aria-hidden className={cn("pointer-events-none absolute", sp.className)}>
      <motion.span variants={sparklePop} custom={sp.delay} className="block text-pink-300 light:text-pink-400">
        {/* the glow sits on the floating layer itself, so the endless float is a GPU move, not a per-frame filter repaint */}
        <motion.span {...floatLoop} className="block drop-shadow-[0_0_10px_rgb(244_114_182/0.85)] will-change-transform">
          <Sparkle className={sp.size} />
        </motion.span>
      </motion.span>
    </motion.span>
  ));
}
