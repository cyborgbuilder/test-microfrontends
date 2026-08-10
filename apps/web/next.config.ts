import type { NextConfig } from "next";
import { withMicrofrontends } from "@vercel/microfrontends/next/config";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@corporate/ui"]
};

export default withMicrofrontends(nextConfig);
