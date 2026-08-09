import { NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  email?: string;
  message?: string;
};

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as ContactPayload | null;

  if (!body || typeof body.email !== "string" || typeof body.message !== "string" || !body.email.includes("@")) {
    return NextResponse.json({ error: "A valid email and message are required." }, { status: 400 });
  }

  // No mail/CRM backend is wired up in this marketing site yet — this
  // acknowledges receipt and logs server-side so the form is genuinely
  // functional rather than a decorative placeholder.
  console.log("[contact] new message", { name: body.name, email: body.email, message: body.message });

  return NextResponse.json({ ok: true });
}
