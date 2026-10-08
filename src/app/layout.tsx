import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import SplashCursor from "@/components/ui/SplashCursor";
import NavigationBar from "@/components/layout/NavigationBar";
import LetsTalk from "@/components/layout/LetsTalk";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Valerie — Creative Front-end Engineer",
    template: "%s · Valerie",
  },
  description:
    "Portfolio of Valerie, a creative front-end engineer crafting motion-rich, high-performance web experiences with Next.js, TypeScript and WebGL.",
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark",
};

// Fuchsia → purple splat palette for the cursor fluid
const SPLASH_PALETTE = ["#d946ef", "#c026d3", "#a855f7", "#9333ea", "#ec4899"];
const SPLASH_BACK = { r: 0.035, g: 0.035, b: 0.043 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bricolage.variable} dark h-full antialiased`}>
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
        <LetsTalk />
        <Footer />
      </body>
    </html>
  );
}
