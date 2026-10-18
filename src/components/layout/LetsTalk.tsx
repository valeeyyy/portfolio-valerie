"use client";

import { motion, useSpring } from "motion/react";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** WhatsApp chat link for +62 813-5773-5533 — every "Let's Connect" CTA opens it. */
export const WHATSAPP_URL = "https://wa.me/6281357735533";

/** Wraps any element so it is pulled toward the cursor while hovered. */
export function Magnetic({ children, strength = 0.35, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 180, damping: 14, mass: 0.2 });
  const y = useSpring(0, { stiffness: 180, damping: 14, mass: 0.2 });

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={cn("inline-block", className)}
    >
      {children}
    </motion.div>
  );
}

/** Pill-shaped gradient CTA with a magnetic pull and a shimmer sweep. */
export function ConnectButton({ className, size = "md" }: { className?: string; size?: "sm" | "md" }) {
  return (
    <Magnetic strength={0.3}>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[linear-gradient(110deg,#d946ef,#ec4899,#be185d,#d946ef)] bg-[length:250%_auto] font-semibold text-on-accent shadow-[0_0_40px_-8px_rgb(217_70_239/0.7)] transition-[background-position,box-shadow] duration-700 hover:bg-right hover:shadow-[0_0_60px_-6px_rgb(217_70_239/0.9)]",
          size === "sm" ? "px-4 py-2 text-sm" : "px-6 py-3.5 text-base",
          className
        )}
      >
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
        <span className="relative">Let&apos;s Connect</span>
      </a>
    </Magnetic>
  );
}
