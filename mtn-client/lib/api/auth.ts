import { API_PATHS } from "@/lib/config";
import { apiClient } from "@/lib/api/client";
import type { AuthUser, LoginPayload, RegisterPayload } from "@/types/auth";

type AuthResponse = {
  token: string;
  username: string;
  role: string; // Backend sends "ROLE_ADMIN" or "ROLE_USER"
};

function parseRole(roleFromBackend: string): "ADMIN" | "USER" {
  // Remove "ROLE_" prefix if present
  const role = roleFromBackend.replace("ROLE_", "").toUpperCase();
  return role === "ADMIN" ? "ADMIN" : "USER";
}

export async function login(payload: LoginPayload): Promise<AuthUser> {
  const { data } = await apiClient.post<AuthResponse>(API_PATHS.login, payload);

  if (!data.token) {
    throw new Error("Token was not returned by the login API");
  }

  return {
    token: data.token,
    username: data.username,
    role: parseRole(data.role),
  };
}

export async function register(payload: RegisterPayload): Promise<AuthUser> {
  const { data } = await apiClient.post<AuthResponse>(API_PATHS.signup, payload);

  if (!data.token) {
    throw new Error("Token was not returned by the signup API");
  }

  return {
    token: data.token,
    username: data.username,
    role: parseRole(data.role),
  };
}
