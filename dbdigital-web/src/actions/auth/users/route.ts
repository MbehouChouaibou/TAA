// /app/actions/users/route.ts

import { getUsers } from "@/lib/actions/users.actions";
import { getToken } from "@/lib/middleware/auth";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const token = getToken();

    if (!token) throw new Error("Unauthorized");

    const users = await getUsers();

    return NextResponse.json({
      success: true,
      data: users,
    });
  } catch (e: any) {
    return NextResponse.json(
      { success: false, error: e.message },
      { status: 401 }
    );
  }
}