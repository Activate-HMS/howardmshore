import Image from "next/image";
import Link from "next/link";
import { DONT_BE_A_HERO_BOOK } from "@/lib/content/book-copy";
import externalLinks from "@/content/site/external-links.json";
import type { PageDocument } from "@/lib/content/types";
import { JoinNewsletterSection } from "@/components/sections/join-newsletter-section";

/** Landing page for the forthcoming book (/book/dont-be-a-hero/). */
export function DontBeAHeroView({ page }: { page: PageDocument }) {
  const lead = page.contentBlocks.find((b) => b.tag === "p")?.text ?? "Inside you'll learn:";
  const bullets = page.contentBlocks.filter((b) => b.tag === "li").map((b) => b.text);

  return (
    <>
      <section className="bg-[#0c2a33] px-4 py-14 text-white md:py-20 lg:px-8">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[minmax(0,340px)_1fr] lg:gap-16">
          <Image
            src="/assets/shared/fc498303-Dont-Be-A-Hero-2x.png"
            alt="Don't Be a Hero book cover — Howard M. Shore"
            width={880}
            height={1186}
            priority
            className="mx-auto h-auto w-56 md:w-full"
          />
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-accent uppercase">Arrives February 23, 2027</p>
            <h1 className="mt-3 text-4xl font-bold text-[#c7e6e1]! md:text-5xl">Don&apos;t Be a Hero</h1>
            <p className="mt-3 text-lg font-medium text-white/95">
              {DONT_BE_A_HERO_BOOK.subtitle}
            </p>
            <p className="mt-5 text-[15px] leading-7 text-white/90">{DONT_BE_A_HERO_BOOK.intro}</p>
            {page.description && <p className="mt-5 text-[15px] leading-7 text-white/90">{page.description}</p>}
            <ul className="mt-5 flex flex-wrap gap-2 text-sm font-semibold text-[#c7e6e1]">
              {DONT_BE_A_HERO_BOOK.promises.map((p) => (
                <li key={p} className="rounded-full border border-white/25 px-4 py-1.5">
                  {p}
                </li>
              ))}
            </ul>
            <h2 className="mt-7 text-base font-bold text-white!">{lead}</h2>
            <ul className="mt-3 space-y-3 text-[15px] leading-7 text-white/90">
              {bullets.map((b) => (
                <li key={b} className="flex gap-3">
                  <span className="text-accent" aria-hidden>
                    •
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={externalLinks.dontBeAHeroPreorder}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center rounded-full bg-accent px-7 text-xs font-bold tracking-wide text-white uppercase"
              >
                Pre-Order Book
              </a>
              <Link
                href={externalLinks.selfCheck}
                className="inline-flex h-11 items-center rounded-full border border-white px-7 text-xs font-bold tracking-wide text-white uppercase hover:bg-white/10"
              >
                Take the Self-Check
              </Link>
            </div>
          </div>
        </div>
      </section>
      <JoinNewsletterSection />
    </>
  );
}
