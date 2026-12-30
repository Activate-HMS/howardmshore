"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LinkPending } from "@/components/admin/motion";
import { inputClass, Tabs } from "@/components/admin/ui";
import { cn } from "@/lib/utils";

type Row = {
  slug: string;
  title: string;
  status: "draft" | "published";
  /** "Dec 16" */
  day: string;
  year: string;
  image?: string;
  categories: string;
};
type Filter = "all" | "published" | "draft";

/** An index by year, with unfinished drafts on top. */
export function PostList({ posts, initial }: { posts: Row[]; initial: Filter }) {
  const [filter, setFilter] = useState<Filter>(initial);
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const shown = posts.filter((p) => (filter === "all" || p.status === filter) && p.title.toLowerCase().includes(q));
  const drafts = posts.filter((p) => p.status === "draft").length;

  const groups = new Map<string, Row[]>();
  for (const p of [...shown.filter((x) => x.status === "draft"), ...shown.filter((x) => x.status !== "draft")]) {
    const name = p.status === "draft" ? "Drafts" : p.year;
    groups.set(name, [...(groups.get(name) ?? []), p]);
  }

  return (
    <>
      <div className="flex flex-wrap-reverse items-start justify-between gap-x-8 gap-y-4 border-b-2 border-primary">
        <Tabs
          tabs={[
            { id: "all", label: "All", count: posts.length },
            { id: "published", label: "Published", count: posts.length - drafts },
            { id: "draft", label: "Drafts", count: drafts },
          ]}
          value={filter}
          onChange={setFilter}
        />
        <input
          type="search"
          aria-label="Search titles"
          placeholder="Search titles"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className={cn(inputClass, "sm:mb-3 sm:w-72")}
        />
      </div>
      {shown.length === 0 && (
        <p className="py-10 text-[15px] text-muted-foreground">
          {q ? `No titles contain “${query.trim()}”.` : "No drafts. Every post is published."}
        </p>
      )}
      <div key={filter} className="admin-fade">
        {[...groups].map(([name, rows]) => (
          <section key={name} aria-label={name} className="grid border-b border-border md:grid-cols-[170px_minmax(0,1fr)]">
            <h2 className="pt-6 text-3xl font-semibold text-primary md:sticky md:top-0 md:self-start md:pt-5 md:text-4xl">{name}</h2>
            <ul>
              {rows.map((p) => (
                <li key={p.slug} className="border-b border-border last:border-0">
                  <Link
                    href={`/admin/posts/edit/${p.slug}/`}
                    className="group relative grid grid-cols-[minmax(0,1fr)_72px] items-start gap-x-5 py-4 outline-none focus-visible:bg-muted sm:grid-cols-[4.5rem_minmax(0,1fr)_96px]"
                  >
                    <LinkPending className="z-10 bg-primary/8" />
                    <span className="text-sm text-muted-foreground tabular-nums max-sm:col-start-1 sm:pt-1">{p.day}</span>
                    <span className="min-w-0 max-sm:col-start-1">
                      <span className="block font-serif text-lg leading-snug font-semibold group-hover:text-primary group-hover:underline group-hover:underline-offset-4">
                        {p.title}
                      </span>
                      {p.categories && <span className="mt-1 block text-sm text-muted-foreground">{p.categories}</span>}
                    </span>
                    <span className="relative block aspect-[3/2] overflow-hidden bg-muted max-sm:col-start-2 max-sm:row-span-2 max-sm:row-start-1">
                      {p.image && <Image src={p.image} alt="" fill sizes="96px" className="object-cover" />}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
