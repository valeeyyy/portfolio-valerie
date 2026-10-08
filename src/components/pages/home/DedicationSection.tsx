"use client";

import { animate, motion, useInView, useMotionValue, useScroll, useTransform, type MotionProps, type MotionValue, type Variants } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Award as AwardIcon, BadgeCheck, Code, Mic, Palette, Sparkles, Trophy, WandSparkles } from "lucide-react";
import { awards, type Award } from "@/types/projects.md";
import FoldText from "@/components/ui/FoldText";
import { Reveal, ScrollRevealText, SectionLabel } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  About Me                                                           */
/* ------------------------------------------------------------------ */

const skills = [
  {
    icon: Code,
    title: "Engineering",
    items: ["Next.js & React", "TypeScript", "Node & Edge runtimes", "Testing & CI"],
  },
  {
    icon: WandSparkles,
    title: "Motion",
    items: ["Scroll choreography", "Motion / GSAP", "WebGL & GLSL", "Three.js / R3F"],
  },
  {
    icon: Palette,
    title: "Design",
    items: ["Product & UI design", "Design systems", "Figma prototyping", "Accessibility (WCAG)"],
  },
  {
    icon: Sparkles,
    title: "AI Products",
    items: ["Streaming UIs", "Agent workflows", "RAG interfaces", "Evaluation tooling"],
  },
];

const stats = [
  { value: 8, suffix: "+", label: "Years building for the web" },
  { value: 60, suffix: "+", label: "Products shipped" },
  { value: 12, suffix: "", label: "Industry awards" },
  { value: 99, suffix: "", label: "Avg. Lighthouse score" },
];

/** Counts up each time it scrolls into view and resets when it leaves. */
function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { amount: 0.6 });
  const count = useMotionValue(0);
  const [display, setDisplay] = useState(0);

  useEffect(() => count.on("change", (v) => setDisplay(Math.round(v))), [count]);
  useEffect(() => {
    const controls = animate(count, inView ? value : 0, { duration: inView ? 1.6 : 0.3, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [inView, value, count]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

/** Four-point sparkle used by the About ornaments. */
function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 0C12.6 6.6 17.4 11.4 24 12C17.4 12.6 12.6 17.4 12 24C11.4 17.4 6.6 12.6 0 12C6.6 11.4 11.4 6.6 12 0Z" />
    </svg>
  );
}

// Scattered down both margins, alternating sides and sizes so the section stays airy
const sparkles = [
  { className: "left-[18%] top-14 md:top-20", size: "size-6", delay: 0 },
  { className: "right-[20%] top-24 opacity-80 md:top-32", size: "size-4", delay: 0.12 },
  { className: "left-[7%] top-[22%] hidden lg:block", size: "size-8", delay: 0.05 },
  { className: "right-[8%] top-[34%] hidden lg:block", size: "size-7", delay: 0.12 },
  { className: "left-[11%] top-[52%] hidden opacity-80 lg:block", size: "size-5", delay: 0 },
  { className: "right-[5%] top-[62%] hidden lg:block", size: "size-6", delay: 0.08 },
  { className: "left-[5%] top-[80%] hidden lg:block", size: "size-7", delay: 0.12 },
  { className: "right-[12%] top-[90%] hidden opacity-80 lg:block", size: "size-5", delay: 0 },
];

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

// "About Me" in the "Design. Engineer. Animate. Ship." treatment: Anton, solid blush, then pink outline
const ABOUT_HEADING_STYLE = { letterSpacing: "0.005em", lineHeight: 0.9 };

export function AboutSection() {
  return (
    <section id="about" className="relative scroll-mt-24 overflow-x-clip px-6 py-28 md:py-40">
      <div className="pointer-events-none absolute left-1/2 top-24 size-[520px] -translate-x-1/2 rounded-full bg-pink-700/20 blur-[120px]" />

      {/* scattered sparkles — the side ones sit in the margins beside the centred copy, so they only show on wide screens */}
      {sparkles.map((sp, i) => (
        <motion.span key={i} {...sparkleTrigger} aria-hidden className={cn("pointer-events-none absolute", sp.className)}>
          <motion.span
            variants={sparklePop}
            custom={sp.delay}
            className="block text-pink-300 drop-shadow-[0_0_10px_rgb(244_114_182/0.85)]"
          >
            <motion.span {...floatLoop} className="block">
              <Sparkle className={sp.size} />
            </motion.span>
          </motion.span>
        </motion.span>
      ))}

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
          highlight={["motion", "performance", "people"]}
          text="I'm a front-end engineer and motion designer who believes the best interfaces are felt before they are understood. For eight years I've partnered with startups and studios to turn ambitious ideas into products where motion, performance and accessibility work together — built for real people, not just portfolios."
        />

        <div className="mt-16 grid w-full grid-cols-2 gap-x-6 gap-y-10 border-y border-white/10 py-10 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} y={24}>
              <p className="font-display text-gradient text-5xl md:text-6xl">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm text-mauve">{s.label}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 40, rotateX: -25 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 0.8, delay: (i % 4) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformPerspective: 800 }}
              className="group relative flex flex-col items-center overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/60 p-6 transition-colors hover:border-pink-400/50"
            >
              <div className="pointer-events-none absolute -top-10 left-1/2 size-32 -translate-x-1/2 rounded-full bg-pink-500/0 blur-2xl transition-colors duration-500 group-hover:bg-pink-500/25" />
              <skill.icon className="size-6 text-petal" />
              <h3 className="mt-4 text-xl font-semibold text-blush transition-colors group-hover:text-petal">{skill.title}</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-mauve">
                {skill.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </motion.div>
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

function AwardCard({ award, index, progress }: { award: Award; index: number; progress: MotionValue<number> }) {
  const Icon = awardIcon[award.kind];
  // each card bobs on its own phase as the track slides
  const y = useTransform(progress, [0, 1], index % 2 === 0 ? [30, -30] : [-30, 30]);
  return (
    <motion.article
      style={{ y }}
      className="group relative flex h-[22rem] w-[78vw] shrink-0 flex-col justify-between overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-900/70 p-7 backdrop-blur sm:w-[24rem]"
    >
      {/* gradient border on hover */}
      <div className="bg-accent-gradient pointer-events-none absolute inset-0 rounded-[2rem] opacity-0 transition-opacity duration-500 [mask:linear-gradient(#000_0_0)_content-box_exclude,linear-gradient(#000_0_0)] group-hover:opacity-100 p-px" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 size-56 rounded-full bg-fuchsia-600/10 blur-3xl transition-colors duration-700 group-hover:bg-fuchsia-500/30" />

      <div className="flex items-center justify-between">
        <span className="grid size-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-petal">
          <Icon className="size-5" />
        </span>
        <span className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.15em] text-mauve">{award.kind}</span>
      </div>
      <div>
        <p className="font-display text-6xl text-blush/10 transition-colors duration-500 group-hover:text-petal/30">{award.year}</p>
        <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-blush">{award.title}</h3>
        <p className="mt-1 text-sm font-medium text-petal">{award.issuer}</p>
        <p className="mt-3 text-sm leading-relaxed text-mauve">{award.detail}</p>
      </div>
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
    <section ref={ref} id="awards" className="relative h-[320vh]">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="mx-auto mb-12 flex w-full max-w-7xl items-end justify-between gap-6 px-6">
          <div>
            <SectionLabel>Awards &amp; certifications</SectionLabel>
            <h2 className="mt-5 text-5xl font-bold leading-[0.95] tracking-[0.005em] text-blush md:text-7xl">
              Recognition <span className="text-gradient">earned</span>,
              <br className="hidden md:block" /> not claimed.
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
