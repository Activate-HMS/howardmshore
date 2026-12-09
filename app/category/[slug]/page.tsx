import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getRoutes } from "@/lib/content/routes";
import { getPageBySlug } from "@/lib/content/load-page";
import { PageShell } from "@/components/layout/page-shell";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getRoutes()
    .filter((r) => r.routeType === "category")
    .map((r) => ({
      slug: r.pathname.replace(/^\/category\/|\/$/g, ""),
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getPageBySlug(`category--${slug}`);
  if (!page) return {};
  return { title: page.title.replace(/ - Howard M\. Shore$/, "") };
}

function extractPosts(blocks: { tag: string; text: string }[]) {
  return blocks.filter((b) => b.tag === "h2" || b.tag === "h5").map((b) => b.text);
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const page = getPageBySlug(`category--${slug}`);
  if (!page) notFound();

  const titles = extractPosts(page.contentBlocks);
  const images = page.assets.filter((a) => a.kind === "image" && a.localPath.includes("/pages/"));

  return (
    <PageShell title={page.title.replace(/ Archives.*/, "")}>
      <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {titles.map((title, i) => (
          <li key={title}>
            <Link href="/blog/" className="group block">
              {images[i] && (
                <div className="relative mb-3 aspect-video overflow-hidden rounded-lg bg-muted">
                  <Image
                    src={images[i].localPath}
                    alt={`${title} — Howard M. Shore`}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                    sizes="300px"
                  />
                </div>
              )}
              <h2 className="font-serif text-lg group-hover:text-accent">{title}</h2>
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}