import { getAllPostMetas } from "@/lib/blog/get-posts";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** RSS feed at the same address WordPress used (/feed/). */
export async function GET() {
  const items = (await getAllPostMetas())
    .slice(0, 10)
    .map((p) => {
      const url = `${SITE_URL}/${p.slug}/`;
      return `<item><title>${esc(p.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><pubDate>${new Date(p.publishedAt).toUTCString()}</pubDate><description>${esc(p.seo.description ?? p.excerpt)}</description></item>`;
    })
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${SITE_NAME}</title><link>${SITE_URL}/</link><atom:link href="${SITE_URL}/feed/" rel="self" type="application/rss+xml"/><description>Articles by ${SITE_NAME}</description><language>en-US</language>
${items}
</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
