export const env = {
  // Test API, used until VITE_API_URL is set
  apiUrl:
    import.meta.env.VITE_API_URL ?? "https://jsonplaceholder.typicode.com/",
};
