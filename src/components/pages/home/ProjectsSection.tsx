"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/types/projects.md";
import { Magnetic } from "@/components/layout/LetsTalk";
import { Reveal } from "@/components/ui/reveal";

/**
 * Case-study deck: every card sticks a header's height lower than the one before it, so the
 * next card slides over the previous one and leaves only its header row (number, client, link) peeking out.
 * `--peek` is that header height and drives both the header row and the sticky offsets.
 */
export default function ProjectsSection() {
  const featured = projects.filter((p) => p.featured);

  return (
    <section id="work" className="relative bg-black px-4 pb-24 pt-28 [--peek:5rem] [--stack-top:1.5rem] md:pb-32 md:pt-40 md:[--peek:6rem]">
      <Reveal className="mx-auto max-w-7xl text-center">
        <h2 className="text-[15vw] leading-[0.88] tracking-[0.005em] text-blush md:text-[9.5rem]">
          Work that <span className="text-outline [--outline:#f9a8d4] [-webkit-text-stroke-width:1.5px]">moves</span>{" "}
          <span className="text-gradient">people</span>
        </h2>
      </Reveal>

      <div className="mx-auto mt-20 max-w-6xl md:mt-28">
        {featured.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
        {/* lets the full stack hold for a beat before it scrolls away together */}
        <div aria-hidden className="h-[15vh]" />
      </div>

      <div className="mt-16 flex justify-center">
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

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [side1, side2] = project.gallery;
  const caseStudy = `/projects/${project.slug}`;

  return (
    <article
      style={{ top: `calc(var(--stack-top) + ${index} * var(--peek))` }}
      // Spacing goes on top of the *next* card: a bottom margin would count against the sticky constraint
      // and shove earlier cards up out of their offsets once the deck nears its end
      className={`sticky overflow-hidden rounded-3xl border border-white/25 bg-zinc-950 ${index > 0 ? "mt-[22vh]" : ""}`}
    >
      {/* header row — exactly --peek tall, so it's what stays visible once the next card covers this one */}
      <header className="flex h-[var(--peek)] items-center justify-between gap-4 px-5 md:px-8">
        <div className="flex items-center gap-4 md:gap-6">
          <span className="font-display text-5xl leading-none text-blush md:text-7xl">{String(index + 1).padStart(2, "0")}</span>
          <div>
            <p className="text-[0.65rem] font-medium uppercase tracking-[0.3em] text-mauve md:text-xs">Client</p>
            <p className="mt-1 text-base font-semibold leading-tight text-blush md:text-xl">{project.client}</p>
          </div>
        </div>
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="shrink-0 rounded-full border border-white/80 bg-transparent px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-blush transition-colors hover:border-petal hover:text-petal md:px-6 md:text-xs"
          >
            Live project
          </a>
        ) : (
          <Link
            href={caseStudy}
            className="shrink-0 rounded-full border border-white/80 bg-transparent px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-blush transition-colors hover:border-petal hover:text-petal md:px-6 md:text-xs"
          >
            Case study
          </Link>
        )}
      </header>

      {/* 60 / 40 image grid: one large landscape shot, two stacked on the right */}
      <Link
        href={caseStudy}
        aria-label={`${project.title} — case study`}
        className="grid h-[clamp(20rem,58vh,32rem)] grid-cols-2 grid-rows-[3fr_2fr] gap-3 px-3 pb-3 md:grid-cols-[3fr_2fr] md:grid-rows-2 md:gap-4 md:px-4 md:pb-4"
      >
        <GridImage src={project.cover} alt={project.title} sizes="(min-width: 768px) 60vw, 100vw" className="col-span-2 md:col-span-1 md:row-span-2" />
        <GridImage src={side1} alt={`${project.title} detail`} sizes="(min-width: 768px) 40vw, 50vw" />
        <GridImage src={side2} alt={`${project.title} detail`} sizes="(min-width: 768px) 40vw, 50vw" />
      </Link>
    </article>
  );
}

function GridImage({ src, alt, sizes, className = "" }: { src: string; alt: string; sizes: string; className?: string }) {
  return (
    <div className={`group relative overflow-hidden rounded-2xl bg-zinc-900 ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover transition-transform duration-700 group-hover:scale-105" />
    </div>
  );
}
