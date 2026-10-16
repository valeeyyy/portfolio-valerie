import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getNextProject, getPreviousProject, getProject, projects } from "@/types/projects.md";
import { Reveal } from "@/components/ui/reveal";
import { Magnetic } from "@/components/layout/LetsTalk";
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

  // "About This Project" copy; projects without their own fall back to their one-line summary
  const about = project.about ?? [project.summary];

  // Detail shots after the hero image (projects without `images`): a compact bento, wide + narrow
  // then flipped, sharing one gap with the hero image. Single column on phones.
  const bentoSpans = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"];
  const details = project.gallery.map((src, i) => ({ src, className: bentoSpans[i % bentoSpans.length] }));

  // Projects with sized `images` show them uncropped instead: rows of two sharing one height
  // (each grows by its aspect ratio), a leftover image spans the full width. Stacked on phones.
  const imageRows = [];
  for (let i = 0; i < (project.images?.length ?? 0); i += 2) imageRows.push(project.images!.slice(i, i + 2));

  return (
    <article className="relative overflow-hidden px-6 pb-24 pt-36 md:pb-32 md:pt-40">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] max-w-[150vw] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(192_38_211/0.3),transparent)] blur-2xl" />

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
        <DetailTitle title={project.title} className="mt-10 text-[15vw] leading-[0.88] tracking-[0.005em] text-blush md:text-[8rem]" />

        {project.links && (
          <Reveal delay={0.4} className="mt-8 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <Magnetic key={link.href} strength={0.3}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[linear-gradient(110deg,#d946ef,#ec4899,#be185d,#d946ef)] bg-[length:250%_auto] px-6 py-3.5 font-semibold text-blush shadow-[0_0_40px_-8px_rgb(217_70_239/0.7)] transition-[background-position,box-shadow] duration-700 hover:bg-right hover:shadow-[0_0_60px_-6px_rgb(217_70_239/0.9)]"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                  <span className="relative">{link.label}</span>
                  <ArrowUpRight className="relative size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Magnetic>
            ))}
          </Reveal>
        )}

        {project.images ? (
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
        ) : (
          <>
            {/* Project image */}
            <div className="mt-12 md:mt-16">
              <RevealImage
                src={project.cover}
                alt={project.title}
                priority
                delay={0.3}
                sizes="(min-width: 1152px) 72rem, 100vw"
                className="aspect-[16/10] md:aspect-[16/9]"
              />
            </div>

            {/* Detail shots */}
            <div className="mt-4 grid gap-4 md:mt-6 md:grid-cols-12 md:gap-6">
              {details.map((d, i) => (
                <RevealImage
                  key={d.src}
                  src={d.src}
                  alt={`${project.title} — detail ${i + 1}`}
                  delay={(i % 2) * 0.12}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className={`aspect-[4/3] md:aspect-auto md:h-[clamp(16rem,30vw,24rem)] ${d.className}`}
                />
              ))}
            </div>
          </>
        )}

        {/* About this project */}
        <section className="mt-20 grid gap-8 border-t border-white/10 pt-14 md:mt-28 md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:pt-20">
          <Reveal>
            <h2 className="text-5xl leading-[0.95] tracking-[0.005em] text-blush md:text-6xl">
              About this <span className="text-gradient">project</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="space-y-6 text-justify text-lg leading-relaxed text-blush/80 md:text-xl">
            {about.map((paragraph, i) => (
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
        <nav aria-label="More projects" className="mt-20 grid gap-4 border-t border-white/10 pt-10 md:mt-28 md:grid-cols-2">
          <Link
            href={`/projects/${previous.slug}`}
            className="group flex flex-col items-start"
          >
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-petal">
              <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
              Previous project
            </span>
            <span className="mt-3 font-display text-3xl uppercase text-blush underline-offset-[6px] transition-colors group-hover:text-petal group-hover:underline md:text-4xl">{previous.title}</span>
          </Link>
          <Link
            href={`/projects/${next.slug}`}
            className="group flex flex-col items-end text-right"
          >
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-petal">
              Next project
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
            <span className="mt-3 font-display text-3xl uppercase text-blush underline-offset-[6px] transition-colors group-hover:text-petal group-hover:underline md:text-4xl">{next.title}</span>
          </Link>
        </nav>
      </div>
    </article>
  );
}
