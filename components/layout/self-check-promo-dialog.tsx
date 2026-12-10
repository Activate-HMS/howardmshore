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

function PromoActions({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <Link
        href={externalLinks.selfCheck}
        onClick={onClose}
        className="inline-flex h-12 w-full items-center justify-center gap-2 border-2 border-[#1c1c1c] bg-[#1c1c1c] px-5 text-xs font-bold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#2a2a2a] sm:h-11 sm:w-auto sm:min-w-[12rem]"
      >
        Take the Self-Check
        <ArrowRight className="size-4 shrink-0" aria-hidden />
      </Link>
      <button
        type="button"
        onClick={onClose}
        className="inline-flex h-11 w-full items-center justify-center px-4 text-sm font-semibold text-[#1a1a1a]/80 underline-offset-2 hover:text-[#1a1a1a] hover:underline sm:w-auto"
      >
        Maybe later
      </button>
    </div>
  );
}

export function SelfCheckPromoDialog() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const onHome = isHomePath(pathname);

  const close = () => setOpen(false);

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
        className="flex max-h-[min(92dvh,640px)] max-w-[min(100vw-1rem,44rem)] flex-col gap-0 overflow-hidden border-0 p-0 max-md:top-[max(0.75rem,env(safe-area-inset-top))] max-md:translate-y-0 sm:max-w-[min(100vw-1.5rem,44rem)] sm:rounded-2xl"
        aria-describedby="self-check-promo-desc"
      >
        <div className="grid min-h-0 flex-1 auto-rows-min md:grid-cols-[2fr_3fr]">
          <div className="relative flex flex-row items-center gap-4 bg-primary px-4 py-5 text-white md:flex-col md:items-stretch md:justify-between md:gap-0 md:px-7 md:py-9">
            <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.08),transparent_55%)]" aria-hidden />
            <div className="relative min-w-0 flex-1 md:flex-none">
              <p className="text-[10px] font-bold tracking-[0.22em] text-white/80 uppercase md:text-[11px]">
                From the book
              </p>
              <p className="mt-1 font-serif text-base leading-snug md:mt-2 md:text-xl">Don&apos;t Be a Hero</p>
              <div className="mt-2 flex items-center gap-2 text-xs text-white/90 md:mt-5 md:text-sm">
                <Clock className="size-3.5 shrink-0 opacity-90 md:size-4" aria-hidden />
                <span>15 statements · ~3 min</span>
              </div>
            </div>
            <div className="relative w-[4.5rem] shrink-0 md:mx-auto md:mt-8 md:w-full md:max-w-[140px]">
              <Image
                src="/assets/shared/dont-be-a-hero-cover.jpg"
                alt=""
                width={280}
                height={420}
                className="h-auto w-full rounded-sm shadow-2xl ring-1 ring-white/20"
                sizes="(max-width: 768px) 72px, 140px"
              />
            </div>
          </div>

          <div className="flex min-h-0 flex-col bg-accent">
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 md:px-8 md:py-9">
              <DialogTitle className="text-left font-serif text-xl leading-snug font-bold text-[#1a1a1a] md:text-[1.65rem]">
                Greatness Activator™ Self-Check
              </DialogTitle>
              <DialogDescription
                id="self-check-promo-desc"
                className="mt-3 text-left text-[13px] leading-relaxed text-[#2a2a2a] md:mt-4 md:text-sm"
              >
                A short self-assessment from the book{" "}
                <em className="font-medium text-[#1a1a1a]">Don&apos;t Be a Hero</em>. {SELF_CHECK_BODY}
              </DialogDescription>

              <div className="mt-7 hidden md:block">
                <PromoActions onClose={close} />
              </div>
            </div>

            <div className="shrink-0 border-t border-[#1c1c1c]/10 bg-accent px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:hidden">
              <PromoActions onClose={close} />
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}