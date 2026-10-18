"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import LiquidEther from "@/components/common/LiquidEther";
import LogoLoop, { type LogoItem } from "@/components/common/LogoLoop";
import { ConnectButton, Magnetic } from "@/components/layout/LetsTalk";
import { useTheme } from "@/components/layout/ThemeToggle";
import BlurText from "@/components/ui/BlurText";
import Sparkles, { type SparkleSpot } from "@/components/ui/sparkles";
import Typewriter from "@/components/ui/Typewriter";

/** Hero portrait: a transparent cut-out PNG in /public, set in a framed photo card. */
const HERO_PHOTO = "/images/marsha-potrait.png";

// "Hello, I'm" rises letter by letter (React Bits BlurText, replays on re-entry)
const HELLO_FROM = { filter: "blur(10px)", opacity: 0, y: 24 };
const HELLO_TO = [
  { filter: "blur(4px)", opacity: 0.6, y: -3 },
  { filter: "blur(0px)", opacity: 1, y: 0 },
];

// Stable references — LiquidEther re-initialises when `colors` changes identity.
const ETHER_COLORS = ["#f0abfc", "#d946ef", "#db2777", "#831843"];
const ETHER_COLORS_LIGHT = ["#fbcfe8", "#f9a8d4", "#f472b6", "#e879a8"];

const roles = ["UI/UX Designer", "Web Developer"];

const stack = [
  "Figma",
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "PHP",
  "Java",
  "Kotlin",
  "Python",
  "MySQL",
];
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
  { text: "Valerie", className: "text-outline pl-[0.3em] [--outline:var(--outline-accent)] [-webkit-text-stroke-width:2px]" },
];

const ease = [0.22, 1, 0.36, 1] as const;

// Sparkles around the portrait, popping in after it has risen
const portraitSparkles: SparkleSpot[] = [
  { className: "-left-10 -top-6", size: "size-8", delay: 0.9 },
  { className: "-left-16 top-[2%] opacity-80", size: "size-4", delay: 1 },
  { className: "-right-12 top-[22%]", size: "size-6", delay: 1.05 },
  { className: "-left-14 top-[54%]", size: "size-5", delay: 1.15 },
  { className: "-right-14 top-[76%]", size: "size-5", delay: 1.2 },
  { className: "-left-12 -bottom-4 opacity-80", size: "size-4", delay: 1.3 },
];

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const light = useTheme() === "light";
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // Scroll-scrubbed exit choreography — reverses on scroll-up, restores on refresh
  const line0X = useTransform(scrollYProgress, [0, 1], ["0%", "-16%"]);
  const line1X = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const lineX = [line0X, line1X];
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const backCardY = useTransform(scrollYProgress, [0, 1], ["0%", "6%"]);
  const orbitRotate = useTransform(scrollYProgress, [0, 1], [-18, 6]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.2]);

  return (
    <section ref={ref} className="relative flex flex-col overflow-hidden">
      {/* React Bits LiquidEther background */}
      {/* will-change: the scroll-driven layers below get their own GPU layer, so scrolling moves them
          instead of repainting the WebGL canvas, the blurred glows and the masked portrait every frame */}
      <motion.div style={{ y: bgY, opacity: bgOpacity }} className="absolute inset-0 will-change-transform">
        <LiquidEther
          colors={light ? ETHER_COLORS_LIGHT : ETHER_COLORS}
          lightMode={light}
          mouseForce={22}
          cursorSize={110}
          resolution={0.45}
          autoDemo
          autoSpeed={0.45}
          autoIntensity={2.4}
          isViscous={false}
        />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,var(--background)_92%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-background to-transparent" />

      <motion.div
        style={{ opacity: contentOpacity, scale: contentScale }}
        className="relative z-10 mx-auto grid min-h-[100svh] w-full max-w-7xl will-change-transform content-center items-center gap-16 px-6 pb-20 pt-36 lg:grid-cols-[auto_auto] lg:justify-center lg:gap-16 xl:gap-20"
      >
        <div className="flex flex-col">
          {/* small supporting intro */}
          <div className="flex items-center gap-3">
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

          <h1 aria-label="Marsha Valerie" className="mt-3 text-[22vw] leading-[0.86] sm:text-[16vw] lg:text-[9rem] xl:text-[10.25rem]">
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
                <span className="inline-flex h-[1.4em] min-w-[16ch] items-center font-semibold text-petal">
                  <Typewriter aiWords={roles} />
                </span>
              </p>
              <p className="mt-3 text-base leading-relaxed text-mauve md:text-lg">
                Designing meaningful digital products and engineering web experiences from concept to code.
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
                  className="group inline-flex items-center gap-2 rounded-full border border-tint/15 bg-tint/5 px-6 py-3.5 font-semibold text-blush backdrop-blur transition-colors hover:border-fuchsia-400/60"
                >
                  See my work
                </Link>
              </Magnetic>
            </motion.div>
          </div>

        </div>

        {/* ---- Photo area: a framed photo card on a tilted backing card, with a strip of tape, an orbit ring,
            a soft glow and sparkles ---- */}
        <motion.figure
          style={{ y: photoY }}
          className="relative mx-auto w-[min(17rem,72vw)] will-change-transform sm:w-[20rem] lg:mx-0 lg:w-[21rem] xl:w-[23rem]"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 size-[130%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(236_72_153/0.4),rgb(192_38_211/0.18)_55%,transparent)] blur-2xl"
          />

          {/* orbit ring behind the card, tilting with the scroll */}
          <motion.svg
            aria-hidden
            viewBox="0 0 200 80"
            fill="none"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.8, ease }}
            style={{ rotate: orbitRotate }}
            className="pointer-events-none absolute left-1/2 top-[52%] w-[140%] -translate-x-1/2 -translate-y-1/2 overflow-visible"
          >
            <ellipse cx="100" cy="40" rx="98" ry="30" stroke="#f9a8d4" strokeOpacity="0.7" strokeWidth="1.2" />
          </motion.svg>

          <div className="relative aspect-[3/4]">
            {/* tilted backing card, drifting a little against the scroll */}
            <motion.div
              aria-hidden
              initial={{ opacity: 0, rotate: 0 }}
              animate={{ opacity: 1, rotate: -4 }}
              transition={{ duration: 1.2, delay: 0.7, ease }}
              className="absolute inset-0 -translate-x-3 translate-y-3"
            >
              <motion.div style={{ y: backCardY }} className="size-full rounded-sm border border-pink-300/20 bg-pink-300/15" />
            </motion.div>

            {/* the frame: a thin pink border around the photo on a glowing fill */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.3, delay: 0.45, ease }}
              className="absolute inset-0 overflow-hidden rounded-sm border-2 border-pink-300/80 bg-background shadow-[0_20px_60px_-20px_rgb(236_72_153/0.5)]"
            >
              <div aria-hidden className="absolute inset-0 bg-[radial-gradient(90%_70%_at_50%_40%,rgb(244_114_182/0.35),rgb(192_38_211/0.14)_55%,transparent_100%)]" />
              {/* the 750×1332 cut-out at full width, shifted up so the head sits near the top and the frame crops at the chest */}
              <div className="absolute inset-x-0 top-[-19.5%] aspect-[750/1332]">
                <Image
                  src={HERO_PHOTO}
                  alt="Portrait of Marsha Valerie"
                  fill
                  priority
                  sizes="(min-width: 1280px) 23rem, (min-width: 1024px) 21rem, (min-width: 640px) 20rem, 17rem"
                  className="object-cover"
                />
              </div>
            </motion.div>

            {/* strip of tape over the top-right corner */}
            <motion.span
              aria-hidden
              initial={{ opacity: 0, scale: 1.4 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 1.1, ease }}
              className="absolute -right-6 -top-3 h-8 w-28 rotate-[22deg] bg-pink-300/70 shadow-sm [clip-path:polygon(3%_0,97%_6%,100%_100%,0_94%)]"
            />
          </div>

          {/* small heart outline */}
          <motion.svg
            aria-hidden
            viewBox="0 0 24 24"
            fill="none"
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 1.3, ease }}
            className="pointer-events-none absolute -right-12 bottom-[8%] size-7 text-pink-300 light:text-pink-400 drop-shadow-[0_0_8px_rgb(244_114_182/0.7)]"
          >
            <path
              d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </motion.svg>

          <Sparkles spots={portraitSparkles} />
        </motion.figure>
      </motion.div>

      {/* React Bits LogoLoop — tech stack marquee; sits just below the first screen, so it only shows once you scroll */}
      <div data-nav-fade className="relative z-10 border-y border-tint/5 bg-background/60 py-6">
        <LogoLoop logos={stackLogos} speed={60} gap={56} logoHeight={32} pauseOnHover scaleOnHover fadeOut fadeOutColor="var(--background)" ariaLabel="Technologies I work with" />
      </div>
    </section>
  );
}
