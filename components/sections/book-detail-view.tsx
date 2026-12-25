import Image from "next/image";
import Link from "next/link";
import launchpad from "@/content/books/the-leader-launchpad.json";
import leakyBucket from "@/content/books/your-business-is-a-leaky-bucket.json";
import { JoinNewsletterSection } from "@/components/sections/join-newsletter-section";

type Book = {
  tagline: string;
  about: string[];
  highlightsLead: string;
  highlights: string[];
  offer: { title: string; intro: string; items: { title: string; lead: string; body: string }[] } | null;
  praiseTitle: string;
  praise: { name: string; role: string; photo: string; quote: string }[];
};

export type BookPage = Book & { title: string; cover: string; orderHref: string; toolsHref?: string };

export const BOOK_PAGES: Record<string, BookPage> = {
  "the-leader-launchpad": {
    ...launchpad,
    title: "The Leader Launchpad",
    cover: "/assets/shared/9ccd6655-Leader_Launchpad-1.png",
    orderHref: "https://geni.us/Leaderlaunchpad",
    toolsHref: "/tools/downloads/",
  },
  "your-business-is-a-leaky-bucket": {
    ...leakyBucket,
    title: "Your Business is a Leaky Bucket",
    cover: "/assets/shared/f267abd5-book1.png",
    orderHref: "https://www.amazon.com/dp/B089X3T9V3",
  },
};

/** Landing page for a published book: summary, highlights, offer and every review. */
export function BookDetailView({ book }: { book: BookPage }) {
  return (
    <>
      <section className="bg-[#0c2a33] px-4 py-14 text-white md:py-20 lg:px-8">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[minmax(0,320px)_1fr] lg:gap-16">
          <Image
            src={book.cover}
            alt={`${book.title} book cover — Howard M. Shore`}
            width={640}
            height={860}
            priority
            className="mx-auto h-auto w-56 object-contain md:w-full"
          />
          <div>
            <h1 className="text-4xl font-bold text-[#c7e6e1]! md:text-5xl">{book.title}</h1>
            <p className="mt-3 text-lg font-medium text-white/95">{book.tagline}</p>
            <h2 className="mt-7 text-xl font-bold text-white!">About the Book</h2>
            {book.about.map((p) => (
              <p key={p} className="mt-3 text-[15px] leading-7 text-white/90">
                {p}
              </p>
            ))}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={book.orderHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center rounded-full bg-accent px-7 text-xs font-bold tracking-wide text-white uppercase"
              >
                Order Now
              </a>
              {book.toolsHref && (
                <Link
                  href={book.toolsHref}
                  className="inline-flex h-11 items-center rounded-full border border-white px-7 text-xs font-bold tracking-wide text-white uppercase hover:bg-white/10"
                >
                  Tools &amp; Downloads
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-14 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-primary">Highlights of the Book</h2>
          <p className="mt-4 font-bold">{book.highlightsLead}</p>
          <ul className="mt-4 grid gap-x-10 gap-y-3 text-[15px] leading-7 sm:grid-cols-2">
            {book.highlights.map((h) => (
              <li key={h} className="flex gap-3">
                <span className="text-accent" aria-hidden>
                  •
                </span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {book.offer && (
        <section className="border-t border-border bg-[#eef4f5] px-4 py-14 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold text-primary">{book.offer.title}</h2>
            <p className="mt-4 max-w-3xl text-[15px] leading-7">{book.offer.intro}</p>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {book.offer.items.map((item) => (
                <div key={item.title} className="border border-border bg-white p-6">
                  <h3 className="text-lg leading-snug font-bold">{item.title}</h3>
                  <p className="mt-3 text-sm font-semibold text-primary">{item.lead}</p>
                  <p className="mt-2 text-sm leading-6 text-[#444]">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="readreview" className="scroll-mt-24 border-t border-border bg-[#faf9f7] px-4 py-14 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-10 text-center text-3xl font-bold text-primary">{book.praiseTitle}</h2>
          <div className="gap-6 md:columns-2 lg:columns-3">
            {book.praise.map((r) => (
              <figure key={r.name} className="mb-6 break-inside-avoid border border-border bg-white p-6">
                <blockquote className="text-[15px] leading-7">{r.quote}</blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  {r.photo && (
                    <Image src={r.photo} alt="" width={48} height={48} className="size-12 shrink-0 rounded-full object-cover" />
                  )}
                  <span>
                    <span className="block text-sm font-bold">{r.name}</span>
                    {r.role && <span className="block text-sm text-muted-foreground">{r.role}</span>}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <JoinNewsletterSection />
    </>
  );
}
