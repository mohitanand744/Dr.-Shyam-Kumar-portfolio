import type { NextConfig } from "next";

/**
 * The site's public address. On Netlify, `URL` is the site's main address (its custom domain once one is set),
 * so canonical links and the sitemap follow the live domain. Set NEXT_PUBLIC_SITE_URL to override it.
 */
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || "https://drshyamkumar.com").replace(/\/+$/, "");

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_SITE_URL: siteUrl },
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
};

export default nextConfig;
