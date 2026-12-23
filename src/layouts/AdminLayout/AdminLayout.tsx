import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons";
import { Button, Layout, Menu, Spin } from "antd";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, Outlet, useLocation, useNavigation } from "react-router";
import { LanguageSwitch, ThemeSwitch } from "@/features";
import styles from "./AdminLayout.module.css";
import { navItems } from "./navItems";

const { Content, Header, Sider } = Layout;

export function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const { pathname } = useLocation();
  const navigation = useNavigation();
  const { t } = useTranslation();

  // Each key is the route path, so the active page can be highlighted
  const menuItems = navItems.map(({ path, icon, label }) => ({
    key: path,
    icon,
    label: <Link to={path}>{t(label)}</Link>,
  }));

  return (
    <Layout hasSider className={styles.root}>
      <a className={styles.skipLink} href="#main-content">
        {t("nav.skipToContent")}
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
          alt={t("nav.logo")}
          width={32}
          height={32}
        />
        <nav aria-label={t("nav.main")}>
          <Menu
            className={styles.menu}
            mode="inline"
            selectedKeys={[pathname]}
            items={menuItems}
          />
        </nav>
      </Sider>
      <Layout>
        <Header className={styles.header}>
          <Button
            type="text"
            aria-label={t(collapsed ? "nav.expandMenu" : "nav.collapseMenu")}
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed((value) => !value)}
          />
          <div className={styles.settings}>
            <LanguageSwitch />
            <ThemeSwitch />
          </div>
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
