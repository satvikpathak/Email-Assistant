import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  async headers() {
    return [
      {
        // Clickjacking guard: only this site and the portfolio may frame it.
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'self' https://portfolio-n-lilac.vercel.app",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
