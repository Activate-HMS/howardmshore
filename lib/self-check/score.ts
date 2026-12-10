import assessment from "@/content/self-check/assessment.json";

export type ContactInfo = {
  firstName: string;
  lastName: string;
  company: string;
  email: string;
  title?: string;
};

export type SelfCheckAnswers = Record<string, number>;

export function scoreSelfCheck(answers: SelfCheckAnswers) {
  const ids = assessment.questions.map((q) => q.id);
  const values = ids.map((id) => answers[id]).filter((v) => typeof v === "number" && v >= 0 && v <= 4);
  if (values.length !== ids.length) {
    return null;
  }

  const max = ids.length * 4;
  const total = values.reduce((sum, v) => sum + v, 0);
  const percent = Math.round((total / max) * 100);

  const band =
    assessment.bands.find((b) => percent >= b.min && percent <= b.max) ?? assessment.bands[assessment.bands.length - 1];

  return { total, max, percent, band };
}

export function formatSubmissionEmail(contact: ContactInfo, answers: SelfCheckAnswers) {
  const scored = scoreSelfCheck(answers);
  const lines = [
    "Greatness Activator Self-Check submission",
    "",
    `Name: ${contact.firstName} ${contact.lastName}`,
    `Email: ${contact.email}`,
    `Company: ${contact.company}`,
    contact.title ? `Title: ${contact.title}` : "",
    "",
    scored ? `Score: ${scored.percent}% — ${scored.band.title}` : "Score: incomplete",
    "",
    "Responses:",
    ...assessment.questions.map((q) => {
      const v = answers[q.id];
      const label = assessment.scale.find((s) => s.value === v)?.label ?? String(v);
      return `- [${q.id}] ${label}: ${q.text}`;
    }),
  ].filter(Boolean);

  return lines.join("\n");
}