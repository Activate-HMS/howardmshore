const ZONE = "America/New_York";

/** "Dec 30, 2026, 7:57 AM" in Howard's time zone. */
export const fullDate = (iso: string) =>
  new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: ZONE });

/** "today", "yesterday", "5 days ago", then the date. */
export function howLongAgo(iso: string): string {
  const day = (d: Date) => Date.parse(d.toLocaleDateString("en-CA", { timeZone: ZONE }));
  const days = Math.round((day(new Date()) - day(new Date(iso))) / 86_400_000);
  if (days <= 0) return "today";
  if (days === 1) return "yesterday";
  return days < 30 ? `${days} days ago` : new Date(iso).toLocaleDateString("en-US", { dateStyle: "medium", timeZone: ZONE });
}
