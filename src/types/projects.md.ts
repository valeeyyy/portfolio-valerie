export type ProjectCategory = "Web App" | "E-commerce" | "Brand Site" | "Mobile" | "AI Product";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectChapter {
  eyebrow: string;
  title: string;
  body: string;
  image: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  category: ProjectCategory;
  year: string;
  client: string;
  role: string;
  duration: string;
  stack: string[];
  cover: string;
  gallery: string[];
  metrics: ProjectMetric[];
  chapters: ProjectChapter[];
  liveUrl?: string;
  featured?: boolean;
}

export interface Award {
  title: string;
  issuer: string;
  year: string;
  detail: string;
  kind: "Award" | "Certification" | "Speaking";
}

const img = (seed: string, w = 1600, h = 1000) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const projects: Project[] = [
  {
    slug: "aurora-analytics",
    title: "Aurora Analytics",
    tagline: "Real-time product analytics that feels like a cockpit, not a spreadsheet.",
    summary:
      "A ground-up redesign of a B2B analytics suite serving 40k daily users. I led the front-end architecture, built a streaming chart engine on WebGL, and cut time-to-insight by more than half.",
    category: "Web App",
    year: "2026",
    client: "Aurora Labs",
    role: "Lead Front-end Engineer",
    duration: "7 months",
    stack: ["Next.js", "TypeScript", "WebGL", "tRPC", "Tailwind CSS"],
    cover: img("aurora-dash"),
    gallery: [img("aurora-1", 1200, 900), img("aurora-2", 1200, 900), img("aurora-3", 1200, 900)],
    metrics: [
      { label: "Faster time-to-insight", value: "58%" },
      { label: "Lighthouse performance", value: "99" },
      { label: "Daily active users", value: "40k" },
    ],
    chapters: [
      {
        eyebrow: "01 — The challenge",
        title: "Dashboards nobody trusted",
        body: "Charts lagged minutes behind reality and the UI froze above 10k data points. Teams were exporting CSVs to do their real analysis elsewhere.",
        image: img("aurora-c1", 1200, 800),
      },
      {
        eyebrow: "02 — The approach",
        title: "A streaming render pipeline",
        body: "I replaced SVG charts with a GPU-backed renderer fed by a WebSocket diff stream, and moved aggregation into a Web Worker so the main thread stays at 60fps.",
        image: img("aurora-c2", 1200, 800),
      },
      {
        eyebrow: "03 — The outcome",
        title: "From reporting to piloting",
        body: "Live views now handle 2M points without dropping a frame. Support tickets about 'stale data' went to zero within a month of launch.",
        image: img("aurora-c3", 1200, 800),
      },
    ],
    liveUrl: "https://example.com",
    featured: true,
  },
  {
    slug: "maison-noir",
    title: "Maison Noir",
    tagline: "A headless luxury storefront with editorial storytelling at its core.",
    summary:
      "An immersive commerce experience for a Parisian fragrance house. Scroll-driven product stories, a custom 3D bottle configurator, and a checkout that converts.",
    category: "E-commerce",
    year: "2026",
    client: "Maison Noir Paris",
    role: "Front-end Engineer & Motion Designer",
    duration: "5 months",
    stack: ["Next.js", "Shopify Hydrogen", "Three.js", "Motion", "Sanity"],
    cover: img("maison-noir"),
    gallery: [img("maison-1", 1200, 900), img("maison-2", 1200, 900), img("maison-3", 1200, 900)],
    metrics: [
      { label: "Conversion uplift", value: "+34%" },
      { label: "Avg. session length", value: "4m 12s" },
      { label: "Awwwards SOTD", value: "1×" },
    ],
    chapters: [
      {
        eyebrow: "01 — The challenge",
        title: "Luxury that loads slowly isn't luxury",
        body: "The previous site leaned on autoplay video and weighed 18MB on first load. Mobile bounce rate sat at 71%.",
        image: img("maison-c1", 1200, 800),
      },
      {
        eyebrow: "02 — The approach",
        title: "Story first, pixels second",
        body: "Each fragrance became a scroll-told chapter with progressively loaded imagery. The 3D configurator streams compressed glTF only when it enters the viewport.",
        image: img("maison-c2", 1200, 800),
      },
      {
        eyebrow: "03 — The outcome",
        title: "An award-winning storefront",
        body: "First load dropped to 410KB, conversion rose by a third, and the site picked up Site of the Day on Awwwards.",
        image: img("maison-c3", 1200, 800),
      },
    ],
    liveUrl: "https://example.com",
    featured: true,
  },
  {
    slug: "lumen-ai",
    title: "Lumen AI",
    tagline: "A writing companion that thinks alongside you, not instead of you.",
    summary:
      "An AI-native document editor with streaming suggestions, inline citations, and a collaborative canvas. I designed the interaction model and built the editor core.",
    category: "AI Product",
    year: "2025",
    client: "Lumen Inc.",
    role: "Design Engineer",
    duration: "9 months",
    stack: ["React", "TypeScript", "ProseMirror", "Yjs", "Edge Functions"],
    cover: img("lumen-ai"),
    gallery: [img("lumen-1", 1200, 900), img("lumen-2", 1200, 900), img("lumen-3", 1200, 900)],
    metrics: [
      { label: "Weekly retention", value: "62%" },
      { label: "Suggestion latency", value: "180ms" },
      { label: "Seed raised after demo", value: "$6M" },
    ],
    chapters: [
      {
        eyebrow: "01 — The challenge",
        title: "AI that interrupts",
        body: "Early prototypes dumped walls of generated text into the document. Writers felt replaced rather than helped.",
        image: img("lumen-c1", 1200, 800),
      },
      {
        eyebrow: "02 — The approach",
        title: "Ghost text and gentle margins",
        body: "Suggestions stream into the margin as ghost text and only merge on intent. Every generated sentence links back to its source.",
        image: img("lumen-c2", 1200, 800),
      },
      {
        eyebrow: "03 — The outcome",
        title: "A tool writers keep open",
        body: "Weekly retention climbed to 62% and the product demo helped close a $6M seed round.",
        image: img("lumen-c3", 1200, 800),
      },
    ],
    featured: true,
  },
  {
    slug: "pulse-fitness",
    title: "Pulse Fitness",
    tagline: "A training app that adapts to how your body actually feels today.",
    summary:
      "A cross-platform fitness app with adaptive programming, haptic-rich workouts, and wearable sync. I owned the React Native UI layer and animation system.",
    category: "Mobile",
    year: "2025",
    client: "Pulse Health",
    role: "Senior Mobile Engineer",
    duration: "6 months",
    stack: ["React Native", "Expo", "Reanimated", "GraphQL", "HealthKit"],
    cover: img("pulse-fit"),
    gallery: [img("pulse-1", 1200, 900), img("pulse-2", 1200, 900), img("pulse-3", 1200, 900)],
    metrics: [
      { label: "App Store rating", value: "4.9" },
      { label: "Workouts completed", value: "1.2M" },
      { label: "Crash-free sessions", value: "99.8%" },
    ],
    chapters: [
      {
        eyebrow: "01 — The challenge",
        title: "One plan never fits all",
        body: "Static programs led to burnout and churn after week three. Users wanted a coach, not a calendar.",
        image: img("pulse-c1", 1200, 800),
      },
      {
        eyebrow: "02 — The approach",
        title: "Readiness-driven sessions",
        body: "Morning check-ins and wearable data feed an adaptive plan. Workouts reshape themselves with fluid, interruptible animations.",
        image: img("pulse-c2", 1200, 800),
      },
      {
        eyebrow: "03 — The outcome",
        title: "Habits that stick",
        body: "Week-eight retention doubled and the app was featured by Apple in 'Apps We Love'.",
        image: img("pulse-c3", 1200, 800),
      },
    ],
  },
  {
    slug: "orbit-studio",
    title: "Orbit Studio",
    tagline: "A brand site for a space-tech studio that literally orbits your cursor.",
    summary:
      "An experimental marketing site with a real-time WebGL solar system, scroll-choreographed typography, and a custom CMS for mission logs.",
    category: "Brand Site",
    year: "2024",
    client: "Orbit Aerospace",
    role: "Creative Developer",
    duration: "3 months",
    stack: ["Next.js", "React Three Fiber", "GLSL", "Motion", "Contentful"],
    cover: img("orbit-space"),
    gallery: [img("orbit-1", 1200, 900), img("orbit-2", 1200, 900), img("orbit-3", 1200, 900)],
    metrics: [
      { label: "Inbound leads", value: "3.1×" },
      { label: "FWA of the Day", value: "1×" },
      { label: "Avg. FPS on mobile", value: "58" },
    ],
    chapters: [
      {
        eyebrow: "01 — The challenge",
        title: "Make engineering feel cinematic",
        body: "Orbit's work is technically brilliant but hard to picture. Their old site was a PDF in disguise.",
        image: img("orbit-c1", 1200, 800),
      },
      {
        eyebrow: "02 — The approach",
        title: "A playable universe",
        body: "Visitors steer a lightweight WebGL system with their cursor. Each planet opens a mission log authored in the CMS.",
        image: img("orbit-c2", 1200, 800),
      },
      {
        eyebrow: "03 — The outcome",
        title: "Leads from orbit",
        body: "Inbound partnership requests tripled in the first quarter after launch.",
        image: img("orbit-c3", 1200, 800),
      },
    ],
    liveUrl: "https://example.com",
  },
  {
    slug: "verde-bank",
    title: "Verde Bank",
    tagline: "Banking for climate-conscious savers, with every transaction's footprint.",
    summary:
      "A design system and web banking platform for a green neobank. Accessible to WCAG 2.2 AA, themeable, and shipped across three product teams.",
    category: "Web App",
    year: "2024",
    client: "Verde Financial",
    role: "Design Systems Engineer",
    duration: "8 months",
    stack: ["React", "TypeScript", "Storybook", "Radix UI", "Vanilla Extract"],
    cover: img("verde-bank"),
    gallery: [img("verde-1", 1200, 900), img("verde-2", 1200, 900), img("verde-3", 1200, 900)],
    metrics: [
      { label: "Components shipped", value: "86" },
      { label: "Accessibility score", value: "100" },
      { label: "Faster feature delivery", value: "2.4×" },
    ],
    chapters: [
      {
        eyebrow: "01 — The challenge",
        title: "Three teams, three UIs",
        body: "Each squad had forked its own button. Inconsistency was eroding trust in a product that handles people's money.",
        image: img("verde-c1", 1200, 800),
      },
      {
        eyebrow: "02 — The approach",
        title: "Tokens all the way down",
        body: "I built a token pipeline from Figma to code, a headless component layer on Radix, and documentation that teams actually read.",
        image: img("verde-c2", 1200, 800),
      },
      {
        eyebrow: "03 — The outcome",
        title: "One voice, shipped faster",
        body: "Feature delivery sped up 2.4× and every core flow now passes automated accessibility audits.",
        image: img("verde-c3", 1200, 800),
      },
    ],
  },
];

export const projectCategories: ProjectCategory[] = Array.from(new Set(projects.map((p) => p.category)));

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const getNextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};

export const getPreviousProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i - 1 + projects.length) % projects.length];
};

export const awards: Award[] = [
  {
    title: "Site of the Day — Maison Noir",
    issuer: "Awwwards",
    year: "2026",
    detail: "Recognised for editorial storytelling and performance in luxury commerce.",
    kind: "Award",
  },
  {
    title: "FWA of the Day — Orbit Studio",
    issuer: "FWA",
    year: "2024",
    detail: "Awarded for the real-time WebGL solar-system navigation.",
    kind: "Award",
  },
  {
    title: "Speaker — Motion on the Web",
    issuer: "JSWorld Conference",
    year: "2025",
    detail: "Talk on building scroll-driven interfaces that respect reduced-motion users.",
    kind: "Speaking",
  },
  {
    title: "Professional Cloud Developer",
    issuer: "Google Cloud",
    year: "2025",
    detail: "Certified in designing, building and deploying cloud-native applications.",
    kind: "Certification",
  },
  {
    title: "Web Accessibility Specialist (WAS)",
    issuer: "IAAP",
    year: "2024",
    detail: "Certified expertise in WCAG, ARIA and inclusive interface engineering.",
    kind: "Certification",
  },
  {
    title: "CSS Design Awards — UI & Innovation",
    issuer: "CSSDA",
    year: "2023",
    detail: "Special kudos for UI design and innovation on a personal WebGL experiment.",
    kind: "Award",
  },
];
