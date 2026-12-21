import type { NextConfig } from "next";

// Esportazione statica per GitHub Pages: https://gs-print.github.io/sito/
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/sito",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: __dirname },
};

export default nextConfig;
