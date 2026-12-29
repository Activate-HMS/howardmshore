import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { BookHowardTrigger } from "@/components/layout/book-howard-trigger";
import externalLinks from "@/content/site/external-links.json";
import { DONT_BE_A_HERO_BOOK } from "@/lib/content/book-copy";
import { NewsletterForm } from "@/components/sections/newsletter-form";

const BANNER =
  "/assets/shared/940e544e-2019-Q3-HOWARD-SHORE-Activate-Group-Inc-IMAGE-019_FIXED-scaled-e1591309779580.jpg";
const PORTRAIT = "/pages/about/images/307e01e0-young_howard.jpg";
const BOOKS_BG = "/pages/about/images/ed039678-transparent-bg1-1.jpg";
const CTA_BG = "/assets/shared/3ef5fd81-about-banner2.jpg";

const LOGOS = [
  { src: "/assets/shared/b54c5ac0-logo1.svg", alt: "Scaling Up — Rockefeller Habits Certified", width: 228 },
  { src: "/assets/shared/a347de52-logo3.svg", alt: "Business Acceleration System Certified", width: 160 },
];

const BIO = [
  "Howard M. Shore is an author, keynote speaker, and the Founder and CEO of Activate Group, Inc., a Miami-based coaching and consulting firm that works side-by-side with CEOs and their leadership teams to accelerate growth. Known as “the Resultant,” Howard goes beyond coaching to drive measurable change.",
  "Howard is the author of The Leader Launchpad, a USA Today, Wall Street Journal, Amazon, and Barnes & Noble bestseller, and Your Business Is a Leaky Bucket, an Amazon bestseller. His third book, Don’t Be a Hero: How Leaders Step Back and Unlock Extraordinary Performance, publishes February 23, 2027. Together, the three books tell one story: see the leaks, build the system, and get yourself out of the way.",
  "Howard built and sold his first business by age 21. He then led change at Ryder System, KPMG, and AutoNation and helped turn around a floral importer before founding Activate Group more than 20 years ago. He and his team have helped clients create more than $2 billion in documented value. Titan Restoration, for example, tripled revenue in three years and reached 25% net profit in an industry that averages about 5%.",
  "Howard has spoken for EO, YPO, Vistage, Scaling Up, the CFO Leadership Council, and industry conferences including the Restoration Industry Association, FranConnect, and the International Carwash Association, and he speaks regularly to EO and YPO forums.",
  "He is a Certified Scaling Up Coach, one of the first certified in 2008, as well as a Metronomics Coach and Certified Public Accountant. He also holds certifications as an Executive Coach, Behavioral Analyst, Values Analyst, and Attributes Index Analyst. He earned his MBA from Florida International University and completed certificate courses at Harvard Law School and the University of Chicago.",
  "Howard has been married for more than 30 years, and family is his foundation: his wife, two sons, parents, brothers, and extended family. He is an avid traveler, enjoys everything Miami has to offer, and has lifted weights since he was thirteen. He believes the same consistency that works in the gym is what separates good from extraordinary in business.",
];

const TESTIMONIALS = [
  {
    name: "Richard Outram",
    role: "CFO",
    org: "Cross Country Home Services",
    photo: "/assets/shared/c3160f44-Richard_Outram.jpg",
    quote:
      "Howard brings a refreshing engagement style. His approach, cutting edge technologies and frameworks help get companies to their next level of growth.",
  },
  {
    name: "Russ Palmer",
    role: "CEO",
    org: "Titan Restoration",
    photo: "/assets/shared/347cda9e-russ-palmer-e1591309868736.jpg",
    quote:
      "Howard gave a really great presentation. Simple and down to earth. He gave me a ton of information that I can take back and use right away in my company and impact my bottom line.",
  },
  {
    name: "Josh Hobbs",
    role: "Production Manager, Dalworth Restoration",
    org: "",
    photo: "/assets/shared/86f844cb-Josh-Hobbs-Headshot.jpeg",
    quote:
      "Howard is very high energy and passionate about what he does. One of the things I like about Howard’s message is that it was simple and hit you right in the gut with a lot of energy. He kept me on the edge of my seat.",
  },
  {
    name: "Gaston Blanch",
    role: "Director, Franklin Street",
    org: "",
    photo: "",
    quote:
      "Howard Shore is a stellar executive and business coach as he helped us with sales and strategic business planning. We utilized Howard’s services for over a year and found his monthly meetings to be well organized and intellectually stimulating.",
  },
];

type Book = {
  title: string;
  cover: string;
  edition: string;
  href: string;
  lead: string;
  points: string[];
  /** Set for forthcoming books: shows a pre-order button instead of ratings and reviews. */
  preorderHref?: string;
};

const BOOKS: Book[] = [
  {
    title: "Your Business is a Leaky Bucket",
    cover: "/assets/shared/f267abd5-book1.png",
    edition: "Revised 2.0 Edition",
    href: "/book/your-business-is-a-leaky-bucket/",
    lead: "Inside you’ll learn:",
    points: [
      "The 15 most common issues in the areas of people, strategy, and execution that drain energy, direction and profitability from every business",
      "How to effect change and ignite growth in the leadership team in order to achieve an organization’s full potential",
      "How to give clear and purposeful direction, develop a stronger, invigorated leadership team, maximize your growth and revenue, and reduce workplace drama.",
    ],
  },
  {
    title: "The Leader Launchpad",
    cover: "/assets/shared/9ccd6655-Leader_Launchpad-1.png",
    edition: "",
    href: "/book/the-leader-launchpad/",
    lead: "Packed with practical information to:",
    points: [
      "Identify mindsets that are essential to creating a great company",
      "Recognize the necessary steps to increase employee engagement",
      "Develop a strategy that leads to faster growth and higher profitability",
      "Align everyone to fewer priorities that will greatly impact results",
      "Ensure the right people are in the right seats and are doing the right thing",
      "Build a culture of accountability",
    ],
  },
  {
    title: "Don’t Be a Hero",
    cover: "/assets/shared/fc498303-Dont-Be-A-Hero-2x.png",
    edition: DONT_BE_A_HERO_BOOK.release,
    href: "/book/dont-be-a-hero/",
    lead: "Inside you’ll learn:",
    points: DONT_BE_A_HERO_BOOK.bullets,
    preorderHref: externalLinks.dontBeAHeroPreorder,
  },
];

const STORES = [
  "/assets/shared/b219943b-store1.svg",
  "/assets/shared/c9bc04b9-store3.svg",
  "/assets/shared/4a0dda24-store5.svg",
];

function Stars() {
  return (
    <div className="flex gap-0.5 text-accent" aria-label="5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="size-4 fill-current" strokeWidth={0} />
      ))}
    </div>
  );
}

export function AboutView() {
  return (
    <>
      <section className="relative min-h-[460px] overflow-hidden bg-[#0c2a33] text-white md:min-h-[520px]">
        <Image
          src={BANNER}
          alt="Howard M. Shore speaking"
          fill
          priority
          className="object-cover object-[70%_30%]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061820]/80 via-[#061820]/35 to-transparent" />
        <div className="relative mx-auto flex min-h-[460px] max-w-7xl items-center px-4 py-16 md:min-h-[520px] lg:px-8">
          <div className="max-w-xl space-y-5">
            <h1 className="text-4xl font-bold text-[#c7e6e1]! [text-shadow:0_2px_8px_rgba(0,0,0,0.85)] md:text-5xl">
              Vision Forward
            </h1>
            <p className="text-lg leading-snug font-serif text-[#c7e6e1] [text-shadow:0_2px_8px_rgba(0,0,0,0.75)] md:text-xl">
              “Imagine a world where business owners can drive scalable businesses without sacrificing personal
              freedom. In this world, everybody wins.”
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-white">
        <div className="flex flex-wrap items-center justify-center gap-12 px-4 py-8 md:gap-20">
          {LOGOS.map((logo) => (
            <Image
              key={logo.src}
              src={logo.src}
              alt={logo.alt}
              width={logo.width}
              height={80}
              className="h-auto w-40 object-contain md:w-48"
            />
          ))}
        </div>
      </section>

      <section className="bg-[#f4f1ea] px-4 py-16 lg:px-8">
        <div className="mx-auto grid max-w-6xl items-start overflow-hidden bg-white shadow-[0_18px_50px_rgba(8,79,97,0.08)] lg:grid-cols-[minmax(240px,320px)_minmax(0,1fr)]">
          <div className="bg-[#efe6d6] px-6 pt-6 pb-5 lg:px-7">
            <Image
              src={PORTRAIT}
              alt="Howard M. Shore"
              width={640}
              height={760}
              className="h-auto w-full"
            />
            <p className="mt-4 font-serif text-xl text-primary">Howard M. Shore</p>
            <p className="mt-1 text-[11px] font-semibold tracking-[0.16em] text-accent uppercase">
              Founder, CEO & President
            </p>
          </div>
          <div className="border-t-4 border-accent px-6 py-8 md:px-10 md:py-12 lg:border-t-0 lg:border-l-4">
            <p className="mb-5 text-xs font-bold tracking-[0.2em] text-accent uppercase">The Resultant</p>
            <div className="space-y-4 text-[15px] leading-7 text-[#243038]">
              {BIO.map((paragraph, index) => (
                <p key={paragraph.slice(0, 40)} className={index === 0 ? "text-[17px] leading-8 text-[#123]" : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-accent px-4 py-16 text-white lg:px-8">
        <h2 className="text-center text-3xl font-bold md:text-4xl">What People are Saying</h2>
        <div className="mx-auto mt-20 grid max-w-6xl gap-x-5 gap-y-20 sm:grid-cols-2 xl:grid-cols-4">
          {TESTIMONIALS.map((item) => (
            <article key={item.name} className="relative bg-[#d3c266] px-5 pt-16 pb-6 text-[#1c1c1c]">
              <div className="absolute top-0 left-1/2 size-28 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-4 border-white bg-primary">
                {item.photo ? (
                  <Image src={item.photo} alt={item.name} fill className="object-cover" sizes="112px" />
                ) : (
                  <span className="grid h-full place-items-center text-2xl font-bold text-white">GB</span>
                )}
              </div>
              <h3 className="text-center text-lg font-bold">{item.name}</h3>
              <p className="mt-1 text-center text-sm leading-5">
                {item.role}
                {item.org ? <span className="block">{item.org}</span> : null}
              </p>
              <p className="mt-3 text-sm leading-6">{item.quote}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/media/"
            className="inline-flex h-11 items-center bg-primary px-7 text-sm font-bold tracking-wide text-white uppercase hover:bg-[#063846]"
          >
            Get in Touch
          </Link>
        </div>
      </section>

      <section className="relative px-4 py-16 lg:px-8">
        <Image src={BOOKS_BG} alt="" fill className="object-cover" sizes="100vw" />
        <div className="relative mx-auto max-w-6xl">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-primary md:text-4xl">Howard’s Books</h2>
            <p className="mt-4 text-[15px] leading-7 text-[#222]">
              For 30+ years, Howard Shore has made it his passion to find out how successful businesses run. From his
              personal experience owning multiple companies and working with some of the most successful organizations
              in the world, he has discovered how to truly manage and grow businesses.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {BOOKS.map((book) => (
              <article key={book.title} className="border border-primary bg-white/90 p-6 lg:last:col-span-2 lg:last:mx-auto lg:last:max-w-3xl">
                <h3 className="mb-4 text-2xl font-bold text-[#1c1c1c]">{book.title}</h3>
                <div className="flex flex-col gap-5 sm:flex-row">
                  <div className="shrink-0 sm:w-36">
                    <Image
                      src={book.cover}
                      alt={book.title}
                      width={180}
                      height={270}
                      className="mx-auto h-auto w-32 object-contain sm:w-36"
                    />
                    <div className="mt-3 space-y-1 text-center sm:text-left">
                      {book.edition && <p className="text-xs font-semibold tracking-wide uppercase">{book.edition}</p>}
                      {!book.preorderHref && (
                        <>
                          <div className="flex justify-center sm:justify-start">
                            <Stars />
                          </div>
                          <Link href={book.href} className="text-sm font-semibold text-accent underline">
                            Read Reviews
                          </Link>
                        </>
                      )}
                    </div>
                  </div>
                  <div>
                    <h4 className="mb-2 text-base font-bold">{book.lead}</h4>
                    <ul className="space-y-2 text-sm leading-6">
                      {book.points.map((point) => (
                        <li key={point.slice(0, 32)} className="flex gap-2">
                          <span aria-hidden>•</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    {book.preorderHref && (
                      <>
                        <Link href={book.href} className="mt-3 inline-block text-sm font-bold text-primary underline">
                          View book →
                        </Link>
                        <a
                          href={book.preorderHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 flex h-10 w-fit items-center rounded-full bg-accent px-6 text-xs font-bold tracking-wide text-white uppercase"
                        >
                          Pre-Order Now
                        </a>
                      </>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-8">
            {STORES.map((src) => (
              <Image key={src} src={src} alt="" width={140} height={40} className="h-8 w-auto object-contain" />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 lg:px-8">
        <div className="relative mx-auto min-h-[480px] max-w-5xl">
          <Image
            src={CTA_BG}
            alt="Howard M. Shore speaking"
            fill
            className="object-cover object-[62%_center]"
            sizes="1100px"
          />
          <div className="relative flex min-h-[480px] flex-col justify-center gap-6 py-8 lg:flex-row lg:items-stretch lg:justify-between lg:gap-10 lg:py-0">
            <div className="flex w-full max-w-[380px] flex-col justify-center bg-[#bc8e1e]/85 px-8 py-12 text-white lg:-ml-6 lg:min-h-[460px]">
              <h2 className="text-[2rem] leading-[1.15] font-bold text-white!">
                Book Howard for Your Next Speaking Event
              </h2>
              <div className="mt-8 flex flex-wrap gap-3">
                <BookHowardTrigger variant="white-pill" inquiryType="Speaking engagement">
                  Book now
                </BookHowardTrigger>
                <Link
                  href="/media/"
                  className="inline-flex h-10 items-center rounded-full border border-white px-6 text-xs font-bold tracking-wide text-white uppercase hover:bg-white/10"
                >
                  Press Kit
                </Link>
              </div>
            </div>
            <div className="w-full max-w-[400px] self-center border border-[#bc8e1e] bg-white px-7 py-8 lg:mr-2">
              <h2 className="mb-5 max-w-[16rem] text-[1.35rem] leading-snug font-bold text-accent">
                Sign Up for My Valuable Weekly Newsletter
              </h2>
              <NewsletterForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
