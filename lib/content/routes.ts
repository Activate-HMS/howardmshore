import fs from "fs";
import path from "path";
import type { RouteEntry } from "@/lib/content/types";

export function getRoutes(): RouteEntry[] {
  const file = path.join(process.cwd(), "content/generated/routes.json");
  if (!fs.existsSync(file)) return [];
  const data = JSON.parse(fs.readFileSync(file, "utf8")) as { routes: RouteEntry[] };
  return data.routes;
}

export function getPostRoutes(): RouteEntry[] {
  return getRoutes().filter((r) => r.routeType === "post");
}