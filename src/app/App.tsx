import { App as AntdApp, ConfigProvider } from "antd";
import deDE from "antd/locale/de_DE";
import enUS from "antd/locale/en_US";
import { useTranslation } from "react-i18next";
import { RouterProvider } from "react-router/dom";
import { Language } from "@/enums";
import { useThemeMode } from "@/features";
import { i18n } from "@/i18n";
import { router } from "./router";
import { themes } from "./theme";

// Translates the texts inside Ant Design components
const antdLocales = { [Language.English]: enUS, [Language.German]: deDE };

export function App() {
  const mode = useThemeMode();
  const language = useTranslation(undefined, { i18n }).i18n
    .language as Language;

  return (
    <ConfigProvider theme={themes[mode]} locale={antdLocales[language]}>
      <AntdApp>
        <RouterProvider router={router} />
      </AntdApp>
    </ConfigProvider>
  );
}
