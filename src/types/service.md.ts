export type ServiceIcon = "code" | "motion" | "design" | "ai" | "performance" | "mobile";

export interface Service {
  slug: string;
  title: string;
  icon: ServiceIcon;
  summary: string;
  description: string;
  deliverables: string[];
  timeline: string;
  startingAt: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  body: string;
}

export interface Review {
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
  rating: number;
}

export const services: Service[] = [
  {
    slug: "web-engineering",
    title: "Web Engineering",
    icon: "code",
    summary: "Fast, accessible, production-grade web apps built on Next.js and TypeScript.",
    description:
      "From greenfield builds to rescuing legacy front-ends, I architect applications that are a pleasure to use and to maintain. Type-safe, tested, and tuned for Core Web Vitals.",
    deliverables: ["Next.js / React architecture", "Design-system integration", "CI, testing & observability", "Headless CMS setup"],
    timeline: "6–12 weeks",
    startingAt: "$12k",
  },
  {
    slug: "motion-interaction",
    title: "Motion & Interaction",
    icon: "motion",
    summary: "Scroll choreography, micro-interactions and WebGL that make products feel alive.",
    description:
      "Motion is a language. I design and engineer animation systems that guide attention, explain state, and delight — while staying buttery-smooth and respecting reduced-motion preferences.",
    deliverables: ["Scroll-driven storytelling", "WebGL & shader effects", "Micro-interaction libraries", "Motion guidelines"],
    timeline: "3–6 weeks",
    startingAt: "$8k",
  },
  {
    slug: "product-design",
    title: "Product Design",
    icon: "design",
    summary: "Interface and UX design that bridges strategy, aesthetics and engineering reality.",
    description:
      "I prototype in code as early as possible, so ideas are tested with real interactions rather than static mock-ups. You get designs that ship exactly as intended.",
    deliverables: ["UX flows & wireframes", "High-fidelity UI in Figma", "Interactive code prototypes", "Usability testing"],
    timeline: "4–8 weeks",
    startingAt: "$9k",
  },
  {
    slug: "ai-interfaces",
    title: "AI Interfaces",
    icon: "ai",
    summary: "Human-centred interfaces for LLM-powered products — streaming, trustworthy, useful.",
    description:
      "Great AI products are mostly great UX. I build streaming UIs, citation patterns, and agent workflows that keep users in control and make model output trustworthy.",
    deliverables: ["Streaming chat & editor UIs", "Tool-use & agent flows", "Evaluation dashboards", "Prompt & guardrail UX"],
    timeline: "4–10 weeks",
    startingAt: "$10k",
  },
  {
    slug: "performance-audits",
    title: "Performance Audits",
    icon: "performance",
    summary: "Deep-dive audits that turn slow sites into green Lighthouse scores and real revenue.",
    description:
      "I profile bundles, rendering and network waterfalls, then deliver a prioritised roadmap — or implement the fixes myself. Typical engagements cut LCP by 40–70%.",
    deliverables: ["Core Web Vitals audit", "Bundle & render profiling", "Prioritised fix roadmap", "Hands-on remediation"],
    timeline: "1–3 weeks",
    startingAt: "$4k",
  },
  {
    slug: "mobile-apps",
    title: "Mobile Apps",
    icon: "mobile",
    summary: "Cross-platform React Native apps with native-feeling gestures and animation.",
    description:
      "One codebase, two platforms, zero compromise on feel. I build Expo-based apps with Reanimated-powered gestures, offline-first data, and smooth store releases.",
    deliverables: ["React Native / Expo builds", "Gesture & animation systems", "Offline-first data sync", "App Store launch support"],
    timeline: "8–14 weeks",
    startingAt: "$15k",
  },
];

export const processSteps: ProcessStep[] = [
  { step: "01", title: "Discover", body: "A focused workshop to align on goals, users, constraints and what success looks like." },
  { step: "02", title: "Prototype", body: "Interactive prototypes in code within the first two weeks, so we test ideas, not assumptions." },
  { step: "03", title: "Build", body: "Weekly demos, a shared board, and production-ready increments you can ship at any point." },
  { step: "04", title: "Launch & Evolve", body: "Performance budgets, analytics and a hand-over that leaves your team confident and in control." },
];

const avatar = (seed: string) => `https://picsum.photos/seed/${seed}/160/160`;

export const reviews: Review[] = [
  {
    name: "Amelia Hart",
    role: "VP Product",
    company: "Aurora Labs",
    quote: "Valerie rebuilt our analytics front-end and it's the first time our customers have called a dashboard 'beautiful'. Rare blend of taste and rigour.",
    avatar: avatar("amelia"),
    rating: 5,
  },
  {
    name: "Julien Moreau",
    role: "Creative Director",
    company: "Maison Noir",
    quote: "She understood our brand better than agencies we'd worked with for years. The site won awards and, more importantly, it sells.",
    avatar: avatar("julien"),
    rating: 5,
  },
  {
    name: "Priya Raman",
    role: "Co-founder & CEO",
    company: "Lumen Inc.",
    quote: "Our investors' first comment after the demo was about how the editor felt. That feeling was Valerie's work.",
    avatar: avatar("priya"),
    rating: 5,
  },
  {
    name: "Marcus Webb",
    role: "Head of Engineering",
    company: "Verde Financial",
    quote: "The design system she delivered is still the backbone of our product two years later. Documentation our engineers actually read.",
    avatar: avatar("marcus"),
    rating: 5,
  },
  {
    name: "Sofia Lindqvist",
    role: "Product Lead",
    company: "Pulse Health",
    quote: "Every animation in our app has a purpose. Our App Store reviews regularly mention how smooth it feels.",
    avatar: avatar("sofia"),
    rating: 5,
  },
  {
    name: "Kenji Watanabe",
    role: "Founder",
    company: "Orbit Aerospace",
    quote: "We asked for a website and got a universe. Partnership requests tripled — I still get emails about the planets.",
    avatar: avatar("kenji"),
    rating: 5,
  },
];
