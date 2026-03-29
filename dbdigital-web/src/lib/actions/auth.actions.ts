// src/lib/actions/auth.actions.ts
import { api } from "@/lib/actions/bff";

type AuthUser = {
  email: string;
  roles: string[];
};

type LoginResponse = {
  error?: string;
  success: boolean;
  redirectTo: string;
  user: AuthUser;
};

type RefreshResponse = {
  success: boolean;
  accessToken?: string;
  user?: AuthUser;
  error?: string;
};

export async function login(data: {
  email: string;
  password: string;
}): Promise<LoginResponse> {
  try {
    const response = await api.post<LoginResponse>("/actions/auth/login", data);
    return response.data;
  } catch (error: any) {
    const message =
      error?.response?.data?.error ||
      error?.message ||
      "Login failed";

    throw new Error(message);
  }
}

export async function logout(): Promise<void> {
  try {
    await api.post("/actions/auth/logout");
  } catch (error: any) {
    const message =
      error?.response?.data?.error ||
      error?.message ||
      "Logout failed";

    throw new Error(message);
  }
}

export async function refreshToken(): Promise<RefreshResponse> {
  try {
    const response = await api.get<RefreshResponse>("/actions/auth/refresh");
    return response.data;
  } catch (error: any) {
    const message =
      error?.response?.data?.error ||
      error?.message ||
      "Session expired";

    throw new Error(message);
  }
}