import type { AuthRole } from "./auth";

export type User = {
  id: number;
  email: string;
  roles: AuthRole[];
  enabled: boolean;
};

export type BackendUser = {
  id: number | string;
  email: string;
  enabled: boolean;
  roles?: string[] | string;
  role?: string[] | string;
};
