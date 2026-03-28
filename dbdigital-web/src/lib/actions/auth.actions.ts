// src/lib/actions/auth.actions.ts
import type { LoginCredentials, LoginResponse } from "@/types/auth";
import { api } from "@/lib/api/bff";

export async function login(data: LoginCredentials): Promise<LoginResponse> {
  try {
    const response = await api.post<LoginResponse>("/actions/auth/login", data);
    return response.data;
  } catch (error: unknown) {
    if (error instanceof Error) throw error;
    throw new Error("Login failed");
  }
}

export async function logout() {
  try {
    await api.post("/actions/auth/Logout");
  } catch (error: unknown) {
    if (error instanceof Error) throw error;
    throw new Error("Logout failed");
  }
}

export async function refreshToken() {
  try {
    const response = await api.get("/actions/auth/refresh");
    return response.data;
  } catch (error: unknown) {
    if (error instanceof Error) throw error;
    throw new Error("Session expired");
  }
}
