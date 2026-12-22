import {
  DashboardOutlined,
  FileTextOutlined,
  HomeOutlined,
} from "@ant-design/icons";
import type { MenuProps } from "antd";
import { Link } from "react-router";
import { paths } from "@/config";

// Each key is the route path, so the active page can be highlighted
export const navItems: MenuProps["items"] = [
  {
    key: paths.home,
    icon: <HomeOutlined />,
    label: <Link to={paths.home}>Home</Link>,
  },
  {
    key: paths.dashboard,
    icon: <DashboardOutlined />,
    label: <Link to={paths.dashboard}>Dashboard</Link>,
  },
  {
    key: paths.posts,
    icon: <FileTextOutlined />,
    label: <Link to={paths.posts}>Posts</Link>,
  },
];
