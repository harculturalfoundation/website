import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: { globalNotFound: true },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
  // Keep the *.vercel.app test address out of search results; the real domain is unaffected
  async headers() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?<sub>.*)\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
  // Old Squarespace URLs that may be linked from elsewhere
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/donate", destination: "/support", permanent: true },
      // Old template pages that only ever held placeholder text
      { source: "/blog", destination: "/journal", permanent: true },
      { source: "/blog/:path*", destination: "/journal", permanent: true },
      { source: "/support-for-communities", destination: "/about-us", permanent: true },
      { source: "/materials-for-learning", destination: "/harbookclub", permanent: true },
      { source: "/cart", destination: "/support", permanent: true },
    ];
  },
};

export default nextConfig;
