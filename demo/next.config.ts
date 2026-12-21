import path from "node:path";
import type { NextConfig } from "next";

/**
 * Static demo build for GitHub Pages: no server, no secrets.
 * Reuses the main app's pure engines (src/lib) and client components (src/components);
 * every `/api/*` call is answered in the browser by demo/lib/local-api.ts.
 */
const basePath = process.env.DEMO_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  turbopack: {
    root: path.resolve(__dirname, ".."),
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};

export default nextConfig;
