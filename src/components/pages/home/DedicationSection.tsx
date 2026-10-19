"use client";

import { animate, motion, useInView, useMotionValue, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { Award as AwardIcon } from "lucide-react";
import { awards, type Award } from "@/types/projects.md";
import FoldText from "@/components/ui/FoldText";
import Marker from "@/components/ui/Marker";
import Sparkles, { type SparkleSpot } from "@/components/ui/sparkles";
import PolaroidWiggle from "@/components/ui/PolaroidWiggle";
import { TornEdge } from "@/components/ui/paper";
import { Reveal, ScrollRevealText, SectionLabel } from "@/components/ui/reveal";

/* ------------------------------------------------------------------ */
/*  About Me                                                           */
/* ------------------------------------------------------------------ */

const stats = [
  { value: 1.5, suffix: "+", label: "Years of Experience" },
  { value: 5, suffix: "+", label: "Projects" },
  { value: 2, suffix: "", label: "National Awards" },
];

/** Counts up each time it scrolls into view and resets when it leaves. */
function Counter({ value, suffix }: { value: number; suffix: string }) {
  const decimals = Number.isInteger(value) ? 0 : 1;
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { amount: 0.6 });
  const number = useRef<HTMLSpanElement>(null);
  const count = useMotionValue(0);

  // written straight to the DOM, so counting doesn't re-render React on every frame
  useEffect(
    () =>
      count.on("change", (v) => {
        if (number.current) number.current.textContent = v.toFixed(decimals);
      }),
    [count, decimals]
  );
  useEffect(() => {
    const controls = animate(count, inView ? value : 0, { duration: inView ? 1.6 : 0.3, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [inView, value, count]);

  return (
    <span ref={ref} className="tabular-nums">
      <span ref={number}>{(0).toFixed(decimals)}</span>
      {suffix}
    </span>
  );
}

// Scattered down both margins, alternating sides and sizes so the section stays airy
const sparkles: SparkleSpot[] = [
  { className: "left-[18%] top-14 md:top-20", size: "size-6", delay: 0 },
  { className: "right-[20%] top-24 opacity-80 md:top-32", size: "size-4", delay: 0.12 },
  { className: "left-[7%] top-[22%] hidden lg:block", size: "size-8", delay: 0.05 },
  { className: "right-[8%] top-[34%] hidden lg:block", size: "size-7", delay: 0.12 },
  { className: "left-[11%] top-[52%] hidden opacity-80 lg:block", size: "size-5", delay: 0 },
  { className: "right-[5%] top-[62%] hidden lg:block", size: "size-6", delay: 0.08 },
  { className: "left-[5%] top-[80%] hidden lg:block", size: "size-7", delay: 0.12 },
  { className: "right-[12%] top-[90%] hidden opacity-80 lg:block", size: "size-5", delay: 0 },
];

// "About Me" in the services hero's "Design. Develop. Deliver." treatment: Anton, solid, then pink outline
const ABOUT_HEADING_STYLE = { letterSpacing: "0.005em", lineHeight: 0.9 };

/**
 * About Me on a `surface` paper sheet torn over the hero. It scrolls with the page: the heading
 * folds in on entry, the paragraph's words light up as it passes through the viewport (each
 * highlighted phrase is marked once lit), and the stats count up below.
 */
export function AboutSection() {
  return (
    <section id="about" className="relative scroll-mt-24 bg-surface px-6 pb-20 pt-16 md:pb-28 md:pt-24">
      <TornEdge tone="surface" />

      {/* scattered sparkles — the side ones sit in the margins beside the centred copy, so they only show on wide screens */}
      <Sparkles spots={sparkles} />

      <div className="relative mx-auto flex max-w-5xl flex-col items-center justify-center text-center">
        <h2 aria-label="About Me" className="text-[13vw] leading-[0.9] tracking-[0.005em] md:text-[8.5rem]">
          <FoldText
            text="About"
            trigger="scroll"
            fontSize="inherit"
            fontWeight="inherit"
            color="var(--text-rose)"
            style={ABOUT_HEADING_STYLE}
            className="mr-[0.18em]"
          />
          <FoldText
            text="Me"
            trigger="scroll"
            fontSize="inherit"
            fontWeight="inherit"
            color="transparent"
            style={ABOUT_HEADING_STYLE}
            className="text-outline [--outline:var(--outline-accent)] [-webkit-text-stroke-width:1.5px]"
          />
        </h2>

        <ScrollRevealText
          className="mt-10 max-w-4xl justify-center text-2xl font-medium leading-[1.2] tracking-tight text-rose sm:text-3xl md:text-[2.75rem]"
          highlight={["Web Developer", "UI/UX Designer", "clean, structured code", "responsive, visually captivating"]}
          text="I'm a Web Developer and UI/UX Designer dedicated to transforming creative vision into high-impact digital experiences. I align user-centered design with clean, structured code to build responsive, visually captivating web products optimized for performance and usability."
        />

        <div className="mt-16 grid w-full grid-cols-3 gap-x-4 gap-y-10 border-y border-tint/10 py-10 sm:gap-x-6">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} y={24}>
              <p className="font-display text-4xl text-rose sm:text-5xl md:text-6xl">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-xs text-mauve sm:text-sm">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Awards — polaroids pinned to a cork board                          */
/* ------------------------------------------------------------------ */

/**
 * Where each polaroid rests on the board, its tilt and pin colour. They gather toward the middle with
 * clear cork around them and a comfortable gap between them, so the tilted cards never bump: phones and
 * tablets stack them above and below the centre (~60px apart, ~55px from the frame — the board heights
 * are sized to the measured card heights); desktops set them side by side 3rem apart, the second a touch
 * lower so they read as pinned by hand (each card is 18.5rem wide there).
 */
const placements = [
  {
    className: "left-1/2 top-[25.3%] -translate-x-1/2 -translate-y-1/2 sm:top-[26%] lg:left-[calc(50%-20rem)] lg:top-[48%] lg:translate-x-0",
    tilt: -4,
    pin: "#e5484d",
  },
  {
    className: "left-1/2 top-[73.7%] -translate-x-1/2 -translate-y-1/2 sm:top-[74%] lg:left-[calc(50%+1.5rem)] lg:top-[53%] lg:translate-x-0",
    tilt: 3.5,
    pin: "#3e63dd",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * One award as a pinned polaroid. The outer layer is draggable anywhere inside the board; the inner
 * layer rests perfectly still at its tilt and wiggles only on hover (`PolaroidWiggle`).
 */
function Polaroid({
  award,
  index,
  board,
  z,
  onLift,
}: {
  award: Award;
  index: number;
  board: RefObject<HTMLDivElement | null>;
  z: number;
  onLift: () => void;
}) {
  const [dragging, setDragging] = useState(false);
  const { className, tilt, pin } = placements[index % placements.length];

  return (
    <motion.div
      drag
      dragConstraints={board}
      // moves only while held: no glide after release, no rubber-banding past the edge, no bounce back,
      // so a card stays exactly where it is dropped
      dragMomentum={false}
      dragElastic={0}
      onPointerDown={onLift}
      onDragStart={() => setDragging(true)}
      onDragEnd={() => setDragging(false)}
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.7, delay: index * 0.15, ease }}
      style={{ zIndex: z }}
      role="group"
      aria-label={`${award.title}, ${award.label} — drag to move`}
      className={`absolute w-[min(13.5rem,70%)] cursor-grab touch-none select-none active:cursor-grabbing sm:w-[17.5rem] lg:w-[18.5rem] ${className}`}
    >
      <PolaroidWiggle tilt={tilt}>
        <figure
          className={`relative rounded-[3px] bg-paper p-3 pb-5 text-paper-ink transition-shadow duration-300 ${
            dragging ? "shadow-[0_30px_50px_-18px_rgb(0_0_0/0.65)]" : "shadow-[0_14px_28px_-14px_rgb(0_0_0/0.6)]"
          }`}
        >
          {/* push pin: a solid head with a small highlight */}
          <span aria-hidden className="absolute -top-2.5 left-1/2 z-10 size-5 -translate-x-1/2 rounded-full shadow-[0_3px_4px_rgb(0_0_0/0.45)]" style={{ backgroundColor: pin }}>
            <span className="absolute left-1 top-1 size-1.5 rounded-full bg-white/60" />
          </span>

          <div className="relative aspect-[4/5] overflow-hidden bg-[#ddd5cc]">
            <Image src={award.image} alt={award.title} fill draggable={false} sizes="(min-width: 1024px) 18.5rem, (min-width: 640px) 17.5rem, 13.5rem" className="pointer-events-none object-cover" />
          </div>

          <figcaption className="px-1 pt-3">
            <p className="text-lg font-semibold leading-tight tracking-tight">{award.title}</p>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-accent px-2 py-0.5 font-semibold text-on-accent">{award.label}</span>
              <span className="font-semibold tabular-nums">{award.year}</span>
            </div>
            <p className="mt-2 text-xs leading-snug text-[#5d534c]">
              {award.issuer}
              {award.date && ` · ${award.date}`}
            </p>
            <p className="mt-1.5 text-xs leading-snug text-[#5d534c]">{award.detail}</p>
          </figcaption>
        </figure>
      </PolaroidWiggle>
    </motion.div>
  );
}

/** Floating handwritten hint: bobs gently (static under reduced motion). */
function Hint({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.p
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.8 }}
      transition={{ duration: 0.6, delay, ease }}
      className={className}
    >
      <motion.span
        animate={reduce ? undefined : { y: [0, -5, 0], rotate: [-1, 1, -1] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay }}
        className="inline-block"
      >
        {children}
      </motion.span>
    </motion.p>
  );
}

export function AwardsSection() {
  // drag area: the board minus a margin, so a tilted, lifted polaroid never ends up hanging off the frame
  const board = useRef<HTMLDivElement>(null);
  // stacking order: the most recently picked-up polaroid sits on top
  const [order, setOrder] = useState(() => awards.map((_, i) => i));
  const lift = (i: number) => setOrder((o) => [...o.filter((x) => x !== i), i]);

  return (
    <section id="awards" className="relative bg-deep px-6 pb-24 pt-20 md:pt-28">
      <TornEdge tone="deep" variant={3} />
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex items-end justify-between gap-6">
          <div>
            <SectionLabel>Awards</SectionLabel>
            <h2 className="mt-4 text-5xl leading-[0.95] text-blush md:text-7xl">
              Milestones that
              <br className="hidden md:block" /> <Marker delay={0.9}>matter</Marker>.
            </h2>
          </div>
          <div className="hidden items-center gap-2 text-sm text-mauve md:flex">
            <AwardIcon className="size-4 text-petal" />
            {awards.length} highlights
          </div>
        </Reveal>

        <div className="relative mt-12 md:mt-16">
          {/* hint above the board's right side, with a hand-drawn arrow curling down into it (mirrored to point left-down) */}
          <Hint className="absolute -top-9 right-2 z-20 text-right text-base font-medium text-petal md:-top-10 md:right-8 md:text-lg">
            ✨ pick me up &amp; move me around!
            <svg aria-hidden viewBox="0 0 60 40" fill="none" className="absolute -bottom-7 right-[60%] h-8 w-12 -scale-x-100 text-petal">
              <path d="M4 4 C 22 6, 40 14, 46 32" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M38 27 L46 33 L50 23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Hint>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.8, ease }}
            className="cork relative h-[73rem] overflow-hidden rounded-[1.75rem] border-[10px] border-cork-frame shadow-[inset_0_0_0_3px_var(--cork-lip),inset_0_4px_12px_rgb(0_0_0/0.25),0_30px_60px_-30px_var(--shadow-strong)] light:shadow-[inset_0_0_0_3px_var(--cork-lip),0_30px_60px_-30px_var(--shadow-strong)] sm:h-[78rem] lg:h-[44rem] md:border-[14px]"
          >
            <div ref={board} aria-hidden className="pointer-events-none absolute inset-3 md:inset-5" />
            {awards.map((a, i) => (
              <Polaroid key={a.title} award={a} index={i} board={board} z={10 + order.indexOf(i)} onLift={() => lift(i)} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/** About + Awards — the "dedication" chapter of the home page. */
export default function DedicationSection() {
  return (
    <>
      <AboutSection />
      <AwardsSection />
    </>
  );
}
