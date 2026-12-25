import fs from "fs";
import path from "path";
import { getStoredPost, listStoredPosts } from "@/lib/admin/store";
import type { BlogPostMeta } from "@/lib/content/types";

export type Post = { meta: BlogPostMeta; body: string };

const BLOG_DIR = path.join(process.cwd(), "content/blog");
export const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** Articles that came from the WordPress site (content/blog, rewritten by content:sync). */
export function getImportedPost(slug: string): Post | null {
  if (!SLUG_RE.test(slug)) return null;
  const metaPath = path.join(BLOG_DIR, slug, "meta.json");
  const bodyPath = path.join(BLOG_DIR, slug, "index.mdx");
  if (!fs.existsSync(metaPath) || !fs.existsSync(bodyPath)) return null;
  return {
    meta: JSON.parse(fs.readFileSync(metaPath, "utf8")) as BlogPostMeta,
    body: fs.readFileSync(bodyPath, "utf8"),
  };
}

function importedMetas(): BlogPostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs.readdirSync(BLOG_DIR).flatMap((slug) => getImportedPost(slug)?.meta ?? []);
}

/** Every post including drafts, newest first. An admin version replaces the imported article with the same address. */
export async function getAllPostMetasForAdmin(): Promise<BlogPostMeta[]> {
  const stored = await listStoredPosts();
  const taken = new Set(stored.map((p) => p.meta.slug));
  return [...stored.map((p) => p.meta), ...importedMetas().filter((m) => !taken.has(m.slug))].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );
}

export async function getAllPostMetas(): Promise<BlogPostMeta[]> {
  return (await getAllPostMetasForAdmin()).filter((m) => m.status === "published");
}

export async function getPostForAdmin(slug: string): Promise<Post | null> {
  return (await getStoredPost(slug)) ?? getImportedPost(slug);
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const post = await getPostForAdmin(slug);
  return post?.meta.status === "published" ? post : null;
}
