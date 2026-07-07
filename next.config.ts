import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // A stray lockfile further up the tree confuses root inference.
    root: __dirname,
  },
};

export default nextConfig;
