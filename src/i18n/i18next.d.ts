import "i18next";
import type en from "./locales/en.json";

// Makes TypeScript report unknown translation keys
declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "translation";
    resources: { translation: typeof en };
  }
}
