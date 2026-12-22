import type { LoaderFunctionArgs } from "react-router";
import { getPosts, getUsers } from "@/features";

export async function postsLoader({ request }: LoaderFunctionArgs) {
  const pageParam = Number(new URL(request.url).searchParams.get("page"));
  const page = Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1;

  const [posts, users] = await Promise.all([
    getPosts(page, request.signal),
    getUsers(request.signal),
  ]);
  return { page, posts, users };
}
