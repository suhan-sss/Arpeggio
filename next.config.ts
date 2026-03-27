import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "images.pexels.com", // This is where Pexels images actually live
      },
      {
        protocol: "https",
        hostname: "www.pexels.com",    // Adding this just in case
      },
    ],
  },
};

export default nextConfig;