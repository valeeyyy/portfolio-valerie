"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useState } from "react";
import { projectCategories, projects, type ProjectCategory } from "@/types/projects.md";
import LiquidEther from "@/components/common/LiquidEther";
import Project from "@/components/common/Project";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const ETHER_COLORS = ["#a855f7", "#d946ef", "#6d28d9"];

type Filter = "All" | ProjectCategory;
const filters: Filter[] = ["All", ...projectCategories];

/**
 * Filterable project grid floating over a React Bits LiquidEther field.
 * Cards re-flow with shared-layout animation when the filter changes.
 */
export default function ProjectsSection() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section className="relative isolate overflow-hidden px-6 py-24 md:py-32">
      {/* liquid ether backdrop */}
      <div className="absolute inset-0 -z-10 opacity-70">
        <LiquidEther colors={ETHER_COLORS} mouseForce={16} cursorSize={90} resolution={0.35} autoDemo autoSpeed={0.35} autoIntensity={1.8} />
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgb(9_9_11/0.35),#09090b_85%)]" />

      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <h2 className="text-4xl font-bold tracking-[-0.03em] text-white md:text-6xl">
            Every project, <span className="text-gradient">in detail.</span>
          </h2>

          <LayoutGroup id="project-filters">
            <div className="glass flex flex-wrap gap-1 rounded-full p-1.5">
              {filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    filter === f ? "text-white" : "text-zinc-400 hover:text-white"
                  )}
                >
                  {filter === f && (
                    <motion.span
                      layoutId="filter-pill"
                      className="bg-accent-gradient absolute inset-0 -z-10 rounded-full"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  {f}
                </button>
              ))}
            </div>
          </LayoutGroup>
        </Reveal>

        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={cn(i % 3 === 0 && visible.length > 2 && "md:col-span-2")}
              >
                <Project project={p} index={i} size={i % 3 === 0 && visible.length > 2 ? "large" : "default"} className="h-full" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
