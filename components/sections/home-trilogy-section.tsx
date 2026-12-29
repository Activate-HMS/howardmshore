import Image from "next/image";
import Link from "next/link";
import externalLinks from "@/content/site/external-links.json";

const TITLE = "The Leadership Trilogy: Problem. Method. Obstruction.";

type Props = {
  paragraphs: string[];
  selfCheckCopy: string;
  backgroundImage?: string;
};

function formatParagraph(text: string) {
  const parts = text.split(
    /(Your Business Is a Leaky Bucket|The Leader Launchpad|Don't Be a Hero|Don’t Be a Hero|Problem → Method → Obstruction)/g,
  );
  return parts.map((part, i) => {
    if (
      part === "Your Business Is a Leaky Bucket" ||
      part === "The Leader Launchpad" ||
      part === "Don't Be a Hero" ||
      part === "Don’t Be a Hero" ||
      part === "Problem → Method → Obstruction"
    ) {
      return (
        <strong key={i} className="font-semibold text-[#1a1a1a]">
          {part}
        </strong>
      );
    }
    return part;
  });
}

export function HomeTrilogySection({ paragraphs, selfCheckCopy, backgroundImage }: Props) {
  // The scraped line still says "KEEP ME UPDATED"; it is shown below as a pre-order link.
  const footerLine = paragraphs.find((p) => /KEEP ME UPDATED/i.test(p));
  const body = paragraphs.filter((p) => p !== footerLine);

  return (
    <section className="relative overflow-hidden border-y border-border py-12 md:py-16 lg:py-20">
      {backgroundImage && (
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={backgroundImage}
            alt=""
            fill
            className="object-cover object-center opacity-40"
            sizes="100vw"
          />
        </div>
      )}
      <div className="relative mx-auto max-w-6xl px-4 lg:px-8">
        <div className="relative">
          <aside className="relative z-20 mb-6 ml-auto w-full max-w-[300px] bg-accent p-6 text-[#1c1c1c] shadow-lg md:absolute md:top-0 md:right-0 md:mb-0 md:w-[min(100%,300px)] lg:-top-3 lg:max-w-[320px]">
            <h3 className="text-lg font-bold leading-snug md:text-xl">Greatness Activator™ Self-Check</h3>
            <p className="mt-3 text-sm leading-relaxed">{selfCheckCopy}</p>
            <Link
              href={externalLinks.selfCheck}
              className="mt-5 inline-flex h-10 w-full items-center justify-center border-2 border-[#1c1c1c] bg-transparent text-xs font-bold tracking-[0.12em] uppercase transition-colors hover:bg-[#1c1c1c] hover:text-white"
            >
              Take the Self-Check
            </Link>
          </aside>

          <article className="relative border-2 border-primary/75 bg-white/95 p-7 shadow-sm md:p-10 md:pt-10 lg:pr-[340px]">
            <h2 className="max-w-3xl text-2xl font-bold leading-snug text-accent md:text-3xl lg:text-[2rem]">
              {TITLE}
            </h2>
            <div className="mt-5 space-y-4 text-[15px] leading-7 text-[#2a2a2a]">
              {body.map((p) => (
                <p key={p.slice(0, 48)}>{formatParagraph(p)}</p>
              ))}
            </div>
            {footerLine && (
              <p className="mt-8 text-sm italic text-[#333]">
                <em>
                  Arrives February 2027 –{" "}
                  <a
                    href={externalLinks.dontBeAHeroPreorder}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#1a5fb4] not-italic underline-offset-2 hover:underline"
                  >
                    PRE-ORDER
                  </a>
                </em>
              </p>
            )}
          </article>
        </div>
      </div>
    </section>
  );
}