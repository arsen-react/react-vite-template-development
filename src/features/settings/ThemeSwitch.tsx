import { MoonOutlined, SunOutlined } from "@ant-design/icons";
import { Button } from "antd";
import { useTranslation } from "react-i18next";
import { ThemeMode } from "@/enums";
import { setThemeMode, useThemeMode } from "./themeMode";

export function ThemeSwitch() {
  const { t } = useTranslation();
  const isDark = useThemeMode() === ThemeMode.Dark;

  return (
    <Button
      type="text"
      aria-label={t(
        isDark ? "settings.useLightTheme" : "settings.useDarkTheme",
      )}
      icon={isDark ? <SunOutlined /> : <MoonOutlined />}
      onClick={() => setThemeMode(isDark ? ThemeMode.Light : ThemeMode.Dark)}
    />
  );
}
