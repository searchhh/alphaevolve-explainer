import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/alphaevolve-explainer",
  reactCompiler: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
