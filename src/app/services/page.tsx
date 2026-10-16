import type { Metadata } from "next";
import ServicesHero from "@/components/pages/services/HeroSection";
import ServicesSection from "@/components/pages/services/ServicesSection";

export const metadata: Metadata = {
  description: "Web development and UI/UX design: responsive websites, web apps, user research, wireframes and interactive prototypes.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesSection />
    </>
  );
}
