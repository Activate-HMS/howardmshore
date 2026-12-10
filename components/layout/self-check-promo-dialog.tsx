"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Clock } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import externalLinks from "@/content/site/external-links.json";

const OPEN_DELAY_MS = 1100;

const SELF_CHECK_BODY =
  "In fifteen quick statements, this assessment looks at how you lead in the everyday moments that shape your team. Leaders either build capability and ownership or quietly train dependence. Where do you stand?";

function isHomePath(pathname: string) {
  return pathname === "/" || pathname === "";
}

export function SelfCheckPromoDialog() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const onHome = isHomePath(pathname);

  useEffect(() => {
    setOpen(false);
    if (!onHome) return;

    const delay =
      typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 400
        : OPEN_DELAY_MS;

    const timer = window.setTimeout(() => setOpen(true), delay);
    return () => window.clearTimeout(timer);
  }, [onHome, pathname]);

  if (!onHome) return null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        className="max-h-[min(90vh,640px)] max-w-[min(100vw-1.5rem,44rem)] gap-0 overflow-hidden border-0 p-0 sm:rounded-2xl"
        aria-describedby="self-check-promo-desc"
      >
        <div className="grid md:grid-cols-[2fr_3fr]">
          <div className="relative flex flex-col justify-between bg-primary px-6 py-8 text-white md:px-7 md:py-9">
            <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.08),transparent_55%)]" aria-hidden />
            <div className="relative">
              <p className="text-[11px] font-bold tracking-[0.22em] text-white/80 uppercase">From the book</p>
              <p className="mt-2 font-serif text-lg leading-snug md:text-xl">
                Don&apos;t Be a Hero
              </p>
              <div className="mt-5 flex items-center gap-2 text-sm text-white/90">
                <Clock className="size-4 shrink-0 opacity-90" aria-hidden />
                <span>15 statements · about 3 minutes</span>
              </div>
            </div>
            <div className="relative mx-auto mt-6 w-full max-w-[140px] md:mt-8">
              <Image
                src="/assets/shared/dont-be-a-hero-cover.jpg"
                alt=""
                width={280}
                height={420}
                className="h-auto w-full rounded-sm shadow-2xl ring-1 ring-white/20"
              />
            </div>
          </div>

          <div className="bg-accent px-6 py-8 text-[#1c1c1c] md:px-8 md:py-9">
            <DialogTitle className="text-left font-serif text-2xl leading-snug font-bold text-[#1a1a1a] md:text-[1.65rem]">
              Greatness Activator™ Self-Check
            </DialogTitle>
            <DialogDescription id="self-check-promo-desc" className="mt-4 text-left text-sm leading-relaxed text-[#2a2a2a]">
              A short self-assessment from the book{" "}
              <em className="font-medium text-[#1a1a1a]">Don&apos;t Be a Hero</em>. {SELF_CHECK_BODY}
            </DialogDescription>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href={externalLinks.selfCheck}
                onClick={() => setOpen(false)}
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 border-2 border-[#1c1c1c] bg-[#1c1c1c] px-5 text-xs font-bold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#2a2a2a] sm:flex-none sm:min-w-[12rem]"
              >
                Take the Self-Check
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-11 items-center justify-center px-4 text-sm font-semibold text-[#1a1a1a]/80 underline-offset-2 hover:text-[#1a1a1a] hover:underline"
              >
                Maybe later
              </button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}