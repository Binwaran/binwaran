import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  // Fully static build (SSG) — deploy the `out/` folder to any static host.
  output: "export",
  trailingSlash: true,
  // Static export has no image optimizer; responsive srcset is handled in Phase 3/4.
  images: { unoptimized: true },
};

export default withNextIntl(nextConfig);
