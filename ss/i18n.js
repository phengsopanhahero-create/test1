import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from './src/assets/locales/en.json';
import km from './src/assets/locales/km.json';
import zh from './src/assets/locales/zh.json';

i18n
  .use(LanguageDetector) // Detects user language
  .use(initReactI18next) // Passes i18n instance to React
  .init({
    resources: {
      en: { translation: en },
      km: { translation: km },
      zh: { translation: zh },
    },
    fallbackLng: 'en', // Default language
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
    interpolation: {
      escapeValue: false, // React already escapes values
    },
  });

export default i18n;