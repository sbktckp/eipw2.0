import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "EIPW 2.0 · East India Pre-Worlds",
    short_name: "EIPW 2.0",
    description: "East India Pre-Worlds 2.0, an online BPD tournament by Kronicle, KIIT. 5th–6th December 2026.",
    start_url: "/2.0",
    display: "standalone",
    background_color: "#E4FDE1",
    theme_color: "#A7371B",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
