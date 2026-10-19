import { cn } from "@/lib/utils";

/** Seeded PRNG, so server and client render the same path. */
function random(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** Fine ripped-paper outline: lots of small fibres, now and then a deeper tear. */
function fibrePath(seed: number, width = 1440, height = 28) {
  const rand = random(seed);
  const points: string[] = [`M0 ${height}`, `L0 ${(10 + rand() * 8).toFixed(1)}`];
  for (let x = 0; x < width; ) {
    x = Math.min(width, x + 6 + rand() * 18);
    const y = rand() < 0.12 ? 1 + rand() * 6 : 9 + rand() * 12;
    points.push(`L${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  points.push(`L${width} ${height}`, "Z");
  return points.join(" ");
}

/**
 * Coarse, angular rip: long gently sloping runs broken by sharp notches, like a sheet torn by hand.
 * Returns the top edge alone (for the fibre line) and the closed shape (for the fill).
 */
function jaggedEdge(seed: number, width = 1440, height = 40) {
  const rand = random(seed);
  let y = 14 + rand() * 8;
  const points = [`0 ${y.toFixed(1)}`];
  for (let x = 0; x < width; ) {
    x = Math.min(width, x + 18 + rand() * 46);
    const roll = rand();
    if (roll < 0.14) {
      // a sharp V notch dipping into the sheet, then back up
      const notchX = Math.min(width, x + 6 + rand() * 6);
      points.push(`${x.toFixed(1)} ${(26 + rand() * 9).toFixed(1)}`, `${notchX.toFixed(1)} ${(8 + rand() * 8).toFixed(1)}`);
      x = notchX;
      y = 10 + rand() * 10;
      continue;
    }
    // otherwise drift: mostly small steps, sometimes a bigger jump
    y += (rand() - 0.5) * (roll > 0.8 ? 16 : 7);
    y = Math.min(24, Math.max(4, y));
    points.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  const line = `M${points.join(" L")}`;
  return { line, shape: `${line} L${width} ${height} L0 ${height} Z` };
}

const FIBRES = [fibrePath(7), fibrePath(42), fibrePath(1337)];
const JAGGED = [jaggedEdge(11), jaggedEdge(58), jaggedEdge(2024)];

/**
 * Torn-paper separator. Place it first inside a `relative` section: it hangs above the section's top
 * edge, filled with the section's own background (pass a `text-*` colour), so the section reads as
 * a sheet ripped and laid over the one before it.
 * - default: a fine, fibrous tear
 * - `jagged`: a coarse, angular rip with a light fibre line traced along it (`--tear-line`)
 */
export default function TornEdge({
  className,
  variant = 0,
  jagged = false,
}: {
  className?: string;
  variant?: 0 | 1 | 2;
  jagged?: boolean;
}) {
  if (jagged) {
    const { line, shape } = JAGGED[variant];
    return (
      <svg
        aria-hidden
        viewBox="0 0 1440 40"
        preserveAspectRatio="none"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-px z-[1] h-6 w-full -translate-y-full drop-shadow-[0_-3px_3px_rgb(0_0_0/0.3)] light:drop-shadow-[0_-2px_2px_rgb(80_56_40/0.1)] md:h-8",
          className
        )}
      >
        <path d={shape} fill="currentColor" />
        <path d={line} fill="none" stroke="var(--tear-line)" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 28"
      preserveAspectRatio="none"
      className={cn(
        "pointer-events-none absolute inset-x-0 top-px z-[1] h-4 w-full -translate-y-full drop-shadow-[0_-3px_3px_rgb(0_0_0/0.35)] light:drop-shadow-[0_-2px_2px_rgb(80_56_40/0.12)] md:h-6",
        className
      )}
    >
      <path d={FIBRES[variant]} fill="currentColor" />
    </svg>
  );
}
