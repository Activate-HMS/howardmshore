"use client";

import { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

/** Eases each admin page in. The key restarts the movement when the address changes. */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <div key={usePathname()} className="admin-page">
      {children}
    </div>
  );
}

/** Tints a link while its page loads, so a click is answered at once. The link must be `relative`. */
export function LinkPending({ className }: { className?: string }) {
  const { pending } = useLinkStatus();
  return (
    <span
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 transition-opacity duration-200", pending ? "opacity-100" : "opacity-0", className)}
    />
  );
}
