// src/app/actions/auth/users/route.ts
// 🔒 Protected by middleware — access_token is guaranteed here
import { NextRequest, NextResponse } from "next/server";
import type { User } from "@/types/user";

const BACKEND_URL = process.env.BACKEND_URL!;

export async function GET(req: NextRequest) {
  try {
    const accessToken = req.cookies.get("access_token")?.value;

    const backendRes = await fetch(`${BACKEND_URL}/api/auth/admin/users`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
    });

    if (!backendRes.ok) {
      return NextResponse.json(
        { success: false, error: await backendRes.text() },
        { status: backendRes.status }
      );
    }

    const users: User[] = await backendRes.json();
    return NextResponse.json({ success: true, data: users });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Une erreur inattendue s'est produite";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
