import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageSchema } from "@/components/seo/json-ld";
import { BlogIndexView } from "@/components/sections/blog-index-view";

export const metadata: Metadata = pageMetadata("/blog/", {
  title: "Blog",
  description:
    "Howard M. Shore's blog — leadership, accountability, strategy, and growth for CEOs and their teams.",
});

export default function BlogIndexPage() {
  return (
    <>
      <PageSchema type="CollectionPage" trail={[{ name: "Blog", pathname: "/blog/" }]} />
      <BlogIndexView />
    </>
  );
}