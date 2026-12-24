import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // The site and the client demo have separate root layouts, so the 404 page stands on its own.
  experimental: { globalNotFound: true },
};

export default nextConfig;
