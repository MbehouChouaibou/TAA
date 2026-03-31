// src/lib/actions/api.client.ts
// Server-side only — used in Server Components and Route Handlers
import { cookies } from "next/headers";
import { env } from "@/lib/env";
import { refreshSessionFromBackend } from "@/lib/actions/refresh-session";

export async function apiClient<T = unknown>(
  endpoint: string,
  options: RequestInit = {},
  retry = true
): Promise<T> {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("access_token")?.value;
  const refreshToken = cookieStore.get("refresh_token")?.value;

  const request = (token?: string) =>
    fetch(`${env.BACKEND_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers || {}),
      },
    });

  let res = await request(accessToken);

  if (res.status === 401 && retry && refreshToken) {
    const nextSession = await refreshSessionFromBackend(refreshToken);

    if (!nextSession) {
      throw new Error("Session expired");
    }

    res = await request(nextSession.accessToken);
  }

  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<T>;
}
