import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 1. КОНФІГУРАЦІЯ ЗОБРАЖЕНЬ ДЛЯ СУМІСНОСТІ З VERCEL BLOB
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.public.blob.vercel-storage.com",
      },
    ],
  },
};

export default nextConfig;



