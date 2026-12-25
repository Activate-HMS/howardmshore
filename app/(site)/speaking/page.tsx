import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageSchema } from "@/components/seo/json-ld";
import { getOverride } from "@/lib/content/load-page";
import { SpeakingView } from "@/components/sections/speaking-view";

type SpeakingOverride = {
  seo: { description: string };
  removeParagraphsContaining: string[];
  organizationsSection: { title: string; placeholder: string };
  mediaKitHref: string;
};

const override = getOverride<SpeakingOverride>("speaking");

export const metadata: Metadata = pageMetadata("/speaking/", {
  title: "Speaking",
  description: override?.seo.description,
});

export default function SpeakingPage() {
  if (!override) {
    return <p className="p-12">Speaking content missing.</p>;
  }
  return (
    <>
      <PageSchema trail={[{ name: "Speaking", pathname: "/speaking/" }]} />
      <SpeakingView override={override} />
    </>
  );
}