import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // Keep resized images for 31 days. Each re-resize counts against the Vercel
    // transformation quota. Give a replaced image a new filename.
    minimumCacheTTL: 2_678_400,
  },
  async redirects() {
    return [
      // The root always points at the current edition. Temporary (307) so it can move to /3.0 next year.
      { source: "/", destination: "/2.0", permanent: false },
      // Short alias.
      { source: "/2", destination: "/2.0", permanent: true },
    ];
  },
};

export default nextConfig;
