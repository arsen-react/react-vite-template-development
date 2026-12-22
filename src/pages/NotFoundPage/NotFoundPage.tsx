import { Button, Result } from "antd";
import { useNavigate } from "react-router";
import { paths } from "@/config";

export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <Result
      status="404"
      title="Page not found"
      subTitle="Check the address, or go back to the home page."
      extra={
        <Button type="primary" onClick={() => void navigate(paths.home)}>
          Go to home page
        </Button>
      }
    />
  );
}
