import type { AuthRole } from "./auth";

export type User = {
  id: number;
  email: string;
  roles: AuthRole[];
  enabled: boolean;
};
