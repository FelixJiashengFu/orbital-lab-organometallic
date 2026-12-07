import type { NextConfig } from "next";

// Build targets:
//   GITHUB_PAGES=true   → static export served from /orbital-lab-organometallic/ (GitHub Pages)
//   STATIC_EXPORT=true  → static export at the root (Tauri desktop + Android shells, any static host)
//   (neither)           → regular Next.js / vinext server build
const isGithubPages = process.env.GITHUB_PAGES === "true";
const isStaticExport = isGithubPages || process.env.STATIC_EXPORT === "true";
const basePath = isGithubPages ? "/orbital-lab-organometallic" : "";

const nextConfig: NextConfig = {
  output: isStaticExport ? "export" : undefined,
  basePath,
  assetPrefix: isGithubPages ? "/orbital-lab-organometallic/" : "",
  trailingSlash: isStaticExport,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
