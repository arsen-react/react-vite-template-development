import { Alert, Button, Form, Input } from "antd";
import { useState } from "react";
import type { LoginRequest } from "@/types";
import { login } from "./authApi";

interface LoginFormProps {
  onLoggedIn: () => void;
}

export function LoginForm({ onLoggedIn }: LoginFormProps) {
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
        label="Email"
        validateTrigger="onBlur"
        rules={[
          { required: true, message: "Enter your email" },
          {
            type: "email",
            message: "Enter a valid email, such as name@example.com",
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
        label="Password"
        rules={[{ required: true, message: "Enter your password" }]}
      >
        <Input.Password name="password" autoComplete="current-password" />
      </Form.Item>
      {failed ? (
        <Form.Item>
          <Alert
            type="error"
            showIcon
            title="Login failed. Check your email and password, then try again."
          />
        </Form.Item>
      ) : null}
      <Button type="primary" htmlType="submit" block loading={loading}>
        Log in
      </Button>
    </Form>
  );
}
