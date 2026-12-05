import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/Atlantic_imperial",
  assetPrefix: "/Atlantic_imperial",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
