import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Pictures uploaded in /admin live in Supabase Storage.
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"], remotePatterns: [{ protocol: "https", hostname: "**.supabase.co", pathname: "/storage/v1/object/public/**" }] },
  async headers() {
    const year = "public, max-age=31536000, immutable";
    const month = "public, max-age=2592000, stale-while-revalidate=86400";
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        ],
      },
      // Client pictures and the logo animation rarely change; when they do, they get a new file name.
      { source: "/intro/:path*", headers: [{ key: "Cache-Control", value: month }] },
      { source: "/media/:path*", headers: [{ key: "Cache-Control", value: month }] },
      { source: "/brand/:path*", headers: [{ key: "Cache-Control", value: month }] },
      { source: "/og/:path*", headers: [{ key: "Cache-Control", value: month }] },
      { source: "/intro/fonts/:path*", headers: [{ key: "Cache-Control", value: year }] },
    ];
  },
};

export default nextConfig;
