import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons";
import { Button, Layout, Menu } from "antd";
import { useState } from "react";
import { Outlet, useLocation } from "react-router";
import styles from "./AdminLayout.module.css";
import { navItems } from "./navItems";

const { Content, Header, Sider } = Layout;

export function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const { pathname } = useLocation();

  return (
    <Layout hasSider className={styles.root}>
      <Sider
        className={styles.sider}
        theme="light"
        trigger={null}
        collapsible
        collapsed={collapsed}
      >
        <img className={styles.logo} src="/vite.svg" alt="Logo" />
        <Menu mode="inline" selectedKeys={[pathname]} items={navItems} />
      </Sider>
      <Layout>
        <Header className={styles.header}>
          <Button
            type="text"
            aria-label={collapsed ? "Expand menu" : "Collapse menu"}
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed((value) => !value)}
          />
        </Header>
        <Content className={styles.content}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}
