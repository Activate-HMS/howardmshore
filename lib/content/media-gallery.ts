import { findAsset } from "@/lib/content/assets";
import type { PageDocument } from "@/lib/content/types";
export type MediaGalleryTile = "tall" | "wide" | "compact";

export type MediaGalleryItem = {
  id: string;
  src: string;
  alt: string;
  tile: MediaGalleryTile;
  objectPosition?: string;
};

/**
 * Press photos with mixed tile sizes for masonry (tall portraits + compact/wide landscapes).
 */
export function getMediaGalleryItems(page: PageDocument): MediaGalleryItem[] {
  const specs: Array<{
    key: string;
    tile: MediaGalleryTile;
    objectPosition?: string;
    label: string;
  }> = [
    { key: "IMAGE-013", tile: "tall", objectPosition: "72% 18%", label: "speaking portrait" },
    { key: "photo2", tile: "compact", label: "headshot" },
    { key: "IMAGE-010", tile: "wide", objectPosition: "55% 22%", label: "keynote" },
    { key: "photo1", tile: "compact", label: "headshot" },
    { key: "photo5", tile: "compact", label: "headshot" },
    { key: "hmsblackshirt", tile: "tall", objectPosition: "50% 12%", label: "portrait" },
  ];

  const seen = new Set<string>();
  const items: MediaGalleryItem[] = [];

  for (const spec of specs) {
    const src = findAsset(page, spec.key);
    if (!src) continue;
    const dedupeKey = `${src}-${spec.tile}-${spec.objectPosition ?? ""}`;
    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);

    items.push({
      id: `media-${items.length}`,
      src,
      alt: `Howard M. Shore — ${spec.label}`,
      tile: spec.tile,
      objectPosition: spec.objectPosition,
    });
  }

  return items;
}