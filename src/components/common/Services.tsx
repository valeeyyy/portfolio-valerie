"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Bot, Code, Gauge, Palette, Plus, Smartphone, WandSparkles, type LucideIcon } from "lucide-react";
import { services, type ServiceIcon } from "@/types/service.md";
import { cn } from "@/lib/utils";

const icons: Record<ServiceIcon, LucideIcon> = {
  code: Code,
  motion: WandSparkles,
  design: Palette,
  ai: Bot,
  performance: Gauge,
  mobile: Smartphone,
};

/**
 * Service list as an interactive index. Rows slide in on scroll (every pass),
 * light up on hover, and — in the "full" variant — expand into detail panels.
 */
export default function Services({ variant = "compact" }: { variant?: "compact" | "full" }) {
  const [open, setOpen] = useState<string | null>(variant === "full" ? services[0].slug : null);
  const list = variant === "compact" ? services.slice(0, 4) : services;

  return (
    <ul className="overflow-x-clip border-t border-white/10">
      {list.map((service, i) => {
        const Icon = icons[service.icon];
        const isOpen = open === service.slug;
        return (
          <motion.li
            key={service.slug}
            initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="group relative border-b border-white/10"
          >
            {/* hover sweep */}
            <span
              aria-hidden
              className="bg-accent-gradient pointer-events-none absolute inset-0 origin-left scale-x-0 opacity-[0.08] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
            />
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : service.slug)}
              aria-expanded={isOpen}
              className="relative flex w-full items-center gap-5 py-7 text-left md:gap-8 md:py-9"
            >
              <span className="w-8 text-sm tabular-nums text-zinc-600 transition-colors group-hover:text-fuchsia-400">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/[0.03] text-zinc-300 transition-all duration-500 group-hover:rotate-[-8deg] group-hover:border-fuchsia-500/50 group-hover:text-fuchsia-300">
                <Icon className="size-5" />
              </span>
              <span className="flex-1">
                <span className="block text-2xl font-semibold tracking-tight text-white transition-transform duration-500 group-hover:translate-x-2 md:text-4xl">
                  {service.title}
                </span>
                <span className="mt-1.5 block max-w-xl text-sm text-zinc-400 md:text-base">{service.summary}</span>
              </span>
              <span className="hidden text-right text-sm text-zinc-500 md:block">
                from <span className="text-white">{service.startingAt}</span>
              </span>
              <span
                className={cn(
                  "grid size-10 shrink-0 place-items-center rounded-full border border-white/15 text-white transition-all duration-500",
                  isOpen ? "bg-accent-gradient rotate-45 border-transparent" : "group-hover:border-fuchsia-400"
                )}
              >
                <Plus className="size-4" />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="relative overflow-hidden"
                >
                  <div className="grid gap-8 pb-10 pl-[3.25rem] md:grid-cols-[1.4fr_1fr] md:pl-[8.5rem]">
                    <p className="max-w-xl text-base leading-relaxed text-zinc-300 md:text-lg">{service.description}</p>
                    <div className="space-y-5">
                      <ul className="space-y-2.5">
                        {service.deliverables.map((d) => (
                          <li key={d} className="flex items-center gap-3 text-sm text-zinc-300">
                            <span className="bg-accent-gradient size-1.5 rounded-full" />
                            {d}
                          </li>
                        ))}
                      </ul>
                      <div className="flex gap-6 text-sm">
                        <div>
                          <p className="text-zinc-500">Timeline</p>
                          <p className="font-medium text-white">{service.timeline}</p>
                        </div>
                        <div>
                          <p className="text-zinc-500">Starting at</p>
                          <p className="font-medium text-white">{service.startingAt}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.li>
        );
      })}
    </ul>
  );
}
