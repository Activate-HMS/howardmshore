import { createHash } from "crypto";
import { NextResponse } from "next/server";
import { allowAttempt, saveBookingRequest } from "@/lib/admin/store";
import { parseBooking } from "@/lib/booking";
import { sendBookingAlert } from "@/lib/booking-email";

/** Saves a Book Howard request, then emails the team. Only answers "ok" once the request is stored. */
export async function POST(request: Request) {
  const raw: unknown = await request.json().catch(() => null);
  // Hidden field that people never see; only bots fill it in. Pretend it worked.
  if ((raw as { website?: unknown } | null)?.website) return NextResponse.json({ ok: true });
  const booking = parseBooking(raw);
  if (!booking) return NextResponse.json({ error: "Please check the form and try again." }, { status: 400 });

  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0] ?? "";
    if (!(await allowAttempt(createHash("sha256").update(`booking|${ip}`).digest("hex")))) {
      return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
    }
    await saveBookingRequest(booking);
  } catch (e) {
    console.error("Booking request not saved:", e);
    return NextResponse.json({ error: "The request could not be saved." }, { status: 503 });
  }
  await sendBookingAlert(booking).catch((e) => console.error("Booking request saved, but the email alert failed:", e));
  return NextResponse.json({ ok: true });
}
