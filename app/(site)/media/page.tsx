import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageSchema } from "@/components/seo/json-ld";
import { getPageBySlug, getOverride } from "@/lib/content/load-page";
import { markdownToHtml } from "@/lib/blog/markdown";
import { MediaView } from "@/components/sections/media-view";

type MediaOverride = {
  seo: { description: string };
  bios: { id: string; label: string; text: string }[];
  pressKitHref: string;
};

const override = getOverride<MediaOverride>("media");

export const metadata: Metadata = pageMetadata("/media/", {
  title: "Media",
  description: override?.seo.description,
});

export default function MediaPage() {
  const page = getPageBySlug("media");
  if (!page || !override) {
    return <p className="p-12">Run content:sync.</p>;
  }
  return (
    <>
      <PageSchema trail={[{ name: "Media", pathname: "/media/" }]} />
      <MediaView page={page} bios={override.bios.map(({ text, ...bio }) => ({ ...bio, html: markdownToHtml(text) }))} />
    </>
  );
}