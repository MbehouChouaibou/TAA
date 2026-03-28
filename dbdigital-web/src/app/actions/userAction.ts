// src/actions/userAction.ts
// Client-side — calls the BFF /actions/auth/users route
import { api } from "@/lib/api/bff";
import type { User } from "@/types/user";

export async function fetchUsers(): Promise<User[]> {
  try {
    const response = await api.get<{ success: boolean; data: User[] }>(
      "/actions/auth/users"
    );
    return response.data.data;
  } catch (error: unknown) {
    if (error instanceof Error) throw error;
    throw new Error("Failed to fetch users");
  }
}
