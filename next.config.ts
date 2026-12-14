import type { NextConfig } from "next";

// Static export: no server is needed, so Netlify serves plain files from /out.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
