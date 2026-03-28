// src/app/actions/auth/Login/route.ts
import { NextResponse } from "next/server";
import type {
  AuthRole,
  AuthUser,
  BackendLoginResponse,
  LoginFailureResponse,
  LoginSuccessResponse,
} from "@/types/auth";

const BACKEND_URL = process.env.BACKEND_URL!;

// Role → workspace redirect map (used by the frontend after login)
const ROLE_REDIRECT: Record<AuthRole, string> = {
  ADMINISTRATEUR: "/administrateur",
  AGENT:          "/agent",
  CLIENT:         "/client",
  CHAUFFEUR:      "/chauffeur",
};

const isAuthRole = (value: string): value is AuthRole =>
  Object.prototype.hasOwnProperty.call(ROLE_REDIRECT, value);

const normalizeRole = (role: string): AuthRole | null => {
  const cleaned = role.toUpperCase().replace(/^ROLE_/, "");
  return isAuthRole(cleaned) ? cleaned : null;
};

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const backendRes = await fetch(`${BACKEND_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!backendRes.ok) {
      return NextResponse.json(
        { success: false, error: await backendRes.text() },
        { status: backendRes.status }
      );
    }

    // Spring Boot returns: { accessToken, refreshToken, email, roles }
    const data: BackendLoginResponse = await backendRes.json();

    // Determine where to redirect after login
    const normalizedRoles = data.roles
      .map((role) => normalizeRole(role))
      .filter((role): role is AuthRole => Boolean(role));

    const redirectTo =
      normalizedRoles.map((role) => ROLE_REDIRECT[role]).find(Boolean) ||
      "/auth/login";

    const user: AuthUser = { email: data.email, roles: normalizedRoles };
    const isProd = process.env.NODE_ENV === "production";

    const payload: LoginSuccessResponse = {
      success: true,
      redirectTo,
      user,
    };

    const response = NextResponse.json(payload);

    // httpOnly — never readable by JS
    response.cookies.set("access_token", data.accessToken, {
      httpOnly: true,
      secure: isProd,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 15, // 15 min
    });

    response.cookies.set("refresh_token", data.refreshToken, {
      httpOnly: true,
      secure: isProd,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    // Readable by JS — used for client-side role checks
    response.cookies.set("user_roles", JSON.stringify(normalizedRoles), {
      httpOnly: false,
      secure: isProd,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 15,
    });

    return response;
  } catch (error: unknown) {
    const payload: LoginFailureResponse = {
      success: false,
      error:
        error instanceof Error ? error.message : "Une erreur inattendue s'est produite",
    };

    return NextResponse.json(payload, { status: 500 });
  }
}
