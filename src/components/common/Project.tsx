"use client";

import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef, type MouseEvent } from "react";
import type { Project as ProjectData } from "@/types/projects.md";
import { cn } from "@/lib/utils";

/**
 * Project card with pointer-driven 3D tilt and a spotlight that follows the cursor.
 * It rises into place scrubbed by scroll (after React Bits' AnimatedContent), so the
 * motion plays forwards on the way down and rewinds on the way back up. Each column
 * of the 3-up grid lags slightly behind the one to its left.
 */
export default function Project({ project, index = 0, className }: { project: ProjectData; index?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.55"] });
  const lag = (index % 3) * 0.12;
  const rise = useTransform(scrollYProgress, [lag, 1], [0, 1], { clamp: true });
  const y = useTransform(rise, [0, 1], [140, 0]);
  const tiltIn = useTransform(rise, [0, 1], [24, 0]);
  const scale = useTransform(rise, [0, 1], [0.88, 1]);
  const opacity = useTransform(rise, [0, 0.6], [0, 1]);

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-9, 9]), { stiffness: 200, damping: 20 });
  const spotX = useTransform(mx, (v) => `${v * 100}%`);
  const spotY = useTransform(my, (v) => `${v * 100}%`);
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${spotX} ${spotY}, rgb(236 72 153 / 0.16), transparent 65%)`;

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      style={{ y, rotateX: tiltIn, scale, opacity, transformPerspective: 1200 }}
      className={cn("origin-bottom [perspective:1200px]", className)}
    >
      <motion.article
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative h-full overflow-hidden rounded-[1.75rem] border border-white/10 bg-zinc-900 p-3 shadow-[0_24px_60px_-30px_rgb(0_0_0/0.9)] transition-colors duration-500 hover:border-pink-400/40"
      >
        <motion.div aria-hidden style={{ background: spotlight }} className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <Link href={`/projects/${project.slug}`} className="relative z-20 flex h-full flex-col">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem]">
            <Image
              src={project.cover}
              alt={project.title}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 via-transparent to-transparent transition-colors duration-500 group-hover:bg-zinc-950/35" />
            <span className="absolute left-3 top-3 rounded-full border border-white/10 bg-zinc-950/75 px-3 py-1 text-xs font-medium text-petal backdrop-blur-sm">
              {project.category}
            </span>
            {/* "View project" badge — blooms in the centre of the image on hover */}
            <span
              style={{ transform: "translateZ(40px)" }}
              className="pointer-events-none absolute inset-0 grid place-items-center"
            >
              <span className="grid size-28 scale-75 place-items-center rounded-full border border-pink-300/50 bg-zinc-950/55 text-center font-display text-sm uppercase leading-tight tracking-[0.12em] text-blush opacity-0 shadow-[0_0_40px_-8px_rgb(236_72_153/0.7)] backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-100 group-hover:opacity-100">
                View
                <br />
                project
              </span>
            </span>
          </div>

          <div className="flex flex-1 flex-col px-2 pb-2 pt-5" style={{ transform: "translateZ(24px)" }}>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-petal/90">
              {project.client} · {project.year}
            </p>
            <h3 className="mt-2 text-2xl font-semibold leading-tight tracking-tight text-blush md:text-[1.65rem]">{project.title}</h3>
            <p className="mt-2.5 line-clamp-2 text-[15px] leading-relaxed text-blush/75">{project.tagline}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.stack.slice(0, 3).map((s) => (
                <span key={s} className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-xs text-blush/70">
                  {s}
                </span>
              ))}
            </div>
            {/* always-visible cue (touch devices have no hover badge) */}
            <span className="mt-auto pt-5">
              <span className="flex items-center justify-between border-t border-white/10 pt-4 text-sm font-medium text-blush/85 transition-colors group-hover:text-blush">
                <span className="relative">
                  View project details
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-petal transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
                </span>
                <span className="flex gap-1" aria-hidden>
                  {[0, 1, 2].map((d) => (
                    <span
                      key={d}
                      style={{ transitionDelay: `${d * 70}ms` }}
                      className="size-1.5 rounded-full bg-petal/40 transition-colors duration-300 group-hover:bg-petal"
                    />
                  ))}
                </span>
              </span>
            </span>
          </div>
        </Link>
      </motion.article>
    </motion.div>
  );
}
