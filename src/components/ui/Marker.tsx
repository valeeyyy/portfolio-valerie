"use client";

import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform, type Easing } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

// How far the chisel leading edge leans (percent of the width): the tip is ahead at the top
const LEAN = 7;

/**
 * A `clip-path` that wipes an element in left to right with a leaning, chisel-tip leading edge while
 * `active` (after `delay`), and wipes it off quickly when not. Used by the About copy's highlights,
 * whose pieces wipe word by word along a phrase.
 */
export function useMarkerDraw(active: boolean, { delay = 0, duration = 0.75, ease = [0.45, 0.05, 0.25, 1] }: { delay?: number; duration?: number; ease?: Easing | Easing[] } = {}) {
  const reduce = useReducedMotion();
  // 0 → 1: how far the tip has travelled; the clip runs a little past 100% so the leaning edge clears the end
  const drawn = useMotionValue(0);
  const clipPath = useTransform(drawn, (d) => {
    const top = d * (100 + LEAN);
    return `polygon(0 0, ${top}% 0, ${top - LEAN}% 100%, 0 100%)`;
  });

  useEffect(() => {
    if (reduce) {
      drawn.set(active ? 1 : 0);
      return;
    }
    const controls = active ? animate(drawn, 1, { duration, delay, ease }) : animate(drawn, 0, { duration: 0.2, ease: "easeIn" });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `ease` is usually an inline array
  }, [active, delay, duration, reduce, drawn]);

  return clipPath;
}

// a highlighter stroke: pressed down quickly, dragged across, eased off at the end
const BRUSH_EASE = [0.55, 0.05, 0.25, 1] as const;

/**
 * `scaleX` for an oval highlighter layer: grows 0 → 1 from the left over 0.85s while `active` (after
 * `delay`), shrinks back quickly when not. It is a transform on its own layer, so the stroke animates
 * on the compositor and never repaints the (often huge, outlined) text above it.
 */
export function useBrushDraw(active: boolean, delay = 0) {
  const reduce = useReducedMotion();
  const scaleX = useMotionValue(0);
  useEffect(() => {
    if (reduce) {
      scaleX.set(active ? 1 : 0);
      return;
    }
    const controls = animate(scaleX, active ? 1 : 0, active ? { duration: 0.85, delay, ease: BRUSH_EASE } : { duration: 0.25 });
    return () => controls.stop();
  }, [active, delay, reduce, scaleX]);
  return scaleX;
}

/** Classes for the oval highlighter layer: `--brush-pink` stretched to the box, growing from the left. */
export const brushLayerClass = "pointer-events-none -z-10 block origin-left will-change-transform [background:var(--brush-pink)_no-repeat_center/100%_100%]";

/**
 * Oval highlighter (`--brush-pink`) behind a display word, drawn left to right. It waits for the text:
 * it only starts once the text is fully on screen plus `delay` (set it to cover the text's own entrance
 * animation), wipes off when the text leaves, and draws again on the next pass in either scroll
 * direction. Hovering does nothing. Sized for Anton display type; keeps its children on one line.
 */
export default function Marker({ children, className, delay = 0.5 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { amount: "all" });
  const scaleX = useBrushDraw(inView, delay);

  return (
    <span ref={ref} className={cn("relative isolate inline-block whitespace-nowrap", className)}>
      {/* like the hero's "Valerie": from just under the baseline to about a fifth of the way down the capitals */}
      <motion.span aria-hidden style={{ scaleX }} className={cn(brushLayerClass, "absolute bottom-[-0.02em] left-[-0.05em] h-[0.7em] w-[calc(100%+0.07em)]")} />
      {children}
    </span>
  );
}
