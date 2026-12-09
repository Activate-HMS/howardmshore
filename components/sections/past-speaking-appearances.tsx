import Image from "next/image";
import Link from "next/link";
import { getPastSpeakingAppearances } from "@/lib/content/speaking-appearances";
import { SectionReveal } from "@/components/sections/section-reveal";

type Props = {
  showCta?: boolean;
};

export function PastSpeakingAppearances({ showCta = true }: Props) {
  const { background, items } = getPastSpeakingAppearances();
  if (!items.length) return null;

  return (
    <SectionReveal className="relative overflow-hidden border-t border-border">
      {background && (
        <Image
          src={background}
          alt=""
          fill
          className="object-cover object-center opacity-40"
          sizes="100vw"
        />
      )}
      <div className="absolute inset-0 bg-[#f4f1ea]/88" />
      <div className="relative mx-auto max-w-6xl px-4 py-16 lg:px-8">
        <h2 className="mb-12 text-center text-3xl font-bold text-accent md:text-4xl">
          Past Speaking Appearances
        </h2>
        <div className="grid gap-10 sm:grid-cols-3 sm:gap-8">
          {items.map((item) => (
            <div key={item.label} className="flex flex-col items-center text-center">
              <div className="flex w-full items-center justify-center border border-accent bg-white px-6 py-10 shadow-sm">
                <Image
                  src={item.logo}
                  alt={item.logoAlt}
                  width={220}
                  height={120}
                  className="h-auto max-h-24 w-full max-w-[220px] object-contain"
                />
              </div>
              <p className="mt-5 text-base font-bold text-primary md:text-lg">{item.label}</p>
            </div>
          ))}
        </div>
        {showCta && (
          <div className="mt-12 flex justify-center">
            <Link
              href="/speaking/"
              className="inline-flex h-11 items-center rounded-full bg-accent px-10 text-xs font-bold tracking-[0.15em] text-white uppercase hover:bg-accent/90"
            >
              See More on Speaking
            </Link>
          </div>
        )}
      </div>
    </SectionReveal>
  );
}