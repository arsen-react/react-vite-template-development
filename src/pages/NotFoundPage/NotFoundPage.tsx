import { Button, Result } from "antd";
import { useHref, useLinkClickHandler } from "react-router";
import { paths } from "@/config";

export function NotFoundPage() {
  const homeHref = useHref(paths.home);
  const openHome = useLinkClickHandler<HTMLElement>(paths.home);

  return (
    <Result
      status="404"
      title="Page not found"
      subTitle="Check the address, or go back to the home page."
      extra={
        <Button type="primary" href={homeHref} onClick={openHome}>
          Go to home page
        </Button>
      }
    />
  );
}
