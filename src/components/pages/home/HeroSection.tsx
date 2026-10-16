"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import LiquidEther from "@/components/common/LiquidEther";
import LogoLoop, { type LogoItem } from "@/components/common/LogoLoop";
import { ConnectButton, Magnetic } from "@/components/layout/LetsTalk";
import BlurText from "@/components/ui/BlurText";
import Sparkles, { type SparkleSpot } from "@/components/ui/sparkles";
import Typewriter from "@/components/ui/Typewriter";

/** Hero portrait: a transparent cut-out PNG in /public, shown frameless with the top cropped to the hair line. */
const HERO_PHOTO = "/images/marsha-potrait.png";

// "Hello, I'm" rises letter by letter (React Bits BlurText, replays on re-entry)
const HELLO_FROM = { filter: "blur(10px)", opacity: 0, y: 24 };
const HELLO_TO = [
  { filter: "blur(4px)", opacity: 0.6, y: -3 },
  { filter: "blur(0px)", opacity: 1, y: 0 },
];

// Stable references — LiquidEther re-initialises when `colors` changes identity.
const ETHER_COLORS = ["#f0abfc", "#d946ef", "#db2777", "#831843"];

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
  { text: "Valerie", className: "text-outline pl-[0.3em] [--outline:#f9a8d4] [-webkit-text-stroke-width:2px]" },
];

const ease = [0.22, 1, 0.36, 1] as const;

// Sparkles around the portrait, popping in after it has risen
const portraitSparkles: SparkleSpot[] = [
  { className: "-left-3 top-[23%]", size: "size-7", delay: 0.9 },
  { className: "right-[2%] top-[6%]", size: "size-5", delay: 1.05 },
  { className: "-right-4 top-[63%]", size: "size-6", delay: 1.2 },
  { className: "left-[2%] top-[83%] opacity-80", size: "size-4", delay: 1.3 },
];

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // Scroll-scrubbed exit choreography — reverses on scroll-up, restores on refresh
  const line0X = useTransform(scrollYProgress, [0, 1], ["0%", "-16%"]);
  const line1X = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const lineX = [line0X, line1X];
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 120]);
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
        className="relative z-10 mx-auto grid min-h-[100svh] w-full max-w-7xl will-change-transform content-center items-center gap-14 px-6 pb-20 pt-36 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10"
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
                  className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 font-semibold text-blush backdrop-blur transition-colors hover:border-fuchsia-400/60"
                >
                  See my work
                </Link>
              </Magnetic>
            </motion.div>
          </div>

        </div>

        {/* ---- Photo area: frameless cut-out portrait over a glow, a spinning gradient halo and sparkles ---- */}
        {/* The grid centres the photo on the whole copy column; on desktop it is lifted ~94px (measured at
            1024–1920px wide) so it centres on the "Marsha Valerie" name instead. */}
        <motion.figure style={{ y: photoY }} className="relative mx-auto w-full max-w-[18rem] will-change-transform sm:max-w-[22rem] lg:max-w-[26rem] lg:-translate-y-[5.875rem]">
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-[55%] size-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(236_72_153/0.5),rgb(192_38_211/0.22)_55%,transparent)] blur-2xl"
          />
          {/* halo behind the head: a soft disc inside a slowly spinning gradient ring */}
          <motion.div
            aria-hidden
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, delay: 0.3, ease }}
            className="absolute left-1/2 top-[10%] aspect-square w-[94%] -translate-x-1/2"
          >
            <div className="absolute inset-[5%] rounded-full bg-gradient-to-b from-pink-400/25 via-fuchsia-500/10 to-transparent" />
            <motion.div style={{ rotate: ringRotate }} className="absolute inset-0 will-change-transform">
              <div className="size-full animate-spin-slow rounded-full will-change-transform bg-[conic-gradient(from_0deg,#f0abfc,#d946ef,#ec4899,transparent_65%,#f0abfc)] [mask:radial-gradient(farthest-side,transparent_calc(100%-2px),#000_calc(100%-1.5px))]" />
            </motion.div>
          </motion.div>

          {/* "pop-out" crop: the box ends on the ring's bottom edge, so the portrait sits level with the copy.
              Below the ring's centre (55% down) the photo is clipped to its circle (radius 47% of the width = 45% of
              the height); above it the head and hair stay free, so the blazer ends on the ring instead of the photo's edges.
              The 750×1332 photo is cropped from y≈212 (just above the hair): object-position 38.6% = 212 / (1332 − 783). */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, delay: 0.45, ease }}
            className="relative aspect-[750/783] [mask-image:radial-gradient(ellipse_47%_45%_at_50%_55%,#000_99%,transparent_100%),linear-gradient(to_bottom,#000_55%,transparent_55%)]"
          >
            <Image
              src={HERO_PHOTO}
              alt="Portrait of Marsha Valerie"
              fill
              priority
              sizes="(min-width: 1024px) 26rem, (min-width: 640px) 22rem, 18rem"
              className="object-cover object-[50%_38.6%]"
            />
          </motion.div>

          <Sparkles spots={portraitSparkles} />
        </motion.figure>
      </motion.div>

      {/* React Bits LogoLoop — tech stack marquee; sits just below the first screen, so it only shows once you scroll */}
      <div data-nav-fade className="relative z-10 border-y border-white/5 bg-zinc-950/60 py-6">
        <LogoLoop logos={stackLogos} speed={60} gap={56} logoHeight={32} pauseOnHover scaleOnHover fadeOut fadeOutColor="#09090b" ariaLabel="Technologies I work with" />
      </div>
    </section>
  );
}
