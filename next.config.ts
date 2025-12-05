import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // disable the dev indicator (the "N" icon in bottom-left)
  devIndicators: {
    buildActivity: false,
    buildActivityPosition: 'bottom-right',
  },
};

export default nextConfig;
