"use client";

import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import type { MouseEvent } from "react";
import { Check, Code, Palette, type LucideIcon } from "lucide-react";
import { services, type Service, type ServiceIcon } from "@/types/service.md";

const icons: Record<ServiceIcon, LucideIcon> = {
  code: Code,
  design: Palette,
};

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * The two services as side-by-side feature cards. They rise in on every scroll pass and light up
 * under the cursor; the "full" variant (services page) adds the description and "what I do" list.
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
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const spotlight = useMotionTemplate`radial-gradient(480px circle at ${mx}% ${my}%, rgb(236 72 153 / 0.16), transparent 65%)`;

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 100);
    my.set(((e.clientY - r.top) / r.height) * 100);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.25 }}
      transition={{ duration: 0.8, delay: index * 0.12, ease }}
      onMouseMove={onMove}
      className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(160deg,#241b25_0%,#1b1a1f_45%,#18181b_100%)] p-7 shadow-[0_24px_60px_-30px_rgb(0_0_0/0.9)] transition-[border-color,box-shadow] duration-500 hover:border-pink-400/50 hover:shadow-[0_30px_70px_-28px_rgb(236_72_153/0.45)] md:p-10"
    >
      {/* accent line along the top edge + cursor spotlight, both on hover */}
      <span aria-hidden className="bg-accent-gradient absolute inset-x-8 top-0 h-px origin-left scale-x-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
      <motion.div aria-hidden style={{ background: spotlight }} className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      {/* oversized ghost number in the corner */}
      <span
        aria-hidden
        className="font-display pointer-events-none absolute right-6 top-4 text-[7rem] leading-none text-white/[0.03] transition-colors duration-500 group-hover:text-pink-400/10 md:right-8 md:top-6 md:text-[8.5rem]"
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="relative flex items-center gap-4">
        <span className="bg-accent-gradient grid size-14 place-items-center rounded-2xl text-blush shadow-[0_0_30px_-6px_rgb(217_70_239/0.8)] transition-transform duration-500 group-hover:rotate-[-8deg]">
          <Icon className="size-6" />
        </span>
        <span className="text-xs font-medium uppercase tracking-[0.25em] text-petal">{service.eyebrow}</span>
      </div>

      <h3 className="relative mt-8 text-4xl uppercase leading-[0.95] tracking-[0.005em] text-blush md:text-5xl">{service.title}</h3>
      <p className="relative mt-4 text-lg leading-relaxed text-blush/80">{service.summary}</p>

      {detailed && (
        <>
          <p className="relative mt-4 leading-relaxed text-mauve">{service.description}</p>
          <ul className="relative mt-8 space-y-3 border-t border-white/10 pt-8">
            {service.deliverables.map((d) => (
              <li key={d} className="flex items-start gap-3 text-blush/85">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-pink-500/15 text-petal">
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
          <span key={t} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-sm text-mauve transition-colors duration-500 group-hover:border-pink-400/30">
            {t}
          </span>
        ))}
      </div>
    </motion.article>
  );
}
