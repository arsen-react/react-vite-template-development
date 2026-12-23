import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { paths } from "@/config";
import { LanguageSwitch, LoginForm, ThemeSwitch } from "@/features";
import styles from "./LoginPage.module.css";

export function LoginPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <main className={styles.root}>
      <div className={styles.settings}>
        <LanguageSwitch />
        <ThemeSwitch />
      </div>
      <div className={styles.panel}>
        <img src="/logo.svg" alt="" width={48} height={48} />
        <h1 className={styles.title}>{t("login.title")}</h1>
        <LoginForm
          onLoggedIn={() => navigate(paths.dashboard, { replace: true })}
        />
      </div>
    </main>
  );
}
