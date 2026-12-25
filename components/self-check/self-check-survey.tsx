import Image from "next/image";
import assessment from "@/content/self-check/assessment.json";
import externalLinks from "@/content/site/external-links.json";

/** Self-Check page: Zoho Survey collects the responses, scores them and emails the report. */
export function SelfCheckSurvey() {
  return (
    <div className="bg-linear-to-b from-[#eef4f5] to-white">
      <div className="mx-auto max-w-4xl px-4 py-10 lg:px-8 lg:py-14">
        <article className="overflow-hidden rounded-2xl border border-border bg-white shadow-lg ring-1 ring-black/5">
          <header className="border-b border-border bg-[#061820] px-6 py-8 text-white md:px-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-center">
              <div className="relative mx-auto h-36 w-28 shrink-0 md:mx-0">
                <Image
                  src="/assets/shared/dont-be-a-hero-cover.jpg"
                  alt="Don't Be a Hero book cover"
                  fill
                  className="rounded-md object-cover shadow-xl ring-1 ring-white/20"
                  sizes="112px"
                />
              </div>
              <div className="text-center md:text-left">
                <p className="text-[11px] font-bold tracking-[0.2em] text-accent uppercase">{assessment.subtitle}</p>
                <h1 className="mt-2 font-serif text-2xl leading-snug text-white! md:text-3xl">{assessment.title}</h1>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/85">
                  Fifteen quick statements, about three minutes. When you finish, your responses are scored
                  automatically, and your personalized report is sent to you.
                </p>
              </div>
            </div>
          </header>

          <iframe
            src={externalLinks.selfCheckSurvey}
            title="Greatness Activator Self-Check survey"
            className="block h-[1280px] w-full border-0 md:h-[1000px]"
          />
        </article>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Trouble viewing?{" "}
          <a
            href={externalLinks.selfCheckSurvey}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary underline"
          >
            Open the survey in a new tab
          </a>
        </p>
      </div>
    </div>
  );
}
