"use client";

import { motion, useInView } from "motion/react";
import { useRef, type ReactNode } from "react";
import { brushLayerClass, useBrushDraw } from "@/components/ui/Marker";
import { cn } from "@/lib/utils";

/**
 * Oval highlighter (`--brush-pink`) behind the hero's "Valerie" — the swipe from the creative-portfolio
 * project. It covers most of the word: from about a fifth of the way down the capitals to just under
 * the baseline (Anton's caps sit at ~30–78% of the text box), starting a hair left of the first letter
 * and ending flush with the last (the right inset also absorbs the hero's `pr-[0.04em]`), growing from
 * the left. It is its own layer (scaled, not repainted), so it stays smooth over the huge outlined
 * text.
 *
 * Draws itself each time it scrolls into view (after `delay`) and rubs out when it leaves. Pass `play`
 * to drive the trigger yourself instead: the hero sets it as the name rises and never unsets it, so the
 * stroke stays through every scroll and only redraws on a refresh.
 */
export function Marker({ children, delay = 0.8, play, className }: { children: ReactNode; delay?: number; play?: boolean; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  // not higher: display type's glyph box overhangs its tightly clipped line, so it never reads as fully visible
  const inView = useInView(ref, { amount: 0.5 });
  const scaleX = useBrushDraw(play ?? inView, delay);

  return (
    // inline (not inline-block), so the stroke's box is the text's own content box
    <span ref={ref} className={cn("relative isolate mx-[-0.08em] px-[0.08em]", className)}>
      <motion.span aria-hidden style={{ scaleX }} className={cn(brushLayerClass, "absolute left-[0.035em] right-[0.11em] top-[35.5%] h-[45%]")} />
      {children}
    </span>
  );
}
