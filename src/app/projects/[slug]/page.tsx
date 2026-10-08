import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getNextProject, getPreviousProject, getProject, projects } from "@/types/projects.md";
import { Reveal } from "@/components/ui/reveal";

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
  const previous = getPreviousProject(slug);
  const next = getNextProject(slug);

  // Placeholder copy for "About This Project", assembled from the project's data
  const about = [project.summary, project.chapters.map((c) => c.body).join(" ")];

  return (
    <article className="relative overflow-hidden px-6 pb-24 pt-36 md:pb-32 md:pt-40">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] max-w-[150vw] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(192_38_211/0.3),transparent)] blur-2xl" />

      <div className="relative mx-auto max-w-6xl">
        {/* Back link + title */}
        <Reveal>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-sm font-medium text-mauve underline-offset-4 transition-colors hover:text-blush hover:underline"
          >
            <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
            Back to Projects
          </Link>
          <p className="mt-10 text-xs font-medium uppercase tracking-[0.25em] text-petal">
            {project.category} · {project.year}
          </p>
          <h1 className="mt-4 text-[15vw] leading-[0.88] tracking-[0.005em] text-blush md:text-[8rem]">{project.title}</h1>
        </Reveal>

        {/* Project image */}
        <Reveal delay={0.1} y={60} amount={0.15} className="mt-12 md:mt-16">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-900 md:aspect-[16/9]">
            <Image src={project.cover} alt={project.title} fill priority sizes="(min-width: 1152px) 72rem, 100vw" className="object-cover" />
          </div>
        </Reveal>

        {/* About this project */}
        <section className="mt-20 grid gap-8 border-t border-white/10 pt-14 md:mt-28 md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:pt-20">
          <Reveal>
            <h2 className="text-5xl leading-[0.95] tracking-[0.005em] text-blush md:text-6xl">
              About this <span className="text-gradient">project</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="space-y-6 text-lg leading-relaxed text-blush/80 md:text-xl">
            {about.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </Reveal>
        </section>

        {/* Previous / next */}
        <nav aria-label="More projects" className="mt-20 grid gap-4 border-t border-white/10 pt-10 md:mt-28 md:grid-cols-2">
          <Link
            href={`/projects/${previous.slug}`}
            className="group flex flex-col items-start rounded-3xl border border-white/10 bg-zinc-900 p-6 transition-colors duration-500 hover:border-pink-400/40 md:p-8"
          >
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-petal">
              <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
              Previous project
            </span>
            <span className="mt-3 font-display text-3xl uppercase text-blush md:text-4xl">{previous.title}</span>
          </Link>
          <Link
            href={`/projects/${next.slug}`}
            className="group flex flex-col items-end rounded-3xl border border-white/10 bg-zinc-900 p-6 text-right transition-colors duration-500 hover:border-pink-400/40 md:p-8"
          >
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-petal">
              Next project
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
            <span className="mt-3 font-display text-3xl uppercase text-blush md:text-4xl">{next.title}</span>
          </Link>
        </nav>
      </div>
    </article>
  );
}
