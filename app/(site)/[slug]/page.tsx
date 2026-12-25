import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getAllPostMetas, getPostBySlug } from "@/lib/blog/get-posts";
import { postMetadata } from "@/lib/blog/post-metadata";
import { ArticleBody } from "@/components/sections/article-body";
import { SectionReveal } from "@/components/sections/section-reveal";

type Props = { params: Promise<{ slug: string }> };

/** Has its own page: the article sits below the survey at app/greatness-activator-self-check. */
const OWN_PAGE = "greatness-activator-self-check";

export async function generateStaticParams() {
  return (await getAllPostMetas()).map(({ slug }) => ({ slug })).filter((p) => p.slug !== OWN_PAGE);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return postMetadata(slug);
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  return (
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
        <ArticleBody meta={post.meta} body={post.body} />
      </SectionReveal>
    </article>
  );
}
