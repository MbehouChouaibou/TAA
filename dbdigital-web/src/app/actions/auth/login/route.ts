// src/app/actions/auth/Login/route.ts
import { NextResponse } from "next/server";
import type {
  AuthUser,
  BackendLoginResponse,
  LoginFailureResponse,
  LoginSuccessResponse,
} from "@/types/auth";
import { applySessionCookies } from "@/lib/actions/auth-cookie";
import {
  getAccessToken,
  getNormalizedRoles,
  getRefreshToken,
  getUserEmail,
  ROLE_REDIRECT,
} from "@/lib/actions/backend-auth";
import { env } from "@/lib/env";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const backendRes = await fetch(`${env.BACKEND_URL}${env.AUTH_LOGIN_PATH}`, {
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

    const data: BackendLoginResponse = await backendRes.json();
    const accessToken = getAccessToken(data);
    const refreshToken = getRefreshToken(data);
    const email = getUserEmail(data);
    const normalizedRoles = getNormalizedRoles(data);

    if (!accessToken || !refreshToken || !email) {
      return NextResponse.json(
        {
          success: false,
          error: "La reponse d'authentification du serveur est incomplete.",
        },
        { status: 502 }
      );
    }

    const redirectTo =
      normalizedRoles.map((role) => ROLE_REDIRECT[role]).find(Boolean) ||
      "/auth/login";

    const user: AuthUser = { email, roles: normalizedRoles };
    const payload: LoginSuccessResponse = {
      success: true,
      redirectTo,
      user,
    };

    const response = NextResponse.json(payload);
    applySessionCookies(response, {
      accessToken,
      refreshToken,
      roles: normalizedRoles,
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
