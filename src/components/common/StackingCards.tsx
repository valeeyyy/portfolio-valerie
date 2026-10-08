"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface StackingCardItem {
  eyebrow: string;
  title: string;
  body: string;
  image: string;
  href?: string;
  tags?: string[];
  footer?: ReactNode;
}

/**
 * Sticky cards that pile on top of each other. Cards underneath shrink and dim
 * as the next one slides over them, driven entirely by scroll position.
 */
export default function StackingCards({ items, className }: { items: StackingCardItem[]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <div ref={ref} className={cn("relative", className)}>
      {items.map((item, i) => {
        const targetScale = 1 - (items.length - 1 - i) * 0.05;
        return (
          <Card
            key={item.title}
            item={item}
            index={i}
            total={items.length}
            progress={scrollYProgress}
            range={[i / items.length, 1]}
            targetScale={targetScale}
          />
        );
      })}
    </div>
  );
}

function Card({
  item,
  index,
  total,
  progress,
  range,
  targetScale,
}: {
  item: StackingCardItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  // Image zooms out as the card arrives
  const { scrollYProgress: enter } = useScroll({ target: cardRef, offset: ["start end", "start start"] });
  const imageScale = useTransform(enter, [0, 1], [1.5, 1]);
  const scale = useTransform(progress, range, [1, targetScale]);
  const dim = useTransform(progress, range, [0, index === total - 1 ? 0 : 0.45]);

  const content = (
    <div className="grid h-full gap-6 md:grid-cols-[1fr_1.15fr] md:gap-10">
      <div className="flex flex-col justify-between gap-6 p-2 md:p-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-fuchsia-300">{item.eyebrow}</p>
          <h3 className="mt-4 text-3xl font-semibold leading-[1.05] tracking-tight text-white md:text-5xl">{item.title}</h3>
          <p className="mt-5 max-w-md text-base leading-relaxed text-zinc-400 md:text-lg">{item.body}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {item.tags?.map((tag) => (
            <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">
              {tag}
            </span>
          ))}
          {item.href && (
            <span className="ml-auto inline-flex items-center gap-1.5 text-sm font-medium text-white">
              View case study
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          )}
        </div>
        {item.footer}
      </div>
      <div className="relative min-h-56 overflow-hidden rounded-2xl">
        <motion.div style={{ scale: imageScale }} className="absolute inset-0">
          <Image src={item.image} alt={item.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-tr from-fuchsia-600/25 via-transparent to-purple-600/20 mix-blend-overlay" />
      </div>
    </div>
  );

  return (
    <div ref={cardRef} className="sticky top-0 flex h-screen items-center justify-center px-4">
      <motion.div
        style={{ scale, top: `calc(-5vh + ${index * 28}px)` }}
        className="group relative h-[78vh] max-h-[640px] w-full max-w-6xl origin-top overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-900 p-5 shadow-2xl shadow-black/60 md:p-8"
      >
        {/* accent glow per card */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-fuchsia-600/20 blur-3xl"
        />
        {item.href ? (
          <Link href={item.href} className="block h-full">
            {content}
          </Link>
        ) : (
          content
        )}
        <motion.div aria-hidden style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-black" />
        <span className="pointer-events-none absolute bottom-5 right-6 font-semibold tabular-nums text-white/10 text-7xl md:text-8xl">
          {String(index + 1).padStart(2, "0")}
        </span>
      </motion.div>
    </div>
  );
}
