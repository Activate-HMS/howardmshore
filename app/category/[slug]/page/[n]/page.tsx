import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPageBySlug } from "@/lib/content/load-page";
import { PageShell } from "@/components/layout/page-shell";

type Props = { params: Promise<{ slug: string; n: string }> };

export async function generateStaticParams() {
  return [
    { slug: "accountability", n: "2" },
    { slug: "leadership", n: "2" },
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, n } = await params;
  const page = getPageBySlug(`category--${slug}--page--${n}`);
  if (!page) return {};
  return { title: page.title.replace(/ - Howard M\. Shore$/, "") };
}

export default async function CategoryPagedPage({ params }: Props) {
  const { slug, n } = await params;
  const page = getPageBySlug(`category--${slug}--page--${n}`);
  if (!page) notFound();

  const titles = page.contentBlocks.filter((b) => b.tag === "h2" || b.tag === "h5").map((b) => b.text);

  return (
    <PageShell title={page.title.replace(/ - Howard M\. Shore$/, "")}>
      <ul className="space-y-4">
        {titles.map((t) => (
          <li key={t} className="text-lg font-serif">
            {t}
          </li>
        ))}
      </ul>
    </PageShell>
  );
}