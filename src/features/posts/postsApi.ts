import { apiClient } from "@/api";
import { POSTS_API, POSTS_PAGE_SIZE } from "@/constants";
import type { NewPost, Paginated, Post } from "@/types";

export async function getPosts(
  page: number,
  signal?: AbortSignal,
): Promise<Paginated<Post>> {
  const { data, headers } = await apiClient.get<Post[]>(POSTS_API.list, {
    params: { _page: page, _limit: POSTS_PAGE_SIZE },
    signal,
  });
  return { items: data, total: Number(headers["x-total-count"]) };
}

export async function createPost(post: NewPost) {
  const { data } = await apiClient.post<Post>(POSTS_API.list, post);
  return data;
}

export async function deletePost(id: number) {
  await apiClient.delete(POSTS_API.byId(id));
}
