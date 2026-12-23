// Export a loader, not the layout, so pages without it do not download it
export const loadAdminLayout = async () =>
  (await import("./AdminLayout")).AdminLayout;
