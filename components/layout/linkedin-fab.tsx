import { Linkedin } from "lucide-react";
import externalLinks from "@/content/site/external-links.json";

export function LinkedInFab() {
  return (
    <a
      href={externalLinks.linkedIn}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Howard M. Shore on LinkedIn"
      className="fixed right-4 top-1/2 z-40 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg transition-transform hover:scale-105 hover:shadow-xl md:right-6"
    >
      <Linkedin className="size-5 fill-current" strokeWidth={0} />
    </a>
  );
}