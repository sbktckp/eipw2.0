import type { MetadataRoute } from "next";

const base = "https://eipw.online";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/smit`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
  ];
}
