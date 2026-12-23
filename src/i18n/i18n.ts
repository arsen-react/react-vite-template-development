import { createInstance } from "i18next";
import { initReactI18next } from "react-i18next";
import { Language, SettingsStorageKey } from "@/enums";
import de from "./locales/de.json";
import en from "./locales/en.json";

// The type reports a key that is missing in one of the languages
const resources: Record<Language, { translation: typeof en }> = {
  [Language.English]: { translation: en },
  [Language.German]: { translation: de },
};

const supported = Object.values(Language);

function getInitialLanguage() {
  const saved = localStorage.getItem(SettingsStorageKey.Language);
  for (const tag of [saved, ...navigator.languages]) {
    // Browsers add a region, such as de-AT
    const code = tag?.split("-")[0];
    const match = supported.find((language) => language === code);
    if (match) return match;
  }
  return Language.English;
}

export const i18n = createInstance();

i18n.on("languageChanged", (language) => {
  document.documentElement.lang = language;
});

void i18n.use(initReactI18next).init({
  resources,
  lng: getInitialLanguage(),
  fallbackLng: Language.English,
  supportedLngs: supported,
  // The translations are already loaded, so the first render can use them
  initAsync: false,
  // React already escapes values
  interpolation: { escapeValue: false },
});
