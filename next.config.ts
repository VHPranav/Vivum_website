import type { NextConfig } from "next";
import { defaultLocale } from "./src/i18n/config";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Branded 404 for URLs outside the [lang] layout (src/app/global-not-found.tsx).
  experimental: { globalNotFound: true },
  images: {
    // All photography will be self-hosted in /public/images. Only 90 is allowed, so every image (even without a quality prop) is served at 90.
    qualities: [90],
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: `/${defaultLocale}` },
        { source: "/:page(wellbeing|consulting|workforce|education|about|partners|contact|privacy|terms|cookies|eu-projects|marketing-communications|data-protection)/:path*", destination: `/${defaultLocale}/:page/:path*` },
      ],
    };
  },
  async redirects() {
    // Old VIVUM routes that lived on the AYUSH site (see docs/SITEMAP.md → redirect matrix).
    // Temporary until the final domain strategy is approved.
    return [
      { source: "/wellbeing/ayush-montenegro", destination: "/wellbeing/ayush-podgorica", permanent: true },
      { source: `/${defaultLocale}/:path*`, destination: "/:path*", permanent: true },
      { source: "/vivum", destination: "/", permanent: false },
      { source: "/vivum/consulting", destination: "/consulting", permanent: false },
      { source: "/vivum/recruitment", destination: "/workforce", permanent: false },
    ];
  },
};

export default nextConfig;
