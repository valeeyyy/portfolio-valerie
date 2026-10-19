import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getNextProject, getPreviousProject, getProject, projects } from "@/types/projects.md";
import { Reveal } from "@/components/ui/reveal";
import { connectButtonClass, outlineTextClass } from "@/lib/styles";
import { cn } from "@/lib/utils";
import Marker from "@/components/ui/Marker";
import { DetailTitle, RevealImage, ScrollTopOnArrival } from "@/components/pages/projects/ProjectDetail";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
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

  // Images are shown uncropped: rows of two sharing one height (each grows by its aspect ratio),
  // a leftover image spans the full width. Stacked on phones.
  const imageRows = [];
  for (let i = 0; i < project.images.length; i += 2) imageRows.push(project.images.slice(i, i + 2));

  return (
    <article className="relative overflow-hidden px-6 pb-24 pt-36 md:pb-32 md:pt-40">
      <ScrollTopOnArrival />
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
        </Reveal>
        <DetailTitle title={project.title} className="mt-10 text-[15vw] leading-[0.95] text-blush md:text-[7.5rem]" />

        {project.links && (
          <Reveal delay={0.4} className="mt-8 flex flex-wrap gap-3">
            {/* exactly the "Let's Connect" button: same solid fill, ledge, size and hover lift */}
            {project.links.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={cn(connectButtonClass, "px-6 py-3.5 text-base")}>
                {link.label}
                <ArrowUpRight className="size-5" />
              </a>
            ))}
          </Reveal>
        )}

        <div className="mt-12 flex flex-col gap-4 md:mt-16 md:gap-6">
          {imageRows.map((row, r) => (
            <div key={r} className="flex flex-col gap-4 md:flex-row md:gap-6">
              {row.map((image, i) => (
                // the ratio lives on a plain div: Motion mangles a "w / h" aspectRatio string on its own elements
                <div
                  key={image.src}
                  style={{ aspectRatio: `${image.width} / ${image.height}`, "--ar": image.width / image.height } as CSSProperties}
                  className="relative w-full md:[flex:var(--ar)_1_0%]"
                >
                  <RevealImage
                    src={image.src}
                    alt={`${project.title} — image ${r * 2 + i + 1}`}
                    priority={r === 0}
                    delay={r === 0 ? 0.3 + i * 0.12 : i * 0.12}
                    sizes={row.length > 1 ? "(min-width: 768px) 60vw, 100vw" : "(min-width: 1152px) 72rem, 100vw"}
                    className="absolute inset-0"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* About this project */}
        <section className="mt-20 grid gap-8 border-t border-tint/10 pt-14 md:mt-28 md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:pt-20">
          <Reveal>
            <h2 className="text-5xl leading-[0.95] text-blush md:text-6xl">
              {/* hollow pink, solid pink, then solid on the marker stroke */}
              <span className={outlineTextClass}>About</span> <span className="text-petal">this</span> <Marker delay={0.9}>project</Marker>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="space-y-6 text-justify text-lg leading-relaxed text-blush/80 hyphens-auto md:text-xl">
            {project.about.map((paragraph, i) => (
              <p key={i}>
                {/* odd segments of a `**` split are the bold phrases */}
                {paragraph.split("**").map((part, j) =>
                  j % 2 ? (
                    <strong key={j} className="font-semibold text-blush">
                      {part}
                    </strong>
                  ) : (
                    part
                  ),
                )}
              </p>
            ))}
          </Reveal>
        </section>

        {/* Previous / next */}
        <nav aria-label="More projects" className="mt-20 grid gap-4 border-t border-tint/10 pt-10 md:mt-28 md:grid-cols-2">
          <Link
            href={`/projects/${previous.slug}`}
            className="group flex flex-col items-start"
          >
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-petal">
              <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
              Previous project
            </span>
            <span className="mt-2 font-display text-3xl text-blush underline-offset-[6px] transition-colors group-hover:text-petal group-hover:underline md:text-4xl">{previous.title}</span>
          </Link>
          <Link
            href={`/projects/${next.slug}`}
            className="group flex flex-col items-end text-right"
          >
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-petal">
              Next project
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
            <span className="mt-2 font-display text-3xl text-blush underline-offset-[6px] transition-colors group-hover:text-petal group-hover:underline md:text-4xl">{next.title}</span>
          </Link>
        </nav>
      </div>
    </article>
  );
}
