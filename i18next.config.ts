import { defineConfig } from 'i18next-cli';
import {LocalesConfig} from "./src/configs/locales.config";

/**
 * https://github.com/i18next/i18next-cli
 */
export default defineConfig({
  locales: LocalesConfig.locales.map( language => language.locale),
  extract: {
    outputFormat: 'json',
    primaryLanguage: LocalesConfig.primaryLanguage,
    secondaryLanguages: LocalesConfig.secondaryLanguages,
    removeUnusedKeys: true,
    input: ["src/**/*.{ts,tsx}"],
    output: "src/locales/{{language}}/{{namespace}}.json",
    keySeparator: false,
    preservePatterns: []
  }
});
