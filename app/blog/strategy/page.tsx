import type { Metadata } from "next";
import { getPageBySlug } from "@/lib/content/load-page";
import { BlogHubView } from "@/components/sections/blog-hub-view";

export const metadata: Metadata = {
  title: "Strategy",
  description:
    "Strategy articles from Howard M. Shore — growth, leadership, and accountability for CEOs and their teams.",
};

export default function BlogStrategyPage() {
  const page = getPageBySlug("blog--strategy");
  if (!page) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 text-center text-muted-foreground">
        Run <code className="text-sm">npm run content:sync</code> to load blog pages.
      </div>
    );
  }

  return <BlogHubView pageSlug="blog--strategy" activeCategoryHref="/blog/strategy/" />;
}