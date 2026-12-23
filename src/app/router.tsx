import { createBrowserRouter } from "react-router";
import { paths } from "@/config";
import { loadAdminLayout } from "@/layouts";
import {
  ErrorPage,
  loadDashboardPage,
  loadHomePage,
  LoadingPage,
  loadLoginPage,
  loadNotFoundPage,
  loadPostsLoader,
  loadPostsPage,
} from "@/pages";

export const router = createBrowserRouter([
  {
    ErrorBoundary: ErrorPage,
    HydrateFallback: LoadingPage,
    children: [
      { path: paths.login, lazy: { Component: loadLoginPage } },
      {
        lazy: { Component: loadAdminLayout },
        children: [
          {
            // Keeps the sidebar visible when a page fails
            ErrorBoundary: ErrorPage,
            children: [
              { path: paths.home, lazy: { Component: loadHomePage } },
              { path: paths.dashboard, lazy: { Component: loadDashboardPage } },
              {
                path: paths.posts,
                lazy: { Component: loadPostsPage, loader: loadPostsLoader },
              },
            ],
          },
        ],
      },
      { path: "*", lazy: { Component: loadNotFoundPage } },
    ],
  },
]);
