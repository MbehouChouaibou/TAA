// src/lib/middleware/auth.ts
import { cookies } from "next/headers";

/** Returns the access token from httpOnly cookie — server-side only */
export async function getToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get("access_token")?.value ?? null;
}

/** Returns parsed roles from cookie — server-side only */
export async function getUserRoles(): Promise<string[]> {
  const cookieStore = await cookies();
  const raw = cookieStore.get("user_roles")?.value;
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}