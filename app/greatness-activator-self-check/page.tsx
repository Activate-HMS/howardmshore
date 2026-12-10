import type { Metadata } from "next";
import { SelfCheckWizard } from "@/components/self-check/self-check-wizard";

export const metadata: Metadata = {
  title: "Greatness Activator Self-Check",
  description:
    "A short leadership self-assessment from Don't Be a Hero by Howard M. Shore — fifteen statements on how you activate your team's potential.",
};

export default function GreatnessActivatorSelfCheckPage() {
  return <SelfCheckWizard />;
}