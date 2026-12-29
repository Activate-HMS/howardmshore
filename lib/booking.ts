/** The Book Howard form's choices and limits, shared by the form and the server. */
export const INQUIRY_TYPES = [
  { value: "Speaking engagement", label: "Speaking engagement" },
  { value: "Executive / team coaching", label: "Executive or team coaching" },
  { value: "Workshop / facilitation", label: "Workshop or facilitation" },
  { value: "Podcast or media interview", label: "Podcast or media interview" },
  { value: "Become a coach", label: "Become a coach" },
  { value: "General inquiry", label: "General inquiry" },
] as const;

export type BookingInquiryType = (typeof INQUIRY_TYPES)[number]["value"];

/** Longest accepted text per field; the database enforces the same limits. */
export const BOOKING_LIMITS = {
  firstName: 100,
  lastName: 100,
  email: 200,
  phone: 50,
  organization: 200,
  inquiryType: 100,
  timeframe: 200,
  message: 5000,
} as const;

export type BookingField = keyof typeof BOOKING_LIMITS;
export type BookingInput = Record<BookingField, string>;

/** Returns the cleaned request, or null if something is missing, too long or not an email address. */
export function parseBooking(raw: unknown): BookingInput | null {
  if (typeof raw !== "object" || raw === null) return null;
  const input = {} as BookingInput;
  for (const name of Object.keys(BOOKING_LIMITS) as BookingField[]) {
    const value = (raw as Record<string, unknown>)[name] ?? "";
    if (typeof value !== "string" || value.trim().length > BOOKING_LIMITS[name]) return null;
    input[name] = value.trim();
  }
  const { firstName, lastName, email, message, inquiryType } = input;
  if (!firstName || !lastName || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  return INQUIRY_TYPES.some((t) => t.value === inquiryType) ? input : null;
}
