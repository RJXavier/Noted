import type { NextConfig } from "next";

// Static export: notes live in the link, so there is no server to run.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
};

export default nextConfig;
