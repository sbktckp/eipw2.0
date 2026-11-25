import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";

const base = "https://eipw.online";

// Posters go in an image sitemap so they can show up in image search.
const posters = [
  "/assets/eipw-poster.jpeg",
  "/assets/prize-poster.jpg",
  "/assets/teammate-finder-poster.jpg",
  "/assets/novice-criteria-poster.png",
  "/assets/iasa-poster.jpeg",
  "/assets/equity-tab-poster.jpg",
  siteConfig.capPanel,
  ...siteConfig.caps.flatMap((c) => (c.poster ? [c.poster] : [])),
].map((p) => base + p);

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${base}/2.0`, lastModified: new Date("2026-11-25"), changeFrequency: "daily", priority: 1, images: posters },
    {
      url: `${base}/2.0/smit`,
      lastModified: new Date("2026-11-18"),
      changeFrequency: "monthly",
      priority: 0.5,
      images: [`${base}/assets/smit-portrait.jpg`],
    },
  ];
}
