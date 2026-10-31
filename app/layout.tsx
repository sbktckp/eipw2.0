import type { Metadata, Viewport } from "next";
import { Alfa_Slab_One, DM_Sans, Fraunces } from "next/font/google";
import UIProvider from "@/components/UIProvider";
import WheelSprite from "@/components/WheelSprite";
import "./globals.css";

const display = Alfa_Slab_One({ weight: "400", subsets: ["latin"], variable: "--font-display", display: "swap" });
const serif = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  // Absolute base for og:image etc. Override with NEXT_PUBLIC_SITE_URL once there's a custom domain.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL ? "https://eipw2.vercel.app" : "http://localhost:5173")),
  title: "EIPW 2.0 | East India Pre-Worlds 2026",
  description:
    "East India Pre-Worlds 2.0 — an online BPD tournament by Kronicle, KIIT. 5th–6th December 2026. Open, Novice & Schools.",
  applicationName: "EIPW 2.0",
  openGraph: {
    title: "EIPW 2.0 | East India Pre-Worlds",
    description: "From the East, to the world. 5th–6th December 2026 · Online BPD.",
    type: "website",
  },
  // og:image comes from app/opengraph-image.tsx
  twitter: { card: "summary_large_image", title: "EIPW 2.0 | East India Pre-Worlds" },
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
