import { Alert, Button, Form, Input } from "antd";
import { useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import type { LoginRequest } from "@/types";
import { login } from "./authApi";

interface LoginFormProps {
  onLoggedIn: () => void;
}

export function LoginForm({ onLoggedIn }: LoginFormProps) {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  const handleFinish = async (values: LoginRequest) => {
    setLoading(true);
    setFailed(false);
    try {
      await login(values);
      onLoggedIn();
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form<LoginRequest>
      layout="vertical"
      requiredMark={false}
      // Shows the messages below instead of the browser's own
      noValidate
      scrollToFirstError={{ focus: true }}
      onFinish={handleFinish}
    >
      <Form.Item
        name="email"
        label={t("login.email")}
        // <Trans> also updates visible errors when the language changes
        validateTrigger="onBlur"
        rules={[
          { required: true, message: <Trans i18nKey="login.emailRequired" /> },
          {
            type: "email",
            message: <Trans i18nKey="login.emailInvalid" />,
          },
        ]}
      >
        <Input
          name="email"
          type="email"
          autoComplete="username"
          spellCheck={false}
        />
      </Form.Item>
      <Form.Item
        name="password"
        label={t("login.password")}
        rules={[
          {
            required: true,
            message: <Trans i18nKey="login.passwordRequired" />,
          },
        ]}
      >
        <Input.Password name="password" autoComplete="current-password" />
      </Form.Item>
      {failed ? (
        <Form.Item>
          <Alert type="error" showIcon title={t("login.failed")} />
        </Form.Item>
      ) : null}
      <Button type="primary" htmlType="submit" block loading={loading}>
        {t("login.submit")}
      </Button>
    </Form>
  );
}
