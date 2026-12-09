/**
 * Keynote order follows the Leadership Trilogy: Problem → Method → Obstruction
 * (see homepage “The Leadership Trilogy” section in synced content).
 */
export type SpeakingTopic = {
  id: string;
  title: string;
  description: string;
  trilogyStep?: "Problem" | "Method" | "Obstruction";
  kind: "keynote" | "workshop";
};

export const SPEAKING_TOPICS: SpeakingTopic[] = [
  {
    id: "leaky-bucket",
    kind: "keynote",
    trilogyStep: "Problem",
    title: "Your Business Is a Leaky Bucket: Find the Leaks Costing You Growth",
    description:
      "Every company leaks time, cash, talent, and opportunity. This keynote helps leaders see where the leaks are and which to fix first, including practical ways to improve cash flow without cutting costs or borrowing.",
  },
  {
    id: "leader-launchpad",
    kind: "keynote",
    trilogyStep: "Method",
    title: "The Leader Launchpad: Build a Company That Doesn't Depend on Heroics",
    description:
      "Recognizing the leaks isn't enough. This keynote gives leaders a disciplined approach to clarity, accountability, alignment, and execution, so the business produces better results consistently instead of working harder when problems arise.",
  },
  {
    id: "dont-be-a-hero",
    kind: "keynote",
    trilogyStep: "Obstruction",
    title: "Don't Be a Hero: How Leaders Step Back and Unlock Extraordinary Performance",
    description:
      "The habits that made a leader successful—solving every problem, making every decision, rescuing every project—eventually limit everyone else. Based on Howard's new book, this keynote shows leaders how to become Greatness Activators who build teams that think, decide, and perform without them.",
  },
  {
    id: "business-acceleration-workshop",
    kind: "workshop",
    title: "Business Acceleration Workshop (half-day, full-day, or two-day)",
    description:
      "A working session for leadership teams using Howard's Business Acceleration System. Align on strategy, priorities, and accountability, diagnose the biggest constraints to growth, and leave with a plan the team owns—not another slide deck.",
  },
];

export function getSpeakingTopics(): SpeakingTopic[] {
  return SPEAKING_TOPICS;
}

export function getKeynoteTopics(): Pick<SpeakingTopic, "title" | "description">[] {
  return SPEAKING_TOPICS.filter((t) => t.kind === "keynote").map(({ title, description }) => ({
    title,
    description,
  }));
}