import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  // Enable static export only for GitHub Pages
  ...(isGitHubPages && {
    output: "export",
  }),

  // Required for GitHub Pages
  images: {
    unoptimized: true,
  },

  // Restore your original Tailwind Turbopack configuration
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
