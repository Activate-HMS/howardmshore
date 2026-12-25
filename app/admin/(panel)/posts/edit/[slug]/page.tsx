import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostEditor } from "@/components/admin/post-editor";
import { requireUser } from "@/lib/admin/auth";
import { getStoredPost } from "@/lib/admin/store";
import { CATEGORIES } from "@/lib/blog/categories";
import { getImportedPost, getPostForAdmin } from "@/lib/blog/get-posts";
import { postSeo } from "@/lib/blog/post-metadata";
import { SITE_NAME } from "@/lib/seo";

export const metadata: Metadata = { title: "Edit post" };

export default async function EditPostPage({ params }: { params: Promise<{ slug: string }> }) {
  await requireUser();
  const { slug } = await params;
  const post = await getPostForAdmin(slug);
  if (!post) notFound();
  const { meta, body } = post;

  // An imported article starts from the listing Google shows today, so editing its text doesn't change that.
  const live = postSeo(meta);
  const seo = meta.managed
    ? meta.seo
    : { title: live.title.replace(` - ${SITE_NAME}`, ""), description: live.description };

  return (
    <PostEditor
      key={slug}
      categories={Object.values(CATEGORIES)}
      post={{
        slug,
        status: meta.status,
        imported: Boolean(getImportedPost(slug)),
        edited: Boolean(await getStoredPost(slug)),
        input: {
          title: meta.title,
          slug,
          body,
          excerpt: meta.excerpt,
          categories: meta.categories,
          image: meta.featuredImage?.src ?? "",
          imageAlt: meta.featuredImage?.alt ?? "",
          seoTitle: seo.title ?? "",
          seoDescription: seo.description ?? "",
        },
      }}
    />
  );
}
