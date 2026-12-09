import Image from "next/image";
import Link from "next/link";
import externalLinks from "@/content/site/external-links.json";
import { getCoachingPageData } from "@/lib/content/coaching-data";
import { NewsletterForm } from "@/components/sections/newsletter-form";
import { TestimonialCarousel } from "@/components/ui/testimonial-carousel";

export function CoachingView() {
  const data = getCoachingPageData();

  return (
    <>
      <section className="relative min-h-[460px] overflow-hidden bg-[#0c2a33] text-white md:min-h-[520px]">
        {data.hero.banner && (
          <Image
            src={data.hero.banner}
            alt="Howard M. Shore coaching"
            fill
            priority
            className="object-cover object-[88%_12%]"
            sizes="100vw"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#061820]/88 via-[#061820]/45 to-transparent" />
        <div className="relative mx-auto flex min-h-[460px] max-w-7xl items-center px-4 py-16 md:min-h-[520px] lg:px-8">
          <div className="max-w-xl space-y-5">
            <h1 className="text-4xl font-bold text-[#c7e6e1]! md:text-5xl [text-shadow:0_2px_8px_rgba(0,0,0,0.85)]">
              {data.hero.title}
            </h1>
            <p className="text-lg leading-snug text-[#c7e6e1] [text-shadow:0_2px_8px_rgba(0,0,0,0.75)] md:text-xl">
              {data.hero.subtitle}
            </p>
          </div>
        </div>
      </section>

      {data.orgLogos.length > 0 && (
        <section className="border-b border-border bg-white">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-8 px-4 py-8 md:gap-12">
            {data.orgLogos.map((src) => (
              <Image
                key={src}
                src={src}
                alt=""
                width={120}
                height={48}
                className="h-10 w-auto max-w-[120px] object-contain opacity-80"
              />
            ))}
          </div>
        </section>
      )}

      <section className="relative px-4 py-14 lg:px-8">
        {data.grow.background && (
          <Image src={data.grow.background} alt="" fill className="object-cover opacity-40" sizes="100vw" />
        )}
        <div className="relative mx-auto grid max-w-6xl gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(300px,0.8fr)]">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-primary">{data.grow.title}</h2>
            {data.grow.paragraphs.map((p) => (
              <p key={p.slice(0, 40)} className="text-[15px] leading-7 text-[#243038]">
                {p}
              </p>
            ))}
          </div>
          <div className="space-y-0 bg-accent text-white">
            <div className="space-y-4 px-6 py-8 md:px-8">
              <h3 className="text-center text-2xl font-bold">{data.selfCheck.title}</h3>
              <p className="text-sm leading-6">{data.selfCheck.body}</p>
              <div className="text-center">
                <a
                  href={externalLinks.selfCheck}
                  className="inline-flex h-10 items-center rounded-full border border-white px-6 text-xs font-bold tracking-wide uppercase hover:bg-white/10"
                >
                  Take the Self-Check
                </a>
              </div>
            </div>
            <div className="border-t border-white/30 px-6 py-8 md:px-8">
              <h3 className="mb-3 text-center text-xl font-bold leading-snug">{data.fiftyWays.title}</h3>
              <p className="mb-5 text-sm leading-6">{data.fiftyWays.body}</p>
              <a
                href={data.fiftyWays.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-full items-center justify-center rounded-full bg-white px-6 text-xs font-bold tracking-wide text-accent uppercase"
              >
                Download Now
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-muted px-4 py-14 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-3">
          <div>
            <h3 className="mb-5 flex items-center gap-2 text-xl font-bold text-primary">
              {data.resources.textIcon && (
                <Image src={data.resources.textIcon} alt="" width={28} height={28} className="size-7" />
              )}
              Read
            </h3>
            <ul className="space-y-6">
              {data.resources.readPosts.map((post) => (
                <li key={post.href}>
                  <Link href={post.href} className="font-semibold text-[#123] hover:text-accent">
                    {post.title}
                  </Link>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{post.excerpt}</p>
                  <Link href={post.href} className="mt-2 inline-block text-sm font-semibold text-accent">
                    Full Article →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-5 flex items-center gap-2 text-xl font-bold text-primary">
              {data.resources.playIcon && (
                <Image src={data.resources.playIcon} alt="" width={28} height={28} className="size-7" />
              )}
              Watch
            </h3>
            <div className="space-y-4">
              {data.resources.videos.slice(0, 1).map((id) => (
                <div key={id} className="relative aspect-video overflow-hidden bg-black">
                  <iframe
                    title="Howard M. Shore video"
                    src={`https://www.youtube.com/embed/${id}`}
                    className="absolute inset-0 size-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="mb-5 flex items-center gap-2 text-xl font-bold text-primary">
              {data.resources.mikeIcon && (
                <Image src={data.resources.mikeIcon} alt="" width={28} height={28} className="size-7" />
              )}
              Listen
            </h3>
            <a
              href={data.resources.podcast.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#123] hover:text-accent"
            >
              {data.resources.podcast.title}
            </a>
          </div>
        </div>
      </section>

      <section className="relative px-4 py-16 lg:px-8">
        {data.grow.background && (
          <Image src={data.grow.background} alt="" fill className="object-cover opacity-35" sizes="100vw" />
        )}
        <div className="relative mx-auto max-w-6xl">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-primary md:text-4xl">Coaching with Howard</h2>
            <p className="mt-4 text-[15px] leading-7 text-[#243038]">{data.coachingQuote}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={externalLinks.agiHome}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center rounded-full bg-primary px-6 text-xs font-bold tracking-wide text-white uppercase"
              >
                Visit Activate Group
              </a>
              <a
                href={externalLinks.agiContact}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center rounded-full border border-primary px-6 text-xs font-bold tracking-wide text-primary uppercase"
              >
                Contact AGI
              </a>
            </div>
          </div>

          {data.coachingTiles && (
            <div className="mb-12 grid gap-4 sm:grid-cols-3">
              {[
                { label: "Business Coaching", href: externalLinks.agiBusinessCoaching, bg: data.coachingTiles.business },
                { label: "Executive Coaching", href: externalLinks.agiExecutiveCoaching, bg: data.coachingTiles.executive },
                { label: "Education", href: externalLinks.agiHome, bg: data.coachingTiles.education },
              ].map((tile) => (
                <a
                  key={tile.label}
                  href={tile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex min-h-[120px] items-end overflow-hidden rounded-lg border border-border"
                >
                  {tile.bg && (
                    <Image src={tile.bg} alt="" fill className="object-cover transition-transform group-hover:scale-105" sizes="300px" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <span className="relative p-4 text-sm font-semibold text-white">{tile.label}</span>
                </a>
              ))}
            </div>
          )}

          <div className="mb-8 grid gap-6 border border-primary/30 bg-white/95 p-6 lg:grid-cols-2 lg:p-8">
            <div>
              <h3 className="mb-3 text-xl font-bold text-accent">{data.business.title}</h3>
              <p className="text-sm leading-7 text-[#243038]">{data.business.body}</p>
              <a
                href={externalLinks.agiBusinessCoaching}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-sm font-bold text-primary underline"
              >
                Business coaching at Activate Group →
              </a>
            </div>
            <div>
              <p className="mb-3 text-sm font-semibold text-[#123]">
                Multiple previous clients have benefited from these documented outcomes:
              </p>
              <ul className="grid gap-1.5 sm:grid-cols-2">
                {data.business.outcomes.map((item) => (
                  <li key={item} className="flex gap-2 text-sm">
                    <span aria-hidden>•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid gap-6 border border-primary/30 bg-white/95 p-6 lg:grid-cols-2 lg:p-8">
            <div>
              <h3 className="mb-3 text-xl font-bold text-accent">{data.executive.title}</h3>
              <p className="text-sm leading-7 text-[#243038]">{data.executive.body}</p>
              <a
                href={externalLinks.agiExecutiveCoaching}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-sm font-bold text-primary underline"
              >
                Executive coaching at Activate Group →
              </a>
            </div>
            <div>
              <p className="mb-3 text-sm font-semibold text-[#123]">
                Executives have cited improvements in the following areas:
              </p>
              <ul className="space-y-3">
                {data.executive.gains.map((gain) => (
                  <li key={gain.title}>
                    <p className="text-sm font-bold text-primary">{gain.title}</p>
                    <p className="text-sm leading-6 text-muted-foreground">{gain.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 lg:px-8">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="mb-4 text-3xl font-bold text-primary">{data.book.title}</h2>
            <p className="mb-4 text-[15px] leading-7 text-[#243038]">{data.book.intro}</p>
            <p className="mb-2 text-sm font-bold">Packed with practical information to:</p>
            <ul className="mb-6 space-y-1.5 text-sm leading-6">
              {data.book.bullets.map((b) => (
                <li key={b.slice(0, 32)} className="flex gap-2">
                  <span aria-hidden>•</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/book/the-leader-launchpad/"
              className="inline-flex h-10 items-center rounded-full bg-primary px-6 text-xs font-bold tracking-wide text-white uppercase"
            >
              Free Chapter
            </Link>
          </div>
          {data.book.cover && (
            <div className="relative mx-auto aspect-square w-full max-w-md">
              <Image src={data.book.cover} alt="The Leader Launchpad" fill className="object-contain" sizes="400px" />
            </div>
          )}
        </div>
      </section>

      <section className="bg-[#f4f1ea] px-4 py-16 lg:px-8">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-3xl font-bold text-primary">{data.story.title}</h2>
          <p className="mt-2 text-lg font-semibold text-accent">{data.story.tagline}</p>
          <div className="mt-8 grid gap-6 text-left md:grid-cols-2">
            {data.story.paragraphs.map((p, i) => (
              <p key={i} className="text-[15px] leading-7 text-[#243038]">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-accent px-4 py-16 text-white lg:px-8">
        <h2 className="text-center text-3xl font-bold">What People are Saying</h2>
        <div className="mx-auto mt-10 max-w-4xl">
          <TestimonialCarousel testimonials={data.testimonials} />
        </div>
      </section>

      <section className="bg-white px-4 py-16 lg:px-8">
        <div className="relative mx-auto min-h-[480px] max-w-5xl">
          <Image
            src={data.ctaBackground}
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
                <a
                  href={externalLinks.booking}
                  className="inline-flex h-10 items-center rounded-full bg-white px-6 text-xs font-bold tracking-wide text-[#1c1c1c] uppercase"
                >
                  Book now
                </a>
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