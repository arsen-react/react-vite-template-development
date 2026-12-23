import { Button, Result } from "antd";
import { useTranslation } from "react-i18next";
import { useRouteError } from "react-router";

export function ErrorPage() {
  const error = useRouteError();
  const { t } = useTranslation();

  return (
    <Result
      status="error"
      title={t("status.errorTitle")}
      subTitle={t("status.errorHint")}
      extra={
        <Button type="primary" onClick={() => window.location.reload()}>
          {t("status.reload")}
        </Button>
      }
    >
      {/* Shown to developers only */}
      {import.meta.env.DEV ? String(error) : null}
    </Result>
  );
}
