// /app/actions/auth/login/route.ts

import { login } from "@/lib/actions/auth.actions";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const data = await login(body);

    const res = NextResponse.json({ success: true });

    res.cookies.set("access_token", data.token, {
      httpOnly: true,
      secure: false, // true in prod
      path: "/",
      maxAge: 60 * 15,
    });

    return res;
  } catch (e: any) {
    return NextResponse.json(
      { success: false, error: e.message },
      { status: 401 }
    );
  }
}