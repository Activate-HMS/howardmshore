import type { Metadata } from "next";
import { getPageBySlug, getOverride } from "@/lib/content/load-page";
import { MediaView } from "@/components/sections/media-view";

type MediaOverride = {
  seo: { description: string };
  bios: { id: string; label: string; placeholder: string }[];
  pressKitHref: string;
};

const override = getOverride<MediaOverride>("media");

export const metadata: Metadata = {
  title: "Media",
  description: override?.seo.description,
};

export default function MediaPage() {
  const page = getPageBySlug("media");
  if (!page || !override) {
    return <p className="p-12">Run content:sync.</p>;
  }
  return <MediaView page={page} bios={override.bios} />;
}