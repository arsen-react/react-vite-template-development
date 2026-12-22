import { apiClient } from "@/api";
import { USERS_API } from "@/constants";
import type { User } from "@/types";

export async function getUsers(signal?: AbortSignal) {
  const { data } = await apiClient.get<User[]>(USERS_API.list, { signal });
  return data;
}
