import "server-only";
import type { BookingInput } from "@/lib/booking";

/**
 * Emails a saved booking request to Howard's team through Resend (resend.com).
 * Without RESEND_API_KEY and BOOKING_EMAIL_FROM no email is sent; requests are in the admin area either way.
 */
export async function sendBookingAlert(b: BookingInput): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.BOOKING_EMAIL_FROM;
  if (!key || !from) return;
  const text = [
    `Interested in: ${b.inquiryType}`,
    `Name: ${b.firstName} ${b.lastName}`,
    `Email: ${b.email}`,
    b.phone && `Phone: ${b.phone}`,
    b.organization && `Organization: ${b.organization}`,
    b.timeframe && `Preferred timeframe: ${b.timeframe}`,
    `\n${b.message}`,
    "\n--\nSent from the Book Howard form. Reply to answer them directly. All requests are listed in the website's admin area.",
  ]
    .filter(Boolean)
    .join("\n");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [process.env.BOOKING_EMAIL_TO || "info@howardmshore.com"],
      reply_to: b.email,
      subject: `${b.inquiryType}: ${b.firstName} ${b.lastName}`.replace(/\s+/g, " "),
      text,
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Resend answered ${res.status}: ${(await res.text()).slice(0, 300)}`);
}
