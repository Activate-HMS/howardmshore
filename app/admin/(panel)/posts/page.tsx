import type { Metadata } from "next";
import Link from "next/link";
import { PostList } from "@/components/admin/post-list";
import { PageHeading } from "@/components/admin/ui";
import { buttonClass } from "@/components/admin/button-class";
import { requireUser } from "@/lib/admin/auth";
import { getAllPostMetasForAdmin } from "@/lib/blog/get-posts";
import { formatPostDate } from "@/lib/blog/post-display-date";

export const metadata: Metadata = { title: "Blog posts" };

export default async function PostsPage({ searchParams }: { searchParams: Promise<{ show?: string }> }) {
  await requireUser();
  const { show } = await searchParams;
  const posts = (await getAllPostMetasForAdmin()).map((p) => {
    const [day, year] = formatPostDate(p.publishedAt).split(", ");
    return {
      slug: p.slug,
      title: p.title,
      status: p.status,
      day: day.replace(" 0", " "),
      year,
      image: p.featuredImage?.src,
      categories: p.categories.filter((c) => c !== "All Blogs").join(", "),
    };
  });
  return (
    <>
      <PageHeading title="Blog posts">
        <Link href="/admin/posts/new/" className={buttonClass("primary")}>
          New post
        </Link>
      </PageHeading>
      <PostList key={show} posts={posts} initial={show === "draft" ? "draft" : "all"} />
    </>
  );
}
