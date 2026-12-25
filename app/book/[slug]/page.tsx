import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getRoutes } from "@/lib/content/routes";
import { getPageBySlug } from "@/lib/content/load-page";
import { PageShell } from "@/components/layout/page-shell";
import { DontBeAHeroView } from "@/components/sections/dont-be-a-hero-view";
import { ScrapedPageView } from "@/components/content/scraped-page-view";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getRoutes()
    .filter((r) => r.routeType === "book")
    .map((r) => ({
      slug: r.pathname.replace(/^\/book\/|\/$/g, ""),
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const pageSlug = `book--${slug}`;
  const page = getPageBySlug(pageSlug);
  if (!page) return {};
  return {
    title: page.title.replace(/ - Howard M\. Shore$/, ""),
    description: page.description,
  };
}

export default async function BookDetailPage({ params }: Props) {
  const { slug } = await params;
  const page = getPageBySlug(`book--${slug}`);
  if (!page) notFound();
  if (slug === "dont-be-a-hero") return <DontBeAHeroView page={page} />;

  return (
    <PageShell title={page.title.replace(/ - Howard M\. Shore$/, "")}>
      <ScrapedPageView page={page} />
    </PageShell>
  );
}