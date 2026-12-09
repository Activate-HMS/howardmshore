"use client";

import { Gallery, GalleryGrid, GalleryImage } from "@/components/ui/shared-element-gallery";
import type { MediaGalleryItem } from "@/lib/content/media-gallery";

type MediaPhotographySectionProps = {
  items: MediaGalleryItem[];
};

/**
 * Photography block styled like [Shared Element Gallery](https://21st.dev/@jahed/components/shared-element-gallery).
 */
export function MediaPhotographySection({ items }: MediaPhotographySectionProps) {
  if (!items.length) return null;

  return (
    <section className="w-full bg-white py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-12 space-y-4 md:mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-primary md:text-4xl lg:text-5xl">
            Photography
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Press and speaking photos with seamless shared-element transitions. Tap any image to
            expand; drag vertically or press Escape to dismiss.
          </p>
        </header>

        <Gallery>
          <GalleryGrid className="gap-4 sm:gap-5">
            {items.map((item) => (
              <GalleryImage
                key={item.id}
                id={item.id}
                src={item.src}
                alt={item.alt}
                tile={item.tile}
                objectPosition={item.objectPosition}
              />
            ))}
          </GalleryGrid>
        </Gallery>
      </div>
    </section>
  );
}