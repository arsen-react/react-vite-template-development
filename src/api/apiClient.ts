import axios, { isAxiosError } from "axios";
import { env } from "@/config";
import { AUTH_API, AUTH_TOKEN_HEADER } from "@/constants";
import { HttpStatus } from "@/enums";
import type { RefreshTokenResponse } from "@/types";
import { clearToken, getToken, saveToken } from "./tokenStorage";

export const apiClient = axios.create({ baseURL: env.apiUrl });

let refreshing: Promise<void> | null = null;

async function refreshToken(token: string) {
  try {
    // Plain axios, so a 401 here does not start another refresh
    const { data } = await axios.get<RefreshTokenResponse>(
      AUTH_API.refreshToken,
      { baseURL: env.apiUrl, headers: { [AUTH_TOKEN_HEADER]: token } },
    );
    if (data.token) saveToken(data.token);
  } catch (error) {
    const status = isAxiosError(error) ? error.response?.status : undefined;
    if (status === HttpStatus.Unauthorized || status === HttpStatus.Forbidden) {
      clearToken();
    }
  }
}

apiClient.interceptors.request.use(async (config) => {
  await refreshing;
  const token = getToken();
  if (token) config.headers.set(AUTH_TOKEN_HEADER, token);
  return config;
});

apiClient.interceptors.response.use(undefined, async (error: unknown) => {
  if (!isAxiosError(error) || !error.config) throw error;
  const { config, response } = error;
  const tokenUsed = config.headers.get(AUTH_TOKEN_HEADER);

  // A 401 without a token is a normal answer, such as a wrong password
  if (response?.status !== HttpStatus.Unauthorized || !tokenUsed) throw error;

  // Skip if another request has already refreshed the token
  if (getToken() === tokenUsed) {
    refreshing ??= refreshToken(String(tokenUsed)).finally(() => {
      refreshing = null;
    });
    await refreshing;
  }

  const newToken = getToken();
  if (!newToken || newToken === tokenUsed) throw error;

  // Plain axios, so each request is retried only once
  config.headers.set(AUTH_TOKEN_HEADER, newToken);
  return axios(config);
});
