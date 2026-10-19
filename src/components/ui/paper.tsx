import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/** Section tones a torn edge can be cut from; each matches a `bg-*` surface token. */
export type PaperTone = "background" | "surface" | "surface-2" | "deep";

const TONE_FILL: Record<PaperTone, string> = {
  background: "var(--background)",
  surface: "var(--surface)",
  "surface-2": "var(--surface-2)",
  deep: "var(--deep)",
};

const W = 1000;
const H = 40;

/**
 * A jagged rip along the top of a 1000×40 box, filled down to the bottom. Seeded, so the server and
 * client render the identical shape. Mostly shallow teeth with the odd deeper tear, like real paper.
 */
function tornPath(seed: number, base: number, depth: number) {
  let s = seed;
  const rand = () => (s = (s * 16807) % 2147483647) / 2147483647;
  let d = `M0 ${H} L0 ${base + rand() * depth}`;
  for (let x = 0; x < W; ) {
    x = Math.min(W, x + 6 + rand() * 16);
    const tear = rand() > 0.9 ? depth * 0.7 : 0;
    d += ` L${x.toFixed(1)} ${(base + rand() * depth + tear).toFixed(1)}`;
  }
  return `${d} L${W} ${H} Z`;
}

// A few fixed variants so neighbouring sections don't share one rip
const VARIANTS = [11, 29, 47, 83].map((seed) => tornPath(seed, 10, 18));

export function TornEdge({ tone, variant = 0, className }: { tone: PaperTone; variant?: number; className?: string }) {
  const index = variant % VARIANTS.length;
  const edge = VARIANTS[index];
  // one filter per variant: sections sharing a variant define identical filters, so a duplicate id is harmless
  const shadowId = `torn-edge-shadow-${index}`;
  return (
    <div
      aria-hidden
      style={{ "--fill": TONE_FILL[tone] } as CSSProperties}
      className={cn("pointer-events-none absolute inset-x-0 bottom-full z-20 -mb-px h-4 sm:h-6 md:h-8", className)}
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        className="absolute inset-0 size-full overflow-visible"
      >
        {/* The shadow is its own blurred copy of the rip behind the paper, rather than a CSS drop-shadow on
            the whole SVG: filtering re-renders the fill a hair off from the section's flat background,
            which showed as a seam where the tear meets its section. Unfiltered, the paper matches exactly. */}
        <defs>
          {/* the region stops at the shape's own bottom, so the blur never spills below the tear onto the section */}
          <filter id={shadowId} x="-5%" y="-100%" width="110%" height="200%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>
        <path d={edge} transform="translate(0 -3)" filter={`url(#${shadowId})`} style={{ fill: "var(--edge-shadow)" }} />
        {/* the paper's pale torn core: the same rip nudged up, showing as a thin light rim along the tear */}
        <path d={edge} transform="translate(0 -3.5)" style={{ fill: "color-mix(in srgb, var(--fill) 86%, #fff)" }} />
        <path d={edge} style={{ fill: "var(--fill)" }} />
      </svg>
    </div>
  );
}
