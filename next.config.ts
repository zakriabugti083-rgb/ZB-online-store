import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // This is a standalone template. Do not infer a parent folder's lockfile.
  turbopack: { root: process.cwd() },
  // Keep development locks separate from a stale `.next` cache on Windows.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev-local" : ".next",
};

export default nextConfig;
