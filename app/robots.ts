import type { MetadataRoute } from "next";

// Search and AI answer engines are all welcome to read and cite the site.
const bots = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot-Extended", "CCBot"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }, ...bots.map((userAgent) => ({ userAgent, allow: "/" }))],
    sitemap: "https://eipw.online/sitemap.xml",
    host: "https://eipw.online",
  };
}
