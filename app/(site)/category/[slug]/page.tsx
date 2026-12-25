import type { Metadata } from "next";
import { CategoryView } from "@/components/sections/category-view";
import { CATEGORIES, categoryPath } from "@/lib/blog/categories";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(CATEGORIES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!CATEGORIES[slug]) return {};
  return pageMetadata(categoryPath(slug), { title: `${CATEGORIES[slug]} Archives` });
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  return <CategoryView slug={slug} />;
}
