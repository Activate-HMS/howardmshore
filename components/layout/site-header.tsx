"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { BookHowardDialog } from "@/components/layout/book-howard-dialog";

const LOGO = "/assets/shared/9df0652b-HMS-LogoTag-1.png";

type NavLink = { label: string; href: string };

export function SiteHeader({ links = [] }: { links?: NavLink[] }) {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const [bookingOpen, setBookingOpen] = React.useState(false);

  function openBooking() {
    setOpen(false);
    setBookingOpen(true);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white">
      <BookHowardDialog open={bookingOpen} onOpenChange={setBookingOpen} />
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <Image src={LOGO} alt="Howard M. Shore" width={200} height={48} className="h-10 w-auto" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/" || pathname === ""
                : pathname.startsWith(link.href.replace(/\/$/, ""));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-md px-2.5 py-1.5 text-[13px] font-semibold tracking-wide text-primary uppercase transition-colors hover:text-accent",
                  active ? "text-accent" : "",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Button type="button" size="sm" variant="accent" onClick={() => setBookingOpen(true)}>
            Book Howard <ArrowRight className="size-4" />
          </Button>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              aria-label="Open menu"
              className="grid size-10 place-items-center rounded-full border border-border lg:hidden"
            >
              <Menu className="size-4" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="flex w-80 flex-col">
            <SheetHeader className="text-left">
              <SheetTitle asChild>
                <Link href="/" onClick={() => setOpen(false)} className="flex items-center">
                  <Image src={LOGO} alt="Howard M. Shore" width={180} height={44} className="h-9 w-auto" />
                </Link>
              </SheetTitle>
            </SheetHeader>
            <nav className="mt-6 flex flex-col gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm font-medium hover:bg-muted"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="mt-auto border-t border-border pt-6">
              <Button type="button" className="w-full" variant="accent" onClick={openBooking}>
                Book Howard <ArrowRight className="size-4" />
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}