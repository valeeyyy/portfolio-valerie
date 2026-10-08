"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { cn } from "@/lib/utils";

export interface TiltedGridItem {
  src: string;
  title?: string;
  href?: string;
}

/**
 * A perspective grid of images. The whole plane un-tilts as you scroll through
 * it, columns drift at different speeds, and each tile swings on its own X axis
 * as it crosses the viewport — all scroll-scrubbed and reversible.
 */
export function ScrollTiltedGrid({
  items,
  columns = 3,
  className,
}: {
  items: TiltedGridItem[];
  columns?: 2 | 3 | 4;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const planeRotateX = useTransform(scrollYProgress, [0, 0.5, 1], [28, 6, -12]);
  const planeRotateZ = useTransform(scrollYProgress, [0, 0.5, 1], [-8, -2, 4]);
  const planeScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1, 1.04]);

  const cols: TiltedGridItem[][] = Array.from({ length: columns }, () => []);
  items.forEach((item, i) => cols[i % columns].push(item));

  return (
    <div ref={ref} className={cn("relative overflow-hidden py-16 [perspective:1200px]", className)}>
      <motion.div
        style={{ rotateX: planeRotateX, rotateZ: planeRotateZ, scale: planeScale, transformStyle: "preserve-3d" }}
        className={cn(
          "mx-auto grid max-w-6xl gap-4 px-4 md:gap-6",
          columns === 2 && "grid-cols-2",
          columns === 3 && "grid-cols-2 md:grid-cols-3",
          columns === 4 && "grid-cols-2 md:grid-cols-4"
        )}
      >
        {cols.map((col, c) => (
          <Column
            key={c}
            items={col}
            progress={scrollYProgress}
            speed={c % 2 === 0 ? -1 : 1}
            className={cn(columns === 3 && c === 2 && "hidden md:flex", columns === 4 && c >= 2 && "hidden md:flex")}
          />
        ))}
      </motion.div>
      {/* edge fades */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}

function Column({
  items,
  progress,
  speed,
  className,
}: {
  items: TiltedGridItem[];
  progress: MotionValue<number>;
  speed: number;
  className?: string;
}) {
  const y = useTransform(progress, [0, 1], [speed * -90, speed * 90]);
  return (
    <motion.div style={{ y }} className={cn("flex flex-col gap-4 md:gap-6", className)}>
      {items.map((item, i) => (
        <Tile key={`${item.src}-${i}`} item={item} />
      ))}
    </motion.div>
  );
}

function Tile({ item }: { item: TiltedGridItem }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [40, 0, -40]);
  const z = useTransform(scrollYProgress, [0, 0.5, 1], [-160, 0, -160]);
  const brightness = useTransform(scrollYProgress, [0, 0.5, 1], [0.35, 1, 0.35]);
  const filter = useTransform(brightness, (b) => `brightness(${b}) saturate(${0.6 + b * 0.5})`);

  const inner = (
    <motion.div
      ref={ref}
      style={{ rotateX, z, filter, transformStyle: "preserve-3d" }}
      className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-zinc-900"
    >
      <Image
        src={item.src}
        alt={item.title ?? ""}
        fill
        sizes="(min-width: 768px) 33vw, 50vw"
        className="object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-transparent to-fuchsia-500/10" />
      {item.title && (
        <span className="absolute bottom-3 left-3 right-3 text-sm font-semibold tracking-tight text-white md:text-base">
          {item.title}
        </span>
      )}
    </motion.div>
  );

  return item.href ? (
    <Link href={item.href} className="block">
      {inner}
    </Link>
  ) : (
    inner
  );
}
