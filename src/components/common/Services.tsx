"use client";

import { motion } from "motion/react";
import { Check, Code, Palette, type LucideIcon } from "lucide-react";
import { services, type Service, type ServiceIcon } from "@/types/service.md";

const icons: Record<ServiceIcon, LucideIcon> = {
  code: Code,
  design: Palette,
};

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * The two services as side-by-side paper cards. They rise in on every scroll pass and lift a little
 * on hover; the "full" variant (services page) adds the "what I do" list.
 */
export default function Services({ variant = "compact" }: { variant?: "compact" | "full" }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {services.map((service, i) => (
        <ServiceCard key={service.slug} service={service} index={i} detailed={variant === "full"} />
      ))}
    </div>
  );
}

function ServiceCard({ service, index, detailed }: { service: Service; index: number; detailed: boolean }) {
  const Icon = icons[service.icon];

  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.25 }}
      transition={{ duration: 0.8, delay: index * 0.12, ease }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-line bg-card p-7 shadow-[0_24px_60px_-30px_var(--shadow-strong)] transition-colors duration-500 hover:border-accent/50 md:p-10"
    >
      {/* solid accent line along the top edge, sweeping in on hover */}
      <span aria-hidden className="absolute inset-x-8 top-0 h-0.5 origin-left scale-x-0 rounded-full bg-accent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
      {/* oversized ghost number in the corner */}
      <span
        aria-hidden
        className="font-display pointer-events-none absolute right-6 top-4 text-[7rem] leading-none text-tint/[0.03] transition-colors duration-500 group-hover:text-accent/15 md:right-8 md:top-6 md:text-[8.5rem]"
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="relative flex items-center gap-4">
        <span className="grid size-14 place-items-center rounded-2xl bg-accent text-on-accent transition-transform duration-500 group-hover:rotate-[-8deg]">
          <Icon className="size-6" />
        </span>
        <span className="text-xs font-medium uppercase tracking-[0.15em] text-petal">{service.eyebrow}</span>
      </div>

      <h3 className="relative mt-8 text-4xl leading-[0.95] text-blush md:text-5xl">{service.title}</h3>
      <p className="relative mt-4 text-lg leading-relaxed text-mauve">{service.summary}</p>

      {detailed && (
        <>
          <ul className="relative mt-8 space-y-3 border-t border-tint/10 pt-8">
            {service.deliverables.map((d) => (
              <li key={d} className="flex items-start gap-3 text-blush/85">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent text-on-accent">
                  <Check className="size-3" />
                </span>
                {d}
              </li>
            ))}
          </ul>
        </>
      )}

      <div className="relative mt-auto flex flex-wrap gap-2 pt-8">
        {service.tools.map((t) => (
          <span key={t} className="rounded-full border border-tint/10 bg-tint/[0.03] px-3 py-1 text-sm text-mauve transition-colors duration-500 group-hover:border-accent/40">
            {t}
          </span>
        ))}
      </div>
    </motion.article>
  );
}
