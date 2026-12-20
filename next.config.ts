import type { NextConfig } from "next";

// Static export for GitHub Pages (served under /risebands-demo/).
const basePath = "/risebands-demo";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
