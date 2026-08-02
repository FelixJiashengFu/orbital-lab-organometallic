import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: process.env.GITHUB_PAGES === "true" ? "export" : undefined,
  basePath: process.env.GITHUB_PAGES === "true" ? "/orbital-lab-organometallic" : "",
  assetPrefix: process.env.GITHUB_PAGES === "true" ? "/orbital-lab-organometallic/" : "",
};

export default nextConfig;
