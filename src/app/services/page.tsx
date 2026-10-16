import type { Metadata } from "next";
import ServicesHero from "@/components/pages/services/HeroSection";
import ServicesSection from "@/components/pages/services/ServicesSection";

export const metadata: Metadata = {
  description: "Web engineering, motion & interaction, product design, AI interfaces, performance audits and mobile apps.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesSection />
    </>
  );
}
