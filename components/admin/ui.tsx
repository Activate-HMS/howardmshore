"use client";

import { useState } from "react";
import { buttonClass, type ButtonKind, focus, inputClass } from "@/components/admin/button-class";
import { cn } from "@/lib/utils";

export { buttonClass, inputClass };

export function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block text-[13px] leading-snug text-muted-foreground">{hint}</span>}
    </label>
  );
}

export function Notice({ error, ok }: { error?: string; ok?: string }) {
  if (!error && !ok) return null;
  return (
    <p
      role={error ? "alert" : "status"}
      className={cn("admin-drop text-sm font-medium", error ? "border-l-4 border-[#a3271c] bg-[#fbeeec] px-3 py-2 text-[#7d1d14]" : "text-primary")}
    >
      {error ?? ok}
    </p>
  );
}

export function PageHeading({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
      <h1 className="text-4xl font-semibold md:text-[2.75rem] md:leading-none">{title}</h1>
      {children}
    </div>
  );
}

/** Filter links with counts, used above lists. */
export function Tabs<T extends string>({
  tabs,
  value,
  onChange,
}: {
  tabs: { id: T; label: string; count: number }[];
  value: T;
  onChange: (id: T) => void;
}) {
  return (
    <div className="flex gap-6">
      {tabs.map((t) => (
        <button
          key={t.id}
          type="button"
          aria-pressed={value === t.id}
          onClick={() => onChange(t.id)}
          className={cn(
            "-mb-px cursor-pointer border-b-[3px] pt-1 pb-2.5 text-[15px] transition-colors duration-200",
            focus,
            value === t.id
              ? "border-accent font-semibold text-foreground"
              : "border-transparent text-muted-foreground hover:text-foreground",
          )}
        >
          {t.label} <span className="ml-0.5 tabular-nums opacity-70">{t.count}</span>
        </button>
      ))}
    </div>
  );
}

/** Asks "are you sure" in place, so the question sits next to what it affects. */
export function ConfirmButton({
  label,
  question,
  confirmLabel,
  onConfirm,
  disabled,
  kind = "danger",
}: {
  label: string;
  question: string;
  confirmLabel: string;
  onConfirm: () => void;
  disabled?: boolean;
  kind?: ButtonKind;
}) {
  const [asking, setAsking] = useState(false);
  if (!asking) {
    return (
      <button type="button" disabled={disabled} onClick={() => setAsking(true)} className={buttonClass(kind)}>
        {label}
      </button>
    );
  }
  return (
    <span role="group" aria-label={question} className="admin-fade inline-flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
      <span>{question}</span>
      <button
        type="button"
        onClick={() => {
          setAsking(false);
          onConfirm();
        }}
        className={buttonClass("danger")}
      >
        {confirmLabel}
      </button>
      <button type="button" autoFocus onClick={() => setAsking(false)} className={buttonClass("quiet")}>
        Cancel
      </button>
    </span>
  );
}
