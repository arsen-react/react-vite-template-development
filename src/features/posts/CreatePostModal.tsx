import { App, Form, Input, Modal, Select } from "antd";
import { useId, useState } from "react";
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
  const { message } = App.useApp();
  const formId = useId();
  const [saving, setSaving] = useState(false);

  const handleFinish = async (values: NewPost) => {
    setSaving(true);
    try {
      await createPost(values);
      message.success("Post created");
      onCreated();
    } catch {
      message.error("The post was not created. Try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      title="Create post"
      open={open}
      okText="Create post"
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
          label="Author"
          rules={[{ required: true, message: "Choose an author" }]}
        >
          <Select
            options={users.map(({ id, name }) => ({ value: id, label: name }))}
          />
        </Form.Item>
        <Form.Item
          name="title"
          label="Title"
          rules={[
            { required: true, whitespace: true, message: "Enter a title" },
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="body"
          label="Text"
          rules={[{ required: true, whitespace: true, message: "Enter text" }]}
        >
          <Input.TextArea rows={4} />
        </Form.Item>
      </Form>
    </Modal>
  );
}
