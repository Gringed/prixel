import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { email } = await request.json();

  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Email invalide." }, { status: 400 });
  }

  // TODO: brancher un vrai prestataire (ex. Postmark/SendGrid) + stockage en base.
  console.log("[beta-signup]", email);

  return NextResponse.json({ ok: true });
}
