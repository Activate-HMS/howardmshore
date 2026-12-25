"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { inputClass, StatusBadge } from "@/components/admin/ui";
import { cn } from "@/lib/utils";

type Row = {
  slug: string;
  title: string;
  status: "draft" | "published";
  date: string;
  image?: string;
  categories: string;
};
type Filter = "all" | "published" | "draft";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "published", label: "Published" },
  { id: "draft", label: "Drafts" },
];

export function PostList({ posts, initial }: { posts: Row[]; initial: Filter }) {
  const [filter, setFilter] = useState<Filter>(initial);
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const shown = posts.filter((p) => (filter === "all" || p.status === filter) && p.title.toLowerCase().includes(q));

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="flex gap-1">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={cn(
                "cursor-pointer rounded px-3 py-1.5 text-sm font-medium",
                filter === f.id ? "bg-primary text-white" : "bg-white hover:bg-border/50",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
        <input
          type="search"
          aria-label="Search titles"
          placeholder="Search titles"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className={cn(inputClass, "sm:max-w-xs")}
        />
      </div>
      <ul className="divide-y divide-border rounded-lg border border-border bg-white">
        {shown.map((p) => (
          <li key={p.slug}>
            <Link href={`/admin/posts/edit/${p.slug}/`} className="flex items-center gap-4 p-3 hover:bg-muted">
              <span className="relative h-12 w-16 shrink-0 overflow-hidden rounded bg-muted">
                {p.image && <Image src={p.image} alt="" fill sizes="64px" className="object-cover" />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold">{p.title}</span>
                <span className="block text-xs text-muted-foreground">
                  {[p.date, p.categories].filter(Boolean).join(" · ")}
                </span>
              </span>
              <StatusBadge status={p.status} />
            </Link>
          </li>
        ))}
        {shown.length === 0 && <li className="p-6 text-center text-sm text-muted-foreground">No posts found.</li>}
      </ul>
    </>
  );
}
