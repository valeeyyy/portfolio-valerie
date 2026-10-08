"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import LiquidEther from "@/components/common/LiquidEther";
import LogoLoop, { type LogoItem } from "@/components/common/LogoLoop";
import { ConnectButton, Magnetic } from "@/components/layout/LetsTalk";
import BlurText from "@/components/ui/BlurText";
import { SectionLabel } from "@/components/ui/reveal";

/**
 * Hero portrait. Drop your own photo into /public (e.g. /public/marsha.jpg)
 * and point this at "/marsha.jpg" — a 4:5 portrait crops best in the arch.
 */
const HERO_PHOTO = "https://picsum.photos/seed/marsha-hero-portrait/900/1125";

// "Hello, I'm" rises letter by letter (React Bits BlurText, replays on re-entry)
const HELLO_FROM = { filter: "blur(10px)", opacity: 0, y: 24 };
const HELLO_TO = [
  { filter: "blur(4px)", opacity: 0.6, y: -3 },
  { filter: "blur(0px)", opacity: 1, y: 0 },
];

// Stable references — LiquidEther re-initialises when `colors` changes identity.
const ETHER_COLORS = ["#f0abfc", "#d946ef", "#9333ea", "#4c1d95"];

const roles = ["Front-end Engineer", "Motion Designer", "Creative Developer", "Design Engineer"];

const stack = ["Next.js", "React", "TypeScript", "Three.js", "WebGL", "Motion", "Tailwind CSS", "Node.js", "Figma", "GLSL"];
const stackLogos: LogoItem[] = stack.map((name) => ({
  title: name,
  node: (
    <span className="flex items-center gap-3 text-xl font-semibold tracking-tight text-mauve/75 transition-colors hover:text-blush md:text-2xl">
      <span className="bg-accent-gradient size-2 rotate-45 rounded-[2px]" />
      {name}
    </span>
  ),
}));

const nameLines = [
  { text: "Marsha", className: "text-gradient animate-gradient" },
  { text: "Valerie", className: "text-outline pl-[0.3em] [--outline:#f9a8d4] [-webkit-text-stroke-width:2px]" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // Scroll-scrubbed exit choreography — reverses on scroll-up, restores on refresh
  const line0X = useTransform(scrollYProgress, [0, 1], ["0%", "-16%"]);
  const line1X = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const lineX = [line0X, line1X];
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const archRotate = useTransform(scrollYProgress, [0, 1], [-4, 8]);
  const badgeRotate = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.2]);

  const [roleIndex, setRoleIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setRoleIndex((i) => (i + 1) % roles.length), 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <section ref={ref} className="relative flex min-h-[100svh] flex-col overflow-hidden pt-28">
      {/* React Bits LiquidEther background */}
      <motion.div style={{ y: bgY, opacity: bgOpacity }} className="absolute inset-0">
        <LiquidEther
          colors={ETHER_COLORS}
          mouseForce={22}
          cursorSize={110}
          resolution={0.45}
          autoDemo
          autoSpeed={0.45}
          autoIntensity={2.4}
          isViscous={false}
        />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#09090b_92%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-background to-transparent" />

      <motion.div
        style={{ opacity: contentOpacity, scale: contentScale }}
        className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-14 px-6 pb-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-10"
      >
        <div className="flex flex-col">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
            <SectionLabel>Available for new projects — Q1 2027</SectionLabel>
          </motion.div>

          {/* small supporting intro */}
          <div className="mt-10 flex items-center gap-3">
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 0.25, ease }}
              className="h-px w-10 origin-left bg-gradient-to-r from-fuchsia-400 to-transparent"
            />
            <BlurText
              text="Hello, I’m"
              animateBy="letters"
              direction="bottom"
              delay={45}
              stepDuration={0.4}
              animationFrom={HELLO_FROM}
              animationTo={HELLO_TO}
              className="text-sm font-medium uppercase tracking-[0.35em] text-petal md:text-base"
            />
          </div>

          <h1 aria-label="Marsha Valerie" className="mt-3 text-[24vw] leading-[0.86] sm:text-[18vw] lg:text-[10.5rem] xl:text-[12rem]">
            {nameLines.map((line, i) => (
              <motion.span key={line.text} style={{ x: lineX[i] }} className="block overflow-hidden pb-[0.04em]">
                <motion.span
                  initial={{ y: "110%", rotate: 4 }}
                  animate={{ y: "0%", rotate: 0 }}
                  transition={{ duration: 1.1, delay: 0.35 + i * 0.14, ease }}
                  className={`inline-block pr-[0.06em] ${line.className}`}
                >
                  {line.text}
                </motion.span>
              </motion.span>
            ))}
          </h1>

          <div className="mt-10 flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.75 }}
              className="max-w-xl"
            >
              <p className="flex flex-wrap items-center gap-x-2 text-lg text-blush/80 md:text-xl">
                — a
                <span className="relative inline-flex h-[1.4em] min-w-[19ch] overflow-hidden align-bottom">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={roles[roleIndex]}
                      initial={{ y: "100%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      exit={{ y: "-100%", opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="font-semibold text-petal"
                    >
                      {roles[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </p>
              <p className="mt-3 text-base leading-relaxed text-mauve md:text-lg">
                I design and engineer motion-rich, high-performance web experiences for ambitious brands and products.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.9 }}
              className="flex flex-wrap items-center gap-3"
            >
              <ConnectButton />
              <Magnetic>
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 font-semibold text-blush backdrop-blur transition-colors hover:border-fuchsia-400/60"
                >
                  See my work
                  <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
                </Link>
              </Magnetic>
            </motion.div>
          </div>

          <motion.a
            href="#about"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="mt-14 hidden items-center gap-3 self-start text-sm text-mauve/75 transition-colors hover:text-blush md:inline-flex"
          >
            <span className="grid size-9 place-items-center rounded-full border border-white/10">
              <motion.span animate={{ y: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
                <ArrowDown className="size-4" />
              </motion.span>
            </span>
            Scroll to explore
          </motion.a>
        </div>

        {/* ---- Photo area ---- */}
        <motion.figure style={{ y: photoY }} className="relative mx-auto w-full max-w-[22rem] lg:max-w-none">
          <div aria-hidden className="bg-accent-gradient pointer-events-none absolute inset-6 -z-10 rounded-t-full opacity-40 blur-3xl" />
          {/* offset outline arch */}
          <motion.div
            aria-hidden
            style={{ rotate: archRotate }}
            className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-full rounded-b-[2rem] border border-fuchsia-400/40"
          />
          <motion.div
            initial={{ clipPath: "inset(100% 0% 0% 0% round 999px 999px 32px 32px)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 999px 999px 32px 32px)" }}
            transition={{ duration: 1.4, delay: 0.4, ease }}
            className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2rem] border border-white/10 bg-zinc-900"
          >
            <motion.div style={{ y: imageY }} className="absolute -inset-y-[8%] inset-x-0">
              <Image src={HERO_PHOTO} alt="Portrait of Marsha Valerie" fill priority sizes="(min-width: 1024px) 30vw, 80vw" className="object-cover" />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-fuchsia-500/10" />
          </motion.div>

          {/* rotating badge */}
          <motion.div
            style={{ rotate: badgeRotate }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8, delay: 1.2, ease }}
            className="bg-accent-gradient absolute -left-6 bottom-16 grid size-24 place-items-center rounded-full shadow-[0_0_40px_-8px_rgb(217_70_239/0.8)] md:size-28"
          >
            <svg viewBox="0 0 120 120" className="absolute inset-0">
              <defs>
                <path id="hero-badge" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
              </defs>
              <text className="fill-white text-[10px] font-medium uppercase tracking-[0.3em]">
                <textPath href="#hero-badge" textLength="274" lengthAdjust="spacing">
                  Creative developer • Jakarta •
                </textPath>
              </text>
            </svg>
            <span className="font-display text-2xl text-white">MV</span>
          </motion.div>

          <motion.figcaption
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="glass absolute -bottom-5 right-4 flex items-center gap-2 rounded-full px-4 py-2 text-sm text-blush/80"
          >
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-fuchsia-400/70" />
              <span className="relative size-2 rounded-full bg-fuchsia-400" />
            </span>
            Marsha Valerie · Creative Developer
          </motion.figcaption>
        </motion.figure>
      </motion.div>

      {/* React Bits LogoLoop — tech stack marquee */}
      <div className="relative z-10 border-y border-white/5 bg-zinc-950/60 py-6 backdrop-blur">
        <LogoLoop logos={stackLogos} speed={60} gap={56} logoHeight={32} pauseOnHover scaleOnHover fadeOut fadeOutColor="#09090b" ariaLabel="Technologies I work with" />
      </div>
    </section>
  );
}
