"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Hover wiggle for polaroids, ported from the old gallery page: the card rests perfectly still at
 * its `tilt`; hovering straightens it and lifts it 8px with a springy ease; leaving plays a damped
 * swing (`polaroid-swing-*` in globals.css) that settles back on the tilt. Only on devices that
 * can hover, so a tap on a phone never leaves a card stuck mid-swing.
 */
export default function PolaroidWiggle({
  tilt = 0,
  className,
  children,
}: {
  tilt?: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const swing = tilt > 0 ? "polaroid-swing-right" : tilt < 0 ? "polaroid-swing-left" : "polaroid-swing-center";
  const canHover = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const enter = () => {
    const el = ref.current;
    if (!el || !canHover()) return;
    clearTimeout(timer.current);
    el.classList.remove(swing);
    el.classList.add("polaroid-lifted");
  };

  const leave = () => {
    const el = ref.current;
    if (!el || !el.classList.contains("polaroid-lifted")) return;
    el.classList.remove("polaroid-lifted");
    el.classList.add(swing);
    timer.current = setTimeout(() => el.classList.remove(swing), 700);
  };

  return (
    <div
      ref={ref}
      onMouseEnter={enter}
      onMouseLeave={leave}
      style={{ "--tilt": `${tilt}deg` } as CSSProperties}
      className={cn("polaroid-wiggle", className)}
    >
      {children}
    </div>
  );
}
