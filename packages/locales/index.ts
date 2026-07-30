// packages/locales/index.ts
import enAboutUs from './en/aboutUs.json';
import enCommon from './en/common.json';
import enHowItWorks from './en/howItWorks.json';
import enLandingPage from './en/landingPage.json';
import enMediaCoverage from './en/mediaCoverage.json';

export const resources = {
  en: {
    common: enCommon,
    aboutUs: enAboutUs,
    landingPage: enLandingPage,
    mediaCoverage: enMediaCoverage,
    howItWorks: enHowItWorks,
  },
} as const;

export type SupportedLocales = keyof typeof resources;
export const defaultLocale: SupportedLocales = 'en';
