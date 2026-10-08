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
    <section id="work" className="relative bg-black px-4 pb-12 pt-16 [--peek:5rem] [--stack-top:1.5rem] md:pb-16 md:pt-24 md:[--peek:6rem]">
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
            className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full border border-pink-300/30 bg-surface-2 py-2 pl-7 pr-2 text-lg font-semibold text-blush shadow-[0_0_40px_-14px_rgb(236_72_153/0.7)] transition-[border-color,box-shadow] duration-500 hover:border-pink-300/70 hover:shadow-[0_0_56px_-10px_rgb(236_72_153/0.85)]"
          >
            {/* pink fill sweeps in behind the label on hover */}
            <span aria-hidden className="bg-accent-gradient absolute inset-0 origin-left scale-x-0 rounded-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
            <span className="relative">View all projects</span>
            <span className="relative rounded-full border border-white/10 bg-zinc-950/40 px-2.5 py-1 text-xs font-medium tabular-nums text-petal transition-colors duration-500 group-hover:text-blush">
              {String(projects.length).padStart(2, "0")}
            </span>
            <span className="bg-accent-gradient relative grid size-11 place-items-center rounded-full transition-[transform,background] duration-500 group-hover:rotate-45 group-hover:bg-none group-hover:bg-zinc-950">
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
      {/* header row — exactly --peek tall, so it's what stays visible once the next card covers this one.
          Same information style as the Projects page cards: client · year eyebrow, title, details link. */}
      <header className="flex h-[var(--peek)] items-center justify-between gap-4 px-5 md:px-8">
        <div className="flex min-w-0 items-center gap-4 md:gap-6">
          <span className="font-display text-gradient text-5xl leading-none md:text-7xl">{String(index + 1).padStart(2, "0")}</span>
          <div className="min-w-0">
            <p className="truncate text-[0.65rem] font-medium uppercase tracking-[0.2em] text-petal/90 md:text-xs">
              {project.client} · {project.year}
            </p>
            <h3 className="mt-1 truncate text-xl font-semibold leading-tight tracking-tight text-blush md:text-[1.65rem]">{project.title}</h3>
          </div>
        </div>
        <Link
          href={caseStudy}
          className="group/link inline-flex shrink-0 items-center gap-3 text-sm font-medium text-blush/90 transition-colors hover:text-petal"
        >
          <span className="hidden underline-offset-4 group-hover/link:underline sm:inline">View Project Details</span>
          <span className="underline-offset-4 group-hover/link:underline sm:hidden">Details</span>
          <span aria-hidden className="relative flex h-3 w-8 items-center transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:w-14">
            <span className="h-px w-full bg-current" />
            <span className="absolute right-0 size-2 rotate-45 border-r border-t border-current" />
          </span>
        </Link>
      </header>
      <p className="line-clamp-2 px-5 pb-4 text-[15px] leading-relaxed text-blush/75 md:px-8">{project.tagline}</p>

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
