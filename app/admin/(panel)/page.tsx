import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buttonClass } from "@/components/admin/button-class";
import { LinkPending } from "@/components/admin/motion";
import { requireUser } from "@/lib/admin/auth";
import { listBookingRequests } from "@/lib/admin/store";
import { howLongAgo } from "@/lib/admin/when";
import { getAllPostMetasForAdmin } from "@/lib/blog/get-posts";
import { formatPostDate } from "@/lib/blog/post-display-date";

export const metadata: Metadata = { title: "Dashboard" };

const SHOWN = 6;

export default async function DashboardPage() {
  await requireUser();
  const [posts, requests] = await Promise.all([getAllPostMetasForAdmin(), listBookingRequests()]);
  // Longest wait first: that is the person to answer next.
  const waiting = requests.filter((r) => !r.handledAt).reverse();
  const drafts = posts.filter((p) => p.status === "draft");
  const latest = posts.find((p) => p.status === "published");
  const headline =
    waiting.length === 0
      ? "No one is waiting for a reply."
      : waiting.length === 1
        ? "One person is waiting for a reply."
        : `${waiting.length} people are waiting for a reply.`;

  return (
    <>
      <h1 className="max-w-[18ch] text-4xl leading-[1.08] font-semibold text-balance md:text-[3.5rem]">{headline}</h1>

      <div className="mt-10 grid gap-x-16 gap-y-14 md:mt-14 xl:grid-cols-[minmax(0,1fr)_340px]">
        <section aria-label="Waiting for a reply">
          {waiting.length === 0 ? (
            <p className="max-w-md border-t-2 border-primary pt-5 text-[15px] leading-7 text-muted-foreground">
              New messages from the Book Howard form show up here.{" "}
              {requests.length > 0 && (
                <Link href="/admin/requests/" className={buttonClass("quiet", "text-[15px]")}>
                  See handled requests
                </Link>
              )}
            </p>
          ) : (
            <ul className="border-t-2 border-primary">
              {waiting.slice(0, SHOWN).map((r) => (
                <li key={r.id} className="border-b border-border">
                  <Link
                    href={`/admin/requests/?id=${r.id}`}
                    className="group relative grid gap-x-6 py-5 outline-none focus-visible:bg-muted sm:grid-cols-[minmax(0,1fr)_auto]"
                  >
                    <LinkPending className="bg-primary/8" />
                    <span className="font-serif text-xl font-semibold break-words group-hover:text-primary group-hover:underline group-hover:underline-offset-4">
                      {r.firstName} {r.lastName}
                    </span>
                    <span className="text-sm text-muted-foreground sm:pt-1.5">{howLongAgo(r.createdAt)}</span>
                    <span className="mt-1 text-[15px]">
                      {r.inquiryType}
                      {r.organization && `, ${r.organization}`}
                    </span>
                    <span className="mt-1 truncate text-[15px] text-muted-foreground sm:col-span-2">{r.message}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {waiting.length > SHOWN && (
            <Link href="/admin/requests/" className={buttonClass("quiet", "mt-5")}>
              See all {waiting.length} requests
            </Link>
          )}
        </section>

        <section aria-labelledby="blog-heading">
          <div className="flex items-center justify-between border-t-2 border-primary pt-4">
            <h2 id="blog-heading" className="text-xl font-semibold">
              Blog
            </h2>
            <Link href="/admin/posts/new/" className={buttonClass("primary")}>
              New post
            </Link>
          </div>
          {latest && (
            <Link href={`/admin/posts/edit/${latest.slug}/`} className="group relative mt-5 block outline-none focus-visible:underline">
              <LinkPending className="z-10 bg-primary/15" />
              {latest.featuredImage && (
                <span className="relative block aspect-[3/2] overflow-hidden bg-muted">
                  <Image src={latest.featuredImage.src} alt="" fill sizes="360px" className="object-cover" />
                </span>
              )}
              <span className="mt-3 block text-sm text-muted-foreground">
                Latest article, {formatPostDate(latest.publishedAt)}
              </span>
              <span className="mt-1 block font-serif text-lg leading-snug font-semibold group-hover:text-primary group-hover:underline group-hover:underline-offset-4">
                {latest.title}
              </span>
            </Link>
          )}
          {drafts.length > 0 && (
            <>
              <h3 className="mt-8 mb-1 font-sans text-sm font-semibold tracking-normal">Drafts to finish</h3>
              <ul>
                {drafts.slice(0, 5).map((p) => (
                  <li key={p.slug} className="border-t border-border first:border-0">
                    <Link
                      href={`/admin/posts/edit/${p.slug}/`}
                      className="block py-2.5 text-[15px] underline-offset-4 outline-none hover:text-primary hover:underline focus-visible:underline"
                    >
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      </div>
    </>
  );
}
