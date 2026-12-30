"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type Bio = { id: string; label: string; html: string };

const EASE = "cubic-bezier(0.2, 0.7, 0.2, 1)";
/** Where the marker sits: two by two on small screens, one below the other on large ones. */
const MARKER = [
  "",
  "translate-x-full lg:translate-x-0 lg:translate-y-full",
  "translate-y-full lg:translate-y-[200%]",
  "translate-x-full translate-y-full lg:translate-x-0 lg:translate-y-[300%]",
];

const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Pick a bio and read it. Every bio stays in the page's HTML for search engines. */
export function MediaBios({ bios }: { bios: Bio[] }) {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const frame = useRef<HTMLDivElement>(null);
  const heightBefore = useRef<number>(undefined);
  const resizing = useRef<Animation>(undefined);

  const select = (next: number) => {
    if (next === index) return;
    heightBefore.current = frame.current?.offsetHeight;
    setIndex(next);
  };

  useBrowserLayoutEffect(() => {
    const box = frame.current;
    const from = heightBefore.current;
    if (!box || from === undefined) return;
    heightBefore.current = undefined;
    resizing.current?.cancel();

    // Chosen from halfway down a long bio: bring the start of the new one into view.
    const top = box.getBoundingClientRect().top;
    if (top < 80) window.scrollBy({ top: top - 112, behavior: "instant" });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    resizing.current = box.animate(
      [
        { height: `${from}px`, overflow: "clip" },
        { height: `${box.offsetHeight}px`, overflow: "clip" },
      ],
      { duration: 380, easing: EASE },
    );
    const lines = box.querySelectorAll("[role=tabpanel]:not([hidden]) [data-bio] > *");
    lines.forEach((line, i) =>
      line.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], {
        duration: 320,
        delay: Math.min(i, 5) * 35,
        easing: EASE,
        fill: "backwards",
      }),
    );
  }, [index]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = bios.length - 1;
    const next = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowDown: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowUp: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(next);
    tabs.current[next]?.focus({ preventScroll: true });
  };

  return (
    <section aria-labelledby="bios-heading" className="bg-white px-4 py-16 md:py-20 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 id="bios-heading" className="mb-8 text-3xl font-bold text-primary md:mb-10 md:text-4xl">
          Media bios
        </h2>
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[290px_minmax(0,1fr)]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div
              role="tablist"
              aria-labelledby="bios-heading"
              onKeyDown={onKeyDown}
              className="relative grid auto-rows-fr grid-cols-2 border-t border-border lg:grid-cols-1"
            >
              <span
                aria-hidden
                className={cn(
                  "absolute top-0 left-0 h-1/2 w-1/2 border-b-[3px] border-accent bg-muted motion-safe:duration-[380ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-safe:transition-transform lg:h-1/4 lg:w-full lg:border-b-0 lg:border-l-4",
                  MARKER[index],
                )}
              />
              {bios.map((b, i) => (
                <button
                  key={b.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`bio-tab-${b.id}`}
                  aria-controls={`bio-${b.id}`}
                  aria-selected={i === index}
                  tabIndex={i === index ? 0 : -1}
                  onClick={() => select(i)}
                  className="group relative cursor-pointer border-b border-border px-4 py-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset lg:pl-6"
                >
                  <span
                    className={cn(
                      "block font-serif text-lg font-bold motion-safe:transition motion-safe:duration-200 md:text-xl",
                      i === index ? "text-primary" : "text-[#4a5560] group-hover:text-primary motion-safe:group-hover:translate-x-1",
                    )}
                  >
                    {b.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div ref={frame} className="min-w-0 self-start">
            {bios.map((b, i) => (
              <div key={b.id} role="tabpanel" id={`bio-${b.id}`} aria-labelledby={`bio-tab-${b.id}`} hidden={i !== index}>
                <h3 className="sr-only">{b.label}</h3>
                <div
                  data-bio
                  className="max-w-[68ch] space-y-5 text-[17px] leading-8 text-[#243038] [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_li]:marker:text-accent [&_ul]:space-y-2"
                  dangerouslySetInnerHTML={{ __html: b.html }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
