import path from "node:path";
import type { NextConfig } from "next";
import { BASE_PATH } from "./src/app/constants/routes";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: BASE_PATH,
  devIndicators: false,
  turbopack: { root: path.resolve(__dirname, "..") },
};

export default nextConfig;
