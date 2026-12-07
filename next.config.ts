import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The Forecast Engine page moved from /forecast to the home page. The advisor product
  // (System 1) is retired, so its page at /advisors sends visitors home too; the page's
  // code stays in src/app/advisors in case an advisory version comes back.
  async redirects() {
    return [
      { source: "/forecast", destination: "/", permanent: false },
      { source: "/advisors", destination: "/", permanent: false },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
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
