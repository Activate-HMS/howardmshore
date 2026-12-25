import { legacyRedirects } from "@/lib/redirects";

/** Addresses a post can't use because the site already uses them. */
const RESERVED = new Set([
  ...["about", "admin", "api", "assets", "blog", "book", "books", "category", "coaching", "downloads", "feed"],
  ...["media", "page", "pages", "speaking", "tools", "uploads", "wp-admin", "wp-content", "wp-login"],
  ...legacyRedirects().map((r) => r.source.split("/")[1]),
]);

export const isReservedSlug = (slug: string) => RESERVED.has(slug);
