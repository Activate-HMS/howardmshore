import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getRoutes } from "@/lib/content/routes";
import { getPageBySlug } from "@/lib/content/load-page";
import { BookSchemaList, PageSchema } from "@/components/seo/json-ld";
import { BOOK_PAGES, BookDetailView } from "@/components/sections/book-detail-view";
import { DontBeAHeroView } from "@/components/sections/dont-be-a-hero-view";
import { pageMetadata, resolveSeo } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

const FORTHCOMING = "dont-be-a-hero";

export async function generateStaticParams() {
  return getRoutes()
    .filter((r) => r.routeType === "book")
    .map((r) => ({
      slug: r.pathname.replace(/^\/book\/|\/$/g, ""),
    }));
}

function bookSeo(slug: string) {
  const book = BOOK_PAGES[slug];
  return {
    title: book?.title ?? "Don't Be a Hero",
    description: book ? `${book.tagline}. ${book.about[0].split(". ")[0].replace(/\.$/, "")}.` : undefined,
    image: book?.cover,
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!getPageBySlug(`book--${slug}`)) return {};
  return pageMetadata(`/book/${slug}/`, bookSeo(slug));
}

export default async function BookDetailPage({ params }: Props) {
  const { slug } = await params;
  const page = getPageBySlug(`book--${slug}`);
  const book = BOOK_PAGES[slug];
  if (!page || (!book && slug !== FORTHCOMING)) notFound();

  const pathname = `/book/${slug}/`;
  const { title, ...fallback } = bookSeo(slug);
  const { description = title, image } = resolveSeo(pathname, { title, ...fallback });

  return (
    <>
      <PageSchema
        description={description}
        trail={[
          { name: "Books", pathname: "/books/" },
          { name: title, pathname },
        ]}
      />
      <BookSchemaList
        books={[
          { name: title, description, pathname, image, datePublished: slug === FORTHCOMING ? "2027-02-23" : undefined },
        ]}
      />
      {book ? <BookDetailView book={book} /> : <DontBeAHeroView page={page} />}
    </>
  );
}
