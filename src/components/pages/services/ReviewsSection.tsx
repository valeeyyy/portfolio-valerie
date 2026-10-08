"use client";

import Image from "next/image";
import { Quote, Star } from "lucide-react";
import { reviews, type Review } from "@/types/service.md";
import LogoLoop, { type LogoItem } from "@/components/common/LogoLoop";
import { Reveal, ScrollRevealText, SectionLabel } from "@/components/ui/reveal";

function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="group relative flex min-h-[17rem] text-base w-[22rem] flex-col justify-between gap-6 rounded-3xl border border-white/10 bg-zinc-900/70 p-6 transition-colors hover:border-fuchsia-500/40 md:w-[26rem]">
      <div className="flex items-center justify-between">
        <div className="flex gap-0.5 text-fuchsia-400">
          {Array.from({ length: review.rating }).map((_, i) => (
            <Star key={i} className="size-4 fill-current" />
          ))}
        </div>
        <Quote className="size-6 text-white/10 transition-colors group-hover:text-fuchsia-400/40" />
      </div>
      <blockquote className="text-[15px] leading-relaxed text-zinc-300 whitespace-normal">&ldquo;{review.quote}&rdquo;</blockquote>
      <figcaption className="flex items-center gap-3">
        <Image src={review.avatar} alt={review.name} width={44} height={44} className="size-11 rounded-full object-cover ring-2 ring-fuchsia-500/30" />
        <div>
          <p className="font-semibold text-white">{review.name}</p>
          <p className="text-sm text-zinc-500">
            {review.role}, {review.company}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}

const half = Math.ceil(reviews.length / 2);
const toItems = (list: Review[]): LogoItem[] => list.map((r) => ({ title: r.name, node: <ReviewCard review={r} /> }));
const rowA = toItems(reviews.slice(0, half));
const rowB = toItems(reviews.slice(half));

export default function ReviewsSection() {
  const featured = reviews[1];

  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <SectionLabel>Kind words</SectionLabel>
        </Reveal>
        <ScrollRevealText
          className="mt-8 text-3xl font-semibold leading-[1.15] tracking-tight text-white md:text-5xl"
          highlight={["awards", "sells"]}
          text={`“${featured.quote}”`}
        />
        <Reveal className="mt-8 flex items-center gap-3" y={20}>
          <Image src={featured.avatar} alt={featured.name} width={48} height={48} className="size-12 rounded-full object-cover ring-2 ring-fuchsia-500/40" />
          <div>
            <p className="font-semibold text-white">{featured.name}</p>
            <p className="text-sm text-zinc-500">
              {featured.role}, {featured.company}
            </p>
          </div>
        </Reveal>
      </div>

      {/* React Bits LogoLoop repurposed as a dual-direction testimonial marquee */}
      <div className="mt-20 space-y-6">
        <LogoLoop logos={rowA} speed={35} gap={24} logoHeight={16} pauseOnHover fadeOut fadeOutColor="#09090b" ariaLabel="Client reviews" />
        <LogoLoop logos={rowB} speed={35} direction="right" gap={24} logoHeight={16} pauseOnHover fadeOut fadeOutColor="#09090b" ariaLabel="More client reviews" />
      </div>
    </section>
  );
}
