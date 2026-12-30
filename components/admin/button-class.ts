import { cn } from "@/lib/utils";

/** Shared looks for the admin area; usable from server and client components. */
export const focus = "outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2";

export const inputClass =
  "w-full rounded-[3px] border border-[#aebbc1] bg-white px-3 py-2.5 text-[15px] outline-none hover:border-primary focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/25 disabled:border-border disabled:bg-muted disabled:text-muted-foreground";

const BUTTONS = {
  primary: "h-10 bg-primary px-4 font-semibold text-white hover:bg-[#063c4a]",
  plain: "h-10 border border-[#aebbc1] bg-white px-4 font-semibold text-primary hover:border-primary",
  quiet: "font-semibold text-primary underline-offset-4 hover:underline",
  danger: "font-semibold text-[#a3271c] underline-offset-4 hover:underline",
};

export type ButtonKind = keyof typeof BUTTONS;

export const buttonClass = (kind: ButtonKind, className?: string) =>
  cn(
    "inline-flex cursor-pointer items-center justify-center gap-2 rounded-[3px] text-sm whitespace-nowrap transition-colors disabled:pointer-events-none disabled:opacity-50",
    focus,
    BUTTONS[kind],
    className,
  );
