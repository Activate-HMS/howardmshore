"use client";

/**
 * PARKED: not rendered anywhere. The live Self-Check uses the embedded Zoho survey
 * (self-check-survey.tsx) because no official Zoho API was found for submitting responses from a custom UI.
 * To bring this back, render <SelfCheckWizard /> in app/greatness-activator-self-check/page.tsx and
 * set SELF_CHECK_WEBHOOK_URL; without it, submissions are not saved.
 */

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import assessment from "@/content/self-check/assessment.json";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  formatSubmissionEmail,
  scoreSelfCheck,
  type ContactInfo,
  type SelfCheckAnswers,
} from "@/lib/self-check/score";
import externalLinks from "@/content/site/external-links.json";

const BATCH_SIZE = 3;
const QUESTION_BATCHES = chunk(assessment.questions, BATCH_SIZE);

function chunk<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

type Step = "intro" | "contact" | `q-${number}` | "results";

const inputClass =
  "h-11 w-full rounded-lg border border-border bg-white px-3 text-sm outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-accent";

export function SelfCheckWizard() {
  const [step, setStep] = useState<Step>("intro");
  const [contact, setContact] = useState<ContactInfo>({
    firstName: "",
    lastName: "",
    company: "",
    email: "",
    title: "",
  });
  const [answers, setAnswers] = useState<SelfCheckAnswers>({});
  const [submitted, setSubmitted] = useState(false);

  const questionIndex = step.startsWith("q-") ? Number(step.slice(2)) : -1;
  const progress = useMemo(() => {
    if (step === "intro") return 0;
    if (step === "contact") return 8;
    if (step === "results") return 100;
    return 12 + ((questionIndex + 1) / QUESTION_BATCHES.length) * 80;
  }, [step, questionIndex]);

  const result = step === "results" ? scoreSelfCheck(answers) : null;

  function goNext() {
    if (step === "intro") setStep("contact");
    else if (step === "contact") setStep("q-0");
    else if (step.startsWith("q-")) {
      const idx = Number(step.slice(2));
      if (idx < QUESTION_BATCHES.length - 1) setStep(`q-${idx + 1}`);
      else finish();
    }
  }

  function goBack() {
    if (step === "contact") setStep("intro");
    else if (step.startsWith("q-")) {
      const idx = Number(step.slice(2));
      if (idx > 0) setStep(`q-${idx - 1}`);
      else setStep("contact");
    } else if (step === "results") setStep(`q-${QUESTION_BATCHES.length - 1}`);
  }

  function finish() {
    const scored = scoreSelfCheck(answers);
    if (!scored) return;
    setStep("results");
    if (!submitted) {
      setSubmitted(true);
      void fetch("/api/self-check/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contact, answers, scored }),
      });
    }
  }

  function contactValid() {
    return (
      contact.firstName.trim() &&
      contact.lastName.trim() &&
      contact.company.trim() &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email.trim())
    );
  }

  function batchComplete(batch: typeof assessment.questions) {
    return batch.every((q) => typeof answers[q.id] === "number");
  }

  return (
    <div className="min-h-[calc(100vh-12rem)] bg-linear-to-b from-[#eef4f5] to-white">
      <div className="mx-auto max-w-3xl px-4 py-10 lg:px-8 lg:py-14">
        <div className="mb-8 h-1.5 overflow-hidden rounded-full bg-white shadow-inner">
          <div
            className="h-full rounded-full bg-primary transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <article className="overflow-hidden rounded-2xl border border-border bg-white shadow-lg ring-1 ring-black/5">
          <header className="border-b border-border bg-[#061820] px-6 py-8 text-white md:px-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-center">
              <div className="relative mx-auto h-36 w-28 shrink-0 md:mx-0">
                <Image
                  src="/assets/shared/dont-be-a-hero-cover.jpg"
                  alt="Don't Be a Hero book cover"
                  fill
                  className="rounded-md object-cover shadow-xl ring-1 ring-white/20"
                  sizes="112px"
                />
              </div>
              <div className="text-center md:text-left">
                <p className="text-[11px] font-bold tracking-[0.2em] text-accent uppercase">
                  {assessment.subtitle}
                </p>
                <h1 className="mt-2 font-serif text-2xl leading-snug md:text-3xl">{assessment.title}</h1>
                {step === "intro" && (
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/85">{assessment.intro}</p>
                )}
              </div>
            </div>
          </header>

          <div className="px-6 py-8 md:px-10 md:py-10">
            {step === "intro" && (
              <div className="space-y-6">
                <p className="text-[15px] leading-7 text-[#243038]">{assessment.instructions}</p>
                <ul className="grid gap-3 sm:grid-cols-3">
                  {assessment.scale.map((s) => (
                    <li
                      key={s.value}
                      className="rounded-lg border border-border bg-[#f7f9fa] px-3 py-2 text-center text-xs text-muted-foreground"
                    >
                      <span className="font-semibold text-primary">{s.label}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-muted-foreground">
                  15 statements · about 3 minutes · your information is used to deliver context for follow-up resources.
                </p>
              </div>
            )}

            {step === "contact" && (
              <div className="space-y-5">
                <h2 className="text-lg font-bold text-primary">Before we begin</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Enter your details so we can connect your results to practical next steps from Howard&apos;s work.
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="First name" required>
                    <input
                      className={inputClass}
                      value={contact.firstName}
                      onChange={(e) => setContact((c) => ({ ...c, firstName: e.target.value }))}
                      autoComplete="given-name"
                      required
                    />
                  </Field>
                  <Field label="Last name" required>
                    <input
                      className={inputClass}
                      value={contact.lastName}
                      onChange={(e) => setContact((c) => ({ ...c, lastName: e.target.value }))}
                      autoComplete="family-name"
                      required
                    />
                  </Field>
                  <Field label="Company" required>
                    <input
                      className={inputClass}
                      value={contact.company}
                      onChange={(e) => setContact((c) => ({ ...c, company: e.target.value }))}
                      autoComplete="organization"
                      required
                    />
                  </Field>
                  <Field label="Email" required>
                    <input
                      type="email"
                      className={inputClass}
                      value={contact.email}
                      onChange={(e) => setContact((c) => ({ ...c, email: e.target.value }))}
                      autoComplete="email"
                      required
                    />
                  </Field>
                </div>
                <Field label="Title / role">
                  <input
                    className={inputClass}
                    value={contact.title ?? ""}
                    onChange={(e) => setContact((c) => ({ ...c, title: e.target.value }))}
                    autoComplete="organization-title"
                  />
                </Field>
              </div>
            )}

            {step.startsWith("q-") && questionIndex >= 0 && (
              <div className="space-y-8">
                <p className="text-sm font-semibold text-accent">
                  Statements {questionIndex * BATCH_SIZE + 1}–
                  {Math.min((questionIndex + 1) * BATCH_SIZE, assessment.questions.length)} of{" "}
                  {assessment.questions.length}
                </p>
                {QUESTION_BATCHES[questionIndex].map((q) => (
                  <div key={q.id} className="space-y-3 border-b border-border pb-6 last:border-0">
                    <p className="text-[15px] leading-relaxed font-medium text-[#1a2a32]">
                      <span className="mr-2 text-accent">{q.id}.</span>
                      {q.text}
                    </p>
                    <div className="flex flex-col gap-2">
                      {assessment.scale.map((s) => (
                        <label
                          key={s.value}
                          className={cn(
                            "flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 text-sm transition-colors",
                            answers[q.id] === s.value
                              ? "border-primary bg-primary/5 text-primary"
                              : "border-border hover:border-primary/40",
                          )}
                        >
                          <input
                            type="radio"
                            name={q.id}
                            className="size-4 accent-primary"
                            checked={answers[q.id] === s.value}
                            onChange={() => setAnswers((a) => ({ ...a, [q.id]: s.value }))}
                          />
                          {s.label}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {step === "results" && result && (
              <div className="space-y-6 text-center">
                <CheckCircle2 className="mx-auto size-12 text-primary" aria-hidden />
                <div>
                  <p className="text-sm font-semibold tracking-wide text-accent uppercase">Your snapshot</p>
                  <p className="mt-2 font-serif text-4xl font-bold text-primary">{result.percent}%</p>
                  <h2 className="mt-2 text-xl font-bold text-[#1a2a32]">{result.band.title}</h2>
                  <p className="mx-auto mt-4 max-w-lg text-left text-[15px] leading-7 text-[#243038] sm:text-center">
                    {result.band.summary}
                  </p>
                </div>
                <div className="rounded-xl border border-accent/40 bg-accent/10 p-5 text-left text-sm leading-relaxed text-[#243038]">
                  <p className="font-semibold text-[#1a2a32]">What happens next</p>
                  <p className="mt-2">
                    Save this snapshot for your leadership team conversation. For a deeper dive, explore{" "}
                    <em>Don&apos;t Be a Hero</em> or work with Howard through{" "}
                    <a
                      href={externalLinks.agiHome}
                      className="font-semibold text-primary underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Activate Group
                    </a>
                    .
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                  <Button asChild variant="outline">
                    <a
                      href={`mailto:info@howardmshore.com?subject=${encodeURIComponent("Self-Check results request")}&body=${encodeURIComponent(formatSubmissionEmail(contact, answers))}`}
                    >
                      Email my results
                    </a>
                  </Button>
                  <Button asChild>
                    <Link href="/books/">Explore the book</Link>
                  </Button>
                </div>
              </div>
            )}
          </div>

          {step !== "results" && (
            <footer className="flex flex-col-reverse gap-3 border-t border-border bg-[#f7f9fa] px-6 py-5 sm:flex-row sm:items-center sm:justify-between md:px-10">
              {step !== "intro" ? (
                <Button type="button" variant="ghost" onClick={goBack} className="w-full sm:w-auto">
                  <ArrowLeft className="size-4" aria-hidden />
                  Back
                </Button>
              ) : (
                <span />
              )}
              <Button
                type="button"
                onClick={goNext}
                disabled={
                  (step === "contact" && !contactValid()) ||
                  (step.startsWith("q-") && !batchComplete(QUESTION_BATCHES[questionIndex] ?? []))
                }
                className="w-full sm:w-auto"
              >
                {step.startsWith("q-") && questionIndex === QUESTION_BATCHES.length - 1 ? "See my results" : "Continue"}
                <ArrowRight className="size-4" aria-hidden />
              </Button>
            </footer>
          )}
        </article>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          © Howard M. Shore · Self-Check adapted from <em>Don&apos;t Be a Hero</em>
        </p>
      </div>
    </div>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block text-sm">
      <span className="mb-1.5 block font-medium text-[#243038]">
        {label}
        {required && <span className="text-accent"> *</span>}
      </span>
      {children}
    </label>
  );
}
