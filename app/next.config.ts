import type { NextConfig } from "next";

// Static export: `next build` writes plain HTML/CSS/JS to out/, served by nginx.
// See docs/02-TRD.md (rule 1) and docs/09-Deployment.md.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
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
