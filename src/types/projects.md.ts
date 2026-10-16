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
  /** "About this project" paragraphs on the detail page; `**text**` renders bold. Falls back to summary + chapters. */
  about?: string[];
}

export interface Award {
  title: string;
  issuer: string;
  year: string;
  detail: string;
  kind: "Award" | "Certification" | "Speaking";
  /** Badge text; defaults to `kind` */
  label?: string;
  /** Shown after the issuer, e.g. "Nov 2025" */
  date?: string;
  /** Shown on the back of the flip card */
  image: string;
}

const img = (seed: string, w = 1600, h = 1000) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const projects: Project[] = [
  {
    slug: "sobat-panen",
    title: "Sobat Panen",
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
    about: [
      "Sobat Panen is a mobile marketplace designed to reshape how Indonesia’s agricultural ecosystem connects, helping farmers break free from unfair pricing and middleman dependency by connecting them directly with individual buyers, middlemen, and B2B businesses. Beyond simplifying transactions, the platform addresses the deeper challenges behind agricultural trade: limited bargaining power, unreliable market information, and a lack of trust between buyers and sellers. At its core, Sobat Panen combines AI-powered agricultural insights, secure transactions, and community-driven support into one integrated platform. SobatAI transforms official SP2KP market price data and BMKG weather information into actionable recommendations, helping farmers make more informed decisions about when to sell their produce.",
      "An escrow payment system protects both parties by holding funds until goods are confirmed received, while reputation tiers encourage long-term trust. An AI-moderated community forum supports knowledge sharing, and a dedicated quality assurance process helps B2B buyers source produce more confidently from local farmers. Together, these features create a more transparent and accessible agricultural marketplace, empowering farmers to make smarter decisions while helping buyers find reliable sources of fresh produce.",
    ],
  },
  {
    slug: "floriene",
    title: "Floriene",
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
    about: [
      "**Floriene Website** is an e-commerce platform developed for our handmade pipe-cleaner flower business, bringing together a customer-friendly shopping experience and an integrated administration system. Key customer-facing features include a **product catalog** for browsing handmade flower arrangements, **online ordering** for convenient purchases, and a **loyalty program** that rewards eligible transactions and encourages repeat purchases.",
      "The **admin panel** features a business dashboard with key metrics, including total customers, active products, pending orders, and revenue from completed transactions. Administrators can manage **users, products, categories, orders, and loyalty redemptions**, as well as filter orders by status and update fulfillment progress. Additional features include **role-based authentication** to protect administrative access and **input sanitization** to support secure database operations, enabling more organized order tracking and efficient business management.",
    ],
  },
  {
    slug: "equilife",
    title: "EquiLife",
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
    about: [
      "**EquiLife** is a mobile wellness application designed to promote healthier lifestyles through integrated tracking of sleep, nutrition, hydration, and physical activity. The platform helps users monitor daily habits, evaluate their overall well-being, and make informed decisions toward achieving a more balanced lifestyle.",
      "Key features include the **Balance Meter**, which visualizes lifestyle balance through a radar chart, and **EquiSense**, an AI-powered tool that analyzes users’ schedules to generate personalized routine recommendations. Additional features include an AI-powered nutrition scanner, step tracking, workout recommendations, BMI and weight monitoring, and a badge and rewards system that incentivizes consistent healthy habits through redeemable vouchers.",
    ],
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
    title: "HoloX Hology 9.0 — Sobat Panen",
    issuer: "Fakultas Ilmu Komputer Universitas Brawijaya",
    year: "2026",
    detail: "Recognized for AI-driven agricultural innovation, intuitive UX design, and real-world impact.",
    kind: "Award",
    label: "1st Place",
    image: "/images/award-2.webp",
  },
  {
    title: "UX Design Competition — EquiLife",
    issuer: "Fakultas Sistem Informasi Universitas Telkom Purwokerto",
    year: "2025",
    date: "Nov 2025",
    detail:
      "Recognized for outstanding UX design, user-centered innovation, and meaningful impact.",
    kind: "Award",
    label: "2nd Place",
    image: "/images/award-1.webp",
  },
];
