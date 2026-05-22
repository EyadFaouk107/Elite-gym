import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { copy } from "./copy";

// Construct translations structure dynamically from copy
const resources = {
  en: {
    translation: copy.en,
  },
  ar: {
    translation: copy.ar,
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "ar", // Default to Arabic as per Egyptian gym branding guidelines
    fallbackLng: "en",
    interpolation: {
      escapeValue: false, // React already safe from XSS
    },
  });

export default i18n;
