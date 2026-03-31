// /hooks/useUsers.ts
import { api } from "@/lib/api/bff";
import { actionRoutes } from "@/lib/routes/action-routes";
import type { User } from "@/types/user";

export async function useUsers() {
  try {
    const response = await api.get<{ success: boolean; data: User[] }>(
      actionRoutes.users.list
    );
    return response.data.data;
  } catch (error: unknown) {
    if (error instanceof Error) throw error;
    throw new Error("Failed to load users");
  }
}
