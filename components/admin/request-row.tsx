"use client";

import { useState, useTransition } from "react";
import { removeBookingRequest, setBookingHandled } from "@/app/admin/actions";
import { Notice } from "@/components/admin/ui";
import { cn } from "@/lib/utils";

type Props = {
  request: {
    id: string;
    name: string;
    email: string;
    phone: string;
    organization: string;
    inquiryType: string;
    timeframe: string;
    message: string;
    received: string;
    handled: boolean;
  };
};

export function RequestRow({ request: r }: Props) {
  const [error, setError] = useState<string>();
  const [busy, start] = useTransition();
  return (
    <li className="p-4 md:p-5">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <h2 className="font-sans text-base font-semibold">{r.name}</h2>
        <span
          className={cn(
            "rounded-full px-2.5 py-0.5 text-xs font-semibold",
            r.handled ? "bg-muted text-muted-foreground" : "bg-amber-100 text-amber-900",
          )}
        >
          {r.handled ? "Handled" : "New"}
        </span>
        <span className="text-sm text-muted-foreground">{r.received}</span>
      </div>
      <p className="mt-1 text-sm font-medium text-primary">{r.inquiryType}</p>
      <p className="mt-1 text-sm break-words text-muted-foreground">
        <a href={`mailto:${r.email}`} className="text-primary underline">
          {r.email}
        </a>
        {[r.phone, r.organization, r.timeframe && `Timeframe: ${r.timeframe}`].filter(Boolean).map((t) => ` · ${t}`)}
      </p>
      <p className="mt-3 text-sm leading-6 break-words whitespace-pre-wrap">{r.message}</p>
      <div className="mt-3 flex gap-4 text-sm">
        <button
          type="button"
          disabled={busy}
          onClick={() => start(async () => setError((await setBookingHandled(r.id, !r.handled)).error))}
          className="cursor-pointer font-medium text-primary hover:underline disabled:opacity-50"
        >
          {r.handled ? "Mark as new" : "Mark as handled"}
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => {
            if (!confirm(`Delete the request from ${r.name}? This can't be undone.`)) return;
            start(async () => setError((await removeBookingRequest(r.id)).error));
          }}
          className="cursor-pointer text-red-700 hover:underline disabled:opacity-50"
        >
          Delete
        </button>
      </div>
      {error && (
        <div className="mt-3">
          <Notice error={error} />
        </div>
      )}
    </li>
  );
}
