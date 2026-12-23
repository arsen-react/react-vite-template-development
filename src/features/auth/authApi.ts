import { saveToken } from "@/api";
import type { LoginRequest, LoginResponse } from "@/types";

// Fake until there is a backend: accepts any login and sends nothing
async function requestLogin(
  _credentials: LoginRequest,
): Promise<LoginResponse> {
  return { token: "fake-token" };
}

export async function login(credentials: LoginRequest) {
  const { token } = await requestLogin(credentials);
  saveToken(token);
}
