import type { Metadata } from "next";
import { AboutView } from "@/components/sections/about-view";

export const metadata: Metadata = {
  title: "About",
  description:
    "Howard M. Shore is an author, keynote speaker, and the Founder and CEO of Activate Group. Vision Forward.",
};

export default function AboutPage() {
  return <AboutView />;
}
