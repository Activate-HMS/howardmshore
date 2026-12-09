"use client";

import Image from "next/image";
import { Calendar, Mail, Mic } from "lucide-react";
import { findAsset } from "@/lib/content/assets";
import type { PageDocument } from "@/lib/content/types";
import { JoinNewsletterSection } from "@/components/sections/join-newsletter-section";
import { OrgLogoStrip } from "@/components/sections/org-logo-strip";
import externalLinks from "@/content/site/external-links.json";
import { ContactWithGlobe } from "@/components/ui/contact-with-globe";
import { MediaPhotographySection } from "@/components/sections/media-photography-section";
import { getMediaGalleryItems } from "@/lib/content/media-gallery";

const CERT_LOGOS = [
  "/assets/shared/b54c5ac0-logo1.svg",
  "/assets/shared/a347de52-logo3.svg",
];

const VIDEOS = ["d5rX7DDwmfY", "PZ-dnMUNltw"] as const;
const PODCAST = "https://howardmshore.com/wp-content/uploads/2020/03/fpd2q6xwwsgsft17tzennequvb7b.mp3";
const ONE_SHEET = "https://howardmshore.com/wp-content/uploads/2020/06/HowardMShore-OneSheet.png";

type BioSlot = { id: string; label: string; placeholder: string };

type MediaViewProps = {
  page: PageDocument;
  bios: BioSlot[];
};

export function MediaView({ page, bios }: MediaViewProps) {
  const hero = findAsset(page, "IMAGE-013") ?? findAsset(page, "IMAGE-010");
  const bg = findAsset(page, "transparent-bg2");
  const galleryItems = getMediaGalleryItems(page);
  const subtitle =
    page.contentBlocks.find((b) => b.tag === "h5")?.text ??
    "In this episode, Howard shares how he helps frustrated business leaders solve common issues in the areas of people, strategy, and execution.";

  return (
    <>
      <section className="relative min-h-[420px] overflow-hidden bg-[#0c2a33] text-white md:min-h-[480px]">
        {hero && (
          <Image src={hero} alt="" fill priority className="object-cover object-[70%_20%]" sizes="100vw" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#061820]/88 via-[#061820]/45 to-transparent" />
        <div className="relative mx-auto flex min-h-[420px] max-w-3xl flex-col justify-center px-4 py-16 md:min-h-[480px] lg:px-8">
          <h1 className="text-3xl font-bold text-[#c7e6e1]! md:text-4xl">Listen to Howard&apos;s Latest Interview</h1>
          <p className="mt-5 text-lg leading-snug text-[#c7e6e1]">{subtitle}</p>
        </div>
      </section>

      <OrgLogoStrip logos={CERT_LOGOS} variant="static" />

      <section className="relative px-4 py-16 lg:px-8">
        {bg && <Image src={bg} alt="" fill className="object-cover opacity-35" sizes="100vw" />}
        <div className="relative mx-auto max-w-6xl">
          <h2 className="mb-8 text-center text-3xl font-bold text-primary">Howard in the Media</h2>

          <h3 className="mb-4 text-sm font-bold tracking-wide text-accent uppercase">Video</h3>
          <div className="mb-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="aspect-video overflow-hidden bg-black">
              <audio controls className="h-full w-full" src={PODCAST}>
                <track kind="captions" />
              </audio>
            </div>
            {VIDEOS.map((id) => (
              <div key={id} className="relative aspect-video overflow-hidden bg-black">
                <iframe
                  title={`Howard M. Shore video ${id}`}
                  src={`https://www.youtube.com/embed/${id}`}
                  className="absolute inset-0 size-full"
                  allowFullScreen
                />
              </div>
            ))}
          </div>

          <MotionDownload href={ONE_SHEET} />
        </div>
      </section>

      <MediaPhotographySection items={galleryItems} />

      <ContactWithGlobe
        mailSubject="Media inquiry"
        contactLinks={[
          {
            icon: Mail,
            label: "info@howardmshore.com",
            href: "mailto:info@howardmshore.com",
          },
          {
            icon: Mic,
            label: "Media interview requests",
            href: externalLinks.mediaInterview,
          },
          {
            icon: Calendar,
            label: "Speaking bookings",
            href: externalLinks.booking,
          },
        ]}
      />

      <section className="bg-white px-4 py-12 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-6 text-center text-xl font-bold text-primary">Media bios</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {bios.map((bio) => (
              <div key={bio.id} className="border border-border bg-[#faf9f7] p-5">
                <h3 className="font-bold text-primary">{bio.label}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{bio.placeholder}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <JoinNewsletterSection />
    </>
  );
}

function MotionDownload({ href }: { href: string }) {
  return (
    <div className="mt-10 text-center">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-11 items-center rounded-full bg-primary px-8 text-sm font-bold tracking-wide text-white uppercase"
      >
        Download Media One Sheet
      </a>
    </div>
  );
}