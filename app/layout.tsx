import type { Metadata, Viewport } from "next";
import { Alfa_Slab_One, DM_Sans, Fraunces } from "next/font/google";
import UIProvider from "@/components/UIProvider";
import WheelSprite from "@/components/WheelSprite";
import "./globals.css";

const display = Alfa_Slab_One({ weight: "400", subsets: ["latin"], variable: "--font-display", display: "swap" });
const serif = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  // Absolute base for og:image etc. On Vercel, VERCEL_PROJECT_PRODUCTION_URL is the project's primary
  // production domain (eipw.online once it's attached), so no env var is needed. NEXT_PUBLIC_SITE_URL overrides.
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : process.env.VERCEL
          ? "https://eipw2.vercel.app"
          : "http://localhost:5173"),
  ),
  title: {
    default: "EIPW 2.0 | East India Pre-Worlds 2026 · Online BP Debate Tournament",
    template: "%s | EIPW 2.0",
  },
  description:
    "East India Pre-Worlds 2.0 (EIPW) by Kronicle, KIIT University: an online British Parliamentary debate tournament on 5–6 December 2026. Open, Novice & Schools divisions, INR 65,000 prize pool, N=N-2. Register, find a teammate or apply as IA/SA.",
  applicationName: "EIPW 2.0",
  keywords: [
    "EIPW",
    "EIPW 2.0",
    "East India Pre-Worlds",
    "East India Pre Worlds 2026",
    "pre-worlds debate",
    "BP debate tournament India",
    "British Parliamentary debate",
    "online debate tournament",
    "novice debate tournament",
    "schools debate",
    "Kronicle KIIT",
    "KIIT debating society",
    "WUDC prep",
    "debate tournament December 2026",
  ],
  category: "education",
  creator: "Kronicle, KIIT University",
  publisher: "Kronicle, KIIT University",
  alternates: { canonical: "/", languages: { "en-IN": "/", "x-default": "/" } },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    title: "EIPW 2.0 | East India Pre-Worlds",
    description:
      "From the East, to the world. Online BP debate on 5–6 December 2026 · Open, Novice & Schools · INR 65,000 prize pool.",
    type: "website",
    url: "/",
    siteName: "East India Pre-Worlds 2.0",
    locale: "en_IN",
  },
  // og:image comes from app/opengraph-image.tsx
  twitter: {
    card: "summary_large_image",
    title: "EIPW 2.0 | East India Pre-Worlds",
    description: "Online BP debate · 5–6 Dec 2026 · Open, Novice & Schools · INR 65,000 prize pool.",
  },
  appleWebApp: { capable: true, title: "EIPW 2.0", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#5ADCDF",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${serif.variable} ${body.variable}`}>
      <body>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <WheelSprite />
        <UIProvider>{children}</UIProvider>
      </body>
    </html>
  );
}
