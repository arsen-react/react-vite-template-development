import { Button, Result } from "antd";

export function ErrorPage() {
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
    />
  );
}
