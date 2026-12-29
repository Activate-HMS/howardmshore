import Image from "next/image";
import Link from "next/link";
import { BookHowardTrigger } from "@/components/layout/book-howard-trigger";
import type { BookingInquiryType } from "@/lib/booking";
import footer from "@/content/site/footer.json";

/** `booking` links open the Book Howard form with that option chosen. */
type FooterLink = { label: string } & ({ booking: BookingInquiryType } | { href: string; external?: boolean });
const columns = footer.columns as { title: string; links: FooterLink[] }[];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="mb-12 flex justify-center">
          <Image
            src="/assets/shared/822b31ad-HMS-LogoFoot-2.png"
            alt="Howard M. Shore"
            width={180}
            height={60}
            className="h-12 w-auto opacity-90"
          />
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-7">
          {columns.map((col) => (
            <div key={col.title}>
              <h6 className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary-foreground/70">
                {col.title}
              </h6>
              <ul className="space-y-2 text-sm">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {"booking" in link ? (
                      <BookHowardTrigger
                        inquiryType={link.booking}
                        className="cursor-pointer text-left text-primary-foreground/85 hover:text-accent"
                      >
                        {link.label}
                      </BookHowardTrigger>
                    ) : link.external ? (
                      <a
                        href={link.href}
                        className="text-primary-foreground/85 hover:text-accent"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href} className="text-primary-foreground/85 hover:text-accent">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-12 text-center text-sm text-primary-foreground/60">{footer.copyright}</p>
      </div>
    </footer>
  );
}