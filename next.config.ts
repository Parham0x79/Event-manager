import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },

  reactCompiler: true,
  experimental: {
    agentFeedback: true,
    agentUpgrade: "security",
    turbopackFileSystemCacheForBuild: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
