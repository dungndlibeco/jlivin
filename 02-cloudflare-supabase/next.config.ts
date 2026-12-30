import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Set only by the Dockerfile, so the Cloudflare build is unaffected.
  output: process.env.NEXT_OUTPUT === "standalone" ? "standalone" : undefined,
  // File names are not hashed, so keep the cache to a day and refresh in the background.
  async headers() {
    return [{ source: "/media/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] }];
  },
};

export default nextConfig;
