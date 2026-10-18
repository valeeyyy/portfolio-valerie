export type ServiceIcon = "code" | "design";

export interface Service {
  slug: string;
  title: string;
  /** Small label next to the icon, e.g. "Development" */
  eyebrow: string;
  icon: ServiceIcon;
  summary: string;
  /** "What I do" checklist (services page only) */
  deliverables: string[];
  /** Tool / skill chips at the bottom of the card */
  tools: string[];
}

export const services: Service[] = [
  {
    slug: "web-developer",
    title: "Web Developer",
    eyebrow: "Development",
    icon: "code",
    summary:
      "I translate visual designs into fast, accessible, and scalable web solutions. Focusing on clean frontend architecture and seamless interactive elements, I write structured code built for optimal performance across all devices.",
    deliverables: [
      "Responsive Web Development",
      "Custom Web Development",
      "Performance & Code Optimization",
    ],
    tools: ["HTML5", "CSS3", "JavaScript", "Next.js", "React", "TypeScript", "Tailwind CSS", "PHP", "MySQL"],
  },
  {
    slug: "ui-ux-designer",
    title: "UI/UX Designer",
    eyebrow: "Design",
    icon: "design",
    summary:
      "I craft human-first digital interfaces that turn complex interactions into effortless user journeys. Powered by user research and scalable design systems, I transform ideas into polished, developer-ready prototypes.",
    deliverables: [
      "User Research & Wireframing",
      "High-Fidelity UI Design",
      "Interactive Prototyping",
    ],
    tools: ["Figma", "User Research", "Prototyping", "Human-Centered Design"],
  },
];
