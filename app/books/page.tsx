import type { Metadata } from "next";
import { getOverride } from "@/lib/content/load-page";
import { BooksView } from "@/components/sections/books-view";
import { BookSchemaList } from "@/components/seo/json-ld";

type BooksOverride = {
  seo: { description: string };
};

const override = getOverride<BooksOverride>("books");

export const metadata: Metadata = {
  title: "Books",
  description: override?.seo.description,
};

const DONT_BE_A_HERO = {
  title: "Don't Be a Hero: How Leaders Step Back and Unlock Extraordinary Performance",
  description: "The next evolution of leadership — become a Greatness Activator.",
  datePublished: "2027-02-23",
};

export default function BooksPage() {
  const schemaBooks = [
    { name: "The Leader Launchpad", description: "Build clarity, accountability, alignment, and execution." },
    { name: "Your Business Is a Leaky Bucket", description: "Find the leaks costing you growth." },
    {
      name: DONT_BE_A_HERO.title,
      description: DONT_BE_A_HERO.description,
      datePublished: DONT_BE_A_HERO.datePublished,
    },
  ];

  return (
    <>
      <BookSchemaList books={schemaBooks} />
      <BooksView />
    </>
  );
}