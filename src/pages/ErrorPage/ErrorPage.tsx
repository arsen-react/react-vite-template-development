import { Button, Result } from "antd";
import { useRouteError } from "react-router";

export function ErrorPage() {
  const error = useRouteError();

  return (
    <Result
      status="error"
      title="This page could not be loaded"
      subTitle="Reload the page to try again."
      extra={
        <Button type="primary" onClick={() => window.location.reload()}>
          Reload page
        </Button>
      }
    >
      {/* Shown to developers only */}
      {import.meta.env.DEV ? String(error) : null}
    </Result>
  );
}
