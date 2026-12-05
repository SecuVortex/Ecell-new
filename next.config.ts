import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  compress: true,
  poweredByHeader: false,
  images: {
    formats: ["image/webp", "image/avif"],
    minimumCacheTTL: 3600,
    unoptimized: true,
  },
  outputFileTracingIncludes: {
    "/*": ["./public/images/events/**/*"],
  },
};

export default nextConfig;
