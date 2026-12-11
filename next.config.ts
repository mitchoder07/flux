import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  allowedDevOrigins: ["localhost", "127.0.0.1", "0.0.0.0", "[::1]", "**.z.ai", "**.chatglm.cn"],
};

export default nextConfig;
