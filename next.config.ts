import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Keep full-resolution masters in /public; serve AVIF/WebP at request size.
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
  },
};

export default nextConfig;
