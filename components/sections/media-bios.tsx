"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export type Bio = { id: string; label: string; html: string };

/** One button per bio; a click opens its text underneath. Closed bios stay in the HTML for search engines. */
export function MediaBios({ bios }: { bios: Bio[] }) {
  return (
    <section aria-labelledby="bios-heading" className="bg-white px-4 py-16 md:py-20 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-8 lg:grid-cols-[250px_minmax(0,1fr)]">
        <h2 id="bios-heading" className="text-3xl font-bold text-primary md:text-4xl">
          Media bios
        </h2>
        <div className="space-y-3">
          {bios.map((bio) => (
            <BioItem key={bio.id} bio={bio} />
          ))}
        </div>
      </div>
    </section>
  );
}

function BioItem({ bio }: { bio: Bio }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="overflow-hidden rounded border border-primary">
      <h3>
        <button
          type="button"
          id={`bio-button-${bio.id}`}
          aria-expanded={open}
          aria-controls={`bio-${bio.id}`}
          onClick={() => setOpen(!open)}
          className={cn(
            "group flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-lg font-bold outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset motion-safe:transition-colors motion-safe:duration-200 md:px-7 md:py-5 md:text-xl",
            open ? "bg-primary text-white" : "bg-white text-primary hover:bg-muted",
          )}
        >
          <span className={cn("motion-safe:transition-transform motion-safe:duration-200", !open && "motion-safe:group-hover:translate-x-1")}>
            {bio.label}
          </span>
          <Plus
            aria-hidden
            className={cn(
              "size-6 shrink-0 motion-safe:transition motion-safe:duration-300",
              open ? "rotate-45 text-[#f0c75e]" : "text-accent",
            )}
          />
        </button>
      </h3>
      <div
        role="region"
        id={`bio-${bio.id}`}
        aria-labelledby={`bio-button-${bio.id}`}
        inert={!open}
        className={cn(
          "grid ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-safe:transition-[grid-template-rows] motion-safe:duration-[380ms]",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div
            data-bio
            className={cn(
              "max-w-[72ch] space-y-5 px-5 py-6 text-[17px] leading-8 text-[#243038] motion-safe:transition motion-safe:duration-[380ms] md:px-7 md:py-8 [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_li]:marker:text-accent [&_ul]:space-y-2",
              open ? "opacity-100" : "translate-y-2 opacity-0",
            )}
            dangerouslySetInnerHTML={{ __html: bio.html }}
          />
        </div>
      </div>
    </div>
  );
}
