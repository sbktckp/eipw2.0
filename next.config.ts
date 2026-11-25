import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      // The root always points at the current edition. Temporary (307) so it can move to /3.0 next year.
      { source: "/", destination: "/2.0", permanent: false },
      // Short alias.
      { source: "/2", destination: "/2.0", permanent: true },
      // Everything now lives under /2.0.
      { source: "/smit", destination: "/2.0/smit", permanent: true },
    ];
  },
};

export default nextConfig;
