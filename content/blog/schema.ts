/**
 * Future admin / CMS contract for blog posts.
 * Files: content/blog/<slug>/index.mdx + meta.json
 */
export type BlogPostAdminFields = {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  status: "draft" | "published";
  publishedAt: string;
  updatedAt: string;
  categories: string[];
  tags: string[];
  featuredImage: { src: string; alt: string };
  author: { name: string; title: string };
  seo: { title: string; description: string; ogImage?: string };
  relatedSlugs?: string[];
};