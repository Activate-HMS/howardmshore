import Link from "next/link";
import { notFound } from "next/navigation";
import { PageSchema } from "@/components/seo/json-ld";
import { BlogArchiveList } from "@/components/sections/blog-archive-list";
import { categoryPath, getCategoryPage } from "@/lib/blog/categories";

/** One page of a blog category, shared by /category/x/ and /category/x/page/n/. */
export async function CategoryView({ slug, page = 1 }: { slug: string; page?: number }) {
  const category = await getCategoryPage(slug, page);
  if (!category) notFound();
  const { name, posts, pages } = category;
  const trail = [
    { name: "Blog", pathname: "/blog/" },
    { name, pathname: categoryPath(slug) },
    ...(page > 1 ? [{ name: `Page ${page}`, pathname: categoryPath(slug, page) }] : []),
  ];

  return (
    <>
      <PageSchema type="CollectionPage" trail={trail} />
      <div className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-12 lg:px-8">
          <Link href="/blog/" className="text-sm font-semibold text-accent hover:text-primary">
            Howard&apos;s Blog
          </Link>
          <h1 className="mt-2 text-4xl font-serif">{name}</h1>
        </div>
      </div>
      <BlogArchiveList posts={posts} />
      {pages > 1 && (
        <nav aria-label="Pages" className="flex justify-center gap-2 bg-white pb-14">
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <Link
              key={n}
              href={categoryPath(slug, n)}
              aria-label={`Page ${n}`}
              aria-current={n === page ? "page" : undefined}
              className={`grid size-10 place-items-center rounded text-sm font-semibold ${
                n === page ? "bg-accent text-white" : "bg-muted/80 text-primary hover:bg-muted"
              }`}
            >
              {n}
            </Link>
          ))}
        </nav>
      )}
    </>
  );
}
