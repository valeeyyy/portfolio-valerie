"use client";

import Image from "next/image";
import Link from "next/link";
import { projects, type Project } from "@/types/projects.md";
import { Magnetic } from "@/components/layout/LetsTalk";
import { ProjectBadge } from "@/components/common/Project";
import { Reveal } from "@/components/ui/reveal";

/**
 * Case-study deck: every card sticks a header's height lower than the one before it, so the
 * next card slides over the previous one and leaves only its header row (number, title, link) peeking out.
 * `--peek` is that header height and drives both the header row and the sticky offsets.
 */
export default function ProjectsSection() {
  const featured = projects.filter((p) => p.featured);

  return (
    <section id="work" className="relative bg-deep px-4 pb-12 pt-16 [--peek:5rem] [--stack-top:1.5rem] md:pb-16 md:pt-24 md:[--peek:6rem]">
      <Reveal className="mx-auto flex max-w-6xl flex-col items-center text-center">
        <h2 className="text-[16vw] leading-[0.9] tracking-[0.005em] md:text-[7.5rem]">
          <span className="text-blush">Selected</span>{" "}
          <span className="text-outline [--outline:var(--outline-accent)] [-webkit-text-stroke-width:1.5px]">projects</span>
        </h2>
      </Reveal>

      <div className="mx-auto mt-14 max-w-6xl md:mt-20">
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
            className="group relative inline-flex items-center overflow-hidden rounded-full bg-[linear-gradient(110deg,#d946ef,#ec4899,#be185d,#d946ef)] bg-[length:250%_auto] px-8 py-4 text-lg font-semibold text-on-accent shadow-[0_0_40px_-8px_rgb(217_70_239/0.7)] transition-[background-position,box-shadow] duration-700 hover:bg-right hover:shadow-[0_0_60px_-6px_rgb(217_70_239/0.9)]"
          >
            {/* same shimmer sweep as the Let's Connect button */}
            <span aria-hidden className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
            <span className="relative">View all projects</span>
          </Link>
        </Magnetic>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const caseStudy = `/projects/${project.slug}`;

  return (
    <article
      style={{ top: `calc(var(--stack-top) + ${index} * var(--peek))` }}
      // Spacing goes on top of the *next* card: a bottom margin would count against the sticky constraint
      // and shove earlier cards up out of their offsets once the deck nears its end
      className={`sticky overflow-hidden rounded-3xl border border-tint/25 bg-background ${index > 0 ? "mt-[22vh]" : ""}`}
    >
      {/* header row — exactly --peek tall, so it's what stays visible once the next card covers this one.
          Same information style as the Projects page cards: title and details link. */}
      <header className="flex h-[var(--peek)] items-center justify-between gap-4 px-5 md:px-8">
        <div className="flex min-w-0 items-center gap-4 md:gap-6">
          <span className="font-display text-gradient text-3xl leading-none md:text-[3.25rem]">{String(index + 1).padStart(2, "0")}</span>
          <div className="min-w-0">
            <h3 className="truncate text-3xl leading-none tracking-[0.005em] text-blush md:text-[3.25rem]">{project.title}</h3>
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

      {/* one full-width landscape shot */}
      <Link href={caseStudy} aria-label={`${project.title} — case study`} className="block px-3 pb-3 md:px-4 md:pb-4">
        <GridImage
          src={project.cover}
          alt={project.title}
          sizes="(min-width: 1152px) 72rem, 100vw"
          badge={project.badge}
          position={project.coverPosition}
          className="h-[clamp(14rem,58vh,34rem)]"
        />
      </Link>
    </article>
  );
}

function GridImage({
  src,
  alt,
  sizes,
  badge,
  position,
  className = "",
}: {
  src: string;
  alt: string;
  sizes: string;
  badge?: string;
  position?: string;
  className?: string;
}) {
  return (
    <div className={`group relative overflow-hidden rounded-2xl bg-surface-2 ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} style={{ objectPosition: position }} className="object-cover transition-transform duration-700 group-hover:scale-105" />
      {badge && <ProjectBadge label={badge} />}
    </div>
  );
}
