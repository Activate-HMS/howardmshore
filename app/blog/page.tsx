import type { Metadata } from "next";
import { BlogIndexView } from "@/components/sections/blog-index-view";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Howard M. Shore's blog — leadership, accountability, strategy, and growth for CEOs and their teams.",
};

export default function BlogIndexPage() {
  return <BlogIndexView />;
}