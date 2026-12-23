import { Alert, App, Button, Popconfirm, Table, type TableProps } from "antd";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useLoaderData, useRevalidator, useSearchParams } from "react-router";
import { POSTS_PAGE_SIZE } from "@/constants";
import { CreatePostModal, deletePost } from "@/features";
import type { Post } from "@/types";
import type { postsLoader } from "./postsLoader";
import styles from "./PostsPage.module.css";

export function PostsPage() {
  const { page, posts, users } = useLoaderData<typeof postsLoader>();
  const { revalidate } = useRevalidator();
  const [, setSearchParams] = useSearchParams();
  const { t } = useTranslation();
  const { message } = App.useApp();
  const [creating, setCreating] = useState(false);

  const authorNames = new Map(users.map(({ id, name }) => [id, name]));

  const openPage = (next: number) => setSearchParams({ page: String(next) });

  const handleCreated = () => {
    setCreating(false);
    void revalidate();
  };

  const handleDelete = async (id: number) => {
    try {
      await deletePost(id);
      message.success(t("posts.deleted"));
      // The last post on a page is gone, so that page no longer exists
      if (posts.items.length === 1 && page > 1) openPage(page - 1);
      else void revalidate();
    } catch {
      message.error(t("posts.deleteFailed"));
    }
  };

  const columns: TableProps<Post>["columns"] = [
    { title: t("posts.columnTitle"), dataIndex: "title" },
    {
      title: t("posts.columnAuthor"),
      dataIndex: "userId",
      width: 220,
      render: (userId: number) =>
        authorNames.get(userId) ?? t("posts.unknownAuthor"),
    },
    {
      title: t("posts.columnActions"),
      key: "actions",
      width: 120,
      render: (_, { id, title }) => (
        <Popconfirm
          title={t("posts.deleteConfirm")}
          okText={t("posts.delete")}
          onConfirm={() => handleDelete(id)}
        >
          <Button
            danger
            size="small"
            aria-label={t("posts.deletePost", { title })}
          >
            {t("posts.delete")}
          </Button>
        </Popconfirm>
      ),
    },
  ];

  return (
    <>
      <div className={styles.toolbar}>
        <h1>{t("posts.title")}</h1>
        <Button type="primary" onClick={() => setCreating(true)}>
          {t("posts.create")}
        </Button>
      </div>
      <Alert
        className={styles.notice}
        type="info"
        showIcon
        title={t("posts.testApiNotice")}
      />
      <Table
        className={styles.table}
        rowKey="id"
        columns={columns}
        dataSource={posts.items}
        locale={{ emptyText: t("posts.empty") }}
        scroll={{ x: 640 }}
        pagination={{
          current: page,
          pageSize: POSTS_PAGE_SIZE,
          total: posts.total,
          showSizeChanger: false,
          onChange: openPage,
        }}
      />
      <CreatePostModal
        open={creating}
        users={users}
        onClose={() => setCreating(false)}
        onCreated={handleCreated}
      />
    </>
  );
}
