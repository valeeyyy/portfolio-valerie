import HeroSection from "@/components/pages/home/HeroSection";
import { AboutSection, AwardsSection } from "@/components/pages/home/DedicationSection";
import ProjectsSection from "@/components/pages/home/ProjectsSection";
import Services from "@/components/common/Services";
import Marker from "@/components/ui/Marker";
import { TornEdge } from "@/components/ui/paper";
import { Reveal, SectionLabel } from "@/components/ui/reveal";

// Sections alternate between two paper sheets, each torn over the one before:
// About (surface) → Selected projects (deep) → Services (surface) → Awards (deep) → footer (surface)
export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />

      <section className="relative bg-surface px-6 pb-24 pt-20 md:pb-32 md:pt-28">
        <TornEdge tone="surface" variant={2} />
        <div className="mx-auto max-w-6xl">
          <Reveal className="mb-12">
            <SectionLabel>Services</SectionLabel>
            <h2 className="mt-4 text-5xl leading-[0.95] text-blush md:text-7xl">
              {/* two-tone: the lead-in in solid pink, the payoff word solid on the marker */}
              <span className="text-petal">How I can</span> <Marker delay={0.9}>help.</Marker>
            </h2>
          </Reveal>
          <Services variant="compact" />
        </div>
      </section>

      <AwardsSection />
    </>
  );
}
