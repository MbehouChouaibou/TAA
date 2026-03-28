// src/lib/actions/users.actions.ts
import { apiClient } from "./api.client";
import type { User } from "@/types/user";

export async function getUsers(): Promise<User[]> {
  const data = await apiClient<{ success: boolean; data: User[] }>(
    "/api/auth/users"
  );
  return data.data;
}
