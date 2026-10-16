"use client";

import { animate, motion, useInView, useMotionValue, useScroll, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Award as AwardIcon, BadgeCheck, Mic, Trophy } from "lucide-react";
import { awards, type Award } from "@/types/projects.md";
import FoldText from "@/components/ui/FoldText";
import Sparkles, { type SparkleSpot } from "@/components/ui/sparkles";
import { Reveal, ScrollRevealText, SectionLabel } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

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
  const count = useMotionValue(0);
  const [display, setDisplay] = useState(0);

  useEffect(() => count.on("change", (v) => setDisplay(v)), [count]);
  useEffect(() => {
    const controls = animate(count, inView ? value : 0, { duration: inView ? 1.6 : 0.3, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [inView, value, count]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toFixed(decimals)}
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

// "About Me" in the "Design. Engineer. Animate. Ship." treatment: Anton, solid blush, then pink outline
const ABOUT_HEADING_STYLE = { letterSpacing: "0.005em", lineHeight: 0.9 };

export function AboutSection() {
  return (
    <section id="about" className="relative scroll-mt-24 overflow-x-clip px-6 pb-14 pt-28 md:pb-20 md:pt-40">
      <div className="pointer-events-none absolute left-1/2 top-24 size-[520px] -translate-x-1/2 rounded-full bg-pink-700/20 blur-[120px]" />

      {/* scattered sparkles — the side ones sit in the margins beside the centred copy, so they only show on wide screens */}
      <Sparkles spots={sparkles} />

      <div className="relative mx-auto flex max-w-5xl flex-col items-center justify-center text-center">
        <h2 aria-label="About Me" className="text-[13vw] leading-[0.9] tracking-[0.005em] md:text-[8.5rem]">
          <FoldText
            text="About"
            trigger="scroll"
            fontSize="inherit"
            fontWeight="inherit"
            color="var(--text-blush)"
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
            className="text-outline [--outline:#f9a8d4] [-webkit-text-stroke-width:1.5px]"
          />
        </h2>

        <ScrollRevealText
          className="mt-10 max-w-4xl justify-center text-3xl font-medium leading-[1.2] tracking-tight text-blush md:text-[2.75rem]"
          highlight={["Web Developer", "UI/UX Designer", "clean, structured code", "responsive, visually captivating"]}
          text="I'm a Web Developer and UI/UX Designer dedicated to transforming creative vision into high-impact digital experiences. I align user-centered design with clean, structured code to build responsive, visually captivating web products optimized for performance and usability."
        />

        <div className="mt-16 grid w-full grid-cols-3 gap-x-6 gap-y-10 border-y border-white/10 py-10">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} y={24}>
              <p className="font-display text-gradient text-5xl md:text-6xl">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm text-mauve">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Awards — horizontal scroll-jacked track                            */
/* ------------------------------------------------------------------ */

const awardIcon = { Award: Trophy, Certification: BadgeCheck, Speaking: Mic } as const;

/**
 * Click-to-flip card (after React Bits' Flip Card): the details on the front, the award image on the
 * back. The outer article keeps the scroll bob; only the inner face pair rotates.
 */
function AwardCard({ award, index, progress }: { award: Award; index: number; progress: MotionValue<number> }) {
  const Icon = awardIcon[award.kind];
  const [flipped, setFlipped] = useState(false);
  const toggle = () => setFlipped((f) => !f);
  // each card bobs on its own phase as the track slides
  const y = useTransform(progress, [0, 1], index % 2 === 0 ? [30, -30] : [-30, 30]);
  const face = "absolute inset-0 overflow-hidden rounded-[2rem] border border-white/10 transition-colors duration-500 [backface-visibility:hidden] group-hover:border-pink-300/60";
  return (
    <motion.article
      style={{ y }}
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={`${award.title} — ${flipped ? "show details" : "show image"}`}
      onClick={toggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      }}
      className="group relative h-[27rem] w-[88vw] shrink-0 cursor-pointer rounded-[2rem] outline-none [perspective:1200px] focus-visible:ring-2 focus-visible:ring-pink-300/60 sm:w-[36rem]"
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative size-full"
      >
        {/* front — details, over a faint wash of the award image */}
        <div className={cn(face, "flex flex-col justify-between bg-zinc-900/70 p-7 backdrop-blur")}>
          <Image src={award.image} alt="" aria-hidden fill sizes="(min-width: 640px) 36rem, 88vw" className="pointer-events-none object-cover opacity-[0.12]" />
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/30 to-transparent" />
          <div className="pointer-events-none absolute -bottom-20 -right-20 size-56 rounded-full bg-fuchsia-600/10 blur-3xl transition-colors duration-700 group-hover:bg-fuchsia-500/30" />

          <div className="relative flex items-center justify-between">
            <span className="grid size-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-petal">
              <Icon className="size-5" />
            </span>
            <span className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.15em] text-mauve">{award.label ?? award.kind}</span>
          </div>
          <div className="relative">
            <p className="font-display text-6xl text-blush/10 transition-colors duration-500 group-hover:text-petal/30">{award.year}</p>
            <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-blush">{award.title}</h3>
            <p className="mt-1 text-sm font-medium text-petal">
              {award.issuer}
              {award.date && ` · ${award.date}`}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-mauve">{award.detail}</p>
          </div>
        </div>

        {/* back — image */}
        <div className={cn(face, "bg-zinc-900 [transform:rotateY(180deg)]")}>
          <Image src={award.image} alt={award.title} fill sizes="(min-width: 640px) 36rem, 88vw" className="object-cover" />
        </div>
      </motion.div>
    </motion.article>
  );
}

export function AwardsSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const trackRef = useRef<HTMLDivElement>(null);
  // How far the track must travel so its last card ends at the viewport edge
  const distance = useMotionValue(0);
  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (track) distance.set(Math.max(0, track.scrollWidth - window.innerWidth + 24));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [distance]);
  const x = useTransform(() => -scrollYProgress.get() * distance.get());
  const barScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={ref} id="awards" className="relative h-[170vh]">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="mx-auto mb-12 flex w-full max-w-7xl items-end justify-between gap-6 px-6">
          <div>
            <SectionLabel>Awards &amp; certifications</SectionLabel>
            <h2 className="mt-5 text-5xl font-bold leading-[0.95] tracking-[0.005em] text-blush md:text-7xl">
              Milestones that
              <br className="hidden md:block" /> <span className="text-gradient">matter</span>.
            </h2>
          </div>
          <div className="hidden items-center gap-3 text-sm text-mauve/75 md:flex">
            <AwardIcon className="size-4 text-petal" />
            {awards.length} highlights
          </div>
        </div>

        <motion.div ref={trackRef} style={{ x }} className="flex w-max gap-6 pl-6 md:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]">
          {awards.map((a, i) => (
            <AwardCard key={a.title} award={a} index={i} progress={scrollYProgress} />
          ))}
        </motion.div>

        <div className="mx-auto mt-14 h-px w-full max-w-7xl bg-white/10 px-6">
          <motion.div style={{ scaleX: barScale }} className={cn("bg-accent-gradient h-px origin-left")} />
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
