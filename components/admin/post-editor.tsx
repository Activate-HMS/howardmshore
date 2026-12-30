"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bold, Heading2, Heading3, ImagePlus, Italic, Link2, List, ListOrdered, Quote } from "lucide-react";
import { deletePost, savePostAction, type PostInput } from "@/app/admin/actions";
import { buttonClass, ConfirmButton, Field, inputClass, Notice } from "@/components/admin/ui";
import { sendImage } from "@/components/admin/upload";
import { slugify } from "@/lib/admin/slugify";
import { markdownToHtml, markdownToText } from "@/lib/blog/markdown";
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

const IMAGE_TYPES = "image/jpeg,image/png,image/webp,image/gif";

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
  /** The small form under the toolbar, asking for a link address or an image description. */
  const [ask, setAsk] = useState<{ kind: "link" } | { kind: "image"; url: string; at: number }>();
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
      const result = await savePostAction(input, next, post?.slug ?? null);
      if ("error" in result) return setNotice(result);
      setDirty(false);
      setNotice({ ok: next === "published" ? (live ? "Changes are live." : "Published.") : "Draft saved." });
      if (result.slug !== post?.slug) router.replace(`/admin/posts/edit/${result.slug}/`);
      else router.refresh();
    });

  const remove = () =>
    run("Deleting…", async () => {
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

  /** Returns what is wrong with the answer, if anything. */
  function answer(value: string): string | undefined {
    if (ask?.kind === "link") {
      if (!/^(https?:\/\/|mailto:|\/)\S+$/.test(value)) return "Start with https://, mailto: or / and leave out spaces.";
      edit((t) => `[${t}](${value.replace(/\)/g, "%29")})`, "link text");
    } else if (ask) {
      const { at, url } = ask;
      const alt = value.replace(/[[\]\n]/g, "");
      update({
        body: `${input.body.slice(0, at).trimEnd()}\n\n![${alt}](${url})\n\n${input.body.slice(at).trimStart()}`.trimStart(),
      });
    }
    setAsk(undefined);
  }

  const tools = [
    { label: "Heading", icon: Heading2, run: () => edit(eachLine(() => "## "), "Heading", true) },
    { label: "Subheading", icon: Heading3, run: () => edit(eachLine(() => "### "), "Subheading", true) },
    { label: "Bold", icon: Bold, run: () => edit((s) => `**${s.trim()}**`, "bold text") },
    { label: "Italic", icon: Italic, run: () => edit((s) => `*${s.trim()}*`, "italic text") },
    { label: "Link", icon: Link2, run: () => setAsk({ kind: "link" }) },
    { label: "Bulleted list", icon: List, run: () => edit(eachLine(() => "- "), "List item", true) },
    { label: "Numbered list", icon: ListOrdered, run: () => edit(eachLine((i) => `${i + 1}. `), "List item", true) },
    { label: "Quote", icon: Quote, run: () => edit(eachLine(() => "> "), "Quote", true) },
    { label: "Add image", icon: ImagePlus, run: () => bodyImageRef.current?.click() },
  ];

  const googleTitle = `${input.seoTitle || input.title || "Post title"} - Howard M. Shore`;
  const googleText = input.seoDescription || input.excerpt || markdownToText(input.body).replace(/\s+/g, " ");
  const state = busy || (dirty ? "Unsaved changes" : notice.ok) || (live ? "Published" : post ? "Draft" : "New draft");

  return (
    <>
      <div className="sticky top-0 z-20 -mx-4 -mt-8 mb-8 border-b border-border bg-white px-4 md:mx-0 md:-mt-12 md:mb-10 md:px-0">
        <div className="flex min-h-16 flex-wrap items-center gap-x-6 gap-y-2 py-3">
          <Link href="/admin/posts/" className={buttonClass("quiet")}>
            ← Blog posts
          </Link>
          <span role="status" className={cn("text-sm", dirty && !busy ? "font-semibold text-[#8a6410]" : "text-muted-foreground")}>
            {state}
          </span>
          <div className="ml-auto flex flex-wrap items-center gap-x-5 gap-y-2">
            {live && (
              <a href={`/${post!.slug}/`} target="_blank" className={buttonClass("quiet")}>
                View post
              </a>
            )}
            {live ? (
              <ConfirmButton
                kind="quiet"
                label="Unpublish"
                question="Its address will stop working, also in Google."
                confirmLabel="Yes, unpublish"
                disabled={Boolean(busy)}
                onConfirm={() => save("draft")}
              />
            ) : (
              <button type="button" disabled={Boolean(busy)} onClick={() => save("draft")} className={buttonClass("plain")}>
                Save draft
              </button>
            )}
            <button type="button" disabled={Boolean(busy)} onClick={() => save("published")} className={buttonClass("primary")}>
              {live ? "Update" : "Publish"}
            </button>
          </div>
        </div>
        {notice.error && (
          <div className="pb-3">
            <Notice error={notice.error} />
          </div>
        )}
      </div>

      <h1 className="sr-only">{post ? "Edit post" : "New post"}</h1>
      <div className="grid items-start gap-x-16 gap-y-14 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 max-w-[760px]">
          <textarea
            aria-label="Title"
            value={input.title}
            maxLength={200}
            rows={1}
            placeholder="Title"
            onKeyDown={(e) => e.key === "Enter" && e.preventDefault()}
            onChange={(e) => {
              const title = e.target.value.replace(/\n/g, " ");
              update({ title, ...(slugTouched ? {} : { slug: slugify(title) }) });
            }}
            className="block min-h-14 w-full resize-none bg-transparent font-serif text-4xl leading-[1.15] font-semibold tracking-tight outline-none [field-sizing:content] placeholder:text-[#9aa8af] supports-[field-sizing:content]:overflow-hidden focus-visible:shadow-[0_2px_0_var(--accent)] md:text-[2.75rem]"
          />
          <label className="mt-3 flex items-baseline text-[15px]">
            <span className="shrink-0 text-muted-foreground">howardmshore.com/</span>
            <input
              aria-label="Web address"
              aria-describedby="address-hint"
              value={input.slug}
              disabled={slugLocked}
              maxLength={100}
              placeholder="web-address"
              onChange={(e) => {
                setSlugTouched(true);
                update({ slug: e.target.value.toLowerCase().replace(/\s+/g, "-") });
              }}
              className="min-w-0 flex-1 border-b border-[#aebbc1] bg-transparent pb-0.5 text-primary outline-none hover:border-primary focus-visible:border-accent disabled:border-transparent disabled:text-muted-foreground"
            />
          </label>
          <p id="address-hint" className="mt-1.5 text-[13px] text-muted-foreground">
            {slugLocked ? "Locked so existing links and Google results keep working." : "Can’t be changed once published."}
          </p>

          <div className="mt-8 border-y border-border bg-white md:sticky md:top-16 md:z-10">
            <div className="flex flex-wrap items-center gap-0.5 py-1.5">
              {tools.map(({ label, icon: Icon, run: onClick }) => (
                <button
                  key={label}
                  type="button"
                  title={label}
                  aria-label={label}
                  disabled={preview || Boolean(busy)}
                  onClick={onClick}
                  className="grid size-9 cursor-pointer place-items-center rounded-[3px] text-primary outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-35"
                >
                  <Icon className="size-[18px]" aria-hidden />
                </button>
              ))}
              <button
                type="button"
                aria-pressed={preview}
                onClick={() => {
                  setPreview(!preview);
                  setAsk(undefined);
                }}
                className={buttonClass("quiet", "ml-auto px-2")}
              >
                {preview ? "Back to writing" : "Preview"}
              </button>
            </div>
            {ask && <AskBar key={ask.kind} kind={ask.kind} onAnswer={answer} onCancel={() => setAsk(undefined)} />}
          </div>
          <input
            ref={bodyImageRef}
            type="file"
            accept={IMAGE_TYPES}
            hidden
            onChange={(e) => {
              const at = bodyRef.current?.selectionEnd ?? input.body.length;
              upload(e.target.files?.[0], (url) => setAsk({ kind: "image", url, at }));
              e.target.value = "";
            }}
          />
          {preview ? (
            <div className="admin-fade prose-hms min-h-[520px] pt-8" dangerouslySetInnerHTML={{ __html: markdownToHtml(input.body) }} />
          ) : (
            <textarea
              ref={bodyRef}
              aria-label="Article"
              value={input.body}
              // The place chosen for an image must not shift while its description is being typed.
              readOnly={ask?.kind === "image"}
              onChange={(e) => update({ body: e.target.value })}
              placeholder="Write or paste the article here. Leave an empty line between paragraphs."
              className="admin-fade block max-h-none min-h-[560px] w-full resize-none bg-transparent pt-8 text-[17px] leading-8 outline-none [field-sizing:content] placeholder:text-[#7d8b92] supports-[field-sizing:content]:overflow-hidden"
            />
          )}
        </div>

        <div className="border-t-2 border-primary">
          <section aria-labelledby="cover" className="border-b border-border py-6">
            <h2 id="cover" className="mb-3 text-lg font-semibold">
              Cover image
            </h2>
            <label
              className={cn(
                "relative block cursor-pointer has-focus-visible:ring-2 has-focus-visible:ring-accent has-focus-visible:ring-offset-2",
                busy && "pointer-events-none opacity-60",
              )}
            >
              {input.image ? (
                <>
                  <span className="relative block aspect-[3/2] overflow-hidden bg-muted">
                    <Image src={input.image} alt="" fill sizes="320px" className="object-cover" />
                  </span>
                  <span className="mt-2.5 block text-sm font-semibold text-primary underline-offset-4 hover:underline">Replace image</span>
                </>
              ) : (
                <span className="grid aspect-[3/2] place-items-center border border-dashed border-[#8fa0a8] bg-muted text-sm font-semibold text-primary hover:border-primary">
                  Choose an image
                </span>
              )}
              <input
                type="file"
                aria-label="Choose cover image"
                accept={IMAGE_TYPES}
                disabled={Boolean(busy)}
                onChange={(e) => {
                  upload(e.target.files?.[0], (url) => update({ image: url, imageAlt: "" }));
                  e.target.value = "";
                }}
                className="sr-only"
              />
            </label>
            {input.image && (
              <div className="mt-4 space-y-3">
                <Field label="Image description" hint="Read aloud to blind visitors and used by Google.">
                  <input value={input.imageAlt} maxLength={300} onChange={(e) => update({ imageAlt: e.target.value })} className={inputClass} />
                </Field>
                <button type="button" onClick={() => update({ image: "", imageAlt: "" })} className={buttonClass("danger")}>
                  Remove image
                </button>
              </div>
            )}
          </section>

          <fieldset className="w-full border-b border-border py-6">
            <legend className="float-left mb-3 w-full font-serif text-lg font-semibold tracking-tight">Categories</legend>
            <div className="clear-both space-y-2.5">
              {categories.map((c) => (
                <label key={c} className="flex cursor-pointer items-start gap-2.5 text-[15px] leading-5">
                  <input
                    type="checkbox"
                    className="mt-0.5 size-4 shrink-0 accent-primary"
                    checked={input.categories.includes(c)}
                    onChange={(e) =>
                      update({
                        categories: e.target.checked ? [...input.categories, c] : input.categories.filter((x) => x !== c),
                      })
                    }
                  />
                  {c}
                </label>
              ))}
            </div>
          </fieldset>

          <section aria-labelledby="summary" className="border-b border-border py-6">
            <h2 id="summary" className="mb-3 text-lg font-semibold">
              Summary
            </h2>
            <Field label="Blog card text" hint="Left empty, the start of the article is used.">
              <textarea value={input.excerpt} rows={3} maxLength={400} onChange={(e) => update({ excerpt: e.target.value })} className={inputClass} />
            </Field>
          </section>

          <section aria-labelledby="google" className="py-6">
            <h2 id="google" className="mb-3 text-lg font-semibold">
              In Google
            </h2>
            {/* Imitates a search result, so it uses Google's own font and colours. */}
            <div className="mb-5 border border-border p-4 font-[Arial,sans-serif]">
              <p className="truncate text-xs text-[#4d5156]">howardmshore.com › {input.slug || "web-address"}</p>
              <p className="mt-1 line-clamp-2 text-lg leading-snug break-words text-[#1a0dab]">{googleTitle}</p>
              <p className="mt-1 line-clamp-3 text-[13px] leading-5 break-words text-[#4d5156]">
                {googleText.length > 160 ? `${googleText.slice(0, 157).trimEnd()}…` : googleText || "The description appears here."}
              </p>
            </div>
            <div className="space-y-4">
              <Field label="Google title" hint="Left empty, the post title is used.">
                <input value={input.seoTitle} maxLength={200} onChange={(e) => update({ seoTitle: e.target.value })} className={inputClass} />
              </Field>
              <Field label="Google description" hint={`Best under 160 characters. Now ${input.seoDescription.length}.`}>
                <textarea
                  value={input.seoDescription}
                  rows={3}
                  maxLength={400}
                  onChange={(e) => update({ seoDescription: e.target.value })}
                  className={inputClass}
                />
              </Field>
            </div>
          </section>

          {post?.edited && (
            <div className="border-t border-border pt-6">
              <ConfirmButton
                label={post.imported ? "Restore the original article" : "Delete this post"}
                question={post.imported ? "All edits will be lost." : "Delete it for good?"}
                confirmLabel={post.imported ? "Yes, restore" : "Yes, delete"}
                disabled={Boolean(busy)}
                onConfirm={remove}
              />
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function AskBar({
  kind,
  onAnswer,
  onCancel,
}: {
  kind: "link" | "image";
  onAnswer: (value: string) => string | undefined;
  onCancel: () => void;
}) {
  const [value, setValue] = useState("");
  const [error, setError] = useState<string>();
  const label = kind === "link" ? "Link address" : "Describe the image in a few words";
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setError(onAnswer(value.trim()));
      }}
      onKeyDown={(e) => e.key === "Escape" && onCancel()}
      className="admin-drop border-t border-border py-3"
    >
      <label htmlFor="ask" className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <input
          id="ask"
          autoFocus
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={kind === "link" ? "https://… or /speaking/" : ""}
          className={cn(inputClass, "min-w-0 flex-1 basis-56")}
        />
        <button type="submit" className={buttonClass("primary")}>
          {kind === "link" ? "Add link" : "Insert image"}
        </button>
        <button type="button" onClick={onCancel} className={buttonClass("quiet")}>
          Cancel
        </button>
      </div>
      {error && (
        <div className="mt-2">
          <Notice error={error} />
        </div>
      )}
    </form>
  );
}
