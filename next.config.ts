import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/studio-noir-demo",
  images: { unoptimized: true },
};

export default nextConfig;
