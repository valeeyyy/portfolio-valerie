"use client";

import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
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

/** Award ribbon shown beside a project title (a solid pink sticker, never laid over the screenshot). */
export function ProjectBadge({ label, className }: { label: string; className?: string }) {
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-on-accent", className)}>
      <Trophy className="size-3.5" aria-hidden />
      {label}
    </span>
  );
}

/**
 * A project screenshot in a browser window: traffic lights and an address bar showing the project's
 * route on this site, over the cover image. Shared by the home carousel and the Projects page cards.
 */
export function BrowserFrame({ project, sizes, className }: { project: ProjectData; sizes: string; className?: string }) {
  return (
    <div className={cn("rounded-2xl bg-surface-2 p-2 shadow-[0_24px_50px_-28px_var(--shadow-strong)] ring-1 ring-line", className)}>
      <div aria-hidden className="flex items-center gap-3 px-2 pb-2 pt-1">
        <span className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-full bg-tint/5 px-3 py-1 text-xs text-mauve">/projects/{project.slug}</span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-surface">
        <Image
          src={project.cover}
          alt={project.title}
          fill
          sizes={sizes}
          style={{ objectPosition: project.coverPosition }}
          className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
      </div>
    </div>
  );
}

/**
 * Project card that tilts toward the cursor (after React Bits' Tilted Card).
 * Scroll-scrubbed across its whole pass through the viewport (after React Bits' AnimatedContent):
 * it rises and untilts as its row enters from below, holds, then lifts away and tips back as the
 * row leaves at the top — all reversing when scrolling up. Each column trails the one to its left.
 */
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
        className="group relative h-full"
      >
        <Link href={`/projects/${project.slug}`} className="relative z-20 flex h-full flex-col">
          <BrowserFrame project={project} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" />

          <div className="flex flex-1 flex-col px-1 pt-5" style={{ transform: "translateZ(24px)" }}>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <h3 className="text-2xl leading-tight text-blush md:text-[1.75rem]">{project.title}</h3>
              {project.badge && <ProjectBadge label={project.badge} />}
            </div>
            <p className="mt-2.5 line-clamp-2 text-[15px] leading-relaxed text-mauve">{project.tagline}</p>

            {/* text link + long arrow whose shaft stretches on hover */}
            <span className="mt-auto inline-flex items-center gap-3 pt-5 text-sm font-medium text-blush/90 transition-colors group-hover:text-petal">
              <span className="underline-offset-4 group-hover:underline">View Project Details</span>
              <span aria-hidden className="relative flex h-3 w-8 items-center transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-14">
                <span className="h-px w-full bg-current" />
                <span className="absolute right-0 size-2 rotate-45 border-r border-t border-current" />
              </span>
            </span>
          </div>
        </Link>
        <motion.div aria-hidden style={{ opacity: dim }} className="pointer-events-none absolute inset-0 z-30 bg-deep" />
      </motion.article>
    </motion.div>
  );
}
