import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import it from '../locale/it.json';
import en from '../locale/en.json';

i18n.use(initReactI18next).init({
  lng: 'it',
  fallbackLng: 'it',
  resources: {
    it: { translation: it },
    en: { translation: en },
  },
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
