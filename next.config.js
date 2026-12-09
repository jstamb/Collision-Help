const createNextIntlPlugin = require('next-intl/plugin');

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  // Always render metadata (<title>, <meta>, canonical, hreflang) inside <head>
  // instead of streaming it into <body> for crawlers/clients.
  htmlLimitedBots: /.*/,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
      },
      {
        protocol: 'https',
        hostname: 'cdn.seobotai.com',
      },
      {
        protocol: 'https',
        hostname: 'assets.seobotai.com',
      },
    ],
  },
  // Reduce cold start time on Cloud Run
  experimental: {
    serverMinification: true,
  },
}

module.exports = withNextIntl(nextConfig);
