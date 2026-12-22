import { AuthStorageKey } from "@/enums";

export const getToken = () => localStorage.getItem(AuthStorageKey.Token);

export const saveToken = (token: string) =>
  localStorage.setItem(AuthStorageKey.Token, token);

export const clearToken = () => localStorage.removeItem(AuthStorageKey.Token);
