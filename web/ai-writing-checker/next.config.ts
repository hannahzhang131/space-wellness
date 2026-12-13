import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.fixaitone.com" }],
        destination: "https://fixaitone.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
