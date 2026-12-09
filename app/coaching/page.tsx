import type { Metadata } from "next";
import { getOverride } from "@/lib/content/load-page";
import { CoachingView } from "@/components/sections/coaching-view";

type CoachingOverride = {
  seo: { title: string; description: string };
};

const data = getOverride<CoachingOverride>("coaching");

export const metadata: Metadata = {
  title: "Coaching",
  description:
    data?.seo.description ??
    "Coaching with Howard M. Shore and Activate Group for CEOs and leadership teams ready to accelerate growth.",
};

export default function CoachingPage() {
  return <CoachingView />;
}