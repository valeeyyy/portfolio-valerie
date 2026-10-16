"use client";

import Services from "@/components/common/Services";
import { Reveal, SectionLabel } from "@/components/ui/reveal";

export default function ServicesSection() {
  return (
    <section className="relative px-6 py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/3 size-[560px] -translate-x-1/2 rounded-full bg-pink-700/15 blur-[140px]" />
      <div className="relative mx-auto max-w-6xl">
        <Reveal className="mb-14 grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
          <div>
            <SectionLabel>What I do</SectionLabel>
            <h2 className="mt-6 text-5xl font-bold leading-[0.95] tracking-[0.005em] text-blush md:text-7xl">
              Design meets <span className="text-gradient">code.</span>
            </h2>
          </div>
          <p className="text-lg text-mauve md:text-right">
            I work on both sides of the screen: designing experiences people enjoy, then building them with code that lasts.
          </p>
        </Reveal>
        <Services variant="full" />
      </div>
    </section>
  );
}
