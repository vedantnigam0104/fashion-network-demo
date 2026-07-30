// apps/web/src/i18n.ts
'use client';

import { defaultLocale, resources } from '@shared/locales';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources,
    lng: defaultLocale,
    fallbackLng: defaultLocale,
    interpolation: { escapeValue: false },
  });
}

export default i18n;
