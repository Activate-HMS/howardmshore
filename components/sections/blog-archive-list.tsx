import Image from "next/image";
import Link from "next/link";
import { getAllPostMetas } from "@/lib/blog/get-posts";
import type { BlogPostMeta } from "@/lib/content/types";
import { formatPostDate } from "@/lib/blog/post-display-date";

function excerptTeaser(text: string, max = 160) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max).replace(/\s+\S*$/, "")}...`;
}

/** Article cards, newest first. Lists every article unless `posts` is given. */
export async function BlogArchiveList({ posts: given }: { posts?: BlogPostMeta[] }) {
  const posts = (given ?? (await getAllPostMetas())).map((meta) => ({
      slug: meta.slug,
      href: `/${meta.slug}/`,
      title: meta.title,
      excerpt: excerptTeaser((meta.managed && meta.excerpt) || meta.seo.description || meta.excerpt),
      coverImage: meta.featuredImage?.src,
      author: meta.author.name,
      date: meta.publishedAt,
    }));

  return (
    <section className="bg-white py-10 md:py-14">
      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        <ul className="grid list-none gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-12">
          {posts.map((post) => (
            <li key={post.href} className="flex min-w-0 flex-col">
              <Link href={post.href} className="group block overflow-hidden bg-muted">
                <div className="relative aspect-[3/2] w-full">
                  {post.coverImage ? (
                    <Image
                      src={post.coverImage}
                      alt=""
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                      Howard M. Shore
                    </div>
                  )}
                </div>
              </Link>
              <h2 className="mt-4 text-lg leading-snug font-bold md:text-xl">
                <Link href={post.href} className="text-[#1c1c1c] hover:text-accent">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2 text-xs text-muted-foreground md:text-sm">
                <span className="font-medium text-[#333]">{post.author}</span>
                <span className="mx-1.5" aria-hidden>
                  ·
                </span>
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              </p>
              {post.excerpt && (
                <p className="mt-3 text-sm leading-relaxed text-[#444]">{post.excerpt}</p>
              )}
              <Link
                href={post.href}
                className="mt-3 inline-block text-xs font-bold tracking-wide text-accent uppercase hover:text-primary"
              >
                Read More
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}