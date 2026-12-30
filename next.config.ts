import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // File names are not hashed, so keep the cache to a day and refresh in the background.
  async headers() {
    return [{ source: "/media/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] }];
  },
};

export default nextConfig;
