"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import LiquidEther from "@/components/common/LiquidEther";
import LogoLoop, { type LogoItem } from "@/components/common/LogoLoop";
import { ConnectButton, Magnetic } from "@/components/layout/LetsTalk";
import { SectionLabel } from "@/components/ui/reveal";

// Stable references — LiquidEther re-initialises when `colors` changes identity.
const ETHER_COLORS = ["#f0abfc", "#d946ef", "#9333ea", "#4c1d95"];

const roles = ["Front-end Engineer", "Motion Designer", "Creative Developer", "Design Engineer"];

const stack = ["Next.js", "React", "TypeScript", "Three.js", "WebGL", "Motion", "Tailwind CSS", "Node.js", "Figma", "GLSL"];
const stackLogos: LogoItem[] = stack.map((name) => ({
  title: name,
  node: (
    <span className="flex items-center gap-3 text-xl font-semibold tracking-tight text-zinc-500 transition-colors hover:text-white md:text-2xl">
      <span className="bg-accent-gradient size-2 rotate-45 rounded-[2px]" />
      {name}
    </span>
  ),
}));

const headline = [
  { text: "Crafting", className: "text-white" },
  { text: "interfaces", className: "text-gradient animate-gradient italic" },
  { text: "that feel alive.", className: "text-white" },
];

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // Scroll-scrubbed exit choreography — reverses on scroll-up, restores on refresh
  const line0X = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);
  const line1X = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const line2X = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const lineX = [line0X, line1X, line2X];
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
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6"
      >
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
          <SectionLabel>Available for new projects — Q1 2027</SectionLabel>
        </motion.div>

        <h1 className="mt-8 text-[15vw] font-bold leading-[0.88] tracking-[-0.05em] sm:text-[12vw] lg:text-[9.5rem]">
          {headline.map((line, i) => (
            <motion.span key={line.text} style={{ x: lineX[i] }} className="block overflow-hidden pb-[0.08em]">
              <motion.span
                initial={{ y: "110%", rotate: 4 }}
                animate={{ y: "0%", rotate: 0 }}
                transition={{ duration: 1.1, delay: 0.3 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className={`inline-block pr-[0.06em] ${line.className}`}
              >
                {line.text}
              </motion.span>
            </motion.span>
          ))}
        </h1>

        <div className="mt-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75 }}
            className="max-w-xl"
          >
            <p className="flex flex-wrap items-center gap-x-2 text-lg text-zinc-300 md:text-xl">
              Hi, I&apos;m Valerie — a
              <span className="relative inline-flex h-[1.4em] min-w-[19ch] overflow-hidden align-bottom">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roles[roleIndex]}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="font-semibold text-fuchsia-300"
                  >
                    {roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </p>
            <p className="mt-3 text-base leading-relaxed text-zinc-400 md:text-lg">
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
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 font-semibold text-white backdrop-blur transition-colors hover:border-fuchsia-400/60"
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
          className="mt-14 hidden items-center gap-3 self-start text-sm text-zinc-500 transition-colors hover:text-white md:inline-flex"
        >
          <span className="grid size-9 place-items-center rounded-full border border-white/10">
            <motion.span animate={{ y: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
              <ArrowDown className="size-4" />
            </motion.span>
          </span>
          Scroll to explore
        </motion.a>
      </motion.div>

      {/* React Bits LogoLoop — tech stack marquee */}
      <div className="relative z-10 border-y border-white/5 bg-zinc-950/60 py-6 backdrop-blur">
        <LogoLoop logos={stackLogos} speed={60} gap={56} logoHeight={32} pauseOnHover scaleOnHover fadeOut fadeOutColor="#09090b" ariaLabel="Technologies I work with" />
      </div>
    </section>
  );
}
