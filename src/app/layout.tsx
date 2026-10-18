import type { Metadata, Viewport } from "next";
import { Anton, Jost } from "next/font/google";
import SplashCursor from "@/components/ui/SplashCursor";
import NavigationBar from "@/components/layout/NavigationBar";
import Footer from "@/components/layout/Footer";
import { THEME_COLORS, THEME_STORAGE_KEY } from "@/lib/theme";
import "./globals.css";

// Headers, hero text, section titles
const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

// Fallback for Futura 100 (Adobe Fonts) — geometric, Futura-inspired
const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  display: "swap",
});

/**
 * Futura 100 is served by Adobe Fonts. Create a Web Project containing it at
 * fonts.adobe.com and set NEXT_PUBLIC_ADOBE_FONTS_KIT_ID to the project ID.
 * Without it, the font stack falls back to system Futura, then Jost.
 */
const ADOBE_FONTS_KIT_ID = process.env.NEXT_PUBLIC_ADOBE_FONTS_KIT_ID;

export const metadata: Metadata = {
  title: "Marsha Valerie Wibowo",
  description:
    "Portfolio of Marsha Valerie Wibowo, UI/UX Designer & Developer and Web Developer — designing meaningful digital products and engineering web experiences from concept to code.",
};

export const viewport: Viewport = {
  themeColor: THEME_COLORS.dark,
};

// Runs before first paint: applies a saved light theme so the page never flashes dark first.
const THEME_INIT_SCRIPT = `try{if(localStorage.getItem("${THEME_STORAGE_KEY}")==="light"){var r=document.documentElement;r.classList.remove("dark");r.classList.add("light");var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content","${THEME_COLORS.light}")}}catch(e){}`;

// Fuchsia → pink splat palette for the cursor fluid
const SPLASH_PALETTE = ["#d946ef", "#c026d3", "#ec4899", "#db2777", "#f472b6"];
const SPLASH_BACK = { r: 0.035, g: 0.035, b: 0.043 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${anton.variable} ${jost.variable} dark h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        {ADOBE_FONTS_KIT_ID && (
          <>
            <link rel="preconnect" href="https://use.typekit.net" crossOrigin="anonymous" />
            <link rel="stylesheet" href={`https://use.typekit.net/${ADOBE_FONTS_KIT_ID}.css`} />
          </>
        )}
      </head>
      <body className="grain flex min-h-full flex-col bg-background font-sans text-foreground">
        <SplashCursor
          PALETTE={SPLASH_PALETTE}
          BACK_COLOR={SPLASH_BACK}
          SIM_RESOLUTION={128}
          DYE_RESOLUTION={1024}
          DENSITY_DISSIPATION={4}
          VELOCITY_DISSIPATION={2.5}
          SPLAT_RADIUS={0.18}
          CURL={4}
        />
        <NavigationBar />
        <main className="relative flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
