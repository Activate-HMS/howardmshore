"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import externalLinks from "@/content/site/external-links.json";
import { Button } from "@/components/ui/button";

type HomeHeroProps = {
  headline: string;
  heroPhoto: string;
  signature?: string;
};

export function HomeHero({ headline, heroPhoto, signature }: HomeHeroProps) {
  return (
    <section className="relative min-h-[72vh] overflow-hidden border-b border-border bg-[#1a1f24] text-white max-md:min-h-[min(100dvh,720px)] lg:min-h-[520px] xl:min-h-[600px]">
      <div className="absolute inset-y-0 right-0 w-full sm:w-[85%] md:w-[72%] lg:w-[62%] xl:w-[58%]">
        <Image
          src={heroPhoto}
          alt="Howard M. Shore speaking with microphone"
          fill
          className="object-cover object-[50%_6%] max-md:object-[78%_10%] sm:object-[78%_10%] lg:object-[82%_6%] xl:object-[85%_4%]"
          priority
          sizes="(max-width: 1024px) 85vw, 58vw"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#061820] via-[#061820]/75 to-[#061820]/15 max-md:via-[#061820]/45 max-md:to-[#061820]/25 lg:from-[#061820]/95 lg:via-[#061820]/55 lg:to-transparent" />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061820] via-[#061820]/55 to-transparent md:hidden"
        aria-hidden
      />

      <div className="relative mx-auto flex min-h-[72vh] max-w-7xl flex-col justify-center px-4 py-20 max-md:min-h-[min(100dvh,720px)] max-md:justify-end max-md:pb-10 max-md:pt-28 lg:min-h-[520px] lg:px-8 xl:min-h-[600px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-xl space-y-6 max-md:space-y-5"
        >
          <h1 className="text-2xl leading-snug font-serif text-white! max-md:max-w-[19rem] sm:text-4xl sm:max-w-none lg:text-[2.75rem] [text-shadow:0_2px_18px_rgba(0,0,0,0.55)]">
            {headline}
          </h1>
          {signature && (
            <Image
              src={signature}
              alt="Howard M. Shore signature"
              width={220}
              height={80}
              className="h-14 w-auto brightness-0 invert"
            />
          )}
          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild variant="accent">
              <a href={externalLinks.selfCheck}>Take the Self-Check</a>
            </Button>
            <Button asChild variant="outline" className="border-white/30 bg-white/10 text-white hover:bg-white/20">
              <Link href="/speaking/">Speaking</Link>
            </Button>
            <Button asChild variant="ghost" className="text-white hover:bg-white/10 hover:text-white">
              <a href={externalLinks.agiHome}>
                Activate Group <ArrowRight className="size-4" />
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}