import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getNextProject, getProject, projects } from "@/types/projects.md";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { ScrollTiltedGrid } from "@/components/ui/scroll-tilted-grid";
import StackingCards from "@/components/common/StackingCards";
import { Reveal, ScrollRevealText, SectionLabel } from "@/components/ui/reveal";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.tagline,
    openGraph: { images: [project.cover] },
  };
}

export default async function ProjectDetailPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = getNextProject(slug);

  const meta = [
    { label: "Client", value: project.client },
    { label: "Role", value: project.role },
    { label: "Duration", value: project.duration },
    { label: "Year", value: project.year },
  ];

  return (
    <article>
      {/* Header */}
      <header className="relative overflow-hidden px-6 pb-6 pt-36">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] max-w-[150vw] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(192_38_211/0.3),transparent)] blur-2xl" />
        <div className="relative mx-auto max-w-6xl">
          <Link href="/projects" className="group inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white">
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" /> All projects
          </Link>

          <Reveal className="mt-10">
            <SectionLabel>
              {project.category} · {project.year}
            </SectionLabel>
            <h1 className="mt-6 text-[15vw] font-black leading-[0.85] tracking-[-0.05em] text-white md:text-[9rem]">{project.title}</h1>
            <p className="mt-6 max-w-3xl text-xl text-zinc-300 md:text-2xl">{project.tagline}</p>
          </Reveal>

          <Reveal delay={0.1} className="mt-12 grid grid-cols-2 gap-6 border-y border-white/10 py-8 md:grid-cols-[repeat(4,1fr)_auto]">
            {meta.map((m) => (
              <div key={m.label}>
                <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">{m.label}</p>
                <p className="mt-1.5 font-medium text-white">{m.value}</p>
              </div>
            ))}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-accent-gradient col-span-2 inline-flex items-center justify-center gap-2 self-center rounded-full px-5 py-3 text-sm font-semibold text-white shadow-[0_0_30px_-6px_rgb(217_70_239/0.8)] transition-transform hover:scale-105 md:col-span-1"
              >
                Visit live site <ArrowUpRight className="size-4" />
              </a>
            )}
          </Reveal>
        </div>
      </header>

      {/* 3D container reveal of the cover */}
      <ContainerScroll url={`${project.slug}.com`} className="px-4">
        <Image src={project.cover} alt={project.title} fill priority sizes="(min-width: 1024px) 70vw, 100vw" className="object-cover" />
      </ContainerScroll>

      {/* Overview + metrics */}
      <section className="px-6 py-24 md:py-32">
        <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-[1.3fr_1fr]">
          <div>
            <SectionLabel>Overview</SectionLabel>
            <ScrollRevealText className="mt-8 text-2xl font-medium leading-snug tracking-tight text-white md:text-4xl" text={project.summary} />
            <div className="mt-10 flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span key={s} className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-sm text-zinc-300">
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            {project.metrics.map((m, i) => (
              <Reveal key={m.label} delay={i * 0.1} y={30}>
                <div className="rounded-3xl border border-white/10 bg-zinc-900/60 p-6">
                  <p className="text-gradient text-5xl font-bold tracking-tight md:text-6xl">{m.value}</p>
                  <p className="mt-2 text-zinc-400">{m.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Story chapters as stacking cards */}
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <h2 className="text-4xl font-bold tracking-[-0.03em] text-white md:text-6xl">
            The <span className="text-gradient">story</span>
          </h2>
        </Reveal>
      </div>
      <StackingCards items={project.chapters} />

      {/* Gallery as a tilted scroll grid */}
      <section className="pt-10">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <h2 className="text-4xl font-bold tracking-[-0.03em] text-white md:text-6xl">Gallery</h2>
          </Reveal>
        </div>
        <ScrollTiltedGrid
          columns={3}
          items={[...project.gallery, ...project.chapters.map((c) => c.image)].map((src) => ({ src }))}
        />
      </section>

      {/* Next project */}
      <section className="px-6 pb-10 pt-16">
        <Link href={`/projects/${next.slug}`} className="group relative mx-auto block max-w-6xl overflow-hidden rounded-[2rem] border border-white/10">
          <div className="relative aspect-[21/9] min-h-64">
            <Image src={next.cover} alt={next.title} fill sizes="100vw" className="object-cover opacity-50 transition-all duration-[1.2s] group-hover:scale-105 group-hover:opacity-70" />
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/60 to-fuchsia-900/30" />
            <div className="absolute inset-0 flex flex-col justify-center p-8 md:p-14">
              <p className="text-sm uppercase tracking-[0.3em] text-fuchsia-300">Next project</p>
              <h2 className="mt-3 text-5xl font-black tracking-[-0.04em] text-white md:text-8xl">{next.title}</h2>
              <p className="mt-3 max-w-lg text-zinc-300">{next.tagline}</p>
            </div>
            <span className="bg-accent-gradient absolute bottom-8 right-8 grid size-14 place-items-center rounded-full text-white transition-transform duration-500 group-hover:rotate-45 md:size-20">
              <ArrowUpRight className="size-6 md:size-8" />
            </span>
          </div>
        </Link>
      </section>
    </article>
  );
}
