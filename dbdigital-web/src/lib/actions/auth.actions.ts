// /lib/actions/auth.actions.ts

import { authAction } from "@/actions/authAction";

export function login(data: { email: string; password: string }) {
  return authAction("/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function refreshToken() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/refresh`,
    {
      method: "POST",
      credentials: "include",
    }
  );

  if (!res.ok) {
    throw new Error("Session expired");
  }

  return res.json();
}