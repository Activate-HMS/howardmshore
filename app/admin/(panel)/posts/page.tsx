import type { Metadata } from "next";
import Link from "next/link";
import { PostList } from "@/components/admin/post-list";
import { PageHeading } from "@/components/admin/ui";
import { Button } from "@/components/ui/button";
import { requireUser } from "@/lib/admin/auth";
import { getAllPostMetasForAdmin } from "@/lib/blog/get-posts";
import { formatPostDate } from "@/lib/blog/post-display-date";

export const metadata: Metadata = { title: "Blog posts" };

export default async function PostsPage({ searchParams }: { searchParams: Promise<{ show?: string }> }) {
  await requireUser();
  const { show } = await searchParams;
  const posts = (await getAllPostMetasForAdmin()).map((p) => ({
    slug: p.slug,
    title: p.title,
    status: p.status,
    date: formatPostDate(p.publishedAt),
    image: p.featuredImage?.src,
    categories: p.categories.join(", "),
  }));
  return (
    <>
      <PageHeading title="Blog posts">
        <Button asChild>
          <Link href="/admin/posts/new/">New post</Link>
        </Button>
      </PageHeading>
      <PostList key={show} posts={posts} initial={show === "draft" ? "draft" : "all"} />
    </>
  );
}
