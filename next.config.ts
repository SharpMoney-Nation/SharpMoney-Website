import type { NextConfig } from "next";
import { REDIRECTS } from "./src/lib/redirects";

const nextConfig: NextConfig = {
  redirects: async () => REDIRECTS,
};

export default nextConfig;
