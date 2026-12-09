import { getPageBySlug } from "@/lib/content/load-page";

const DATE_RE = /Date:\s*([A-Za-z]+\s+\d{1,2},?\s+\d{4})/i;

export function getPostDisplayDate(slug: string): string | undefined {
  const page = getPageBySlug(slug);
  if (!page) return undefined;
  const head = page.contentBlocks
    .slice(0, 4)
    .map((b) => b.text)
    .join(" ");
  const match = head.match(DATE_RE);
  return match?.[1]?.replace(/,\s*(\d{4})$/, ", $1");
}

export function displayDateSortKey(slug: string, fallback: string): number {
  const label = getPostDisplayDate(slug) ?? fallback;
  const t = Date.parse(label);
  return Number.isNaN(t) ? 0 : t;
}