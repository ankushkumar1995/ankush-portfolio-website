/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable React strict mode for better debugging
  reactStrictMode: true,

  // Disable Turbopack in dev to reduce memory usage
  experimental: {},

  // TypeScript — show errors in build
  typescript: {
    ignoreBuildErrors: false,
  },

  // Image optimization — enabled for Vercel (free tier handles it)
  images: {
    unoptimized: false,
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // Compress responses
  compress: true,

  // Remove X-Powered-By header
  poweredByHeader: false,

  // Security headers (also in vercel.json but good to have here too)
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
        ],
      },
    ]
  },
}

export default nextConfig
