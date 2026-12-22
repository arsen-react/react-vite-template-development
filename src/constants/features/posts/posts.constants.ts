export const POSTS_API = {
  list: "/posts",
  byId: (id: number) => `/posts/${id}`,
} as const;

export const POSTS_PAGE_SIZE = 10;
