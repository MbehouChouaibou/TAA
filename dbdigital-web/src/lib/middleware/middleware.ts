import { NextRequest, NextResponse } from "next/server";

// ── Public paths — never intercepted ────────────────────────────────────────
const PUBLIC_PATHS = [
  "/auth/login",
  "/auth/create-account",
  "/auth/forgot-password",
  "/actions/auth/login",
  "/actions/auth/logout",
  "/actions/auth/refresh",
  "/_next",
  "/favicon.ico",
];

// ── Role → workspace mapping ─────────────────────────────────────────────────
const ROLE_REDIRECT: Record<string, string> = {
  ADMINISTRATEUR: "/administrateur",
  AGENT:          "/agent",
  CLIENT:         "/client",
  CHAUFFEUR:      "/chauffeur",
};

// ── Which workspaces require which role ──────────────────────────────────────
const WORKSPACE_ROLES: Record<string, string> = {
  "/administrateur": "ADMINISTRATEUR",
  "/agent":          "AGENT",
  "/client":         "CLIENT",
  "/chauffeur":      "CHAUFFEUR",
};

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // 1. Skip public paths
  if (PUBLIC_PATHS.some((p) => pathname.startsWith(p))) {
    return NextResponse.next();
  }

  const accessToken  = req.cookies.get("access_token")?.value;
  const userRolesRaw = req.cookies.get("user_roles")?.value;

  // 2. Only intercept protected workspace routes
  const isProtectedWorkspace = Object.keys(WORKSPACE_ROLES).some((workspace) =>
    pathname.startsWith(workspace)
  );
  if (!isProtectedWorkspace) return NextResponse.next();

  // 3. Not logged in → login page
  if (!accessToken) {
    return NextResponse.redirect(new URL("/auth/login", req.url));
  }

  // 4. Check token expiry
  try {
    const parts = accessToken.split(".");
    if (parts.length !== 3) throw new Error();
    const payload = JSON.parse(
      Buffer.from(parts[1], "base64url").toString("utf-8")
    );
    const now = Math.floor(Date.now() / 1000);
    if (payload.exp && payload.exp < now) {
      return NextResponse.redirect(new URL("/auth/login", req.url));
    }
  } catch {
    return NextResponse.redirect(new URL("/auth/login", req.url));
  }

  // 5. Parse roles
  let userRoles: string[] = [];
  try {
    userRoles = JSON.parse(userRolesRaw || "[]");
  } catch {
    userRoles = [];
  }

  // 6. Check user is accessing the correct workspace for their role
  const matchedWorkspace = Object.keys(WORKSPACE_ROLES).find((ws) =>
    pathname.startsWith(ws)
  );

  if (matchedWorkspace) {
    const requiredRole = WORKSPACE_ROLES[matchedWorkspace];
    if (!userRoles.includes(requiredRole)) {
      // Redirect to their own workspace instead of /forbidden
      const correctWorkspace = userRoles
        .map((r) => ROLE_REDIRECT[r])
        .find(Boolean);
      return NextResponse.redirect(
        new URL(correctWorkspace || "/auth/login", req.url)
      );
    }
  }

  // 7. Forward token in header for route handlers
  const requestHeaders = new Headers(req.headers);
  requestHeaders.set("authorization", `Bearer ${accessToken}`);
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};

export const proxy = middleware;
