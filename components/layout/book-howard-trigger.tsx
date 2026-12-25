"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useBookHoward } from "@/components/layout/book-howard-provider";
import type { BookingInquiryType } from "@/components/layout/book-howard-dialog";

type BookHowardTriggerProps = {
  children: React.ReactNode;
  inquiryType?: BookingInquiryType;
  className?: string;
  /** Use for custom-styled anchors that match legacy CTAs */
  variant?: "button" | "accent-pill" | "white-pill" | "unstyled";
};

export function BookHowardTrigger({
  children,
  inquiryType,
  className,
  variant = "unstyled",
}: BookHowardTriggerProps) {
  const { openBooking } = useBookHoward();

  if (variant === "button") {
    return (
      <Button
        type="button"
        variant="accent"
        className={className}
        onClick={() => openBooking({ inquiryType })}
      >
        {children}
      </Button>
    );
  }

  if (variant === "accent-pill") {
    return (
      <button
        type="button"
        className={cn(
          "inline-flex h-10 items-center rounded-full bg-accent px-8 text-xs font-bold tracking-wide text-white uppercase",
          className,
        )}
        onClick={() => openBooking({ inquiryType })}
      >
        {children}
      </button>
    );
  }

  if (variant === "white-pill") {
    return (
      <button
        type="button"
        className={cn(
          "inline-flex h-10 items-center rounded-full bg-white px-6 text-xs font-bold tracking-wide text-[#1c1c1c] uppercase",
          className,
        )}
        onClick={() => openBooking({ inquiryType })}
      >
        {children}
      </button>
    );
  }

  return (
    <button type="button" className={cn(className)} onClick={() => openBooking({ inquiryType })}>
      {children}
    </button>
  );
}

export function BookHowardHeaderButton({ className }: { className?: string }) {
  const { openBooking } = useBookHoward();
  return (
    <Button type="button" size="sm" variant="accent" className={className} onClick={() => openBooking()}>
      Book Howard <ArrowRight className="size-4" />
    </Button>
  );
}