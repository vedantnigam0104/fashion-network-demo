import path from 'path';

const nextI18NextConfig = {
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },
  localePath: path.resolve(process.cwd(), '../../packages/locales'),
};

export default nextI18NextConfig;
