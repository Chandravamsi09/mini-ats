import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE } from "@/lib/session";

export async function POST(req: NextRequest) {
  const { userId } = await req.json();
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, String(userId), {
    httpOnly: false,
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return res;
}
