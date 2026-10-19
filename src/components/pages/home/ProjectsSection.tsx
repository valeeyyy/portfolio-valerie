"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import Link from "next/link";
import { memo, useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/types/projects.md";
import { BrowserFrame, ProjectBadge } from "@/components/common/Project";
import Marker from "@/components/ui/Marker";
import { TornEdge } from "@/components/ui/paper";
import { scrollByY } from "@/lib/scroll";
import { ghostButtonClass } from "@/lib/styles";
import { cn } from "@/lib/utils";

// Track inset that lines the first card up with the page content column's left edge (max-w-6xl + px-6)
const INSET = "max(1.5rem, calc((100vw - 72rem) / 2 + 1.5rem))";
// Cards whose centre sits within this share of the half-width from the middle stay flat; beyond it they turn
const FLAT_ZONE = 0.55;
// How far a card at the very edge of the screen is turned (deg), with its outer edge swung toward you
const EDGE_TURN = 34;

type Layout = { width: number; distance: number; cards: { left: number; width: number }[] };

/**
 * "Selected projects": the featured case studies as browser-window cards on a horizontal track that
 * is driven by vertical scrolling. The section pins (sticky) for as long as the track takes to travel,
 * so scrolling down slides the cards sideways and scrolling up slides them back. Cards curve away like
 * the inside of a drum: flat in the middle, turning toward you as they near either edge. A thin bar
 * shows how far along the track you are; the arrow buttons scroll the page by one card.
 */
export default function ProjectsSection() {
  const featured = projects.filter((p) => p.featured);
  const runway = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState<Layout>({ width: 0, distance: 0, cards: [] });
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  // measure the track (and each card's place on it) whenever the viewport or the cards resize
  useEffect(() => {
    const v = viewport.current;
    const t = track.current;
    if (!v || !t) return;
    const observer = new ResizeObserver(() => {
      const cards = Array.from(t.children, (c) => ({ left: (c as HTMLElement).offsetLeft, width: (c as HTMLElement).offsetWidth }));
      setLayout({ width: v.clientWidth, distance: Math.max(0, t.scrollWidth - v.clientWidth), cards });
    });
    observer.observe(v);
    observer.observe(t);
    return () => observer.disconnect();
  }, []);

  // the runway is one screen plus the track's travel, so one px scrolled moves the track one px
  const { scrollYProgress } = useScroll({ target: runway, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (p) => -p * layout.distance);
  // only touch React state when an end is reached or left, not on every scroll frame
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (p < 0.01 !== atStart) setAtStart(p < 0.01);
    if (p > 0.99 !== atEnd) setAtEnd(p > 0.99);
  });

  // progress bar: the thumb is the visible share of the track
  const thumb = layout.width && layout.distance ? (layout.width / (layout.width + layout.distance)) * 100 : 100;
  // slid with a transform rather than `left`, so it never triggers layout: the same offset (p × the
  // free share of the bar), expressed as a percentage of the thumb's own width
  const thumbX = useTransform(scrollYProgress, (p) => `${(p * (100 - thumb) * 100) / thumb}%`);

  /** Scroll the page (and so the track) by one card. */
  const step = useCallback(
    (dir: 1 | -1) => {
      const [a, b] = layout.cards;
      if (a) scrollByY(dir * (b ? b.left - a.left : a.width));
    },
    [layout.cards]
  );
  const prev = useCallback(() => step(-1), [step]);
  const next = useCallback(() => step(1), [step]);

  return (
    <section id="work" className="relative bg-deep pb-16 pt-20 md:pb-24 md:pt-28">
      <TornEdge tone="deep" variant={1} />

      <div ref={runway} style={{ height: `calc(100svh + ${layout.distance}px)` }} className="relative">
        <div ref={viewport} className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden py-10 md:py-14">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 md:flex-row md:items-end md:justify-between">
            {/* solid pink "Selected", then "projects" hollow in off-white on the oval stroke */}
            <h2 className="text-[16vw] leading-[0.9] tracking-[0.005em] md:text-[5.5rem] lg:text-[6.5rem] xl:text-[7rem]">
              <span className="text-petal">Selected</span>{" "}
              <Marker delay={0.3} className="text-outline [--outline:var(--text-blush)] [-webkit-text-stroke-width:1.5px] md:[-webkit-text-stroke-width:2px]">
                projects
              </Marker>
            </h2>
            <Link href="/projects" className={`self-start px-6 py-3.5 md:self-auto ${ghostButtonClass}`}>
              View all projects
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="relative mt-8 md:mt-12">
            <motion.div ref={track} style={{ x, paddingInline: INSET }} className="flex w-max gap-5 py-4 md:gap-8">
              {featured.map((project, i) => (
                <ProjectCard key={project.slug} project={project} x={x} layout={layout} index={i} />
              ))}
            </motion.div>

            <ArrowButton side="left" disabled={atStart} onClick={prev} />
            <ArrowButton side="right" disabled={atEnd} onClick={next} />
          </div>

          {/* how far along the track you are */}
          <div aria-hidden className="relative mx-auto mt-6 h-0.5 w-[min(28rem,60vw)] overflow-hidden rounded-full bg-tint/10 md:mt-8">
            <motion.span style={{ x: thumbX, width: `${thumb}%` }} className="absolute inset-y-0 left-0 rounded-full bg-blush/60" />
          </div>
        </div>
      </div>
    </section>
  );
}

const ArrowButton = memo(function ArrowButton({ side, disabled, onClick }: { side: "left" | "right"; disabled: boolean; onClick: () => void }) {
  const Icon = side === "left" ? ArrowLeft : ArrowRight;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={side === "left" ? "Previous project" : "Next project"}
      className={cn(
        "absolute top-[38%] z-10 hidden size-12 -translate-y-1/2 place-items-center rounded-full border border-line bg-surface-2 text-blush shadow-[0_10px_24px_-10px_var(--shadow-strong)] transition-[opacity,background-color,color] duration-300 hover:bg-accent hover:text-on-accent disabled:pointer-events-none disabled:opacity-0 md:grid",
        side === "left" ? "left-4 lg:left-8" : "right-4 lg:right-8"
      )}
    >
      <Icon className="size-5" />
    </button>
  );
});

/** A card's turn and depth from where its centre currently sits across the screen (-1 left edge … 1 right edge). */
function useDrumTransform(x: MotionValue<number>, layout: Layout, index: number) {
  const reduce = useReducedMotion();
  const card = layout.cards[index];
  const position = useTransform(x, (offset) => {
    if (!card || !layout.width) return 0;
    const half = layout.width / 2;
    return (card.left + card.width / 2 + offset - half) / half;
  });
  // flat inside the middle zone, then turning harder toward the edges (outer edge swung toward you)
  const bend = (p: number) => Math.sign(p) * Math.min(1.4, Math.max(0, Math.abs(p) - FLAT_ZONE) / (1 - FLAT_ZONE));
  const rotateY = useTransform(position, (p) => (reduce ? 0 : -bend(p) * EDGE_TURN));
  const scale = useTransform(position, (p) => (reduce ? 1 : 1 - Math.abs(bend(p)) * 0.08));
  return { rotateY, scale };
}

const ProjectCard = memo(function ProjectCard({ project, x, layout, index }: { project: Project; x: MotionValue<number>; layout: Layout; index: number }) {
  const caseStudy = `/projects/${project.slug}`;
  const { rotateY, scale } = useDrumTransform(x, layout, index);

  return (
    <motion.article
      style={{ rotateY, scale, transformPerspective: 1400 }}
      className={cn(
        "group w-[82vw] shrink-0 sm:w-[70vw]",
        // md+: two cards fill the content column (its width minus one gap, halved); on short screens they
        // shrink so the pinned header, cards and progress bar all fit in one screen
        "md:w-[min(calc((min(100vw,72rem)-3rem-2rem)/2),calc(160svh-43rem))]"
      )}
    >
      <div className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5">
        <Link href={caseStudy} aria-label={`${project.title} — case study`} className="block">
          <BrowserFrame project={project} sizes="(min-width: 768px) 34rem, (min-width: 640px) 70vw, 82vw" />
        </Link>

        <div className="mt-5 flex items-start justify-between gap-4 px-1">
          <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2">
            <h3 className="text-2xl leading-tight text-blush transition-colors duration-300 group-hover:text-petal md:text-3xl">{project.title}</h3>
            {project.badge && <ProjectBadge label={project.badge} />}
          </div>
          <Link
            href={caseStudy}
            className="inline-flex shrink-0 items-center gap-1 pt-1.5 text-sm font-medium text-mauve underline-offset-4 transition-colors hover:text-petal hover:underline"
          >
            <span className="hidden sm:inline">View Project Details</span>
            <span className="sm:hidden">Details</span>
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
        <p className="mt-2 line-clamp-2 px-1 text-[15px] leading-relaxed text-mauve">{project.tagline}</p>
      </div>
    </motion.article>
  );
});
