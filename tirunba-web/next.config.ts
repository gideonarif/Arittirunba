import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "cdn.simpleicons.org" },
      { protocol: "http",  hostname: "localhost", port: "3845" },
    ],
  },
  async redirects() {
    return [
      {
        source: "/discover",
        has: [{ type: "query", key: "cat", value: "publications" }],
        destination: "/publications",
        permanent: false,
      },
      {
        source: "/discover",
        has: [{ type: "query", key: "cat", value: "movies" }],
        destination: "/movies",
        permanent: false,
      },
      {
        source: "/discover",
        has: [{ type: "query", key: "cat", value: "music" }],
        destination: "/music",
        permanent: false,
      },
      { source: "/publication", destination: "/publications", permanent: false },
    ];
  },
};

export default nextConfig;
