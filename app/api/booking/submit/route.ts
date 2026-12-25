import { NextResponse } from "next/server";

export type BookingPayload = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  organization?: string;
  inquiryType: string;
  timeframe?: string;
  message: string;
};

export async function POST(request: Request) {
  let body: BookingPayload;
  try {
    body = (await request.json()) as BookingPayload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const email = body.email?.trim();
  const message = body.message?.trim();
  const firstName = body.firstName?.trim();
  const lastName = body.lastName?.trim();

  if (!email || !message || !firstName || !lastName || !body.inquiryType) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const webhook = process.env.BOOKING_WEBHOOK_URL;
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...body, source: "howardmshore.com" }),
      });
    } catch {
      /* still return success; client may use mailto backup */
    }
  }

  return NextResponse.json({ ok: true });
}