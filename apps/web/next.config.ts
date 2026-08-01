import type { NextConfig } from 'next';
import nextI18NextConfig from './next-i18next.config';

const nextConfig: NextConfig = {
  i18n: nextI18NextConfig.i18n,
  reactStrictMode: true,
   eslint: {
    ignoreDuringBuilds: true,
  },
  swcMinify: true,
  transpilePackages: ['@shared/ui', '@shared/locales', '@shared/query'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'storage.googleapis.com',
      },
      {
        protocol: 'https',
        hostname: 'gs.media.stg.trendsapio.com',
      },
      {
        protocol: 'https',
        hostname: 'tsp.stage.trendsapio.com',
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'https://dts-api.trendsapio.com/:path*', // backend
      },
    ];
  },
};

export default nextConfig;
