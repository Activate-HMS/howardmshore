import Image from "next/image";
import { getPageBySlug } from "@/lib/content/load-page";
import { findAsset, organizationLogos } from "@/lib/content/assets";
import { getSpeakingTopics } from "@/lib/content/speaking-topics";
import { JoinNewsletterSection } from "@/components/sections/join-newsletter-section";
import { PastSpeakingAppearances } from "@/components/sections/past-speaking-appearances";
import { OrgLogoStrip } from "@/components/sections/org-logo-strip";
import { BookHowardTrigger } from "@/components/layout/book-howard-trigger";
type SpeakingViewProps = {
  override: {
    organizationsSection: { title: string; placeholder: string };
  };
};

export function SpeakingView({ override }: SpeakingViewProps) {
  const page = getPageBySlug("speaking");
  const hero = page ? findAsset(page, "IMAGE-029") : undefined;
  const orgLogos = page
    ? [...organizationLogos(page), findAsset(page, "12-Mavens")].filter((s): s is string => Boolean(s))
    : [];
  const topics = getSpeakingTopics();

  return (
    <>
      <section className="relative min-h-[460px] overflow-hidden bg-[#0c2a33] text-white md:min-h-[520px]">
        {hero && (
          <Image
            src={hero}
            alt="Howard M. Shore on stage"
            fill
            priority
            className="object-cover object-[55%_35%]"
            sizes="100vw"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#061820]/92 via-[#061820]/55 to-[#061820]/25" />
        <div className="relative mx-auto flex min-h-[460px] max-w-3xl flex-col justify-center px-4 py-16 md:min-h-[520px] lg:px-8">
          <h1 className="text-4xl font-bold text-[#c7e6e1]! md:text-5xl">Speaking</h1>
          <p className="mt-6 text-[15px] leading-7 text-white/95">
            Howard M. Shore speaks to CEOs, leadership teams, and industry audiences about why growing companies get
            stuck, and what leaders must change to break through. The author of{" "}
            <em>The Leader Launchpad</em>, a USA Today and Wall Street Journal bestseller, and{" "}
            <em>Your Business Is a Leaky Bucket</em>, Howard brings practical tools audiences can use the next
            morning, delivered with the straight talk of someone who has built and run a business himself.
          </p>
          <p className="mt-4 text-[15px] leading-7 text-white/95">
            Howard leaves his audience with a plan of action so they can see the potential of their organization before
            they even leave the room.
          </p>
          <BookHowardTrigger
            variant="accent-pill"
            className="mt-8 w-fit"
            inquiryType="Speaking engagement"
          >
            Book Howard
          </BookHowardTrigger>
        </div>
      </section>

      <OrgLogoStrip logos={orgLogos} />

      <PastSpeakingAppearances showCta={false} />

      <section className="bg-[#faf9f7] px-4 py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-primary md:text-4xl">Keynote and Workshop Topics</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
              Howard&apos;s keynotes follow the Leadership Trilogy—
              <span className="font-medium text-primary"> Problem → Method → Obstruction</span>—then teams can go
              deeper in a Business Acceleration workshop.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {topics.map((topic) => (
              <article
                key={topic.id}
                className="flex h-full flex-col rounded-lg border border-primary/25 bg-white p-6 shadow-sm transition-shadow hover:shadow-md md:p-7"
              >
                {topic.trilogyStep && (
                  <p className="text-[11px] font-bold tracking-[0.2em] text-accent uppercase">
                    {topic.trilogyStep}
                  </p>
                )}
                {topic.kind === "workshop" && (
                  <p className="text-[11px] font-bold tracking-[0.2em] text-primary uppercase">Workshop</p>
                )}
                <h3 className="mt-2 text-lg font-bold leading-snug text-accent md:text-xl">{topic.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-[#243038]">{topic.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-muted px-4 py-12 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-lg border border-border bg-white p-8 text-center">
          <h2 className="text-2xl font-bold text-primary">{override.organizationsSection.title}</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{override.organizationsSection.placeholder}</p>
        </div>
        <div className="mx-auto mt-8 flex max-w-6xl flex-wrap justify-center gap-6">
          {orgLogos.map((src) => (
            <div key={src} className="rounded-lg bg-white px-6 py-4">
              <Image src={src} alt="" width={120} height={48} className="h-10 w-auto object-contain" />
            </div>
          ))}
        </div>
      </section>

      <JoinNewsletterSection />
    </>
  );
}