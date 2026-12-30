"use client";

import { FileText, House, Inbox, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LinkPending } from "@/components/admin/motion";
import { cn } from "@/lib/utils";

export function AdminNav({ waiting }: { waiting: number }) {
  const pathname = usePathname();
  const links = [
    { href: "/admin/", label: "Dashboard", Icon: House },
    { href: "/admin/requests/", label: "Requests", Icon: Inbox, count: waiting },
    { href: "/admin/posts/", label: "Blog posts", Icon: FileText },
    { href: "/admin/users/", label: "Users", Icon: Users },
  ];
  return (
    <nav aria-label="Admin" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 bg-primary pb-[env(safe-area-inset-bottom)] lg:static lg:flex lg:flex-col lg:pb-0">
      {links.map(({ href, label, Icon, count }) => {
        const active = href === "/admin/" ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative flex h-16 flex-col items-center justify-center gap-1 border-t-4 pb-1 text-xs whitespace-nowrap transition-colors duration-200 outline-none focus-visible:bg-white/15 lg:h-auto lg:flex-row lg:justify-between lg:border-t-0 lg:border-l-4 lg:py-3 lg:pr-7 lg:pl-6 lg:text-[15px]",
              active ? "border-accent font-semibold text-white bg-[#063c4a]" : "border-transparent text-white/80 hover:text-white",
            )}
          >
            <LinkPending className="bg-white/10" />
            <Icon aria-hidden className="size-[22px] lg:hidden" strokeWidth={active ? 2.25 : 1.75} />
            {label}
            {count ? (
              <span className="absolute top-1 left-1/2 ml-4 text-[13px] font-semibold text-[#f0c75e] tabular-nums lg:static lg:ml-0 lg:text-[15px]">
                {count}
                <span className="sr-only"> waiting</span>
              </span>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}
