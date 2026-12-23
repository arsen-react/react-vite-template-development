export { ErrorPage } from "./ErrorPage";
export { LoadingPage } from "./LoadingPage";

// Export loaders, not pages, so each page downloads only when opened
export const loadHomePage = async () => (await import("./HomePage")).HomePage;
export const loadLoginPage = async () =>
  (await import("./LoginPage")).LoginPage;
export const loadDashboardPage = async () =>
  (await import("./DashboardPage")).DashboardPage;
export const loadPostsPage = async () =>
  (await import("./PostsPage")).PostsPage;
export const loadPostsLoader = async () =>
  (await import("./PostsPage")).postsLoader;
export const loadNotFoundPage = async () =>
  (await import("./NotFoundPage")).NotFoundPage;
