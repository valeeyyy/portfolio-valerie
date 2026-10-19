"use client";

import { connectButtonClass } from "@/lib/styles";
import { cn } from "@/lib/utils";

/** WhatsApp chat link for +62 813-5773-5533 — every "Let's Connect" CTA opens it. */
export const WHATSAPP_URL = "https://wa.me/6281357735533";

/**
 * The "Let's Connect" CTA (`connectButtonClass`). On hover it eases up 2px like "See my work" and it
 * presses down onto its ledge when clicked.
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
