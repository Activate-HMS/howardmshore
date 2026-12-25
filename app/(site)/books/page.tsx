import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getOverride } from "@/lib/content/load-page";
import { BooksView } from "@/components/sections/books-view";
import { BookSchemaList, PageSchema } from "@/components/seo/json-ld";

type BooksOverride = {
  seo: { description: string };
};

const override = getOverride<BooksOverride>("books");

export const metadata: Metadata = pageMetadata("/books/", {
  title: "Books",
  description: override?.seo.description,
});

const DONT_BE_A_HERO = {
  title: "Don't Be a Hero: How Leaders Step Back and Unlock Extraordinary Performance",
  description: "The next evolution of leadership — become a Greatness Activator.",
  datePublished: "2027-02-23",
};

export default function BooksPage() {
  const schemaBooks = [
    {
      name: "The Leader Launchpad",
      description: "Build clarity, accountability, alignment, and execution.",
      pathname: "/book/the-leader-launchpad/",
      image: "/assets/shared/9ccd6655-Leader_Launchpad-1.png",
    },
    {
      name: "Your Business Is a Leaky Bucket",
      description: "Find the leaks costing you growth.",
      pathname: "/book/your-business-is-a-leaky-bucket/",
      image: "/assets/shared/f267abd5-book1.png",
    },
    {
      name: DONT_BE_A_HERO.title,
      description: DONT_BE_A_HERO.description,
      pathname: "/book/dont-be-a-hero/",
      image: "/assets/shared/fc498303-Dont-Be-A-Hero-2x.png",
      datePublished: DONT_BE_A_HERO.datePublished,
    },
  ];

  return (
    <>
      <PageSchema trail={[{ name: "Books", pathname: "/books/" }]} />
      <BookSchemaList books={schemaBooks} />
      <BooksView />
    </>
  );
}