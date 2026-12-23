import {
  DashboardOutlined,
  FileTextOutlined,
  HomeOutlined,
} from "@ant-design/icons";
import { paths } from "@/config";

// Labels are translation keys
export const navItems = [
  { path: paths.home, icon: <HomeOutlined />, label: "nav.home" },
  {
    path: paths.dashboard,
    icon: <DashboardOutlined />,
    label: "nav.dashboard",
  },
  { path: paths.posts, icon: <FileTextOutlined />, label: "nav.posts" },
] as const;
