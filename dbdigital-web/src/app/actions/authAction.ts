// src/actions/authAction.ts
// Client-side fetch helper for public auth endpoints (login, refresh)
// Does NOT need a token — used before the user is authenticated

import { api } from "@/lib/api/bff";

export async function authAction(
  endpoint: string,
  options: RequestInit = {}
) {
  const { method, body, headers } = options;
  const normalizedHeaders =
    headers instanceof Headers
      ? Object.fromEntries(headers.entries())
      : Array.isArray(headers)
      ? Object.fromEntries(headers)
      : (headers as Record<string, string> | undefined);

  try {
    const response = await api.request({
      url: endpoint,
      method,
      data: body,
      headers: {
        "Content-Type": "application/json",
        ...(normalizedHeaders || {}),
      },
    });

    return response.data;
  } catch (error: unknown) {
    if (error instanceof Error) throw error;
    throw new Error("Request failed");
  }
}
