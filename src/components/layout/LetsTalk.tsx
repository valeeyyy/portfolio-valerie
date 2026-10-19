"use client";

import { motion, useSpring } from "motion/react";
import { useRef, type ReactNode } from "react";
import { connectButtonClass } from "@/lib/styles";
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

/**
 * The "Let's Connect" CTA (`connectButtonClass`: deep pink, white text). It stays put on hover (only the
 * label underlines) and presses down onto its ledge when clicked — no magnetic pull, so it never jitters.
 */
export function ConnectButton({ className, size = "md" }: { className?: string; size?: "sm" | "md" }) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(connectButtonClass, size === "sm" ? "px-4 py-2 text-sm" : "px-6 py-3.5 text-base", className)}
    >
      Let&apos;s Connect
    </a>
  );
}
