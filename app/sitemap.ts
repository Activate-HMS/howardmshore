import type { MetadataRoute } from "next";
import { getRoutes } from "@/lib/content/routes";
import { getAllPostMetas } from "@/lib/blog/get-posts";
import { SITE_URL } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const modified = new Map((await getAllPostMetas()).map((p) => [`/${p.slug}/`, p.updatedAt]));
  const pages = getRoutes().filter((r) => r.routeType !== "post");
  const paths = new Set([...pages.map((r) => r.pathname), "/tools/downloads/", ...modified.keys()]);
  return [...paths].map((p) => ({ url: `${SITE_URL}${p}`, lastModified: modified.get(p) }));
}
