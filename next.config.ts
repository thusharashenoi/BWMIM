import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store, must-revalidate" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/online-services/pension-calculator", destination: "/calculators/pension", permanent: false },
      { source: "/online-services/edli-calculator", destination: "/calculators/edli", permanent: false },
      { source: "/MemberPassBook/login", destination: "/passbook", permanent: false },
      { source: "/memberinterface", destination: "/login", permanent: false },
    ];
  },
};

export default nextConfig;
