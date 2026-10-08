import type { Metadata } from "next";
import ProjectsHero from "@/components/pages/projects/HeroSection";
import ProjectsSection from "@/components/pages/projects/ProjectsSection";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected case studies in web engineering, motion design, AI products and brand experiences.",
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectsHero />
      <ProjectsSection />
    </>
  );
}
