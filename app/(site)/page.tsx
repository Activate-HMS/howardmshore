import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageSchema } from "@/components/seo/json-ld";
import Link from "next/link";
import Image from "next/image";
import { getOverride } from "@/lib/content/load-page";
import { getHomeSections } from "@/lib/content/home-data";
import { getAllPostMetas } from "@/lib/blog/get-posts";
import { HomeHero } from "@/components/sections/home-hero";
import { HomeIntroSection } from "@/components/sections/home-intro-section";
import { HomeBooksShowcase } from "@/components/sections/home-books-showcase";
import { LEAKY_BOOK } from "@/lib/content/book-copy";
import { HomeTrilogySection } from "@/components/sections/home-trilogy-section";
import { PastSpeakingAppearances } from "@/components/sections/past-speaking-appearances";
import { SectionReveal } from "@/components/sections/section-reveal";
import { TestimonialCarousel } from "@/components/ui/testimonial-carousel";
import { BlogGrid } from "@/components/ui/blog-grid";
import { Button } from "@/components/ui/button";
import { BookHowardTrigger } from "@/components/layout/book-howard-trigger";
import { Card } from "@/components/ui/card";
import externalLinks from "@/content/site/external-links.json";

const homeSeo = getOverride<{ seo: { title: string; description: string } }>("homepage");
const homeSections = getOverride<{
  sections: {
    replaceUnlockBlock: { title: string; body: string; ctaLabel: string; ctaHref: string };
  };
}>("homepage");

export const metadata: Metadata = pageMetadata("/", {
  title: "Author, Keynote Speaker, and CEO Coach",
  description: homeSeo?.seo.description,
});

export default async function HomePage() {
  const home = getHomeSections();
  const { images } = home;
  // Newly written articles first, then the three the live homepage features, in the same order.
  const allPosts = await getAllPostMetas();
  const featured = images.blogFeatured.flatMap((f) => allPosts.find((p) => p.slug === f.slug) ?? []);
  const lastFeatured = featured.reduce((d, p) => (p.publishedAt > d ? p.publishedAt : d), "");
  const fresh = allPosts.filter((p) => p.managed && !featured.includes(p) && p.publishedAt >= lastFeatured);
  const posts = [...fresh, ...featured].slice(0, 3);
  const agi = homeSections?.sections.replaceUnlockBlock;

  const blogPosts = posts.map((p) => {
    const mapped = p.managed ? undefined : images.blogFeatured.find((b) => b.slug === p.slug)?.src;
    return {
      href: `/${p.slug}/`,
      title: p.title,
      date: p.publishedAt,
      coverImage: mapped ?? p.featuredImage?.src,
    };
  });

  return (
    <>
      <PageSchema trail={[]} />
      <HomeHero
        headline={home.headline}
        heroPhoto={images.heroPhoto ?? "/pages/index/images/41b709d5-SHAY2717-Edit-scaled-e1797299689553.jpg"}
        signature={images.signature}
      />

      <HomeIntroSection
        certificationLogos={images.certificationLogos}
        portrait={images.portraitBand}
        backgroundImage={images.meetHowardBackground}
        meetParagraphs={home.meetParagraphs}
        highlightParagraphs={home.highlightParagraphs}
        credentials={home.credentials}
        education={home.education}
      />

      <SectionReveal>
        <HomeBooksShowcase
          items={[
            {
              title: "Don't Be a Hero",
              detail: "Coming February 2027",
              src: images.dontBeAHeroCover,
              alt: "Don't Be a Hero book cover — Howard M. Shore",
              href: "/book/dont-be-a-hero/",
              tint: "#2f4b7c",
              imageFit: "contain",
              intro: home.dontBeAHero.intro,
              bullets: home.dontBeAHero.bullets,
              cta: { label: "Pre-Order Now", href: externalLinks.dontBeAHeroPreorder, external: true },
            },
            {
              title: "The Leader Launchpad",
              detail: "Five steps to fuel your business",
              src: images.leaderLaunchpad,
              href: externalLinks.leaderLaunchpadAmazon,
              tint: "#bc8e1e",
              imageFit: "contain",
              intro: home.launchpad.intro,
              bullets: home.launchpad.bullets,
              cta: { label: "Order Now", href: externalLinks.leaderLaunchpadAmazon, external: true },
            },
            {
              title: "Leaky Bucket",
              detail: "Find the leaks costing you growth",
              src: "/assets/shared/f267abd5-book1.png",
              href: "/book/your-business-is-a-leaky-bucket/",
              tint: "#084f61",
              imageFit: "contain",
              intro: LEAKY_BOOK.intro,
              bullets: LEAKY_BOOK.bullets,
              cta: { label: "Order Now", href: "/book/your-business-is-a-leaky-bucket/" },
            },
          ]}
        />
      </SectionReveal>

      <SectionReveal>
        <HomeTrilogySection
          paragraphs={home.trilogyParagraphs}
          selfCheckCopy={home.selfCheckCopy}
          backgroundImage={images.meetHowardBackground ?? images.selfCheckBg}
        />
      </SectionReveal>

      {agi && (
        <SectionReveal className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <h2 className="mb-6 text-3xl font-serif">{agi.title}</h2>
          <p className="mb-8 max-w-2xl text-muted-foreground">{agi.body}</p>
          <CoachingImageCards
            cards={[
              { label: "Business Coaching", href: externalLinks.agiBusinessCoaching, bg: images.coachingBusiness },
              { label: "Executive Coaching", href: externalLinks.agiExecutiveCoaching, bg: images.coachingExecutive },
              { label: "Education", href: "/coaching/", bg: images.coachingEducation },
            ]}
          />
          <Button asChild className="mt-8">
            <a href={agi.ctaHref} target="_blank" rel="noopener noreferrer">
              {agi.ctaLabel}
            </a>
          </Button>
        </SectionReveal>
      )}

      <SectionReveal className="bg-card border-y border-border">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <h2 className="mb-10 text-center text-3xl font-serif">What People Are Saying</h2>
          <div className="flex justify-center">
            <TestimonialCarousel testimonials={home.testimonials} />
          </div>
        </div>
      </SectionReveal>

      <PastSpeakingAppearances />

      <SectionReveal className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <h2 className="mb-8 text-3xl font-serif">Interview Howard</h2>
        <div className="grid gap-6 lg:grid-cols-3">
          {home.keynotes.map((k) => (
            <Card key={k.title} className="p-6 transition-shadow hover:shadow-md">
              <h3 className="mb-3 text-lg font-semibold leading-snug">{k.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{k.description}</p>
            </Card>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <BookHowardTrigger variant="button" inquiryType="Speaking engagement">
            Book now
          </BookHowardTrigger>
          <Button asChild variant="outline">
            <Link href="/media/">Media Kit</Link>
          </Button>
        </div>
      </SectionReveal>

      <BlogGrid
        title="Howard's Blog"
        description="Advice and insight for entrepreneurs and leadership teams looking to propel their companies to the next level of success."
        posts={blogPosts}
      />
    </>
  );
}

function CoachingImageCards({
  cards,
}: {
  cards: { label: string; href: string; bg?: string }[];
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {cards.map((card) => (
        <Link
          key={card.label}
          href={card.href}
          className="group relative flex min-h-[140px] items-end overflow-hidden rounded-xl border border-border"
        >
          {card.bg && (
            <Image src={card.bg} alt="" fill className="object-cover transition-transform group-hover:scale-105" sizes="300px" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
          <span className="relative p-4 font-medium text-white">{card.label}</span>
        </Link>
      ))}
    </div>
  );
}

