import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Pin the project root (a stray lockfile in a parent folder otherwise confuses Turbopack).
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
