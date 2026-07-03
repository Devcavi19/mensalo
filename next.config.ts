import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow the dev server's HMR/dev assets to be requested from these origins.
  // Needed when testing on a phone via an ngrok HTTPS tunnel (required for the
  // clipboard API to work) or from 127.0.0.1. The wildcard covers ngrok's
  // rotating free subdomains so you don't have to edit this on every restart.
  allowedDevOrigins: [
    "127.0.0.1",
    "*.ngrok-free.dev",
    "*.vercel.app",
    "heraldavila.me",
    "*.heraldavila.me",
  ],
  experimental: {
    serverActions: {
      // Graduation photos and QR images from a phone can be several MB, and
      // one submit may carry both. The default 1MB limit rejects them.
      bodySizeLimit: "8mb",
    },
  },
};

export default nextConfig;
