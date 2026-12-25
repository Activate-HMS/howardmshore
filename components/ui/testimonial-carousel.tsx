"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { animate, motion, useMotionValue, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export type Testimonial = {
  quote: string;
  name: string;
  role?: string;
  avatar?: string;
};

export type TestimonialCarouselProps = {
  testimonials: Testimonial[];
  autoplay?: boolean;
  interval?: number;
  fit?: "snug" | "tallest";
  className?: string;
};

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const SWIPE = 40;

const FOCUS =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export function TestimonialCarousel({
  testimonials,
  autoplay = true,
  interval = 6,
  fit = "snug",
  className,
}: TestimonialCarouselProps) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = testimonials.length;
  const index = Math.min(active, count - 1);
  const snug = fit === "snug";
  // Longer quotes stay up longer: roughly 18 characters per second.
  const seconds = Math.max(interval, (testimonials[index]?.quote.length ?? 0) / 18);

  useEffect(() => {
    if (!autoplay || paused || count < 2) return;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % count), seconds * 1000);
    return () => window.clearTimeout(id);
  }, [autoplay, paused, seconds, count, active]);

  const step = (by: number) => setActive((i) => (Math.min(i, count - 1) + by + count) % count);

  const figures = useRef<(HTMLElement | null)[]>([]);
  const [height, setHeight] = useState<number | null>(null);
  useLayoutEffect(() => {
    const el = figures.current[index];
    if (!snug || !el) return;
    const ro = new ResizeObserver(() => setHeight(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [snug, index]);

  const lean = useMotionValue(0);
  const drag = useRef<{ x: number; y: number; id: number } | null>(null);
  const onPointerDown = (e: PointerEvent<HTMLElement>) => {
    if (e.button !== 0 || (e.target as HTMLElement).closest("button")) return;
    drag.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
  };
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    if (Math.abs(e.clientY - d.y) > Math.abs(dx) && Math.abs(dx) < 10) return;
    if (!reduce) lean.set(dx * 0.25);
  };
  const endDrag = (e: PointerEvent<HTMLElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) >= SWIPE && count > 1) step(dx < 0 ? 1 : -1);
    animate(lean, 0, { type: "spring", duration: 0.4, bounce: 0 });
  };

  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKeyDown = (e: KeyboardEvent) => {
    const by = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!by || count < 2) return;
    e.preventDefault();
    const next = (index + by + count) % count;
    setActive(next);
    tabs.current[next]?.focus();
  };

  if (count === 0) return null;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Testimonials"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false);
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      className={cn("relative w-full max-w-3xl touch-pan-y select-none", className)}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -top-16 -left-2 text-[160px] leading-none font-normal text-foreground/[0.05]"
      >
        “
      </span>

      <motion.div
        className={cn("relative", snug && "overflow-y-clip")}
        initial={false}
        animate={snug && height !== null ? { height } : { height: "auto" }}
        transition={reduce ? { duration: 0 } : { duration: 0.35, delay: 0.1, ease: EASE_OUT }}
      >
        <motion.div className="grid" style={{ x: lean }} aria-live={autoplay ? "off" : "polite"}>
          {testimonials.map((t, i) => {
            const on = i === index;
            return (
              <motion.figure
                key={`${t.name}-${i}`}
                ref={(el) => {
                  figures.current[i] = el;
                }}
                inert={!on}
                aria-hidden={!on}
                initial={false}
                animate={{
                  opacity: on ? 1 : 0,
                  y: on ? 0 : reduce ? 0 : 10,
                  filter: on || reduce ? "blur(0px)" : "blur(4px)",
                }}
                transition={
                  reduce
                    ? { duration: 0 }
                    : on
                      ? { duration: 0.35, delay: 0.15, ease: EASE_OUT }
                      : { duration: 0.15, ease: EASE_OUT }
                }
                className={cn(
                  "col-start-1 row-start-1 flex flex-col gap-8",
                  snug ? "self-start" : "justify-end",
                )}
              >
                <blockquote
                  className={cn(
                    "max-w-none text-pretty leading-relaxed font-serif",
                    t.quote.length > 320 ? "text-base sm:text-lg" : "text-xl sm:text-2xl",
                  )}
                >
                  {t.quote}
                </blockquote>
                <figcaption className="flex items-center gap-3">
                  {t.avatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={t.avatar}
                      alt=""
                      width={44}
                      height={44}
                      className="size-11 rounded-full object-cover"
                    />
                  ) : null}
                  <span className="flex flex-col">
                    <span className="text-sm font-semibold text-foreground">{t.name}</span>
                    {t.role && <span className="text-sm text-muted-foreground">{t.role}</span>}
                  </span>
                </figcaption>
              </motion.figure>
            );
          })}
        </motion.div>
      </motion.div>

      <div
        className="mt-8 flex items-center gap-1"
        role="tablist"
        aria-label="Choose a testimonial"
        onKeyDown={onKeyDown}
      >
        {testimonials.map((t, i) => {
          const on = i === index;
          return (
            <button
              key={`tab-${t.name}-${i}`}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              aria-selected={on}
              tabIndex={on ? 0 : -1}
              aria-label={`${t.name}, ${i + 1} of ${count}`}
              onClick={() => setActive(i)}
              className={cn("grid h-6 place-items-center rounded-full px-0.5", FOCUS)}
            >
              <span
                className={cn(
                  "block h-1.5 rounded-full transition-[width,background-color] duration-300",
                  on ? "w-6 bg-accent" : "w-1.5 bg-foreground/25 hover:bg-foreground/45",
                )}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}