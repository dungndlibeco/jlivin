import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Set only by the Dockerfile, so the Cloudflare build is unaffected.
  output: process.env.NEXT_OUTPUT === "standalone" ? "standalone" : undefined,
};

export default nextConfig;
