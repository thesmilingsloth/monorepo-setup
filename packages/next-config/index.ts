import { exec } from "node:child_process";

import withBundleAnalyzer from "@next/bundle-analyzer";
import type { NextConfig } from "next";

export const config: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [],
  },
  transpilePackages: [
    "@bloombudget/api-client",
    "@bloombudget/design-system",
    "@bloombudget/definitions",
    "@bloombudget/feature-flags",
    "@bloombudget/internationalization",
    "@bloombudget/next-config",
    "@bloombudget/observability",
  ],

  // biome-ignore lint/suspicious/useAwait: rewrites is async
  async rewrites() {
    return [];
  },

  skipTrailingSlashRedirect: true,
};

export function withAnalyzer(sourceConfig: NextConfig): NextConfig {
  return withBundleAnalyzer()(sourceConfig);
}

export function withGitBuildId(sourceConfig: NextConfig): NextConfig {
  sourceConfig.generateBuildId = async function generateGitBuildId() {
    const latestCommitHash = await new Promise<string | null>(
      function commitHashExecutor(resolve, reject) {
        exec("git rev-parse HEAD", (err, stdout) => {
          if (err) {
            reject(err);
          } else {
            resolve(stdout.trim());
          }
        });
      }
    );

    // biome-ignore lint/suspicious/noConsole: build id log for visibility
    console.log("***** Next.js Build Id ***** ", latestCommitHash);

    return latestCommitHash;
  };

  return sourceConfig;
}
