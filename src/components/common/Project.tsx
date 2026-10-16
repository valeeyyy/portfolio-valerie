"use client";

import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef, type MouseEvent } from "react";
import { Trophy } from "lucide-react";
import type { Project as ProjectData } from "@/types/projects.md";
import { cn } from "@/lib/utils";

// React Bits "Tilted Card" feel: up to 14° of tilt toward the cursor on heavy, soft springs, plus a gentle lift
const TILT_AMPLITUDE = 14;
const TILT_SPRING = { damping: 30, stiffness: 100, mass: 2 };
const HOVER_SCALE = 1.04;

/**
 * Project card that tilts toward the cursor (after React Bits' Tilted Card) with a spotlight that follows it.
 * Scroll-scrubbed across its whole pass through the viewport (after React Bits' AnimatedContent):
 * it rises and untilts as its row enters from below, holds, then lifts away and tips back as the
 * row leaves at the top — all reversing when scrolling up. Each column trails the one to its left.
 */
/** Award ribbon pinned to the top-left of a project image. Place inside a `relative` image box. */
export function ProjectBadge({ label }: { label: string }) {
  return (
    <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-[linear-gradient(110deg,#d946ef,#ec4899,#be185d)] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-blush shadow-[0_0_24px_-6px_rgb(217_70_239/0.8)] md:left-4 md:top-4">
      <Trophy className="size-3.5" aria-hidden />
      {label}
    </span>
  );
}

export default function Project({ project, index = 0, className }: { project: ProjectData; index?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const lag = (index % 3) * 0.04;
  const enter = [lag, 0.32 + lag];
  const exit = [0.72 + lag / 2, 0.98];
  const y = useTransform(scrollYProgress, [enter[0], enter[1], exit[0], exit[1]], [160, 0, 0, -110]);
  const tilt = useTransform(scrollYProgress, [enter[0], enter[1], exit[0], exit[1]], [28, 0, 0, -18]);
  const scale = useTransform(scrollYProgress, [enter[0], enter[1], exit[0], exit[1]], [0.86, 1, 1, 0.92]);
  // Cards stay fully opaque; entering/leaving rows dim under a solid overlay instead of turning see-through
  const dim = useTransform(scrollYProgress, [enter[0], enter[1], exit[0], exit[1]], [0.7, 0, 0, 0.6]);

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [TILT_AMPLITUDE, -TILT_AMPLITUDE]), TILT_SPRING);
  const rotateY = useSpring(useTransform(mx, [0, 1], [-TILT_AMPLITUDE, TILT_AMPLITUDE]), TILT_SPRING);
  const hoverScale = useSpring(1, TILT_SPRING);
  const spotX = useTransform(mx, (v) => `${v * 100}%`);
  const spotY = useTransform(my, (v) => `${v * 100}%`);
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${spotX} ${spotY}, rgb(236 72 153 / 0.14), transparent 65%)`;

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const onEnter = () => hoverScale.set(HOVER_SCALE);
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
    hoverScale.set(1);
  };

  return (
    <motion.div ref={ref} style={{ y, rotateX: tilt, scale, transformPerspective: 1200 }} className={cn("origin-center [perspective:800px]", className)}>
      <motion.article
        onMouseEnter={onEnter}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX, rotateY, scale: hoverScale, transformStyle: "preserve-3d" }}
        className="group relative h-full overflow-hidden rounded-[1.75rem] border border-white/10 bg-[linear-gradient(160deg,#241b25_0%,#1b1a1f_45%,#18181b_100%)] p-3 shadow-[0_24px_60px_-30px_rgb(0_0_0/0.9)] transition-[border-color,box-shadow] duration-500 hover:border-pink-400/50 hover:shadow-[0_30px_70px_-28px_rgb(236_72_153/0.45)]"
      >
        {/* solid accent line along the top edge that sweeps in on hover */}
        <span aria-hidden className="bg-accent-gradient absolute inset-x-6 top-0 z-10 h-px origin-left scale-x-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
        <motion.div aria-hidden style={{ background: spotlight }} className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <Link href={`/projects/${project.slug}`} className="relative z-20 flex h-full flex-col">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem]">
            <Image
              src={project.cover}
              alt={project.title}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              style={{ objectPosition: project.coverPosition }}
              className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
            />
            {project.badge && <ProjectBadge label={project.badge} />}
          </div>

          <div className="flex flex-1 flex-col px-2 pb-2 pt-5" style={{ transform: "translateZ(24px)" }}>
            <h3 className="text-2xl font-semibold leading-tight tracking-tight text-blush md:text-[1.65rem]">{project.title}</h3>
            <p className="mt-2.5 line-clamp-2 text-[15px] leading-relaxed text-blush/75">{project.tagline}</p>

            {/* text link + long arrow whose shaft stretches on hover */}
            <span className="mt-auto inline-flex items-center gap-3 pt-6 text-sm font-medium text-blush/90 transition-colors group-hover:text-petal">
              <span className="underline-offset-4 group-hover:underline">View Project Details</span>
              <span aria-hidden className="relative flex h-3 w-8 items-center transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-14">
                <span className="h-px w-full bg-current" />
                <span className="absolute right-0 size-2 rotate-45 border-r border-t border-current" />
              </span>
            </span>
          </div>
        </Link>
        <motion.div aria-hidden style={{ opacity: dim }} className="pointer-events-none absolute inset-0 z-30 bg-zinc-950" />
      </motion.article>
    </motion.div>
  );
}
