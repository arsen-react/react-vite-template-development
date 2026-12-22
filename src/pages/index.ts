export { ErrorPage } from "./ErrorPage";
export { LoadingPage } from "./LoadingPage";

// Export loaders, not pages, so each page downloads only when opened
export const loadHomePage = async () => (await import("./HomePage")).HomePage;
export const loadDashboardPage = async () =>
  (await import("./DashboardPage")).DashboardPage;
export const loadNotFoundPage = async () =>
  (await import("./NotFoundPage")).NotFoundPage;
