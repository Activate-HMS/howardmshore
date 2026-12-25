import { ArticleSchema, PageSchema } from "@/components/seo/json-ld";
import { formatPostDate } from "@/lib/blog/post-display-date";
import { markdownToHtml } from "@/lib/blog/markdown";
import { postSeo } from "@/lib/blog/post-metadata";
import type { BlogPostMeta } from "@/lib/content/types";

/** Article title, byline, text and structured data. `heading` is h2 where the page already has an h1. */
export function ArticleBody({
  meta,
  body,
  heading: Heading = "h1",
}: {
  meta: BlogPostMeta;
  body: string;
  heading?: "h1" | "h2";
}) {
  const pathname = `/${meta.slug}/`;
  const seo = postSeo(meta);

  return (
    <>
      <PageSchema
        description={seo.description}
        trail={[
          { name: "Blog", pathname: "/blog/" },
          { name: meta.title, pathname },
        ]}
      />
      <ArticleSchema
        title={meta.title}
        description={seo.description}
        datePublished={meta.publishedAt}
        dateModified={meta.updatedAt}
        image={seo.image}
        sections={meta.categories}
        pathname={pathname}
      />
      <Heading className="text-4xl font-serif">{meta.title}</Heading>
      <p className="mt-3 mb-8 text-sm text-muted-foreground">
        By {meta.author.name} ·{" "}
        <time dateTime={meta.publishedAt}>{formatPostDate(meta.publishedAt)}</time>
      </p>
      <div className="prose-hms" dangerouslySetInnerHTML={{ __html: markdownToHtml(body) }} />
    </>
  );
}
