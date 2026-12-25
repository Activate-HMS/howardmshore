"use client";

import { type FormEvent, useEffect, useId, useState } from "react";
import { ArrowRight, Calendar, CheckCircle2, Mail, Mic2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export const INQUIRY_TYPES = [
  { value: "Speaking engagement", label: "Speaking engagement" },
  { value: "Executive / team coaching", label: "Executive or team coaching" },
  { value: "Workshop / facilitation", label: "Workshop or facilitation" },
  { value: "Podcast or media interview", label: "Podcast or media interview" },
  { value: "General inquiry", label: "General inquiry" },
] as const;

export type BookingInquiryType = (typeof INQUIRY_TYPES)[number]["value"];

const EMAIL = "info@howardmshore.com";

type BookHowardDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultInquiryType?: BookingInquiryType;
  onClosed?: () => void;
};

const inputClass =
  "w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/15";

export function BookHowardDialog({
  open,
  onOpenChange,
  defaultInquiryType,
  onClosed,
}: BookHowardDialogProps) {
  const formId = useId();
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [inquiryType, setInquiryType] = useState<string>(INQUIRY_TYPES[0].value);

  useEffect(() => {
    if (open && defaultInquiryType) {
      setInquiryType(defaultInquiryType);
    }
  }, [open, defaultInquiryType]);

  useEffect(() => {
    if (!open) {
      const t = window.setTimeout(() => {
        setStatus("idle");
        onClosed?.();
      }, 200);
      return () => window.clearTimeout(t);
    }
  }, [open, onClosed]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    const data = new FormData(event.currentTarget);

    const payload = {
      firstName: String(data.get("firstName") ?? "").trim(),
      lastName: String(data.get("lastName") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      organization: String(data.get("organization") ?? "").trim(),
      inquiryType: String(data.get("inquiryType") ?? "").trim(),
      timeframe: String(data.get("timeframe") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    };

    try {
      const res = await fetch("/api/booking/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("request failed");
      setStatus("success");
      return;
    } catch {
      /* fallback */
    }

    const lines = [
      `Name: ${payload.firstName} ${payload.lastName}`,
      `Email: ${payload.email}`,
      payload.phone ? `Phone: ${payload.phone}` : "",
      payload.organization ? `Organization: ${payload.organization}` : "",
      `Inquiry type: ${payload.inquiryType}`,
      payload.timeframe ? `Preferred timeframe: ${payload.timeframe}` : "",
      "",
      payload.message,
    ].filter(Boolean);
    const body = encodeURIComponent(lines.join("\n"));
    const subject = encodeURIComponent(`Booking request: ${payload.inquiryType}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setStatus("success");
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="flex max-h-[min(92dvh,720px)] max-w-[min(100vw-1rem,48rem)] flex-col gap-0 overflow-hidden border-0 p-0 max-md:top-[max(0.75rem,env(safe-area-inset-top))] max-md:translate-y-0 sm:max-w-3xl sm:rounded-2xl"
        aria-describedby={`${formId}-desc`}
      >
        {status === "success" ? (
          <BookingSuccess onClose={() => onOpenChange(false)} />
        ) : (
          <div className="grid min-h-0 flex-1 md:grid-cols-[11rem_1fr] lg:grid-cols-[13rem_1fr]">
            <aside className="relative hidden flex-col justify-between bg-primary px-6 py-8 text-white md:flex">
              <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(255,255,255,0.1),transparent_50%)]" aria-hidden />
              <div className="relative space-y-4">
                <p className="text-[10px] font-bold tracking-[0.22em] text-white/75 uppercase">Book Howard</p>
                <DialogTitle className="text-left font-serif text-xl leading-snug font-bold text-white">
                  Request an appointment
                </DialogTitle>
                <DialogDescription id={`${formId}-desc`} className="text-left text-sm leading-relaxed text-white/85">
                  Share a few details and Howard&apos;s team will follow up to discuss your event, coaching needs, or
                  media request.
                </DialogDescription>
              </div>
              <ul className="relative mt-8 space-y-3 text-xs text-white/80">
                <li className="flex gap-2">
                  <Mail className="mt-0.5 size-3.5 shrink-0" aria-hidden />
                  <span>
                    Direct line:{" "}
                    <a href={`mailto:${EMAIL}`} className="font-medium text-white underline-offset-2 hover:underline">
                      {EMAIL}
                    </a>
                  </span>
                </li>
                <li className="flex gap-2">
                  <Calendar className="mt-0.5 size-3.5 shrink-0" aria-hidden />
                  <span>Typical response within one business day</span>
                </li>
                <li className="flex gap-2">
                  <Mic2 className="mt-0.5 size-3.5 shrink-0" aria-hidden />
                  <span>Keynotes, workshops, podcasts, and executive sessions</span>
                </li>
              </ul>
            </aside>

            <div className="flex min-h-0 flex-col bg-[#faf9f7]">
              <div className="border-b border-border bg-white px-5 py-5 md:hidden">
                <DialogTitle className="text-left font-serif text-xl font-bold text-primary">
                  Request an appointment
                </DialogTitle>
                <DialogDescription className="mt-1 text-left text-sm text-muted-foreground">
                  Howard&apos;s team will reply at {EMAIL}.
                </DialogDescription>
              </div>

              <form
                onSubmit={onSubmit}
                className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 md:px-7 md:py-7"
              >
                <p className="mb-5 hidden text-sm text-muted-foreground md:block">
                  Complete the form below. All fields marked with * are required.
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="First name" name="firstName" required placeholder="First name" />
                  <Field label="Last name" name="lastName" required placeholder="Last name" />
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <Field label="Work email" name="email" type="email" required placeholder="you@company.com" />
                  <Field label="Phone" name="phone" type="tel" placeholder="Optional" />
                </div>

                <div className="mt-4">
                  <Field label="Organization" name="organization" placeholder="Company or association" />
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor={`${formId}-inquiry`} className="text-xs font-semibold tracking-wide text-foreground uppercase">
                      I&apos;m interested in *
                    </label>
                    <select
                      id={`${formId}-inquiry`}
                      name="inquiryType"
                      required
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                      className={inputClass}
                    >
                      {INQUIRY_TYPES.map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <Field
                    label="Preferred date or timeframe"
                    name="timeframe"
                    placeholder="e.g. March 2026, flexible"
                  />
                </div>

                <div className="mt-4 space-y-2">
                  <label htmlFor={`${formId}-message`} className="text-xs font-semibold tracking-wide text-foreground uppercase">
                    Message *
                  </label>
                  <textarea
                    id={`${formId}-message`}
                    name="message"
                    required
                    rows={4}
                    placeholder="Tell us about your audience, goals, location, or what you'd like to discuss with Howard…"
                    className={cn(inputClass, "resize-none")}
                  />
                </div>

                <div className="mt-6 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    By submitting, you agree to be contacted about this request. We respect your privacy.
                  </p>
                  <Button
                    type="submit"
                    variant="accent"
                    disabled={status === "submitting"}
                    className="h-11 shrink-0 px-6"
                  >
                    {status === "submitting" ? "Sending…" : "Submit request"}
                    <ArrowRight className="size-4" />
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  const id = `book-${name}`;
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-xs font-semibold tracking-wide text-foreground uppercase">
        {label}
        {required ? " *" : ""}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className={inputClass}
      />
    </div>
  );
}

function BookingSuccess({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex flex-col items-center px-8 py-12 text-center sm:py-14">
      <div className="flex size-20 items-center justify-center rounded-full bg-accent/15">
        <CheckCircle2 className="size-14 text-accent" strokeWidth={1.5} aria-hidden />
      </div>
      <h2 className="mt-5 font-serif text-2xl font-bold text-primary">Thank you</h2>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
        Your request has been received. Howard&apos;s team will reach out at the email you provided, typically within one
        business day.
      </p>
      <Button type="button" variant="accent" className="mt-8" onClick={onClose}>
        Close
      </Button>
    </div>
  );
}