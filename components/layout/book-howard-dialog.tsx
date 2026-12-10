"use client";

import { type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const EVENT_TYPES = [
  "Keynote",
  "Business Acceleration Workshop",
  "Executive / leadership session",
  "Podcast or media interview",
  "Other",
] as const;

type BookHowardDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function BookHowardDialog({ open, onOpenChange }: BookHowardDialogProps) {
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines = [
      `Name: ${String(data.get("name") ?? "").trim()}`,
      `Email: ${String(data.get("email") ?? "").trim()}`,
      `Organization: ${String(data.get("organization") ?? "").trim()}`,
      `Event type: ${String(data.get("eventType") ?? "").trim()}`,
      `Preferred date / timeframe: ${String(data.get("date") ?? "").trim()}`,
      "",
      String(data.get("message") ?? "").trim(),
    ];
    const body = encodeURIComponent(lines.join("\n"));
    const subject = encodeURIComponent("Speaking booking request");
    window.location.href = `mailto:info@howardmshore.com?subject=${subject}&body=${body}`;
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Request a booking</DialogTitle>
          <DialogDescription>
            Tell us about your event. Howard&apos;s team will follow up at{" "}
            <a href="mailto:info@howardmshore.com" className="text-accent hover:underline">
              info@howardmshore.com
            </a>
            .
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={onSubmit} className="mt-2 space-y-4">
          <Field label="Full name" name="name" required placeholder="Your name" />
          <Field
            label="Email"
            name="email"
            type="email"
            required
            placeholder="you@company.com"
          />
          <Field label="Organization" name="organization" placeholder="Company or event name" />
          <div className="space-y-2">
            <label htmlFor="book-event-type" className="text-sm font-medium text-foreground">
              Event type
            </label>
            <select
              id="book-event-type"
              name="eventType"
              required
              defaultValue=""
              className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
            >
              <option value="" disabled>
                Select an option
              </option>
              {EVENT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
          <Field
            label="Preferred date or timeframe"
            name="date"
            placeholder="e.g. Q2 2026, March 15, flexible"
          />
          <div className="space-y-2">
            <label htmlFor="book-message" className="text-sm font-medium text-foreground">
              Event details
            </label>
            <textarea
              id="book-message"
              name="message"
              required
              rows={4}
              placeholder="Audience, location, format, topics of interest…"
              className="w-full resize-none rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </div>
          <Button type="submit" variant="accent" className="w-full sm:w-auto">
            Send booking request
            <ArrowRight className="size-4" />
          </Button>
          <p className="text-xs text-muted-foreground">
            Submitting opens your email app with this information pre-filled.
          </p>
        </form>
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
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
      />
    </div>
  );
}