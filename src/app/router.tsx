import { createBrowserRouter } from "react-router";
import { paths } from "@/config";
import { AdminLayout } from "@/layouts";
import {
  ErrorPage,
  loadDashboardPage,
  loadHomePage,
  LoadingPage,
  loadNotFoundPage,
} from "@/pages";

export const router = createBrowserRouter([
  {
    ErrorBoundary: ErrorPage,
    HydrateFallback: LoadingPage,
    children: [
      { path: paths.home, lazy: { Component: loadHomePage } },
      {
        Component: AdminLayout,
        children: [
          { path: paths.dashboard, lazy: { Component: loadDashboardPage } },
        ],
      },
      { path: "*", lazy: { Component: loadNotFoundPage } },
    ],
  },
]);
