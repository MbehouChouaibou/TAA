// src/lib/actions/api.client.ts
// Server-side only — used in Server Components and Route Handlers
import { cookies } from "next/headers";

const BASE_URL = process.env.BACKEND_URL!;

let isRefreshing = false;
type PendingRequest = {
  resolve: (value: null) => void;
  reject: (error: Error) => void;
};
let pendingQueue: PendingRequest[] = [];

function flushQueue(error: Error | null) {
  pendingQueue.forEach(({ resolve, reject }) => error ? reject(error) : resolve(null));
  pendingQueue = [];
}

const toError = (error: unknown, fallback: string) =>
  error instanceof Error ? error : new Error(fallback);

export async function apiClient<T = unknown>(
  endpoint: string,
  options: RequestInit = {},
  retry = true
): Promise<T> {
  const cookieStore = await cookies();
  const token = cookieStore.get("access_token")?.value;

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });

  if (res.status === 401 && retry) {
    if (!isRefreshing) {
      isRefreshing = true;
      try {
        const refreshRes = await fetch("/actions/auth/refresh", {
          method: "GET",
          credentials: "include",
        });
        if (!refreshRes.ok) throw new Error("Session expired");
        isRefreshing = false;
        flushQueue(null);
      } catch (err: unknown) {
        const refreshError = toError(err, "Session expired");
        isRefreshing = false;
        flushQueue(refreshError);
        throw refreshError;
      }
    }

    await new Promise<null>((resolve, reject) => {
      pendingQueue.push({ resolve, reject });
    });

    return apiClient<T>(endpoint, options, false);
  }

  if (!res.ok) throw new Error(await res.text());
  return res.json() as Promise<T>;
}
