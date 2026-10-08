"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { projects } from "@/types/projects.md";
import { ScrollTiltedGrid } from "@/components/ui/scroll-tilted-grid";
import { SectionLabel } from "@/components/ui/reveal";

// Covers + gallery shots, interleaved so each column mixes projects
const gridItems = projects.flatMap((p, i) => [
  { src: p.cover, title: p.title, href: `/projects/${p.slug}` },
  { src: p.gallery[i % p.gallery.length], href: `/projects/${p.slug}` },
]);

export default function ProjectsHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const letterSpacing = useTransform(scrollYProgress, [0, 1], ["-0.05em", "0.04em"]);

  return (
    <section ref={ref} className="relative overflow-hidden pt-36">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[1000px] max-w-[160vw] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(192_38_211/0.28),transparent)] blur-2xl" />

      <motion.div style={{ y: titleY, opacity: titleOpacity }} className="relative z-10 mx-auto max-w-6xl px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <SectionLabel>Portfolio · {projects.length} case studies</SectionLabel>
        </motion.div>
        <motion.h1
          style={{ letterSpacing }}
          initial={{ opacity: 0, scale: 0.92, filter: "blur(20px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 text-[17vw] font-black leading-[0.85] text-white md:text-[11rem]"
        >
          Selected <span className="text-gradient animate-gradient">work</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mx-auto mt-8 max-w-2xl text-lg text-zinc-400 md:text-xl"
        >
          Products, platforms and brand experiences built between 2023 and today — from WebGL storefronts to AI-native editors.
        </motion.p>
      </motion.div>

      <ScrollTiltedGrid items={gridItems} columns={4} className="-mt-4" />
    </section>
  );
}
