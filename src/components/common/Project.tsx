"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { MouseEvent } from "react";
import type { Project as ProjectData } from "@/types/projects.md";
import { cn } from "@/lib/utils";

/**
 * Project card with pointer-driven 3D tilt, a spotlight that follows the
 * cursor, and a scroll-in reveal that replays every time it enters view.
 */
export default function Project({
  project,
  index = 0,
  className,
  size = "default",
}: {
  project: ProjectData;
  index?: number;
  className?: string;
  size?: "default" | "large";
}) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-9, 9]), { stiffness: 200, damping: 20 });
  const spotX = useTransform(mx, (v) => `${v * 100}%`);
  const spotY = useTransform(my, (v) => `${v * 100}%`);
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${spotX} ${spotY}, rgb(217 70 239 / 0.22), transparent 65%)`;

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
      initial={{ opacity: 0, y: 60, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={cn("[perspective:1200px]", className)}
    >
      <motion.article
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative h-full overflow-hidden rounded-[1.75rem] border border-white/10 bg-zinc-900/70 p-3 backdrop-blur-sm transition-colors hover:border-fuchsia-500/40"
      >
        <motion.div aria-hidden style={{ background: spotlight }} className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <Link href={`/projects/${project.slug}`} className="relative z-20 flex h-full flex-col">
          <div className={cn("relative overflow-hidden rounded-[1.25rem]", size === "large" ? "aspect-[16/10]" : "aspect-[4/3]")}>
            <Image
              src={project.cover}
              alt={project.title}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent" />
            <span className="glass absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-medium text-zinc-200">
              {project.category}
            </span>
            <span
              style={{ transform: "translateZ(40px)" }}
              className="bg-accent-gradient absolute bottom-3 right-3 grid size-11 translate-y-3 place-items-center rounded-full text-white opacity-0 shadow-lg shadow-fuchsia-900/50 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
            >
              <ArrowUpRight className="size-5" />
            </span>
          </div>

          <div className="flex flex-1 flex-col gap-3 px-2 pb-2 pt-5" style={{ transform: "translateZ(24px)" }}>
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-2xl font-semibold tracking-tight text-white md:text-[1.7rem]">{project.title}</h3>
              <span className="text-sm tabular-nums text-zinc-500">{project.year}</span>
            </div>
            <p className="line-clamp-2 text-[15px] leading-relaxed text-zinc-400">{project.tagline}</p>
            <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
              {project.stack.slice(0, 3).map((s) => (
                <span key={s} className="rounded-full border border-white/10 px-2.5 py-0.5 text-xs text-zinc-400">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </Link>
      </motion.article>
    </motion.div>
  );
}
