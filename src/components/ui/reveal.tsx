"use client";

import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { memo, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { useMarkerDraw } from "@/components/ui/Marker";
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

/** Small section eyebrow: plain, sentence-case label with a pink dot. */
export function SectionLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("inline-flex items-center gap-2 text-sm font-medium text-mauve md:text-base", className)}>
      <span className="size-1.5 rounded-full bg-accent" />
      {children}
    </div>
  );
}

const cleanWord = (word: string) => word.replace(/[^\w]/g, "").toLowerCase();

/** Solid highlighter colours, handed to the highlighted phrases in turn (plum, mustard, slate blue). */
const HIGHLIGHT_COLORS = ["var(--hl-1)", "var(--hl-2)", "var(--hl-3)"];
/** Seconds the marker takes to cross one word of a phrase. */
const WORD_DRAW = 0.22;

/**
 * Paragraph whose words light up one by one as it scrolls through the viewport.
 * Fully scrubbed, so it reverses on scroll-up and restores on refresh.
 * `highlight` takes words or multi-word phrases (punctuation and case are ignored). Each matching
 * phrase gets a solid highlighter (colours taken in turn) that is drawn across it word by word once
 * all of its words have lit up, and wiped off again when you scroll back above it. Each word carries
 * its own piece of the stroke, so a phrase can wrap across lines; the pieces at either end of a line
 * get rounded ends, like a fresh marker pass on each line.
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
  // a long range (from entering low on the screen to its end passing the upper third), so the words
  // light up gradually, a few at a time, as you scroll
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "end 0.3"] });
  const lineEnds = useLineEnds(ref);
  // `highlight` is usually an inline array, so key the memo on its contents
  const highlightKey = highlight.join("\n");
  const { words, marks } = useMemo(() => findMarks(text, highlightKey ? highlightKey.split("\n") : []), [text, highlightKey]);

  return (
    <p ref={ref} className={cn("flex flex-wrap", className)}>
      {words.map((word, i) => {
        const mark = marks.get(i);
        return (
          <Word key={i} progress={scrollYProgress} from={i / words.length} to={(i + 1) / words.length}>
            {mark && (
              <HighlightPiece
                progress={scrollYProgress}
                {...mark}
                first={mark.index === 0 || lineEnds.has(i - 1)}
                last={mark.index === mark.length - 1 || lineEnds.has(i)}
                color={HIGHLIGHT_COLORS[mark.phrase % HIGHLIGHT_COLORS.length]}
              />
            )}
            {word}
          </Word>
        );
      })}
    </p>
  );
}

/** The paragraph's words, and for each highlighted word the phrase it belongs to and its place in it. */
function findMarks(text: string, highlight: string[]) {
  const words = text.split(" ");
  const cleaned = words.map(cleanWord);
  const marks = new Map<number, { phrase: number; index: number; length: number; end: number }>();
  let phraseCount = 0;
  for (const phrase of highlight) {
    const target = phrase.split(" ").map(cleanWord);
    for (let i = 0; i + target.length <= cleaned.length; i++) {
      if (!target.every((t, j) => cleaned[i + j] === t)) continue;
      const end = (i + target.length) / words.length;
      target.forEach((_, j) => marks.set(i + j, { phrase: phraseCount, index: j, length: target.length, end }));
      phraseCount++;
    }
  }
  return { words, marks };
}

/** Indices of the words that end a line in the wrapped paragraph, re-measured whenever it resizes. */
function useLineEnds(ref: RefObject<HTMLParagraphElement | null>) {
  const [ends, setEnds] = useState<Set<number>>(() => new Set());
  useEffect(() => {
    const p = ref.current;
    if (!p) return;
    // fires once on observe, then on every resize (which is when the wrapping can change)
    const observer = new ResizeObserver(() => {
      const tops = Array.from(p.children, (c) => (c as HTMLElement).offsetTop);
      const next = new Set<number>();
      tops.forEach((top, i) => i < tops.length - 1 && tops[i + 1] !== top && next.add(i));
      setEnds((prev) => (prev.size === next.size && [...next].every((i) => prev.has(i)) ? prev : next));
    });
    observer.observe(p);
    return () => observer.disconnect();
  }, [ref]);
  return ends;
}

function Word({ children, progress, from, to }: { children: ReactNode; progress: MotionValue<number>; from: number; to: number }) {
  const opacity = useTransform(progress, [from, to], [0.12, 1]);
  const y = useTransform(progress, [from, to], [8, 0]);
  return (
    <span className="relative isolate mr-[0.25em] mt-[0.1em]">
      <motion.span style={{ opacity, y }} className="relative inline-block">
        {children}
      </motion.span>
    </span>
  );
}

/**
 * One word's share of a phrase's highlighter. Inner pieces reach across the following space so the
 * phrase reads as one stroke; only the ends (`first` / `last`, of the phrase or of a line) are rounded.
 */
const HighlightPiece = memo(function HighlightPiece({
  progress,
  index,
  end,
  first,
  last,
  color,
}: {
  progress: MotionValue<number>;
  index: number;
  end: number;
  first: boolean;
  last: boolean;
  color: string;
}) {
  // the phrase is fully lit once progress passes its last word (0.999: a phrase ending the paragraph never quite reaches 1)
  const at = Math.min(end, 0.999);
  const [lit, setLit] = useState(() => progress.get() >= at);
  // only touch React state when the phrase actually lights up or goes dark, not on every scroll frame
  useMotionValueEvent(progress, "change", (v) => {
    if (v >= at !== lit) setLit(v >= at);
  });

  const clipPath = useMarkerDraw(lit, { delay: 0.1 + index * WORD_DRAW, duration: WORD_DRAW, ease: "linear" });

  return (
    <motion.span
      aria-hidden
      style={{ clipPath, backgroundColor: color }}
      className={cn(
        "pointer-events-none absolute bottom-[0.1em] -z-10 h-[0.72em]",
        first ? "left-[-0.12em]" : "left-[-0.02em]",
        // inner pieces bridge the gap to the next word (its mr-[0.25em])
        last ? "right-[-0.12em]" : "right-[-0.3em]",
        // oval ends (full height, a little longer than tall), only at the phrase's or the line's two ends
        first && last && "rounded-[0.6em/0.36em]",
        first && !last && "rounded-l-[0.6em_0.36em] rounded-r-[0.06em]",
        last && !first && "rounded-l-[0.06em] rounded-r-[0.6em_0.36em]",
        !first && !last && "rounded-[0.06em]"
      )}
    />
  );
});
