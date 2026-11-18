import type { MetadataRoute } from "next";

const base = "https://eipw.online";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base, lastModified: new Date("2026-11-18"), changeFrequency: "weekly", priority: 1 },
    { url: `${base}/smit`, lastModified: new Date("2026-11-18"), changeFrequency: "monthly", priority: 0.7 },
  ];
}
