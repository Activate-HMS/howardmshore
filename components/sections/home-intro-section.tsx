import Image from "next/image";
import Link from "next/link";
import { HomeCredentialsGrid } from "@/components/sections/home-credentials-grid";

type HomeIntroSectionProps = {
  certificationLogos: string[];
  portrait?: string;
  backgroundImage?: string;
  meetParagraphs: string[];
  highlightParagraphs: string[];
  credentials: string[];
  education: string[];
};

const STAT_CALLOUTS = [
  { value: "$2B+", label: "documented client value" },
  { value: "20+", label: "years Activate Group" },
  { value: "3", label: "books (trilogy)" },
] as const;

function firstSentence(text: string): string {
  const match = text.match(/^[^.!?]+[.!?]/);
  return match ? match[0].trim() : text.slice(0, 140).trim();
}

export function HomeIntroSection({
  certificationLogos,
  portrait,
  backgroundImage,
  meetParagraphs,
  highlightParagraphs,
  credentials,
  education,
}: HomeIntroSectionProps) {
  const highlightLead =
    highlightParagraphs.length > 0 ? firstSentence(highlightParagraphs[0]) : null;

  return (
    <section className="relative border-b border-border bg-white">
      {backgroundImage && (
        <div className="pointer-events-none absolute inset-0">
          <Image src={backgroundImage} alt="" fill className="object-cover object-right opacity-50" sizes="100vw" />
        </div>
      )}

      <div className="relative">
        {certificationLogos.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-12 px-4 py-10 md:gap-20">
            {certificationLogos.map((src, i) => (
              <Image
                key={src}
                src={src}
                alt={
                  i === 0
                    ? "Scaling Up — Rockefeller Habits Certified"
                    : "Business Acceleration System Certified"
                }
                width={i === 0 ? 228 : 137}
                height={i === 0 ? 55 : 108}
                className="h-auto w-44 object-contain md:w-52"
              />
            ))}
          </div>
        )}

        <div className="mx-auto grid max-w-6xl items-end gap-6 px-4 pb-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] lg:px-8">
          <div className="relative z-10 border-l-4 border-primary bg-white/97 shadow-lg ring-1 ring-primary/15">
            <div className="space-y-5 p-7 md:p-10">
              <p className="text-[11px] font-bold tracking-[0.2em] text-accent uppercase">
                Speaker · Coach · Author
              </p>
              <h2 className="text-[1.75rem] font-bold tracking-tight text-accent md:text-4xl">Meet Howard</h2>
              {meetParagraphs.map((p) => (
                <p key={p.slice(0, 48)} className="text-[15px] leading-7 text-[#222]">
                  {p}
                </p>
              ))}

              {highlightLead && (
                <p className="text-[15px] font-medium leading-7 text-primary/90">{highlightLead}</p>
              )}

              <div className="grid grid-cols-3 gap-2 pt-1">
                {STAT_CALLOUTS.map((stat) => (
                  <div
                    key={stat.value}
                    className="rounded-md bg-muted/80 px-2 py-2 text-center md:px-3 md:py-2.5"
                  >
                    <p className="font-serif text-xl text-primary md:text-2xl">{stat.value}</p>
                    <p className="mt-0.5 text-[10px] leading-snug text-muted-foreground md:text-[11px]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-accent/30 pt-6">
                <h3 className="text-2xl font-bold text-accent md:text-3xl">Professional Highlights</h3>
                {highlightParagraphs.map((p) => (
                  <p key={p.slice(0, 48)} className="mt-4 text-[15px] leading-7 text-[#222] first:mt-4">
                    {p}
                  </p>
                ))}
              </div>

              <Link
                href="/about/"
                className="inline-block pt-1 text-sm font-bold tracking-[0.14em] text-accent uppercase hover:text-primary"
              >
                Read More
              </Link>
            </div>
          </div>

          {portrait && (
            <div className="relative h-[420px] w-full drop-shadow-[0_12px_24px_rgba(8,79,97,0.12)] lg:h-[560px]">
              <Image
                src={portrait}
                alt="Howard M. Shore"
                fill
                className="object-contain object-bottom"
                sizes="(max-width: 1024px) 90vw, 420px"
                priority
              />
            </div>
          )}
        </div>
      </div>

      <HomeCredentialsGrid credentials={credentials} education={education} />
    </section>
  );
}