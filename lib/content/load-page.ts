import fs from "fs";
import path from "path";
import YAML from "yaml";
import type { PageDocument } from "@/lib/content/types";

const ROOT = process.cwd();
const GENERATED = path.join(ROOT, "content/generated/pages");

export function getPageBySlug(slug: string): PageDocument | null {
  const file = path.join(GENERATED, `${slug}.json`);
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, "utf8")) as PageDocument;
}

export function getOverride<T>(name: string): T | null {
  const file = path.join(ROOT, "content/overrides", `${name}.yaml`);
  if (!fs.existsSync(file)) return null;
  return YAML.parse(fs.readFileSync(file, "utf8")) as T;
}

export function getPageImages(doc: PageDocument): string[] {
  return doc.assets
    .filter((a) => a.kind === "image")
    .map((a) => a.localPath)
    .filter((p) => !p.endsWith(".svg") || p.includes("logo"));
}

export function blocksAfterHeading(
  blocks: PageDocument["contentBlocks"],
  heading: string,
): PageDocument["contentBlocks"] {
  const idx = blocks.findIndex((b) => b.text === heading && /^h[1-6]$/.test(b.tag));
  if (idx < 0) return [];
  const out: PageDocument["contentBlocks"] = [];
  for (let i = idx + 1; i < blocks.length; i++) {
    const b = blocks[i];
    if (/^h[1-3]$/.test(b.tag) && b.text !== heading) break;
    out.push(b);
  }
  return out;
}