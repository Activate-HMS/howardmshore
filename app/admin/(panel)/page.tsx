import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PageHeading, Panel } from "@/components/admin/ui";
import { requireUser } from "@/lib/admin/auth";
import { listBookingRequests, listUsers } from "@/lib/admin/store";
import { getAllPostMetasForAdmin } from "@/lib/blog/get-posts";
import { formatPostDate } from "@/lib/blog/post-display-date";
import type { BlogPostMeta } from "@/lib/content/types";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const user = await requireUser();
  const [posts, users, requests] = await Promise.all([getAllPostMetasForAdmin(), listUsers(), listBookingRequests()]);
  const published = posts.filter((p) => p.status === "published");
  const drafts = posts.filter((p) => p.status === "draft");
  const stats = [
    { label: "New requests", value: requests.filter((r) => !r.handledAt).length, href: "/admin/requests/" },
    { label: "Published posts", value: published.length, href: "/admin/posts/" },
    { label: "Drafts", value: drafts.length, href: "/admin/posts/?show=draft" },
    { label: "Users", value: users.length, href: "/admin/users/" },
  ];

  return (
    <>
      <PageHeading title={`Welcome, ${user.name.split(" ")[0]}`}>
        <Button asChild>
          <Link href="/admin/posts/new/">New post</Link>
        </Button>
      </PageHeading>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="rounded-lg border border-border bg-white p-5 hover:border-primary">
            <span className="block text-3xl font-semibold text-primary">{s.value}</span>
            <span className="text-sm text-muted-foreground">{s.label}</span>
          </Link>
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <PostPanel title="Drafts to finish" posts={drafts.slice(0, 5)} empty="No drafts." />
        <PostPanel title="Latest published" posts={published.slice(0, 5)} empty="Nothing published yet." />
      </div>
    </>
  );
}

function PostPanel({ title, posts, empty }: { title: string; posts: BlogPostMeta[]; empty: string }) {
  return (
    <Panel>
      <h2 className="mb-3 text-xl">{title}</h2>
      {posts.length === 0 && <p className="text-sm text-muted-foreground">{empty}</p>}
      <ul className="divide-y divide-border">
        {posts.map((p) => (
          <li key={p.slug} className="flex items-baseline justify-between gap-4 py-2.5 text-sm">
            <Link href={`/admin/posts/edit/${p.slug}/`} className="font-medium hover:text-primary hover:underline">
              {p.title}
            </Link>
            <span className="shrink-0 text-muted-foreground">{formatPostDate(p.publishedAt)}</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
