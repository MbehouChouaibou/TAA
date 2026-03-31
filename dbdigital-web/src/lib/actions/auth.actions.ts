// src/lib/actions/auth.actions.ts
import { api } from "@/lib/api/bff";
import { actionRoutes } from "@/lib/routes/action-routes";
import type {
  ActionResponse,
  LoginActionResponse,
  LoginCredentials,
  RefreshActionResponse,
  RegisterPayload,
} from "@/types/auth";

const getActionErrorMessage = (error: unknown, fallback: string) =>
  error instanceof Error ? error.message : fallback;

export async function login(data: LoginCredentials): Promise<LoginActionResponse> {
  try {
    const response = await api.post<LoginActionResponse>(actionRoutes.auth.login, data);
    return response.data;
  } catch (error: unknown) {
    throw new Error(getActionErrorMessage(error, "Login failed"));
  }
}

export async function logout(): Promise<void> {
  try {
    await api.post(actionRoutes.auth.logout);
  } catch (error: unknown) {
    throw new Error(getActionErrorMessage(error, "Logout failed"));
  }
}

export async function refreshToken(): Promise<RefreshActionResponse> {
  try {
    const response = await api.get<RefreshActionResponse>(actionRoutes.auth.refresh);
    return response.data;
  } catch (error: unknown) {
    throw new Error(getActionErrorMessage(error, "Session expired"));
  }
}

export async function register(data: RegisterPayload): Promise<ActionResponse> {
  try {
    const response = await api.post<ActionResponse>(actionRoutes.auth.register, data);
    return response.data;
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Registration failed";

    throw new Error(message);
  }
}
