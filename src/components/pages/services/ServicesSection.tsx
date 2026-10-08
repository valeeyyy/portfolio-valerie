"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { processSteps, type ProcessStep } from "@/types/service.md";
import Services from "@/components/common/Services";
import { Reveal, SectionLabel } from "@/components/ui/reveal";

function Step({ step, index, total, progress }: { step: ProcessStep; index: number; total: number; progress: MotionValue<number> }) {
  const start = index / total;
  const end = (index + 1) / total;
  const active = useTransform(progress, [start, end], [0, 1]);
  const dotScale = useTransform(active, [0, 0.4], [0.5, 1]);
  const opacity = useTransform(active, [0, 0.4], [0.3, 1]);
  const x = useTransform(active, [0, 0.4], [30, 0]);

  return (
    <div className="relative grid grid-cols-[3rem_1fr] gap-6 py-10 md:grid-cols-[6rem_1fr]">
      <motion.span
        style={{ scale: dotScale }}
        className="bg-accent-gradient relative z-10 mx-auto grid size-12 place-items-center rounded-full text-sm font-bold text-white shadow-[0_0_30px_-4px_rgb(217_70_239/0.8)]"
      >
        {step.step}
      </motion.span>
      <motion.div style={{ opacity, x }}>
        <h3 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">{step.title}</h3>
        <p className="mt-3 max-w-xl text-lg text-zinc-400">{step.body}</p>
      </motion.div>
    </div>
  );
}

export default function ServicesSection() {
  const processRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: processRef, offset: ["start 0.7", "end 0.6"] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <>
      <section className="relative px-6 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mb-14 grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
            <div>
              <SectionLabel>What I offer</SectionLabel>
              <h2 className="mt-6 text-5xl font-bold leading-[0.95] tracking-[-0.04em] text-white md:text-7xl">
                Services, <span className="text-gradient">tailored.</span>
              </h2>
            </div>
            <p className="text-lg text-zinc-400 md:text-right">
              Every engagement is scoped around outcomes. Open a service to see deliverables, timelines and starting budgets.
            </p>
          </Reveal>
          <Services variant="full" />
        </div>
      </section>

      <section className="relative px-6 py-24 md:py-32">
        <div className="pointer-events-none absolute right-0 top-1/3 size-[480px] rounded-full bg-purple-700/20 blur-[140px]" />
        <div className="mx-auto max-w-5xl">
          <Reveal className="mb-10">
            <SectionLabel>How we&apos;ll work</SectionLabel>
            <h2 className="mt-6 text-5xl font-bold tracking-[-0.04em] text-white md:text-7xl">A calm, clear process.</h2>
          </Reveal>

          <div ref={processRef} className="relative">
            {/* track + scroll-driven progress line */}
            <div className="absolute bottom-10 left-6 top-10 w-px bg-white/10 md:left-12" />
            <motion.div
              style={{ scaleY: lineScale }}
              className="absolute bottom-10 left-6 top-10 w-px origin-top bg-gradient-to-b from-fuchsia-400 via-purple-500 to-violet-600 md:left-12"
            />
            {processSteps.map((s, i) => (
              <Step key={s.step} step={s} index={i} total={processSteps.length} progress={scrollYProgress} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
