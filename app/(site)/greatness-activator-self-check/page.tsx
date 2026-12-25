import { SelfCheckSurvey } from "@/components/self-check/self-check-survey";
import { ArticleBody } from "@/components/sections/article-body";
import { getPostBySlug } from "@/lib/blog/get-posts";
import { postMetadata } from "@/lib/blog/post-metadata";

const SLUG = "greatness-activator-self-check";

export const generateMetadata = () => postMetadata(SLUG);

/** The survey, followed by the article that ranks at this address. */
export default async function GreatnessActivatorSelfCheckPage() {
  const post = await getPostBySlug(SLUG);

  return (
    <>
      <SelfCheckSurvey />
      {post && (
        <article className="mx-auto max-w-3xl border-t border-border px-4 py-14 lg:px-8">
          <ArticleBody meta={post.meta} body={post.body} heading="h2" />
        </article>
      )}
    </>
  );
}
