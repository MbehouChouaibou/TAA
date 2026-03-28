// src/app/actions/auth/refresh/route.ts
import { NextRequest, NextResponse } from "next/server";
import type { BackendLoginResponse } from "@/types/auth";

const BACKEND_URL = process.env.BACKEND_URL!;

export async function GET(req: NextRequest) {
  try {
    const refreshToken = req.cookies.get("refresh_token")?.value;

    if (!refreshToken) {
      return NextResponse.json({ success: false, error: "No refresh token" }, { status: 401 });
    }

    const backendRes = await fetch(
      `${BACKEND_URL}/api/auth/refresh?token=${encodeURIComponent(refreshToken)}`,
      { method: "GET", headers: { "Content-Type": "application/json" } }
    );

    if (!backendRes.ok) {
      const errRes = NextResponse.json({ success: false, error: "Session expired" }, { status: 401 });
      errRes.cookies.delete("access_token");
      errRes.cookies.delete("refresh_token");
      errRes.cookies.delete("user_roles");
      return errRes;
    }

    const data: BackendLoginResponse = await backendRes.json();

    const isProd = process.env.NODE_ENV === "production";
    const response = NextResponse.json({ success: true });

    response.cookies.set("access_token", data.accessToken, {
      httpOnly: true, secure: isProd, sameSite: "lax", path: "/", maxAge: 60 * 15,
    });
    response.cookies.set("refresh_token", data.refreshToken, {
      httpOnly: true, secure: isProd, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7,
    });
    response.cookies.set("user_roles", JSON.stringify(data.roles), {
      httpOnly: false, secure: isProd, sameSite: "lax", path: "/", maxAge: 60 * 15,
    });

    return response;
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Une erreur inattendue s'est produite";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
