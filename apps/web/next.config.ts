import { config, withAnalyzer, withGitBuildId } from "@bloombudget/next-config";
import type { NextConfig } from "next";
import { dotenv } from "@/dotenv";

let nextConfig: NextConfig = withGitBuildId(config);

if (dotenv.ANALYZE) {
  nextConfig = withAnalyzer(nextConfig);
}

export default nextConfig;
