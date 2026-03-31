// src/app/actions/auth/refresh/route.ts
import { NextRequest, NextResponse } from "next/server";
import type { BackendLoginResponse } from "@/types/auth";
import {
  applySessionCookies,
  clearSessionCookies,
} from "@/lib/actions/auth-cookie";
import {
  getAccessToken,
  getNormalizedRoles,
  getRefreshToken,
} from "@/lib/actions/backend-auth";
import { env } from "@/lib/env";

export async function GET(req: NextRequest) {
  try {
    const refreshToken = req.cookies.get("refresh_token")?.value;

    if (!refreshToken) {
      return NextResponse.json({ success: false, error: "No refresh token" }, { status: 401 });
    }

    const backendRes = await fetch(
      `${env.BACKEND_URL}${env.AUTH_REFRESH_PATH}?token=${encodeURIComponent(refreshToken)}`,
      { method: "GET", headers: { "Content-Type": "application/json" } }
    );

    if (!backendRes.ok) {
      const errRes = NextResponse.json({ success: false, error: "Session expired" }, { status: 401 });
      clearSessionCookies(errRes);
      return errRes;
    }

    const data: BackendLoginResponse = await backendRes.json();
    const accessToken = getAccessToken(data);
    const nextRefreshToken = getRefreshToken(data) ?? refreshToken;
    const normalizedRoles = getNormalizedRoles(data);

    if (!accessToken) {
      return NextResponse.json(
        { success: false, error: "La reponse de rafraichissement est incomplete." },
        { status: 502 }
      );
    }

    const response = NextResponse.json({ success: true });
    applySessionCookies(response, {
      accessToken,
      refreshToken: nextRefreshToken,
      roles: normalizedRoles,
    });

    return response;
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Une erreur inattendue s'est produite";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
