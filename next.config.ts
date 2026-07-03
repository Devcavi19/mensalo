import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      // Graduation photos and QR images from a phone can be several MB, and
      // one submit may carry both. The default 1MB limit rejects them.
      bodySizeLimit: "8mb",
    },
  },
};

export default nextConfig;
