/** Article text → HTML. All input is escaped first; only the marks below produce tags. */
export function markdownToHtml(md: string): string {
  const html: string[] = [];
  let list: "ul" | "ol" | null = null;

  const setList = (next: "ul" | "ol" | null, start = 1) => {
    if (list === next) return;
    if (list) html.push(`</${list}>`);
    if (next) html.push(start > 1 ? `<${next} start="${start}">` : `<${next}>`);
    list = next;
  };

  for (const line of md.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed) {
      setList(null);
      continue;
    }
    const heading = trimmed.match(/^(#{1,6}) (.*)$/);
    const bullet = trimmed.match(/^- (.*)$/);
    const numbered = trimmed.match(/^(\d{1,3})\. (.*)$/);
    const image = trimmed.match(/^!\[([^\]]*)\]\((https:\/\/[^\s)]+|\/[^\s)]+)\)$/);
    if (bullet) {
      setList("ul");
      html.push(`<li>${inlineHtml(bullet[1])}</li>`);
    } else if (numbered) {
      setList("ol", Number(numbered[1]));
      html.push(`<li>${inlineHtml(numbered[2])}</li>`);
    } else {
      setList(null);
      if (heading) html.push(`<h${heading[1].length}>${inlineHtml(heading[2])}</h${heading[1].length}>`);
      else if (image) html.push(`<img src="${escapeHtml(image[2])}" alt="${escapeHtml(image[1])}" loading="lazy">`);
      else if (trimmed.startsWith("> ")) html.push(`<blockquote>${inlineHtml(trimmed.slice(2))}</blockquote>`);
      else html.push(`<p>${inlineHtml(trimmed)}</p>`);
    }
  }
  setList(null);
  return html.join("\n");
}

/** Article text without marks, for summaries. */
export function markdownToText(md: string): string {
  return md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\*\*?/g, "")
    .replace(/^(#{1,6}|-|>|\d+\.) /gm, "")
    .trim();
}

/** Escapes text, then renders [label](address) links, **bold** and *italic*. */
function inlineHtml(s: string): string {
  // Links are set aside first so * or _ inside an address is never read as formatting.
  const links: string[] = [];
  const text = escapeHtml(s).replace(
    /\[([^\]]+)\]\((https?:\/\/[^\s)]+|mailto:[^\s)]+|\/[^\s)]*)\)/g,
    (_, label: string, href: string) => {
      const attrs = /^http/.test(href) ? ' target="_blank" rel="noopener noreferrer"' : "";
      links.push(`<a href="${href}"${attrs}>${emphasis(label)}</a>`);
      return `\u0000${links.length - 1}\u0000`;
    },
  );
  return emphasis(text).replace(/\u0000(\d+)\u0000/g, (_, i: string) => links[Number(i)] ?? "");
}

function emphasis(s: string): string {
  return s
    .replace(/\*\*(\S(?:.*?\S)?)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^\s*](?:[^*]*[^\s*])?)\*(?!\*)/g, "$1<em>$2</em>");
}

function escapeHtml(s: string): string {
  return s
    .replace(/\u0000/g, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
