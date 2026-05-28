import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import {initReactI18next} from "react-i18next";
import {LocalesConfig} from "@/configs/locales.config";
import Backend from 'i18next-fs-backend';
import resourcesToBackend from 'i18next-resources-to-backend';

i18n
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .use(resourcesToBackend((l: string, n: string) => import(`@/locales/${l}/${n}.json`)))
  .init(
    {
      debug: false, //import.meta.env.MODE === 'development',
      keySeparator: '.',
      lng: LocalesConfig.primaryLanguage,
      fallbackLng: LocalesConfig.primaryLanguage,
      ns: ['common'],
      interpolation: { escapeValue: false },
      react: { useSuspense: true },
    }
  );
