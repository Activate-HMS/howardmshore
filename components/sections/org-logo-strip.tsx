import Image from "next/image";
import { LogoMarquee, type LogoMarqueeItem } from "@/components/ui/logo-marquee";

const ALT_BY_FRAGMENT: Record<string, string> = {
  logo5: "EO — Entrepreneurs' Organization",
  logo6: "Marsh McLennan Companies",
  logo7: "YPO",
  logo8: "Spherion",
  logo9: "Vistage",
  "12-Mavens": "Twelve Mavens",
};

function logoLabel(src: string): string {
  const key = Object.keys(ALT_BY_FRAGMENT).find((k) => src.includes(k));
  return key ? ALT_BY_FRAGMENT[key] : "Partner organization";
}

function toMarqueeLogos(logos: string[]): LogoMarqueeItem[] {
  return logos.map((src) => ({
    src,
    alt: logoLabel(src),
    width: 160,
    height: 48,
  }));
}

type OrgLogoStripProps = {
  logos: string[];
  /** Use static centered logos (no marquee animation). */
  variant?: "marquee" | "static";
};

export function OrgLogoStrip({ logos, variant = "marquee" }: OrgLogoStripProps) {
  if (!logos.length) return null;
  return (
    <section className="border-b border-border bg-white py-6 md:py-8" aria-label="Organizations Howard works with">
      {variant === "static" ? (
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-10 px-4 lg:gap-14 lg:px-8">
          {logos.map((src) => (
            <Image
              key={src}
              src={src}
              alt={logoLabel(src)}
              width={220}
              height={64}
              className="h-12 w-auto object-contain md:h-14"
            />
          ))}
        </div>
      ) : (
        <LogoMarquee logos={toMarqueeLogos(logos)} />
      )}
    </section>
  );
}