import Image from "next/image";
import Link from "next/link";
import externalLinks from "@/content/site/external-links.json";
import { NewsletterForm } from "@/components/sections/newsletter-form";

const CTA_BG = "/assets/shared/3ef5fd81-about-banner2.jpg";

export function JoinNewsletterSection({ background = CTA_BG }: { background?: string }) {
  return (
    <section className="bg-white px-4 py-16 lg:px-8">
      <div className="relative mx-auto min-h-[480px] max-w-5xl">
        <Image
          src={background}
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
  );
}