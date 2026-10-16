export type ServiceIcon = "code" | "design";

export interface Service {
  slug: string;
  title: string;
  /** Small label next to the icon, e.g. "Development" */
  eyebrow: string;
  icon: ServiceIcon;
  summary: string;
  description: string;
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
    summary: "Responsive, high-performance websites and web apps built with clean, structured code.",
    description:
      "I turn designs into fast, accessible and maintainable web products, from landing pages and personal sites to full-stack platforms with databases, authentication and admin dashboards.",
    deliverables: [
      "Responsive websites & landing pages",
      "Full-stack web applications",
      "Admin dashboards & content management",
      "Database design & API integration",
    ],
    tools: ["HTML5", "CSS3", "JavaScript", "Next.js", "React", "TypeScript", "Tailwind CSS", "PHP", "MySQL"],
  },
  {
    slug: "ui-ux-designer",
    title: "UI/UX Designer",
    eyebrow: "Design",
    icon: "design",
    summary: "User-centered interfaces that look beautiful and feel effortless to use.",
    description:
      "I design intuitive digital experiences grounded in real user needs, mapping flows, building wireframes and turning them into polished, interactive prototypes that are ready for development.",
    deliverables: [
      "User research & personas",
      "User flows & wireframes",
      "High-fidelity UI design",
      "Interactive prototypes & usability testing",
    ],
    tools: ["Figma", "User Research", "Prototyping", "Human-Centered Design"],
  },
];
