import Image from "next/image";
import Link from "next/link";
import { getPageBySlug } from "@/lib/content/load-page";
import { organizationLogos } from "@/lib/content/assets";
import { BlogArchiveList } from "@/components/sections/blog-archive-list";
import { getAllPostMetas } from "@/lib/blog/get-posts";
import { OrgLogoStrip } from "@/components/sections/org-logo-strip";

const TOPICS = [
  { label: "All Blogs", href: "/blog/" },
  { label: "Strategy", href: "/blog/strategy/" },
  { label: "Accountability", href: "/category/accountability/" },
  { label: "Human Capital Management", href: "/category/hcm/" },
  { label: "Leadership Development", href: "/category/leadership/" },
];

/** The four leadership arcs, kept together on their own line. */
const ARCS = [
  { label: "Build the Organizational System", href: "/category/build-the-organizational-system/" },
  { label: "Confront the Leadership Reality", href: "/category/confront-the-leadership-reality/" },
  { label: "Create the Conditions for Greatness", href: "/category/create-the-conditions-for-greatness/" },
  { label: "Make Greatness Sustainable", href: "/category/make-greatness-sustainable/" },
];

type Props = {
  pageSlug: "blog" | "blog--strategy";
  activeCategoryHref?: string;
};

/** The Blog page, and its Strategy version, which lists only the Strategy articles. */
export async function BlogHubView({ pageSlug, activeCategoryHref }: Props) {
  const page = getPageBySlug(pageSlug);
  const blogPage = getPageBySlug("blog");
  const posts = pageSlug === "blog--strategy" ? (await getAllPostMetas()).filter((p) => p.categories.includes("Strategy")) : undefined;
  const orgLogos = blogPage ? organizationLogos(blogPage) : [];
  const subtitle =
    page?.contentBlocks.find((b) => b.tag === "h5")?.text ??
    "Expert advice and insight for entrepreneurs and leadership teams looking to propel their companies to the next level of success!";

  return (
    <>
      <section className="bg-[#1d2125]">
        <div className="relative mx-auto max-w-7xl">
          <div className="relative h-64 sm:h-80 md:h-[420px]">
            <Image
              src="/assets/photos/howard-m-shore-arms-crossed.jpg"
              alt="Howard M. Shore"
              fill
              priority
              className="object-cover object-[62%_8%]"
              sizes="(max-width: 1280px) 100vw, 1280px"
            />
            {/* Softens the photo's side edges on screens wider than the photo. */}
            <div className="absolute inset-0 hidden bg-[linear-gradient(to_right,#1d2125,transparent_14%,transparent_86%,#1d2125)] xl:block" />
          </div>
          <div className="bg-primary px-6 py-8 text-white shadow-lg md:absolute md:top-1/2 md:left-8 md:max-w-[22rem] md:-translate-y-1/2 md:px-8 md:py-10 lg:left-12 lg:max-w-md lg:px-10">
            <h1 className="text-3xl font-normal text-white! md:text-4xl">Howard&apos;s Blog</h1>
            <p className="mt-3 text-sm font-light leading-relaxed text-white/95 md:text-base">
              {subtitle}
            </p>
          </div>
        </div>
      </section>

      <OrgLogoStrip logos={orgLogos} />

      <section className="border-b border-border bg-white">
        <div className="mx-auto max-w-7xl space-y-2 px-4 py-5">
          {[TOPICS, ARCS].map((links, row) => (
            <div key={row} className="flex flex-wrap justify-center gap-2">
              {links.map((cat) => {
                const active = activeCategoryHref === cat.href;
                return (
                  <Link
                    key={cat.href}
                    href={cat.href}
                    // These two share this layout: stay at the buttons so the list visibly changes.
                    scroll={!cat.href.startsWith("/blog/")}
                    aria-current={active ? "page" : undefined}
                    className={
                      active
                        ? "rounded bg-accent px-4 py-2 text-xs font-semibold tracking-wide text-white uppercase"
                        : "rounded bg-muted/80 px-4 py-2 text-xs font-semibold tracking-wide text-primary uppercase hover:bg-muted"
                    }
                  >
                    {cat.label}
                  </Link>
                );
              })}
            </div>
          ))}
        </div>
      </section>

      <BlogArchiveList posts={posts} />
    </>
  );
}