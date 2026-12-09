import fs from "fs";
import path from "path";
import type { BlogPostMeta } from "@/lib/content/types";

const BLOG_DIR = path.join(process.cwd(), "content/blog");

export function getAllPostMetas(): BlogPostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  const allowDrafts = process.env.CONTENT_PREVIEW === "1";

  const posts: BlogPostMeta[] = [];
  for (const slug of fs.readdirSync(BLOG_DIR)) {
    const metaPath = path.join(BLOG_DIR, slug, "meta.json");
    if (!fs.existsSync(metaPath)) continue;
    const meta = JSON.parse(fs.readFileSync(metaPath, "utf8")) as BlogPostMeta;
    if (meta.status !== "published" && !allowDrafts) continue;
    posts.push(meta);
  }

  return posts.sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export function getPostBySlug(slug: string): { meta: BlogPostMeta; body: string } | null {
  const dir = path.join(BLOG_DIR, slug);
  const metaPath = path.join(dir, "meta.json");
  const mdxPath = path.join(dir, "index.mdx");
  if (!fs.existsSync(metaPath) || !fs.existsSync(mdxPath)) return null;
  const meta = JSON.parse(fs.readFileSync(metaPath, "utf8")) as BlogPostMeta;
  const body = fs.readFileSync(mdxPath, "utf8");
  return { meta, body };
}