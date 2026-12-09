import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getPostRoutes } from "@/lib/content/routes";
import { getPostBySlug } from "@/lib/blog/get-posts";
import { markdownToHtml } from "@/lib/blog/markdown";
import { ArticleSchema } from "@/components/seo/json-ld";
import { SectionReveal } from "@/components/sections/section-reveal";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getPostRoutes().map((r) => ({
    slug: r.pathname.replace(/^\/|\/$/g, ""),
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.meta.seo.title?.replace(/ \| Howard M\. Shore$/, "") ?? post.meta.title,
    description: post.meta.seo.description,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const html = markdownToHtml(post.body);
  const url = `https://howardmshore.com/${slug}/`;

  return (
    <>
      <ArticleSchema
        title={post.meta.title}
        description={post.meta.excerpt}
        datePublished={post.meta.publishedAt}
        url={url}
      />
      <article>
        {post.meta.featuredImage && (
          <div className="relative h-64 w-full bg-muted md:h-96">
            <Image
              src={post.meta.featuredImage.src}
              alt={post.meta.featuredImage.alt}
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
          </div>
        )}
        <SectionReveal className="mx-auto max-w-3xl px-4 py-12 lg:px-8">
          <p className="mb-2 text-sm text-muted-foreground">{post.meta.publishedAt}</p>
          <h1 className="mb-8 text-4xl font-serif">{post.meta.title}</h1>
          <div
            className="prose-hms"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </SectionReveal>
      </article>
    </>
  );
}