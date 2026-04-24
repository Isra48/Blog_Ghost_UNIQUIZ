import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'static.ghost.org' },
      { protocol: 'https', hostname: '**.ghost.io' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'res.cloudinary.com' },
    ],
  },

  // Static + ISR: most pages are pre-rendered at build time and revalidated by route
  // No output: 'export' needed — App Router handles SSG/ISR per-route via revalidate

  async headers() {
    return [
      {
        // Cache blog posts and static assets aggressively in production
        source: '/blog/:slug*',
        headers: [
          {
            key: 'Cache-Control',
            value:
              process.env.NODE_ENV === 'production'
                ? 'public, s-maxage=3600, stale-while-revalidate=86400'
                : 'no-store',
          },
        ],
      },
    ];
  },

  // Compress responses
  compress: true,

  // Keep console.log in dev, strip in production
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error', 'warn'] } : false,
  },
};

export default nextConfig;
