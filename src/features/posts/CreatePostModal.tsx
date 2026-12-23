import { App, Form, Input, Modal, Select } from "antd";
import { useId, useState } from "react";
import { useTranslation } from "react-i18next";
import type { NewPost, User } from "@/types";
import { createPost } from "./postsApi";

interface CreatePostModalProps {
  open: boolean;
  users: User[];
  onClose: () => void;
  onCreated: () => void;
}

export function CreatePostModal({
  open,
  users,
  onClose,
  onCreated,
}: CreatePostModalProps) {
  const { t } = useTranslation();
  const { message } = App.useApp();
  const formId = useId();
  const [saving, setSaving] = useState(false);

  const handleFinish = async (values: NewPost) => {
    setSaving(true);
    try {
      await createPost(values);
      message.success(t("posts.created"));
      onCreated();
    } catch {
      message.error(t("posts.createFailed"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      title={t("posts.create")}
      open={open}
      okText={t("posts.create")}
      okButtonProps={{ htmlType: "submit", form: formId }}
      confirmLoading={saving}
      mask={{ closable: false }}
      destroyOnHidden
      onCancel={onClose}
    >
      <Form<NewPost>
        id={formId}
        layout="vertical"
        autoComplete="off"
        scrollToFirstError={{ focus: true }}
        onFinish={handleFinish}
      >
        <Form.Item
          name="userId"
          label={t("posts.author")}
          rules={[{ required: true, message: t("posts.authorRequired") }]}
        >
          <Select
            options={users.map(({ id, name }) => ({ value: id, label: name }))}
          />
        </Form.Item>
        <Form.Item
          name="title"
          label={t("posts.postTitle")}
          rules={[
            {
              required: true,
              whitespace: true,
              message: t("posts.postTitleRequired"),
            },
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="body"
          label={t("posts.text")}
          rules={[
            {
              required: true,
              whitespace: true,
              message: t("posts.textRequired"),
            },
          ]}
        >
          <Input.TextArea rows={4} />
        </Form.Item>
      </Form>
    </Modal>
  );
}
