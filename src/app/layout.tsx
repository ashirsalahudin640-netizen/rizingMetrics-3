import type { Metadata, Viewport } from "next";
import { DM_Mono, Mona_Sans, Orbitron } from "next/font/google";
import AmbientBackground from "@/components/AmbientBackground";
import IntroLoader from "@/components/IntroLoader";
import PageTransition from "@/components/PageTransition";
import SmoothScroll from "@/components/SmoothScroll";
import { SITE } from "@/lib/content";
import { baseGraph } from "@/lib/schema";
import "./globals.css";

// The width axis is what lets headlines stretch.
const face = Mona_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--face", display: "swap" });

const techFace = Orbitron({ subsets: ["latin"], variable: "--face-tech", display: "swap" });
const monoFace = DM_Mono({ subsets: ["latin"], weight: "400", variable: "--face-mono", display: "swap" });

const title = "AI SEO Agency in Maryland | Rizing Metrics";
const description =
  "Rizing Metrics is a Maryland-based AI SEO agency helping businesses improve visibility across Google, local search, and AI-powered search.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title,
  description,
  openGraph: { title, description, url: SITE, siteName: "Rizing Metrics", type: "website" },
};

export const viewport: Viewport = { themeColor: "#f4f7f7", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The intro script may add a class to <html> before React hydrates.
    <html lang="en" className={`${face.variable} ${techFace.variable} ${monoFace.variable}`} suppressHydrationWarning>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(baseGraph()) }} />
        <IntroLoader />
        <AmbientBackground />
        <SmoothScroll />
        {children}
        <PageTransition />
      </body>
    </html>
  );
}
