import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Statically type every <Link href> and router call against the real routes
  // of this app. Invalid links then fail at compile time instead of at runtime.
  typedRoutes: true,
};

export default nextConfig;
