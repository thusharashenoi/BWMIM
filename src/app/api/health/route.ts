import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ ok: true, service: "epfo-revamp", time: new Date().toISOString() });
}
