import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: isGithubPages ? "export" : undefined,
  basePath: isGithubPages ? "/orbital-lab-organometallic" : "",
  assetPrefix: isGithubPages ? "/orbital-lab-organometallic/" : "",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
