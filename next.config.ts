import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  agentRules: false,
  images: { qualities: [75, 85] },
};

export default nextConfig;
