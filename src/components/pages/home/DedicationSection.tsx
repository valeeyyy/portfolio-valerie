"use client";

import { animate, motion, useInView, useMotionValue, useScroll, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Award as AwardIcon, BadgeCheck, Code, Mic, Palette, Sparkles, Trophy, WandSparkles } from "lucide-react";
import { awards, type Award } from "@/types/projects.md";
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

export function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const frameRotate = useTransform(scrollYProgress, [0, 1], [-6, 6]);
  const badgeRotate = useTransform(scrollYProgress, [0, 1], [0, 220]);

  return (
    <section ref={ref} id="about" className="relative scroll-mt-24 px-6 py-28 md:py-40">
      <div className="pointer-events-none absolute -left-40 top-40 size-[420px] rounded-full bg-purple-700/20 blur-[120px]" />

      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        {/* Portrait */}
        <div className="relative mx-auto w-full max-w-md lg:sticky lg:top-28 lg:self-start">
          <motion.div
            style={{ rotate: frameRotate }}
            className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-900"
          >
            <motion.div style={{ y: imgY }} className="absolute -inset-[12%]">
              <Image
                src="https://picsum.photos/seed/valerie-portrait/900/1100"
                alt="Portrait of Valerie"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover grayscale-[30%]"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-fuchsia-950/70 via-transparent to-purple-500/10" />
            <div className="glass absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl px-4 py-3">
              <div>
                <p className="font-semibold text-white">Valerie</p>
                <p className="text-sm text-zinc-400">Creative Front-end Engineer</p>
              </div>
              <span className="relative flex size-2.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/70" />
                <span className="relative size-2.5 rounded-full bg-emerald-400" />
              </span>
            </div>
          </motion.div>

          {/* rotating badge */}
          <motion.div
            style={{ rotate: badgeRotate }}
            className="bg-accent-gradient absolute -right-4 -top-6 grid size-28 place-items-center rounded-full shadow-[0_0_50px_-10px_rgb(217_70_239/0.9)] md:-right-8"
          >
            <svg viewBox="0 0 120 120" className="absolute inset-0">
              <defs>
                <path id="about-badge" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
              </defs>
              <text className="fill-white text-[10.5px] font-semibold uppercase tracking-[0.3em]">
                <textPath href="#about-badge" textLength="274" lengthAdjust="spacing">8 years • of craft • since 2018 •</textPath>
              </text>
            </svg>
            <Sparkles className="size-7 text-white" />
          </motion.div>
        </div>

        {/* Copy */}
        <div>
          <Reveal>
            <SectionLabel>About me</SectionLabel>
          </Reveal>
          <ScrollRevealText
            className="mt-8 text-3xl font-medium leading-[1.2] tracking-tight text-white md:text-[2.75rem]"
            highlight={["motion", "performance", "people"]}
            text="I'm a front-end engineer and motion designer who believes the best interfaces are felt before they are understood. For eight years I've partnered with startups and studios to turn ambitious ideas into products where motion, performance and accessibility work together — built for real people, not just portfolios."
          />

          <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-y border-white/10 py-10 md:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08} y={24}>
                <p className="text-gradient text-5xl font-bold tracking-tight md:text-6xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-sm text-zinc-400">{s.label}</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {skills.map((skill, i) => (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, y: 40, rotateX: -25 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: false, amount: 0.4 }}
                transition={{ duration: 0.8, delay: (i % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformPerspective: 800 }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/60 p-6 transition-colors hover:border-fuchsia-500/40"
              >
                <div className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-fuchsia-600/0 blur-2xl transition-colors duration-500 group-hover:bg-fuchsia-600/25" />
                <skill.icon className="size-6 text-fuchsia-300" />
                <h3 className="mt-4 text-xl font-semibold text-white">{skill.title}</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-zinc-400">
                  {skill.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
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
        <span className="grid size-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-fuchsia-300">
          <Icon className="size-5" />
        </span>
        <span className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.15em] text-zinc-400">{award.kind}</span>
      </div>
      <div>
        <p className="text-6xl font-bold tracking-tight text-white/10 transition-colors duration-500 group-hover:text-fuchsia-400/30">{award.year}</p>
        <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-white">{award.title}</h3>
        <p className="mt-1 text-sm font-medium text-fuchsia-300">{award.issuer}</p>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">{award.detail}</p>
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
            <h2 className="mt-5 text-5xl font-bold leading-[0.95] tracking-[-0.04em] text-white md:text-7xl">
              Recognition <span className="text-gradient">earned</span>,
              <br className="hidden md:block" /> not claimed.
            </h2>
          </div>
          <div className="hidden items-center gap-3 text-sm text-zinc-500 md:flex">
            <AwardIcon className="size-4 text-fuchsia-400" />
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
