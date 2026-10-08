"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/types/projects.md";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import StackingCards from "@/components/common/StackingCards";
import { Magnetic } from "@/components/layout/LetsTalk";
import { Reveal, SectionLabel } from "@/components/ui/reveal";

export default function ProjectsSection() {
  const featured = projects.filter((p) => p.featured);
  const [hero, ...rest] = featured;

  return (
    <section id="work" className="relative pt-20">
      {/* 3D container scroll — flagship project */}
      <ContainerScroll
        url={`valerie.dev/projects/${hero.slug}`}
        header={
          <>
            <SectionLabel>Selected work</SectionLabel>
            <h2 className="mt-6 text-5xl font-bold leading-[0.95] tracking-[0.005em] text-blush md:text-8xl">
              Work that <span className="text-outline [--outline:#f9a8d4] [-webkit-text-stroke-width:1.5px]">moves</span> <span className="text-gradient">people.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-mauve">
              A few recent collaborations — each one a different problem, solved with the same obsession for detail.
            </p>
          </>
        }
        className="px-4"
      >
        <Link href={`/projects/${hero.slug}`} className="group absolute inset-0 block">
          <Image src={hero.cover} alt={hero.title} fill sizes="(min-width: 1024px) 70vw, 100vw" className="object-cover transition-transform duration-[1.5s] group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-6 md:flex-row md:items-end md:justify-between md:p-10">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-petal">
                {hero.category} · {hero.year}
              </p>
              <h3 className="mt-2 text-3xl font-bold tracking-tight text-blush md:text-6xl">{hero.title}</h3>
              <p className="mt-2 max-w-lg text-blush/80 md:text-lg">{hero.tagline}</p>
            </div>
            <div className="flex gap-6">
              {hero.metrics.slice(0, 2).map((m) => (
                <div key={m.label}>
                  <p className="font-display text-gradient text-3xl md:text-4xl">{m.value}</p>
                  <p className="text-xs text-mauve">{m.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Link>
      </ContainerScroll>

      {/* Stacking cards — more featured projects */}
      <div className="mx-auto mt-24 max-w-6xl px-6">
        <Reveal className="flex items-end justify-between gap-6">
          <h3 className="text-3xl font-semibold tracking-tight text-blush md:text-5xl">More case studies</h3>
          <p className="hidden max-w-xs text-right text-mauve/75 md:block">Scroll — each project stacks onto the last.</p>
        </Reveal>
      </div>
      <StackingCards
        items={rest.map((p) => ({
          eyebrow: `${p.category} — ${p.year}`,
          title: p.title,
          body: p.summary,
          image: p.cover,
          href: `/projects/${p.slug}`,
          tags: p.stack.slice(0, 3),
        }))}
      />

      <div className="flex justify-center pb-10 pt-4">
        <Magnetic>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 py-2 pl-6 pr-2 text-lg font-semibold text-blush transition-colors hover:border-fuchsia-400/60"
          >
            View all projects
            <span className="bg-accent-gradient grid size-10 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-45">
              <ArrowUpRight className="size-5" />
            </span>
          </Link>
        </Magnetic>
      </div>
    </section>
  );
}
