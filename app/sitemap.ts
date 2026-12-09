import type { MetadataRoute } from "next";
import { getRoutes } from "@/lib/content/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://howardmshore.com";
  return getRoutes().map((r) => ({
    url: `${base}${r.pathname}`,
    lastModified: new Date(),
  }));
}