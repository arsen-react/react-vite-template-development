import { Button, Result } from "antd";
import { useTranslation } from "react-i18next";
import { useHref, useLinkClickHandler } from "react-router";
import { paths } from "@/config";

export function NotFoundPage() {
  const { t } = useTranslation();
  const homeHref = useHref(paths.home);
  const openHome = useLinkClickHandler<HTMLElement>(paths.home);

  return (
    <Result
      status="404"
      title={t("status.notFoundTitle")}
      subTitle={t("status.notFoundHint")}
      extra={
        <Button type="primary" href={homeHref} onClick={openHome}>
          {t("status.goHome")}
        </Button>
      }
    />
  );
}
