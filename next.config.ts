import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  // Oread posts are cached at build time, but the server may refresh them later.
  outputFileTracingIncludes: {
    "/monitor": ["./content/oread/**/*"],
    "/oread": ["./content/oread/**/*"],
    "/oread/*": ["./content/oread/**/*"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
