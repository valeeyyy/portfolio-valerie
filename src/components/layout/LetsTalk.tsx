"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export const CONTACT_EMAIL = "hello@valerie.dev";

/** Wraps any element so it is pulled toward the cursor while hovered. */
export function Magnetic({ children, strength = 0.35, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 180, damping: 14, mass: 0.2 });
  const y = useSpring(0, { stiffness: 180, damping: 14, mass: 0.2 });

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={cn("inline-block", className)}
    >
      {children}
    </motion.div>
  );
}

/** Pill-shaped gradient CTA with a magnetic pull and a shimmer sweep. */
export function ConnectButton({ className, size = "md" }: { className?: string; size?: "sm" | "md" }) {
  return (
    <Magnetic strength={0.3}>
      <a
        href={`mailto:${CONTACT_EMAIL}`}
        className={cn(
          "group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[linear-gradient(110deg,#d946ef,#a855f7,#7c3aed,#d946ef)] bg-[length:250%_auto] font-semibold text-white shadow-[0_0_40px_-8px_rgb(217_70_239/0.7)] transition-[background-position,box-shadow] duration-700 hover:bg-right hover:shadow-[0_0_60px_-6px_rgb(217_70_239/0.9)]",
          size === "sm" ? "px-4 py-2 text-sm" : "px-6 py-3.5 text-base",
          className
        )}
      >
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
        <span className="relative">Let&apos;s Connect</span>
        <ArrowUpRight className="relative size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </a>
    </Magnetic>
  );
}

/**
 * Full-width closing CTA, rendered on every page above the footer.
 * Headline scales/parallaxes with scroll; the orb button is magnetic.
 */
export default function LetsTalk() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [120, 0]);
  const orbRotate = useTransform(scrollYProgress, [0, 1], [-90, 0]);
  const glow = useTransform(scrollYProgress, [0.3, 1], [0, 1]);

  return (
    <section ref={ref} id="contact" className="relative overflow-hidden px-4 py-32 md:py-44">
      <motion.div
        aria-hidden
        style={{ opacity: glow }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[900px] max-w-[140vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(217_70_239/0.35),rgb(124_58_237/0.18),transparent)] blur-2xl"
      />
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />

      <motion.div style={{ scale, y }} className="relative mx-auto flex max-w-6xl flex-col items-center text-center">
        <p className="mb-6 text-sm uppercase tracking-[0.3em] text-zinc-400">Have an idea?</p>
        <h2 className="text-[13vw] font-bold leading-[0.9] tracking-[-0.04em] text-white md:text-[9rem]">
          Let&apos;s make it
          <br />
          <span className="text-gradient animate-gradient">unforgettable.</span>
        </h2>

        <div className="mt-14 flex flex-col items-center gap-8 md:flex-row md:gap-12">
          <Magnetic strength={0.45}>
            <motion.a
              href={`mailto:${CONTACT_EMAIL}`}
              style={{ rotate: orbRotate }}
              className="group relative grid size-44 place-items-center rounded-full md:size-52"
              aria-label="Let's Connect — send an email"
            >
              <span className="bg-accent-gradient absolute inset-0 rounded-full shadow-[0_0_80px_-10px_rgb(217_70_239/0.9)] transition-transform duration-500 group-hover:scale-110" />
              <span className="absolute inset-0 rounded-full border border-fuchsia-300/50 animate-pulse-ring" />
              {/* rotating ring text */}
              <svg viewBox="0 0 200 200" className="animate-spin-slow absolute inset-2 size-[calc(100%-1rem)]">
                <defs>
                  <path id="lt-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
                </defs>
                <text className="fill-white/80 text-[13px] uppercase tracking-[0.35em]">
                  <textPath href="#lt-circle" textLength="488" lengthAdjust="spacing">Let&apos;s Connect • Let&apos;s Connect • </textPath>
                </text>
              </svg>
              <ArrowUpRight className="relative size-10 text-white transition-transform duration-500 group-hover:rotate-45" />
            </motion.a>
          </Magnetic>

          <div className="flex flex-col items-center gap-3 md:items-start">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-2xl font-medium text-white underline decoration-fuchsia-500/50 decoration-2 underline-offset-8 transition-colors hover:decoration-fuchsia-400 md:text-3xl"
            >
              {CONTACT_EMAIL}
            </a>
            <p className="text-zinc-400">Usually replies within 24 hours · Open for Q1 2027</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
