"use client";

import Link from "next/link";
import { useState } from "react";
import { MatchboxCarousel, type MatchboxItem } from "@/components/ui/matchbox-carousel";
import { Button } from "@/components/ui/button";

export type ShowcaseBook = MatchboxItem & {
  intro: string;
  bullets: string[];
  cta: { label: string; href: string; external?: boolean };
};

type Props = {
  items: ShowcaseBook[];
};

export function HomeBooksShowcase({ items }: Props) {
  const [index, setIndex] = useState(0);
  const active = items[index] ?? items[0];

  return (
    <section className="border-y border-border bg-[#f7f8f9]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-8 lg:py-14 xl:max-w-[90rem]">
        <div className="lg:col-span-4 xl:col-span-4">
          <p className="text-xs font-bold tracking-[0.2em] text-accent uppercase">Howard&apos;s Books</p>
          <h2 className="mt-2 text-3xl font-serif text-primary md:text-4xl">
            {active.title}
          </h2>
          {active.detail && (
            <p className="mt-2 text-sm font-medium text-muted-foreground">{active.detail}</p>
          )}
          <p className="mt-5 text-[15px] leading-7 text-[#243038]">{active.intro}</p>
          <ul className="mt-5 space-y-2 text-sm leading-6 text-[#243038]">
            {active.bullets.map((b) => (
              <li key={b.slice(0, 40)} className="flex gap-2">
                <span className="text-accent" aria-hidden>
                  •
                </span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <MotionSafeCta cta={active.cta} />
          <p className="mt-4 text-xs text-muted-foreground">
            Slide or use arrows to explore the Leadership Trilogy — covers open in the tray.
          </p>
        </div>

        <div className="w-full lg:col-span-8 lg:col-start-5 xl:col-span-8">
          <MatchboxCarousel
            items={items}
            label="Howard M. Shore books"
            defaultIndex={0}
            onIndexChange={setIndex}
            view="angle"
            tray="side"
            table="#eef1f3"
            ink="#084f61"
            autoplay={false}
            className="w-full rounded-2xl shadow-lg ring-1 ring-border"
            style={{
              aspectRatio: "unset",
              height: "clamp(360px, min(58vh, 72vw), 640px)",
              maxHeight: "640px",
            }}
          />
        </div>
      </div>
    </section>
  );
}

function MotionSafeCta({ cta }: { cta: { label: string; href: string; external?: boolean } }) {
  return (
    <div className="mt-8">
      {cta.external ? (
        <Button asChild variant="accent">
          <a href={cta.href} target="_blank" rel="noopener noreferrer">
            {cta.label}
          </a>
        </Button>
      ) : (
        <Button asChild variant="accent">
          <Link href={cta.href}>{cta.label}</Link>
        </Button>
      )}
    </div>
  );
}