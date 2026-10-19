"use client";

import Services from "@/components/common/Services";
import Marker from "@/components/ui/Marker";
import TornEdge from "@/components/ui/TornEdge";
import { Reveal, SectionLabel } from "@/components/ui/reveal";
import { outlineTextClass } from "@/lib/styles";

export default function ServicesSection() {
  return (
    <section className="relative bg-deep px-6 py-24 md:py-32">
      <TornEdge className="text-deep" />
      <div className="relative mx-auto max-w-6xl">
        <Reveal className="mb-14 grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
          <div>
            <SectionLabel>What I do</SectionLabel>
            <h2 className="mt-4 text-5xl leading-[0.95] text-blush md:text-7xl">
              {/* hollow pink, solid pink, then solid on the marker stroke — all the same size */}
              <span className={outlineTextClass}>Design</span> <span className="text-petal">meets</span> <Marker delay={0.9}>code.</Marker>
            </h2>
          </div>
        </Reveal>
        <Services variant="full" />
      </div>
    </section>
  );
}
