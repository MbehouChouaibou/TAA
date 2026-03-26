// /lib/actions/users.actions.ts

import { authAction } from "@/actions/authAction";

export function getUsers(token?: string) {
  return authAction("/users", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}