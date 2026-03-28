// src/lib/middleware/roles.ts

export type Role = "ADMINISTRATEUR" | "AGENT" | "CLIENT" | "CHAUFFEUR";

export const ROLE_REDIRECT: Record<Role, string> = {
  ADMINISTRATEUR: "/workspace/admin",
  AGENT:          "/workspace/agent",
  CLIENT:         "/workspace/client",
  CHAUFFEUR:      "/workspace/chauffeur",
};

/** Returns true if the user has at least one of the required roles */
export function hasRole(userRoles: string[], requiredRoles: Role[]): boolean {
  return requiredRoles.some((role) => userRoles.includes(role));
}

/** Throws if the user does not have the required role */
export function requireRole(userRoles: string[], role: Role): void {
  if (!userRoles.includes(role)) {
    throw new Error("Forbidden: insufficient permissions");
  }
}

/** Returns the workspace path for a user's primary role */
export function getWorkspaceForRoles(roles: string[]): string {
  for (const role of roles) {
    const redirect = ROLE_REDIRECT[role as Role];
    if (redirect) return redirect;
  }
  return "/login";
}

/** Safely parses roles from the user_roles cookie */
export function parseRolesFromCookie(raw: string | undefined): string[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}