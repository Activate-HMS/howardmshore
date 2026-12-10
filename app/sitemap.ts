import type { MetadataRoute } from "next";
import { getRoutes } from "@/lib/content/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://howardmshore.com";
  const routes = getRoutes().map((r) => ({
    url: `${base}${r.pathname}`,
    lastModified: new Date(),
  }));
  const extra: MetadataRoute.Sitemap = [
    { url: `${base}/greatness-activator-self-check/`, lastModified: new Date() },
  ];
  return [...routes, ...extra];
}