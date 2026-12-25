import type { Metadata } from "next";
import { CategoryView } from "@/components/sections/category-view";
import { CATEGORIES, categoryPath, getCategoryPage } from "@/lib/blog/categories";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string; n: string }> };

export async function generateStaticParams() {
  const params: { slug: string; n: string }[] = [];
  for (const slug of Object.keys(CATEGORIES)) {
    const pages = (await getCategoryPage(slug))?.pages ?? 1;
    for (let n = 2; n <= pages; n++) params.push({ slug, n: String(n) });
  }
  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, n } = await params;
  const pages = (await getCategoryPage(slug, Number(n)))?.pages;
  if (!pages) return {};
  return pageMetadata(categoryPath(slug, Number(n)), { title: `${CATEGORIES[slug]} Archives - Page ${n} of ${pages}` });
}

export default async function CategoryPagedPage({ params }: Props) {
  const { slug, n } = await params;
  return <CategoryView slug={slug} page={Number(n)} />;
}
