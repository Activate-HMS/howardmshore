import Image from "next/image";
import type { ContentBlock, PageDocument } from "@/lib/content/types";
import { contentImages, pageBanner } from "@/lib/content/assets";
import { ContentBlocks } from "@/components/content/content-blocks";

type Segment =
  | { type: "blocks"; blocks: ContentBlock[] }
  | { type: "image"; src: string };

/** Renders page banner + text blocks with content images interleaved after each h2 (scrape order). */
export function ScrapedPageView({
  page,
  showBanner = true,
}: {
  page: PageDocument;
  showBanner?: boolean;
}) {
  const banner = showBanner ? pageBanner(page) : undefined;
  const images = contentImages(page).map((a) => a.localPath);
  let imageIndex = 0;

  const segments: Segment[] = [];
  let current: ContentBlock[] = [];

  for (const block of page.contentBlocks) {
    current.push(block);
    if (block.tag === "h2" && current.length > 1) {
      segments.push({ type: "blocks", blocks: current });
      current = [];
      if (images[imageIndex]) {
        segments.push({ type: "image", src: images[imageIndex] });
        imageIndex += 1;
      }
    }
  }
  if (current.length) segments.push({ type: "blocks", blocks: current });

  return (
    <>
      {banner && (
        <div className="relative -mx-4 mb-10 h-48 w-[calc(100%+2rem)] overflow-hidden sm:-mx-8 sm:w-[calc(100%+4rem)] md:h-64 lg:mx-0 lg:w-full lg:rounded-xl">
          <Image src={banner} alt="" fill className="object-cover object-center" sizes="100vw" priority />
        </div>
      )}
      {segments.map((seg, i) =>
        seg.type === "image" ? (
          <div key={`img-${seg.src}`} className="relative my-8 aspect-video overflow-hidden rounded-xl bg-muted">
            <Image src={seg.src} alt="Howard M. Shore" fill className="object-cover" sizes="(max-width: 768px) 100vw, 800px" />
          </div>
        ) : (
          <ContentBlocks key={`blocks-${i}`} blocks={seg.blocks} />
        ),
      )}
      {imageIndex < images.length && (
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {images.slice(imageIndex).map((src) => (
            <div key={src} className="relative aspect-video overflow-hidden rounded-xl bg-muted">
              <Image src={src} alt="Howard M. Shore" fill className="object-cover" sizes="400px" />
            </div>
          ))}
        </div>
      )}
    </>
  );
}