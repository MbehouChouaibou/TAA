// src/lib/actions/users.actions.ts
import { apiClient } from "./api.client";
import type { BackendUser, User } from "@/types/user";
import { normalizeRole } from "@/lib/actions/backend-auth";
import { env } from "@/lib/env";

const toRoleArray = (value: BackendUser["roles"] | BackendUser["role"]) => {
  if (Array.isArray(value)) return value;
  if (typeof value === "string" && value.trim()) return [value];
  return [];
};

export const normalizeBackendUser = (user: BackendUser): User => ({
  id: Number(user.id),
  email: user.email,
  enabled: user.enabled,
  roles: [
    ...toRoleArray(user.roles),
    ...toRoleArray(user.role),
  ]
    .map((role) => normalizeRole(role))
    .filter((role): role is User["roles"][number] => Boolean(role)),
});

export async function getUsers(): Promise<User[]> {
  const data = await apiClient<BackendUser[]>(env.AUTH_ADMIN_USERS_PATH);

  return data.map(normalizeBackendUser);
}
