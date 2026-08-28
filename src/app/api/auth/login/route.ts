import { NextResponse } from "next/server";

const DEMO_UAN = "100012345678";
const DEMO_PASSWORD = "Demo@1234";

export async function POST(request: Request) {
  const body = (await request.json()) as { uan?: string; password?: string };
  const uan = (body.uan ?? "").replace(/\s/g, "");

  if (!/^\d{12}$/.test(uan)) {
    return NextResponse.json({ ok: false, code: "uan", message: "Enter a valid 12-digit UAN." }, { status: 400 });
  }
  if (uan !== DEMO_UAN || body.password !== DEMO_PASSWORD) {
    return NextResponse.json(
      { ok: false, code: "password", message: "The UAN and password do not match." },
      { status: 401 },
    );
  }

  return NextResponse.json({
    ok: true,
    session: { uan, name: "Ananya Sharma" },
  });
}
