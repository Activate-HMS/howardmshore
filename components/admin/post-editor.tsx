"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bold, Heading2, Heading3, ImagePlus, Italic, Link2, List, ListOrdered, Quote } from "lucide-react";
import { deletePost, savePostAction, type PostInput } from "@/app/admin/actions";
import { Field, inputClass, Notice, Panel, StatusBadge } from "@/components/admin/ui";
import { sendImage } from "@/components/admin/upload";
import { Button } from "@/components/ui/button";
import { slugify } from "@/lib/admin/slugify";
import { markdownToHtml } from "@/lib/blog/markdown";
import { cn } from "@/lib/utils";

type EditablePost = {
  slug: string;
  status: "draft" | "published";
  /** Came from the WordPress site. */
  imported: boolean;
  /** Has a saved admin version. */
  edited: boolean;
  input: PostInput;
};

const EMPTY: PostInput = {
  title: "",
  slug: "",
  body: "",
  excerpt: "",
  categories: [],
  image: "",
  imageAlt: "",
  seoTitle: "",
  seoDescription: "",
};

export function PostEditor({ post, categories }: { post?: EditablePost; categories: string[] }) {
  const router = useRouter();
  const [input, setInput] = useState(post?.input ?? EMPTY);
  const [slugTouched, setSlugTouched] = useState(Boolean(post));
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState("");
  const [notice, setNotice] = useState<{ error?: string; ok?: string }>({});
  const [preview, setPreview] = useState(false);
  const bodyRef = useRef<HTMLTextAreaElement>(null);
  const bodyImageRef = useRef<HTMLInputElement>(null);

  const status = post?.status ?? "draft";
  const live = status === "published";
  const slugLocked = live || Boolean(post?.imported);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const update = (change: Partial<PostInput>) => {
    setInput((current) => ({ ...current, ...change }));
    setDirty(true);
    setNotice({});
  };

  async function run(label: string, work: () => Promise<void>) {
    setBusy(label);
    setNotice({});
    try {
      await work();
    } catch {
      setNotice({ error: "Something went wrong and nothing was changed. Please try again." });
    } finally {
      setBusy("");
    }
  }

  const save = (next: "draft" | "published") =>
    run("Saving…", async () => {
      if (live && next === "draft" && !confirm("Take this post off the site? Its address will stop working, including in Google.")) return;
      const result = await savePostAction(input, next, post?.slug ?? null);
      if ("error" in result) return setNotice(result);
      setDirty(false);
      setNotice({ ok: next === "published" ? (live ? "Changes are live." : "Published.") : "Draft saved." });
      if (result.slug !== post?.slug) router.replace(`/admin/posts/edit/${result.slug}/`);
      else router.refresh();
    });

  const remove = () =>
    run("Deleting…", async () => {
      const question = post!.imported ? "Discard all edits and go back to the original article?" : "Delete this post for good?";
      if (!confirm(question)) return;
      const result = await deletePost(post!.slug);
      if (result.error) return setNotice(result);
      setDirty(false);
      router.push("/admin/posts/");
    });

  /** Uploads and hands back the address, or shows what went wrong. */
  const upload = (file: File | undefined, use: (url: string) => void) => {
    if (!file) return;
    void run("Uploading image…", async () => {
      const result = await sendImage(file);
      if ("error" in result) setNotice(result);
      else use(result.url);
    });
  };

  /** Replaces the selected text (or `whenEmpty`) and keeps the new text selected. */
  function edit(make: (selected: string) => string, whenEmpty: string, wholeLines = false) {
    const box = bodyRef.current;
    if (!box) return;
    let { selectionStart: from, selectionEnd: to } = box;
    if (wholeLines) {
      from = box.value.lastIndexOf("\n", from - 1) + 1;
      const end = box.value.indexOf("\n", to);
      to = end < 0 ? box.value.length : end;
    }
    const inserted = make(box.value.slice(from, to) || whenEmpty);
    update({ body: box.value.slice(0, from) + inserted + box.value.slice(to) });
    requestAnimationFrame(() => {
      box.focus();
      box.setSelectionRange(from, from + inserted.length);
    });
  }

  const eachLine = (mark: (i: number) => string) => (s: string) =>
    s
      .split("\n")
      .filter((l) => l.trim())
      .map((l, i) => mark(i) + l.replace(/^(#{1,6}|-|>|\d+\.) /, ""))
      .join("\n");

  function addLink() {
    const href = prompt("Link address (for example https://… or /speaking/)")?.trim();
    if (!href) return;
    if (!/^(https?:\/\/|mailto:|\/)\S+$/.test(href)) {
      return setNotice({ error: "Links must start with https://, mailto: or / and contain no spaces." });
    }
    edit((s) => `[${s}](${href.replace(/\)/g, "%29")})`, "link text");
  }

  const tools = [
    { label: "Heading", icon: Heading2, run: () => edit(eachLine(() => "## "), "Heading", true) },
    { label: "Subheading", icon: Heading3, run: () => edit(eachLine(() => "### "), "Subheading", true) },
    { label: "Bold", icon: Bold, run: () => edit((s) => `**${s.trim()}**`, "bold text") },
    { label: "Italic", icon: Italic, run: () => edit((s) => `*${s.trim()}*`, "italic text") },
    { label: "Link", icon: Link2, run: addLink },
    { label: "Bulleted list", icon: List, run: () => edit(eachLine(() => "- "), "List item", true) },
    { label: "Numbered list", icon: ListOrdered, run: () => edit(eachLine((i) => `${i + 1}. `), "List item", true) },
    { label: "Quote", icon: Quote, run: () => edit(eachLine(() => "> "), "Quote", true) },
    { label: "Add image", icon: ImagePlus, run: () => bodyImageRef.current?.click() },
  ];

  return (
    <>
      <div className="sticky top-0 z-10 -mx-4 mb-5 border-b border-border bg-muted px-4 py-3 md:-mx-8 md:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/admin/posts/" className="text-sm font-medium text-primary hover:underline">
            ← Blog posts
          </Link>
          {post && <StatusBadge status={status} />}
          <span className="text-sm text-muted-foreground" aria-live="polite">
            {busy || (dirty ? "Unsaved changes" : "")}
          </span>
          <div className="ml-auto flex flex-wrap items-center gap-2">
            {live && (
              <Button asChild variant="ghost" size="sm">
                <a href={`/${post!.slug}/`} target="_blank">
                  View post
                </a>
              </Button>
            )}
            <Button variant="outline" size="sm" disabled={Boolean(busy)} onClick={() => save("draft")}>
              {live ? "Unpublish" : "Save draft"}
            </Button>
            <Button size="sm" disabled={Boolean(busy)} onClick={() => save("published")}>
              {live ? "Update" : "Publish"}
            </Button>
          </div>
        </div>
        {(notice.error || notice.ok) && (
          <div className="mt-3">
            <Notice {...notice} />
          </div>
        )}
      </div>

      <h1 className="sr-only">{post ? "Edit post" : "New post"}</h1>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <Panel className="space-y-5">
          <Field label="Title">
            <input
              value={input.title}
              maxLength={200}
              onChange={(e) =>
                update({ title: e.target.value, ...(slugTouched ? {} : { slug: slugify(e.target.value) }) })
              }
              className={cn(inputClass, "font-serif text-xl")}
            />
          </Field>
          <Field
            label="Web address"
            hint={slugLocked ? "Locked so existing links and Google results keep working." : "Can't be changed once published."}
          >
            <span className="flex items-center gap-1 text-sm">
              <span className="shrink-0 text-muted-foreground">howardmshore.com/</span>
              <input
                value={input.slug}
                disabled={slugLocked}
                maxLength={100}
                onChange={(e) => {
                  setSlugTouched(true);
                  update({ slug: e.target.value.toLowerCase().replace(/\s+/g, "-") });
                }}
                className={inputClass}
              />
            </span>
          </Field>

          <div>
            <div className="flex flex-wrap items-center gap-1 rounded-t border border-b-0 border-border bg-muted p-1.5">
              {tools.map(({ label, icon: Icon, run: onClick }) => (
                <button
                  key={label}
                  type="button"
                  title={label}
                  aria-label={label}
                  disabled={preview || Boolean(busy)}
                  onClick={onClick}
                  className="grid size-8 cursor-pointer place-items-center rounded hover:bg-white disabled:pointer-events-none disabled:opacity-40"
                >
                  <Icon className="size-4" aria-hidden />
                </button>
              ))}
              <button
                type="button"
                aria-pressed={preview}
                onClick={() => setPreview(!preview)}
                className="ml-auto cursor-pointer rounded px-3 py-1.5 text-sm font-semibold text-primary hover:bg-white"
              >
                {preview ? "Back to writing" : "Preview"}
              </button>
            </div>
            <input
              ref={bodyImageRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              hidden
              onChange={(e) => {
                const at = bodyRef.current?.selectionEnd ?? input.body.length;
                upload(e.target.files?.[0], (url) => {
                  const alt = (prompt("Describe the image in a few words") ?? "").replace(/[[\]\n]/g, "").trim();
                  // Read the latest text: it may have changed while the image was uploading.
                  setInput((c) => ({
                    ...c,
                    body: `${c.body.slice(0, at).trimEnd()}\n\n![${alt}](${url})\n\n${c.body.slice(at).trimStart()}`.trimStart(),
                  }));
                  setDirty(true);
                });
                e.target.value = "";
              }}
            />
            {preview ? (
              <div className="min-h-[520px] rounded-b border border-border p-6">
                <p className="mb-6 font-serif text-4xl">{input.title || "Untitled"}</p>
                <div className="prose-hms" dangerouslySetInnerHTML={{ __html: markdownToHtml(input.body) }} />
              </div>
            ) : (
              <textarea
                ref={bodyRef}
                aria-label="Article"
                value={input.body}
                onChange={(e) => update({ body: e.target.value })}
                placeholder="Write or paste the article here. Leave an empty line between paragraphs."
                className={cn(inputClass, "block min-h-[520px] rounded-t-none p-4 text-base leading-7")}
              />
            )}
          </div>
        </Panel>

        <div className="space-y-6">
          <Panel>
            <h2 className="mb-3 text-lg">Cover image</h2>
            {input.image && (
              <div className="relative mb-3 aspect-[3/2] overflow-hidden rounded bg-muted">
                <Image src={input.image} alt="" fill sizes="300px" className="object-cover" />
              </div>
            )}
            <input
              type="file"
              aria-label="Choose cover image"
              accept="image/jpeg,image/png,image/webp,image/gif"
              disabled={Boolean(busy)}
              onChange={(e) => {
                upload(e.target.files?.[0], (url) => update({ image: url, imageAlt: "" }));
                e.target.value = "";
              }}
              className="w-full text-sm text-transparent file:mr-3 file:cursor-pointer file:rounded-full file:border file:border-border file:bg-white file:px-4 file:py-2 file:text-sm file:font-medium file:text-foreground hover:file:bg-muted"
            />
            {input.image && (
              <div className="mt-3 space-y-3">
                <Field label="Image description" hint="Read aloud to blind visitors and used by Google.">
                  <input
                    value={input.imageAlt}
                    maxLength={300}
                    onChange={(e) => update({ imageAlt: e.target.value })}
                    className={inputClass}
                  />
                </Field>
                <button
                  type="button"
                  onClick={() => update({ image: "", imageAlt: "" })}
                  className="cursor-pointer text-sm text-red-700 hover:underline"
                >
                  Remove image
                </button>
              </div>
            )}
          </Panel>

          <Panel>
            <fieldset>
              <legend className="mb-3 font-serif text-lg">Categories</legend>
              <div className="space-y-2">
                {categories.map((c) => (
                  <label key={c} className="flex items-start gap-2 text-sm">
                    <input
                      type="checkbox"
                      className="mt-0.5 accent-primary"
                      checked={input.categories.includes(c)}
                      onChange={(e) =>
                        update({
                          categories: e.target.checked
                            ? [...input.categories, c]
                            : input.categories.filter((x) => x !== c),
                        })
                      }
                    />
                    {c}
                  </label>
                ))}
              </div>
            </fieldset>
          </Panel>

          <Panel className="space-y-4">
            <h2 className="text-lg">Summary and Google listing</h2>
            <Field label="Summary" hint="Shown on blog cards. Left empty, the start of the article is used.">
              <textarea
                value={input.excerpt}
                rows={3}
                maxLength={400}
                onChange={(e) => update({ excerpt: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Google title" hint="Optional. Left empty, the post title is used.">
              <input
                value={input.seoTitle}
                maxLength={200}
                onChange={(e) => update({ seoTitle: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Google description" hint={`Best under 160 characters (now ${input.seoDescription.length}).`}>
              <textarea
                value={input.seoDescription}
                rows={3}
                maxLength={400}
                onChange={(e) => update({ seoDescription: e.target.value })}
                className={inputClass}
              />
            </Field>
          </Panel>

          {post?.edited && (
            <button
              type="button"
              disabled={Boolean(busy)}
              onClick={remove}
              className="cursor-pointer text-sm text-red-700 hover:underline disabled:opacity-50"
            >
              {post.imported ? "Restore the original article" : "Delete this post"}
            </button>
          )}
        </div>
      </div>
    </>
  );
}
