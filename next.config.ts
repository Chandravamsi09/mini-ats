import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    ignoreIssue: [
      { path: "**/next.config.ts" },
    ],
  },
};

export default nextConfig;
