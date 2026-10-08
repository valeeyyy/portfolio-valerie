import type { Metadata } from "next";
import ProjectsSection from "@/components/pages/projects/ProjectsSection";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected case studies in web engineering, motion design, AI products and brand experiences.",
};

export default function ProjectsPage() {
  return <ProjectsSection />;
}
