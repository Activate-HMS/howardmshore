import { NextResponse } from "next/server";

type Body = {
  contact: {
    firstName: string;
    lastName: string;
    company: string;
    email: string;
    title?: string;
  };
  answers: Record<string, number>;
  scored: { percent: number; band: { title: string } };
};

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { contact, scored } = body;
  if (!contact?.email || typeof scored?.percent !== "number") {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  // Hook for server-side email / CRM / Zoho forward (set SELF_CHECK_WEBHOOK_URL in production).
  const webhook = process.env.SELF_CHECK_WEBHOOK_URL;
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
    } catch {
      /* client still shows on-page results */
    }
  }

  return NextResponse.json({ ok: true });
}