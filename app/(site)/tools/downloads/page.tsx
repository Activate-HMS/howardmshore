import Link from "next/link";
import chapters from "@/content/site/tool-downloads.json";
import { PageShell } from "@/components/layout/page-shell";
import { PageSchema } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/seo";

const PATHNAME = "/tools/downloads/";

export const metadata = pageMetadata(PATHNAME, { title: "Tools Downloads" });

type Item = { text: string; links: { label: string; href: string }[] };

/** Turns each link label inside the line into a link, keeping the words around it. */
function ToolLine({ text, links }: Item) {
  const parts: React.ReactNode[] = [];
  let rest = text;
  for (const { label, href } of links) {
    const at = rest.indexOf(label);
    if (at < 0) continue;
    parts.push(
      rest.slice(0, at),
      <a key={href} href={encodeURI(href)} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline hover:text-accent">
        {label}
      </a>,
    );
    rest = rest.slice(at + label.length);
  }
  return (
    <>
      {parts}
      {rest}
    </>
  );
}

export default function ToolDownloadsPage() {
  return (
    <>
      <PageSchema trail={[{ name: "Tools Downloads", pathname: PATHNAME }]} />
      <PageShell title="Tools Downloads">
        <p className="max-w-3xl text-lg">
          Below is a list of each chapter of the book{" "}
          <Link href="/book/the-leader-launchpad/" className="font-semibold text-primary underline">
            The Leader Launchpad
          </Link>
          , along with links to the tools and resources used in that chapter.
        </p>
        <ol className="mt-10 grid list-none gap-5 md:grid-cols-2">
          {chapters.map(({ title, items: [name, ...tools] }) => (
            <li key={title} className="border border-border bg-white p-6">
              <h2 className="text-lg leading-snug font-bold">
                <span className="block text-xs font-bold tracking-wide text-accent uppercase">{title.replace(":", "")}</span>
                {name.text}
              </h2>
              {tools.length > 0 && (
                <ul className="mt-3 space-y-2 text-[15px] leading-6">
                  {tools.map((tool) => (
                    <li key={tool.text}>
                      <ToolLine {...tool} />
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </PageShell>
    </>
  );
}
