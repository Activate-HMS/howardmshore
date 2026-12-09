import type { ContentBlock } from "@/lib/content/types";

const SKIP = new Set([
  "But it's not all talk",
  "Other Topics Include",
  "DOWNLOAD ONE SHEET",
]);

export function filterBlocks(
  blocks: ContentBlock[],
  removeContaining?: string[],
): ContentBlock[] {
  const needles = removeContaining ?? [];
  return blocks.filter((b) => {
    if (SKIP.has(b.text)) return false;
    return !needles.some((n) => b.text.includes(n));
  });
}

export function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="prose-hms">
      {blocks.map((block, i) => {
        const key = `${block.tag}-${i}`;
        if (block.tag === "h1") return <h1 key={key} className="mb-6 text-4xl font-serif">{block.text}</h1>;
        if (block.tag === "h2") return <h2 key={key}>{block.text}</h2>;
        if (block.tag === "h3") return <h3 key={key}>{block.text}</h3>;
        if (block.tag === "h4") return <h4 key={key} className="text-lg font-semibold">{block.text}</h4>;
        if (block.tag === "h5") return <h5 key={key} className="font-semibold">{block.text}</h5>;
        if (block.tag === "h6") return <h6 key={key} className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">{block.text}</h6>;
        if (block.tag === "li") return <p key={key} className="flex gap-2"><span className="text-accent">•</span>{block.text}</p>;
        return <p key={key}>{block.text}</p>;
      })}
    </div>
  );
}