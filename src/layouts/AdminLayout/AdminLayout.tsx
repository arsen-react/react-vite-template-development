import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons";
import { Button, Layout, Menu, Spin } from "antd";
import { useState } from "react";
import { Outlet, useLocation, useNavigation } from "react-router";
import styles from "./AdminLayout.module.css";
import { navItems } from "./navItems";

const { Content, Header, Sider } = Layout;

export function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const { pathname } = useLocation();
  const navigation = useNavigation();

  return (
    <Layout hasSider className={styles.root}>
      <a className={styles.skipLink} href="#main-content">
        Skip to content
      </a>
      <Sider
        className={styles.sider}
        theme="light"
        trigger={null}
        collapsible
        collapsed={collapsed}
        breakpoint="md"
        onBreakpoint={setCollapsed}
      >
        <img
          className={styles.logo}
          src="/logo.svg"
          alt="Logo"
          width={32}
          height={32}
        />
        <nav aria-label="Main">
          <Menu mode="inline" selectedKeys={[pathname]} items={navItems} />
        </nav>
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
        <Content id="main-content" tabIndex={-1} className={styles.content}>
          <Spin spinning={navigation.state === "loading"} delay={200}>
            <Outlet />
          </Spin>
        </Content>
      </Layout>
    </Layout>
  );
}
