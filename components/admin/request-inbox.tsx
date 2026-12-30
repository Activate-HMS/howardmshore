"use client";

import { useLayoutEffect, useRef, useState, useTransition } from "react";
import { removeBookingRequest, setBookingHandled } from "@/app/admin/actions";
import { buttonClass, ConfirmButton, Notice, Tabs } from "@/components/admin/ui";
import type { BookingInput } from "@/lib/booking";
import { cn } from "@/lib/utils";

type InboxRequest = BookingInput & { id: string; received: string; ago: string; handled: boolean };
type Filter = "open" | "handled";

/** List on the left, message on the right. On phones the message replaces the list. */
export function RequestInbox({ requests, initialId }: { requests: InboxRequest[]; initialId?: string }) {
  const [filter, setFilter] = useState<Filter>(requests.find((r) => r.id === initialId)?.handled ? "handled" : "open");
  const [openId, setOpenId] = useState(initialId);
  const shown = requests.filter((r) => r.handled === (filter === "handled"));
  const chosen = shown.find((r) => r.id === openId);
  const active = chosen ?? shown[0];
  const handled = requests.filter((r) => r.handled).length;

  // On phones the message takes the list's place: start at its top, and go back to the same spot in the list.
  const listScroll = useRef(0);
  const reading = Boolean(chosen);
  const wasReading = useRef(reading);
  useLayoutEffect(() => {
    if (wasReading.current === reading) return;
    wasReading.current = reading;
    if (window.matchMedia("(width < 64rem)").matches) window.scrollTo({ top: reading ? 0 : listScroll.current, behavior: "instant" });
  }, [reading]);

  return (
    <>
      <div className={cn("border-b-2 border-primary", chosen && "max-lg:hidden")}>
        <Tabs
          tabs={[
            { id: "open", label: "Waiting", count: requests.length - handled },
            { id: "handled", label: "Handled", count: handled },
          ]}
          value={filter}
          onChange={(f) => {
            setFilter(f);
            listScroll.current = 0;
            setOpenId(undefined);
          }}
        />
      </div>

      {!active ? (
        <p className="max-w-md py-10 text-[15px] leading-7 text-muted-foreground">
          {filter === "open"
            ? "No one is waiting. New messages from the Book Howard form show up here."
            : "Nothing here yet. Requests you mark as handled are kept in this list."}
        </p>
      ) : (
        <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[290px_minmax(0,1fr)] xl:grid-cols-[360px_minmax(0,1fr)]">
          <ul key={filter} className={cn("admin-fade lg:min-h-[520px] lg:border-r lg:border-border", chosen && "max-lg:hidden")}>
            {shown.map((r) => (
              <li key={r.id} className="border-b border-border">
                <button
                  type="button"
                  aria-current={r === active ? "true" : undefined}
                  onClick={() => {
                    listScroll.current = window.scrollY;
                    setOpenId(r.id);
                  }}
                  className={cn(
                    "block w-full cursor-pointer border-l-4 border-transparent py-4 pr-5 pl-3 text-left transition-colors duration-200 outline-none hover:bg-muted focus-visible:bg-muted",
                    r === active && "lg:border-accent lg:bg-muted",
                  )}
                >
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="truncate font-serif text-lg font-semibold">
                      {r.firstName} {r.lastName}
                    </span>
                    <span className="shrink-0 text-[13px] text-muted-foreground">{r.ago}</span>
                  </span>
                  <span className="mt-0.5 block text-sm">{r.inquiryType}</span>
                  <span className="mt-0.5 block truncate text-sm text-muted-foreground">{r.message}</span>
                </button>
              </li>
            ))}
          </ul>
          <Message key={active.id} request={active} onBack={() => setOpenId(undefined)} className={cn(!chosen && "max-lg:hidden")} />
        </div>
      )}
    </>
  );
}

function Message({ request: r, onBack, className }: { request: InboxRequest; onBack: () => void; className?: string }) {
  const [error, setError] = useState<string>();
  const [busy, start] = useTransition();
  const run = (work: () => Promise<{ error?: string }>) =>
    start(async () => {
      try {
        setError((await work()).error);
      } catch {
        setError("Something went wrong and nothing was changed. Please try again.");
      }
    });
  const reply = `mailto:${r.email}?subject=${encodeURIComponent(`Your request to Howard M. Shore: ${r.inquiryType}`)}&body=${encodeURIComponent(`Hi ${r.firstName},\n\n`)}`;
  const details = [
    ["Email", r.email],
    ["Phone", r.phone],
    ["Organization", r.organization],
    ["Timeframe", r.timeframe],
    ["Received", r.received],
  ].filter(([, value]) => value);

  return (
    <article aria-label={`Request from ${r.firstName} ${r.lastName}`} className={cn("admin-message min-w-0 lg:py-8 lg:pl-8 xl:pl-12", className)}>
      <button type="button" onClick={onBack} className={buttonClass("quiet", "mb-6 lg:hidden")}>
        ← All requests
      </button>
      <p className="text-[15px] text-muted-foreground">{r.inquiryType}</p>
      <h2 className="mt-1 text-3xl font-semibold break-words md:text-4xl">
        {r.firstName} {r.lastName}
      </h2>

      <p className="mt-6 max-w-[62ch] font-serif text-[1.2rem] leading-[1.7] break-words whitespace-pre-wrap">{r.message}</p>

      <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
        <a href={reply} className={buttonClass("primary")}>
          Reply by email
        </a>
        <button type="button" disabled={busy} onClick={() => run(() => setBookingHandled(r.id, !r.handled))} className={buttonClass("plain")}>
          {r.handled ? "Move back to waiting" : "Mark as handled"}
        </button>
        <ConfirmButton
          label="Delete"
          question="Delete this for good?"
          confirmLabel="Yes, delete"
          disabled={busy}
          onConfirm={() => run(() => removeBookingRequest(r.id))}
        />
      </div>
      {error && (
        <div className="mt-4">
          <Notice error={error} />
        </div>
      )}

      <dl className="mt-10 max-w-[62ch] border-t border-border text-[15px]">
        {details.map(([label, value]) => (
          <div key={label} className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-4 border-b border-border py-2.5">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="break-words">{value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
