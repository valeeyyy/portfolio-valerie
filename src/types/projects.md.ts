export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectImage {
  src: string;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  /** Fallback "About this project" copy for projects without `about`. */
  summary: string;
  /** Award ribbon pinned to the card image, e.g. "1st Place". */
  badge?: string;
  /** Card / home preview image. */
  cover: string;
  /** CSS object-position for the cropped cover in cards, e.g. "top" (default: centre). */
  coverPosition?: string;
  /** Extra shots: the home showcase uses the first two; without `images`, the detail page shows them under the cover. */
  gallery: string[];
  /** Shown in the home page's stacked project showcase. */
  featured?: boolean;
  /** External links shown as gradient buttons under the title on the detail page (e.g. prototype, source code). */
  links?: ProjectLink[];
  /**
   * Detail-page images shown uncropped at their natural aspect ratio (in rows of two, then full width).
   * When set, replaces the cover + bento detail shots there; cards still use `cover`.
   */
  images?: ProjectImage[];
  /** "About this project" paragraphs on the detail page; `**text**` renders bold. Falls back to `summary`. */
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

export const projects: Project[] = [
  {
    slug: "sobat-panen",
    title: "Sobat Panen",
    tagline: "AI-driven agricultural marketplace for direct trade, fair pricing, and accessible UX.",
    summary:
      "A ground-up redesign of a B2B analytics suite serving 40k daily users. I led the front-end architecture, built a streaming chart engine on WebGL, and cut time-to-insight by more than half.",
    badge: "1st Place",
    cover: "/images/projects/sobat-panen/farmer-screens.webp",
    gallery: ["/images/projects/sobat-panen/buyer-screens.webp", "/images/projects/sobat-panen/logo.webp"],
    images: [
      { src: "/images/projects/sobat-panen/logo.webp", width: 1254, height: 1254 },
      { src: "/images/projects/sobat-panen/farmer-screens.webp", width: 1920, height: 1080 },
      { src: "/images/projects/sobat-panen/buyer-screens.webp", width: 1920, height: 1080 },
    ],
    links: [
      {
        label: "View Prototype",
        href: "https://www.figma.com/proto/LU6hJu4jfNPpApEb53Hc4z/SOBAT-PANENNN?node-id=11-3&p=f&t=uuH9PGGAfCjh2UUF-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=11%3A3",
      },
    ],
    featured: true,
    about: [
      "**Sobat Panen** is a **mobile marketplace** designed to reshape how Indonesia’s agricultural ecosystem connects, helping farmers break free from **unfair pricing and middleman dependency** by connecting them directly with individual buyers, middlemen, and B2B businesses. Beyond simplifying transactions, the platform addresses the deeper challenges behind agricultural trade: limited bargaining power, unreliable market information, and a lack of trust between buyers and sellers. At its core, Sobat Panen combines **AI-powered agricultural insights**, **secure transactions**, and **community-driven support** into one integrated platform. **SobatAI** transforms official **SP2KP market price data** and **BMKG weather information** into actionable recommendations, helping farmers make more informed decisions about when to sell their produce.",
      "An **escrow payment system** protects both parties by holding funds until goods are confirmed received, while **reputation tiers** encourage long-term trust. An **AI-moderated community forum** supports knowledge sharing, and a dedicated **quality assurance process** helps B2B buyers source produce more confidently from local farmers. Together, these features create a more **transparent and accessible agricultural marketplace**, empowering farmers to make smarter decisions while helping buyers find reliable sources of fresh produce.",
    ],
  },
  {
    slug: "floriene",
    title: "Floriene",
    tagline: "E-commerce platform designed for seamless customer ordering and efficient order processing.",
    summary:
      "An immersive commerce experience for a Parisian fragrance house. Scroll-driven product stories, a custom 3D bottle configurator, and a checkout that converts.",
    cover: "/images/projects/floriene/homepage.webp",
    gallery: ["/images/projects/floriene/order-form.webp", "/images/projects/floriene/admin-dashboard.webp"],
    images: [
      { src: "/images/projects/floriene/homepage.webp", width: 2000, height: 1083 },
      { src: "/images/projects/floriene/order-form.webp", width: 2000, height: 1086 },
      { src: "/images/projects/floriene/admin-dashboard.webp", width: 2000, height: 1083 },
    ],
    links: [{ label: "View Source Code", href: "https://github.com/valeeyyy/FLORIENE" }],
    featured: true,
    about: [
      "**Floriene Website** is an e-commerce platform developed for our handmade pipe-cleaner flower business, bringing together a customer-friendly shopping experience and an integrated administration system. Key customer-facing features include a **product catalog** for browsing handmade flower arrangements, **online ordering** for convenient purchases, and a **loyalty program** that rewards eligible transactions and encourages repeat purchases.",
      "The **admin panel** features a business dashboard with key metrics, including total customers, active products, pending orders, and revenue from completed transactions. Administrators can manage **users, products, categories, orders, and loyalty redemptions**, as well as filter orders by status and update fulfillment progress. Additional features include **role-based authentication** to protect administrative access and **input sanitization** to support secure database operations, enabling more organized order tracking and efficient business management.",
    ],
  },
  {
    slug: "equilife",
    title: "EquiLife",
    tagline: "AI wellness app streamlining daily work-life balance and health management.",
    summary: "An AI wellness app that helps users balance daily work, rest and health.",
    badge: "2nd Place",
    cover: "/images/projects/equilife/poster.webp",
    coverPosition: "top",
    gallery: ["/images/projects/equilife/app-home.webp", "/images/projects/equilife/main-features.webp"],
    images: [{ src: "/images/projects/equilife/poster.webp", width: 2400, height: 2135 }],
    links: [
      {
        label: "View Prototype",
        href: "https://www.figma.com/proto/coecbPCtPS5QSQbgUMYYKR/EquiLife?node-id=564-1822&t=8X1GIP441Dzterbo-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=243%3A937",
      },
    ],
    featured: true,
    about: [
      "**EquiLife** is a mobile wellness application designed to promote healthier lifestyles through integrated tracking of sleep, nutrition, hydration, and physical activity. The platform helps users monitor daily habits, evaluate their overall well-being, and make informed decisions toward achieving a more balanced lifestyle.",
      "Key features include the **Balance Meter**, which visualizes lifestyle balance through a radar chart, and **EquiSense**, an AI-powered tool that analyzes users’ schedules to generate personalized routine recommendations. Additional features include an AI-powered nutrition scanner, step tracking, workout recommendations, BMI and weight monitoring, and a badge and rewards system that incentivizes consistent healthy habits through redeemable vouchers.",
    ],
  },
  {
    slug: "flip-and-learn",
    title: "Flip & Learn",
    tagline: "Java-based gamified app enhancing cognitive skills and learning retention for young students.",
    summary: "A Java-based educational memory game that builds young learners' memory and cognitive skills.",
    cover: "/images/projects/flip-and-learn/game-board.webp",
    gallery: ["/images/projects/flip-and-learn/power-ups.webp", "/images/projects/flip-and-learn/sdg-quiz.webp"],
    images: [
      { src: "/images/projects/flip-and-learn/game-board.webp", width: 2000, height: 1249 },
      { src: "/images/projects/flip-and-learn/power-ups.webp", width: 2000, height: 1247 },
      { src: "/images/projects/flip-and-learn/sdg-quiz.webp", width: 2000, height: 1249 },
    ],
    links: [{ label: "View Source Code", href: "https://github.com/valeeyyy/FlipNLearn" }],
    about: [
      "**Flip & Learn** is a **Java-based educational memory game** that helps young learners sharpen their **memory retention** and **cognitive skills**. Players flip tiles to find matching pairs against the clock, across **Easy, Medium and Hard difficulty levels**, and can **save and load** their progress at any time.",
      "Matching pairs earns **coins** that can be spent on **power-ups**: Hint, Shuffle, RevealAll, FreezeTime and AutoMatch. Along the way, **SDG 4 quiz questions** on quality education turn each round into a learning moment, combining play with meaningful knowledge.",
    ],
  },
  {
    slug: "rector-cup-2026",
    title: "Rector Cup 2026",
    tagline: "Centralized platform delivering live scores and schedules for the university's sports competition.",
    summary: "A centralized competition platform for live scores, schedules and event updates at Universitas Ciputra's Rector Cup.",
    cover: "/images/projects/rector-cup/homepage.webp",
    gallery: ["/images/projects/rector-cup/competitions.webp", "/images/projects/rector-cup/closing-announcement.webp"],
    images: [
      { src: "/images/projects/rector-cup/homepage.webp", width: 2000, height: 1083 },
      { src: "/images/projects/rector-cup/competitions.webp", width: 2000, height: 1086 },
      { src: "/images/projects/rector-cup/closing-announcement.webp", width: 2000, height: 1085 },
    ],
    links: [{ label: "View Source Code", href: "https://github.com/UCYenyen/rectorcupuc-2026" }],
    about: [
      "**Rector Cup UC 2026** is a **centralized competition platform** designed to streamline **real-time match tracking, schedules, and event updates** for Universitas Ciputra’s annual flagship tournament. Participants and spectators can easily browse **tournament brackets**, filter schedules by competition branch, and check **live scores** through an intuitive, mobile-responsive interface.",
      "Built with **Next.js, TypeScript, Tailwind CSS, Prisma, and PostgreSQL**, the system features **dynamic match updates**, structured team standings, **seamless participant registration**, and an **admin dashboard** for document verification and match management. By digitizing tournament schedules and registration data into **one accessible hub**, the platform enhances spectator engagement and ensures **smooth operational coordination** throughout the event.",
    ],
  },
  {
    slug: "valey",
    title: "Valey",
    tagline: "Personal portfolio platform connecting projects, creative work, and identity in one cohesive space.",
    summary: "A handcrafted personal website and portfolio hub for an Informatics student at the intersection of code and creativity.",
    cover: "/images/projects/valey/homepage.webp",
    gallery: ["/images/projects/valey/projects.webp", "/images/projects/valey/hobbies.webp"],
    images: [
      { src: "/images/projects/valey/homepage.webp", width: 2000, height: 1082 },
      { src: "/images/projects/valey/projects.webp", width: 2000, height: 1086 },
      { src: "/images/projects/valey/hobbies.webp", width: 2000, height: 1083 },
    ],
    links: [{ label: "View Live Site", href: "https://valey-personal-website.vercel.app/" }],
    about: [
      "**Valey** is a handcrafted personal website and living portfolio hub built using **HTML, Tailwind CSS, and vanilla JavaScript** to showcase the identity of an Informatics student at the intersection of code and creativity. Designed as a cohesive multi-page digital space, the website features a **Home page** for first impressions, a **Projects index** linking to detailed individual case studies, a **Hobbies page**, and a visual **Gallery** for creative self-expression. Built upon a **unified design system** with standardized typography, spacing, and color palettes, Valey serves as an active **personal brand hub** linked across professional and social profiles.",
    ],
  },
];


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
