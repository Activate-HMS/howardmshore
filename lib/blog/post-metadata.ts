import type { Metadata } from "next";
import { getPostBySlug } from "@/lib/blog/get-posts";
import type { BlogPostMeta } from "@/lib/content/types";
import { pageMetadata, resolveSeo } from "@/lib/seo";

function fields(meta: BlogPostMeta) {
  return {
    title: (meta.managed && meta.seo.title) || meta.title,
    description: meta.seo.description || meta.excerpt,
    image: meta.featuredImage?.src,
    managed: meta.managed,
  };
}

export const postSeo = (meta: BlogPostMeta) => resolveSeo(`/${meta.slug}/`, fields(meta));

export async function postMetadata(slug: string): Promise<Metadata> {
  const meta = (await getPostBySlug(slug))?.meta;
  if (!meta) return {};
  return pageMetadata(`/${slug}/`, {
    ...fields(meta),
    article: { publishedTime: meta.publishedAt, modifiedTime: meta.updatedAt, section: meta.categories[0] },
  });
}
