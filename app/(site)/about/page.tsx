import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageSchema } from "@/components/seo/json-ld";
import { AboutView } from "@/components/sections/about-view";

export const metadata: Metadata = pageMetadata("/about/", {
  title: "About",
  description:
    "Howard M. Shore is an author, keynote speaker, and the Founder and CEO of Activate Group. Vision Forward.",
});

export default function AboutPage() {
  return (
    <>
      <PageSchema trail={[{ name: "About", pathname: "/about/" }]} />
      <AboutView />
    </>
  );
}
