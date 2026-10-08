import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import HeroSection from "@/components/pages/home/HeroSection";
import { AboutSection, AwardsSection } from "@/components/pages/home/DedicationSection";
import ProjectsSection from "@/components/pages/home/ProjectsSection";
import Services from "@/components/common/Services";
import { Reveal, SectionLabel } from "@/components/ui/reveal";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />

      <section className="relative px-6 pb-12 pt-16 md:pb-16 md:pt-20">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <SectionLabel>Services</SectionLabel>
              <h2 className="mt-6 text-5xl font-bold leading-[0.95] tracking-[0.005em] text-blush md:text-7xl">
                How I can <span className="text-gradient">help.</span>
              </h2>
            </div>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 self-start text-lg font-medium text-blush/80 transition-colors hover:text-blush md:self-auto"
            >
              All services &amp; process
              <ArrowUpRight className="size-5 transition-transform group-hover:rotate-45" />
            </Link>
          </Reveal>
          <Services variant="compact" />
        </div>
      </section>

      <AwardsSection />
    </>
  );
}
