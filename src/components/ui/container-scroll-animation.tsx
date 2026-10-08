"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * A device-style frame that starts tilted back in 3D and swings upright as it
 * scrolls into view. Every value is scrubbed from scroll position, so the
 * motion reverses on scroll-up and resumes correctly after a refresh.
 */
export function ContainerScroll({
  header,
  children,
  url = "valerie.dev",
  className,
}: {
  header?: ReactNode;
  children: ReactNode;
  url?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });

  const rotateX = useTransform(progress, [0, 1], [38, 0]);
  const scale = useTransform(progress, [0, 1], [0.86, 1]);
  const y = useTransform(progress, [0, 1], [120, 0]);
  const headerY = useTransform(progress, [0, 1], [80, 0]);
  const headerOpacity = useTransform(progress, [0, 0.6], [0, 1]);
  const glowOpacity = useTransform(progress, [0.3, 1], [0, 0.9]);

  return (
    <div ref={ref} className={cn("relative overflow-x-clip py-10 md:py-16 [perspective:1400px]", className)}>
      {header && (
        <motion.div style={{ y: headerY, opacity: headerOpacity }} className="mx-auto mb-10 max-w-4xl text-center md:mb-14">
          {header}
        </motion.div>
      )}

      <motion.div
        style={{ rotateX, scale, y, transformStyle: "preserve-3d" }}
        className="relative mx-auto w-full max-w-6xl origin-top"
      >
        {/* glow halo */}
        <motion.div
          aria-hidden
          style={{ opacity: glowOpacity }}
          className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-accent-gradient opacity-60 blur-3xl"
        />

        <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-zinc-900/80 p-2 shadow-2xl shadow-fuchsia-950/40 md:p-3">
          {/* browser chrome */}
          <div className="flex items-center gap-3 px-3 pb-2.5 pt-1 md:pb-3">
            <div className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-fuchsia-500/80" />
              <span className="size-2.5 rounded-full bg-purple-500/70" />
              <span className="size-2.5 rounded-full bg-zinc-600" />
            </div>
            <div className="mx-auto flex h-6 w-full max-w-xs items-center justify-center rounded-md bg-white/5 text-[11px] text-zinc-400">
              {url}
            </div>
            <div className="w-12" />
          </div>
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.15rem] bg-zinc-950">{children}</div>
        </div>
      </motion.div>
    </div>
  );
}
