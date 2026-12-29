import { findAsset } from "@/lib/content/assets";
import type { PageDocument } from "@/lib/content/types";

export type MediaGalleryItem = {
  id: string;
  src: string;
  alt: string;
  tile: "portrait" | "wide";
  objectPosition: string;
};

/** Press photos in the order the client asked for: four portraits on top, two stage photos below. */
export function getMediaGalleryItems(page: PageDocument): MediaGalleryItem[] {
  const portrait = (name: string, label: string, objectPosition: string) =>
    ({ src: `/assets/photos/howard-m-shore-${name}.jpg`, label, tile: "portrait", objectPosition }) as const;
  const stage = (key: string, label: string, objectPosition: string) =>
    ({ src: findAsset(page, key), label, tile: "wide", objectPosition }) as const;

  return [
    portrait("portrait-navy-suit", "portrait in a navy suit", "50% 20%"),
    portrait("arms-crossed", "portrait with arms crossed", "62% 50%"),
    portrait("open-hand", "speaking with an open hand", "76% 50%"),
    portrait("portrait-dark-shirt", "portrait in a dark shirt", "50% 20%"),
    stage("IMAGE-010", "keynote on stage", "60% 0%"),
    stage("photo5", "speaking at a conference", "50% 0%"),
  ].flatMap(({ src, label, ...rest }, i) =>
    src ? { ...rest, src, id: `media-${i}`, alt: `Howard M. Shore — ${label}` } : [],
  );
}
