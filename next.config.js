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
  async redirects() {
    return [
      // Broken/legacy aftermarket rights blog slugs -> canonical OEM vs Aftermarket Parts guide
      {
        source: '/blog/aftermarket-insurers-rights',
        destination: '/en/guides/repair-rights/oem-vs-aftermarket-parts',
        permanent: true,
      },
      {
        source: '/:locale(en|es)/blog/aftermarket-insurers-rights',
        destination: '/:locale/guides/repair-rights/oem-vs-aftermarket-parts',
        permanent: true,
      },
      {
        source: '/blog/aftermarket-notes-insurers-rights',
        destination: '/en/guides/repair-rights/oem-vs-aftermarket-parts',
        permanent: true,
      },
      {
        source: '/:locale(en|es)/blog/aftermarket-notes-insurers-rights',
        destination: '/:locale/guides/repair-rights/oem-vs-aftermarket-parts',
        permanent: true,
      },
      // Broken owner-lost-dispute guide slug -> Owner-Retained Salvage guide
      {
        source: '/guides/total-loss-dispute/owner-lost-dispute',
        destination: '/en/guides/total-loss-dispute/owner-retained-salvage',
        permanent: true,
      },
      {
        source: '/:locale(en|es)/guides/total-loss-dispute/owner-lost-dispute',
        destination: '/:locale/guides/total-loss-dispute/owner-retained-salvage',
        permanent: true,
      },
      // Ghost slug seen in Search Console. The live guide is actual-cash-value-vs-replacement.
      {
        source: '/guides/total-loss-dispute/actual-cash-value-of-car',
        destination: '/en/guides/total-loss-dispute/actual-cash-value-vs-replacement',
        permanent: true,
      },
      {
        source: '/:locale(en|es)/guides/total-loss-dispute/actual-cash-value-of-car',
        destination: '/:locale/guides/total-loss-dispute/actual-cash-value-vs-replacement',
        permanent: true,
      },
      // Blog is English-only (SEObot); redirect /es/blog/* directly to /en/blog/*
      {
        source: '/es/blog',
        destination: '/en/blog',
        permanent: true,
      },
      {
        source: '/es/blog/:path*',
        destination: '/en/blog/:path*',
        permanent: true,
      },
    ];
  },
}

module.exports = withNextIntl(nextConfig);
