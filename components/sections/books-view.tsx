import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { getPageBySlug } from "@/lib/content/load-page";
import { findAsset, organizationLogos } from "@/lib/content/assets";
import { JoinNewsletterSection } from "@/components/sections/join-newsletter-section";
import { OrgLogoStrip } from "@/components/sections/org-logo-strip";
import { LEAKY_BOOK } from "@/lib/content/book-copy";
import externalLinks from "@/content/site/external-links.json";

const STORES = [
  "/assets/shared/b219943b-store1.svg",
  "/assets/shared/c9bc04b9-store3.svg",
  "/assets/shared/4a0dda24-store5.svg",
];

const LAUNCHPAD_BULLETS = [
  "Identify mindsets that are essential to creating a great company",
  "Recognize the necessary steps to increase employee engagement",
  "Develop a strategy that leads to faster growth and higher profitability",
  "Align everyone to fewer priorities that will greatly impact results",
  "Ensure the right people are in the right seats and are doing the right thing",
  "Build a culture of accountability",
];

const DONT_BE_A_HERO_BULLETS = [
  "Why the habits that built your success (solving, deciding, rescuing) eventually become the ceiling on your company's growth",
  "How to go from Hero Leader to Greatness Activator through trust, clarity, conversations, coaching and culture",
  "How to build a team that thinks, decides and performs at a higher level without waiting on you",
];

function Stars() {
  return (
    <div className="flex justify-center gap-0.5 text-accent" aria-label="5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="size-4 fill-current" strokeWidth={0} />
      ))}
    </div>
  );
}

export function BooksView() {
  const page = getPageBySlug("books");
  const hero = page ? findAsset(page, "IMAGE-019") : undefined;
  const leakyCover = page ? findAsset(page, "book1.png") : undefined;
  const launchpadCover = page ? findAsset(page, "Leader_Launchpad-1") : undefined;
  const heroBookCover = page ? findAsset(page, "Dont-Be-A-Hero-2x") : undefined;
  const booksBg = page?.assets.find((a) => a.originalUrl.includes("transparent-bg"))?.localPath;
  const orgLogos = page
    ? [...organizationLogos(page), findAsset(page, "12-Mavens")].filter((s): s is string => Boolean(s))
    : [];

  return (
    <>
      <section className="relative min-h-[460px] overflow-hidden bg-[#0c2a33] text-white md:min-h-[520px]">
        {hero && (
          <Image src={hero} alt="" fill priority className="object-cover object-[70%_30%]" sizes="100vw" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#061820]/90 via-[#061820]/50 to-transparent" />
        <div className="relative mx-auto flex min-h-[460px] max-w-6xl flex-col justify-center px-4 py-16 md:min-h-[520px] lg:px-8">
          <h1 className="text-4xl font-bold text-[#c7e6e1]! md:text-5xl">Books</h1>
          <div className="mt-4">
            <Stars />
          </div>
          <p className="mt-4 max-w-lg text-sm font-bold text-white">Excellent Book About What Counts Most: The Bottom Line</p>
          <blockquote className="mt-3 max-w-lg text-sm leading-relaxed text-[#e8f4f2]">
            “This is the book I wish someone had given me when I was building my first growth company. I was
            (mistakenly) advised as a young entrepreneur to focus on the top line and the bottom line would take care
            of itself. Turns out that was bad advice and Howard details why in this book.”
            <footer className="mt-2 text-xs text-white/80">– Mike O&apos;Donnell, Amazon Reviewer</footer>
          </blockquote>
          <Link
            href="/book/your-business-is-a-leaky-bucket/#readreview"
            className="mt-6 inline-flex h-10 w-fit items-center rounded-full bg-accent px-6 text-xs font-bold tracking-wide text-white uppercase"
          >
            Read More
          </Link>
        </div>
      </section>

      <OrgLogoStrip logos={orgLogos} />

      <section className="relative border-t border-border px-4 py-16 lg:px-8">
        {booksBg && <Image src={booksBg} alt="" fill className="object-cover opacity-40" sizes="100vw" />}
        <div className="relative mx-auto max-w-6xl">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-primary md:text-4xl">Howard&apos;s Books</h2>
            <p className="mt-4 text-[15px] leading-7 text-[#243038]">
              For 30+ years, Howard Shore has made it his passion to find out how successful businesses run. From his
              personal experience owning multiple companies and working with some of the most successful organizations
              in the world, he has discovered how to truly manage and grow businesses.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <BookBlock
              title="Your Business is a Leaky Bucket"
              edition="Revised 2.0 Edition"
              cover={leakyCover}
              href="/book/your-business-is-a-leaky-bucket/"
              lead="Inside you'll learn:"
              bullets={LEAKY_BOOK.bullets}
              extra={LEAKY_BOOK.intro}
            />
            <BookBlock
              title="The Leader Launchpad"
              cover={launchpadCover}
              href="/book/the-leader-launchpad/"
              lead="Packed with practical information to:"
              bullets={LAUNCHPAD_BULLETS}
              extra="Sooner or later, all business owners find themselves working too much “in” the business rather than “on” the business. The Leader Launchpad gives leaders strategies to break through invisible barriers."
            />
          </div>
          <div className="mx-auto mt-6 max-w-3xl">
            <BookBlock
              title="Don't Be a Hero"
              edition="Arrives February 23, 2027"
              cover={heroBookCover}
              href="/book/dont-be-a-hero/"
              lead="Inside you'll learn:"
              bullets={DONT_BE_A_HERO_BULLETS}
              extra="Don't Be a Hero shows how the habits that made you successful can quietly limit everyone around you."
              preorderHref={externalLinks.dontBeAHeroPreorder}
            />
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-8">
            {STORES.map((src) => (
              <Image key={src} src={src} alt="" width={140} height={40} className="h-8 w-auto object-contain" />
            ))}
          </div>
        </div>
      </section>

      <JoinNewsletterSection />
    </>
  );
}

function BookBlock({
  title,
  edition,
  cover,
  href,
  lead,
  bullets,
  extra,
  preorderHref,
}: {
  title: string;
  edition?: string;
  cover?: string;
  href: string;
  lead: string;
  bullets: string[];
  extra: string;
  /** Set for forthcoming books: shows a pre-order button and hides the ratings. */
  preorderHref?: string;
}) {
  return (
    <article className="border border-primary bg-white/90 p-6">
      <h3 className="mb-4 text-2xl font-bold text-[#1c1c1c]">{title}</h3>
      <div className="flex flex-col gap-5 sm:flex-row">
        <div className="shrink-0 sm:w-36">
          {cover && (
            <Image
              src={cover}
              alt={title}
              width={180}
              height={270}
              className="mx-auto h-auto w-32 object-contain sm:w-36"
            />
          )}
          <div className="mt-3 space-y-1 text-center sm:text-left">
            {edition && <p className="text-xs font-semibold tracking-wide uppercase">{edition}</p>}
            {!preorderHref && (
              <>
                <div className="flex justify-center sm:justify-start">
                  <Stars />
                </div>
                <Link href={`${href}#readreview`} className="text-sm font-semibold text-accent underline">
                  Read Reviews
                </Link>
              </>
            )}
          </div>
        </div>
        <div>
          <h4 className="mb-2 text-base font-bold">{lead}</h4>
          <ul className="space-y-2 text-sm leading-6">
            {bullets.map((point, i) => (
              <li key={i} className="flex gap-2">
                <span aria-hidden>•</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">{extra}</p>
          <Link href={href} className="mt-3 inline-block text-sm font-bold text-primary underline">
            View book →
          </Link>
          {preorderHref && (
            <div className="mt-4">
              <a
                href={preorderHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center rounded-full bg-accent px-6 text-xs font-bold tracking-wide text-white uppercase"
              >
                Pre-Order Now
              </a>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}