import { getAllPostMetas } from "@/lib/blog/get-posts";
import type { BlogPostMeta } from "@/lib/content/types";

/** Address → category name, as on the live site. */
export const CATEGORIES: Record<string, string> = {
  "all-blogs": "All Blogs",
  accountability: "Accountability",
  "build-the-organizational-system": "Build the Organizational System",
  "confront-the-leadership-reality": "Confront the Leadership Reality",
  "create-the-conditions-for-greatness": "Create the Conditions for Greatness",
  hcm: "Human Capital Management",
  leadership: "Leadership Development",
  "make-greatness-sustainable": "Make Greatness Sustainable",
  strategy: "Strategy",
};

/** Lists every article, whatever its categories. */
const ALL = "all-blogs";

/** The categories an admin can choose for a post. */
export const POST_CATEGORIES = Object.entries(CATEGORIES).flatMap(([slug, name]) => (slug === ALL ? [] : name));

const PER_PAGE = 10;

export async function getCategoryPage(
  slug: string,
  page = 1,
): Promise<{ name: string; posts: BlogPostMeta[]; pages: number } | null> {
  const name = CATEGORIES[slug];
  if (!name) return null;
  const all = (await getAllPostMetas()).filter((p) => slug === ALL || p.categories.includes(name));
  const pages = Math.max(1, Math.ceil(all.length / PER_PAGE));
  if (!Number.isInteger(page) || page < 1 || page > pages) return null;
  return { name, pages, posts: all.slice((page - 1) * PER_PAGE, page * PER_PAGE) };
}

export function categoryPath(slug: string, page = 1): string {
  return page === 1 ? `/category/${slug}/` : `/category/${slug}/page/${page}/`;
}
