import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: isGitHubPages,
  },
  ...(isGitHubPages
    ? {
        output: "export",
        basePath: "/alora-scent-chapters",
        assetPrefix: "/alora-scent-chapters",
        trailingSlash: true,
      }
    : {}),
};

export default nextConfig;
