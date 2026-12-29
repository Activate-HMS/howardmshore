"use client";

import * as React from "react";
import { type FormEvent } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ArrowRight, Mail, Mic, Calendar, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import * as SeparatorPrimitive from "@radix-ui/react-separator";
import { GlobeWireframe } from "@/components/ui/globe-wireframe";
import type { BookingInquiryType } from "@/lib/booking";
import { useBookHoward } from "@/components/layout/book-howard-provider";

const smoothEase = [0.25, 0.1, 0.25, 1] as const;

export type ContactLink = {
  icon: LucideIcon;
  label: string;
  href?: string;
  /** Opens the Book Howard form with this option chosen, instead of following `href`. */
  booking?: BookingInquiryType;
};

const FormDots = React.forwardRef<
  React.ComponentRef<typeof SeparatorPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SeparatorPrimitive.Root>
>(({ className, orientation = "horizontal", decorative = true, ...props }, ref) => {
  const isHorizontal = orientation === "horizontal";
  return (
    <SeparatorPrimitive.Root
      ref={ref}
      decorative={decorative}
      orientation={orientation}
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden",
        isHorizontal ? "w-full" : "h-full",
        className,
      )}
      {...props}
    >
      <div className={cn("relative", isHorizontal ? "h-4 w-full" : "h-full w-4")}>
        <div
          className={cn(
            "absolute inset-0 bg-repeat text-neutral-400",
          )}
          style={{
            backgroundImage:
              "radial-gradient(circle, currentColor 0.8px, transparent 0.8px)",
            backgroundSize: isHorizontal ? "6px 100%" : "100% 6px",
            maskImage: isHorizontal
              ? "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)"
              : "linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)",
          }}
        />
      </div>
    </SeparatorPrimitive.Root>
  );
});
FormDots.displayName = "FormDots";

export type ContactWithGlobeProps = {
  title?: string;
  eyebrow?: string;
  description?: string;
  className?: string;
  contactLinks?: ContactLink[];
  mailSubject?: string;
  showCompanyField?: boolean;
};

const DEFAULT_LINKS: ContactLink[] = [
  { icon: Mail, label: "info@howardmshore.com", href: "mailto:info@howardmshore.com" },
  { icon: Mic, label: "Media interview requests", booking: "Podcast or media interview" },
  { icon: Calendar, label: "Speaking bookings", booking: "Speaking engagement" },
];

export function ContactWithGlobe({
  title = "Get in Touch",
  eyebrow = "Contact",
  description = "Reach out for media interviews, speaking engagements, or coaching inquiries. Howard and his team typically reply within one business day.",
  className,
  contactLinks = DEFAULT_LINKS,
  mailSubject = "Website inquiry",
  showCompanyField = false,
}: ContactWithGlobeProps) {
  const { openBooking } = useBookHoward();

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const bodyLines = [`Name: ${name}`, `Email: ${email}`];
    if (company) bodyLines.push(`Company: ${company}`);
    bodyLines.push("", message);
    const body = encodeURIComponent(bodyLines.join("\n"));
    window.location.href = `mailto:info@howardmshore.com?subject=${encodeURIComponent(mailSubject)}&body=${body}`;
  }

  return (
    <section
      className={cn("relative w-full overflow-hidden bg-[#f4f1ea] py-16 md:py-20", className)}
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col items-center gap-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: smoothEase }}
            className="inline-flex items-center rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5"
          >
            <span className="text-sm font-medium text-accent">{eyebrow}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15, ease: smoothEase }}
            className="text-3xl font-bold text-primary md:text-4xl lg:text-5xl"
          >
            {title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.3, ease: smoothEase }}
            className="max-w-lg text-base text-[#444]"
          >
            {description}
          </motion.p>
        </div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, delay: 0.2, ease: smoothEase }}
            className="flex flex-col gap-6"
          >
            <div className="flex flex-col gap-1">
              <h3 className="text-xl font-semibold text-primary">Get in touch</h3>
              <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
                Reach out via any channel below. We typically reply within one business day.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {contactLinks.map(({ icon: Icon, label, href, booking }, i) => {
                const rowClass =
                  "group flex w-fit items-center gap-3 text-sm text-[#555] transition-colors duration-200 hover:text-primary";
                const iconBox = (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-white transition-all duration-200 group-hover:border-accent/50 group-hover:bg-accent/10">
                    <Icon className="h-3.5 w-3.5 text-primary/70 transition-colors duration-200 group-hover:text-accent" />
                  </div>
                );
                if (booking) {
                  return (
                    <motion.button
                      key={label}
                      type="button"
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.3 + i * 0.1, ease: smoothEase }}
                      className={cn(rowClass, "cursor-pointer text-left")}
                      onClick={() => openBooking({ inquiryType: booking })}
                    >
                      {iconBox}
                      {label}
                    </motion.button>
                  );
                }
                return (
                  <motion.a
                    key={label}
                    href={href}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.1, ease: smoothEase }}
                    className={rowClass}
                  >
                    {iconBox}
                    {label}
                  </motion.a>
                );
              })}
            </div>

            <div className="relative h-52 overflow-hidden">
              <GlobeWireframe
                className="absolute top-0 left-0 aspect-square w-full max-w-full"
                variant="wireframesolid"
                autoRotate
                autoRotateSpeed={0.45}
                strokeWidth={0.6}
                graticuleOpacity={0.12}
                strokeColor="#084F61"
                sphereOutlineColor="#084F61"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#f4f1ea] to-transparent" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, delay: 0.35, ease: smoothEase }}
            className="flex flex-col gap-5 rounded-2xl border border-border bg-white p-6 sm:p-8"
          >
            <div>
              <h3 className="mb-0.5 text-lg font-semibold text-primary">Send a message</h3>
              <p className="text-sm text-muted-foreground">
                Fill out the form and we&apos;ll get back to you promptly.
              </p>
            </div>

            <FormDots />

            <form onSubmit={onSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-name"
                    className="text-xs font-semibold tracking-widest text-muted-foreground uppercase"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full rounded-xl border border-border bg-[#faf9f7] px-4 py-2.5 text-sm text-[#222] outline-none transition-all duration-200 placeholder:text-neutral-400 focus:border-accent focus:ring-2 focus:ring-accent/15"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-email"
                    className="text-xs font-semibold tracking-widest text-muted-foreground uppercase"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-border bg-[#faf9f7] px-4 py-2.5 text-sm text-[#222] outline-none transition-all duration-200 placeholder:text-neutral-400 focus:border-accent focus:ring-2 focus:ring-accent/15"
                  />
                </div>
              </div>

              {showCompanyField && (
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-company"
                    className="text-xs font-semibold tracking-widest text-muted-foreground uppercase"
                  >
                    Company
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    placeholder="Organization"
                    className="w-full rounded-xl border border-border bg-[#faf9f7] px-4 py-2.5 text-sm text-[#222] outline-none transition-all duration-200 placeholder:text-neutral-400 focus:border-accent focus:ring-2 focus:ring-accent/15"
                  />
                </div>
              )}

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-message"
                  className="text-xs font-semibold tracking-widest text-muted-foreground uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  placeholder="Type your message here"
                  rows={4}
                  className="w-full resize-none rounded-xl border border-border bg-[#faf9f7] px-4 py-3 text-sm text-[#222] outline-none transition-all duration-200 placeholder:text-neutral-400 focus:border-accent focus:ring-2 focus:ring-accent/15"
                />
              </div>

              <Button type="submit" size="lg" className="group h-11 w-fit rounded-xl px-8">
                Submit
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}