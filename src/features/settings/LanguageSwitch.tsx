import { GlobalOutlined } from "@ant-design/icons";
import { Button, Dropdown, type MenuProps } from "antd";
import { useTranslation } from "react-i18next";
import { LANGUAGE_NAMES } from "@/constants";
import { Language, SettingsStorageKey } from "@/enums";

const items: MenuProps["items"] = Object.values(Language).map((language) => ({
  key: language,
  label: <span lang={language}>{LANGUAGE_NAMES[language]}</span>,
}));

export function LanguageSwitch() {
  const { t, i18n } = useTranslation();
  const name = LANGUAGE_NAMES[i18n.language as Language];

  const changeLanguage = (language: string) => {
    localStorage.setItem(SettingsStorageKey.Language, language);
    void i18n.changeLanguage(language);
  };

  return (
    <Dropdown
      trigger={["click"]}
      menu={{
        items,
        selectable: true,
        selectedKeys: [i18n.language],
        onClick: ({ key }) => changeLanguage(key),
      }}
    >
      <Button
        type="text"
        icon={<GlobalOutlined />}
        aria-label={t("settings.language", { name })}
      >
        {name}
      </Button>
    </Dropdown>
  );
}
