import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Crawlers de compartilhamento precisam das tags no head do HTML inicial.
  htmlLimitedBots: /.*/,
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
