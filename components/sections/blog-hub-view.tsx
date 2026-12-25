import Image from "next/image";
import Link from "next/link";
import { getPageBySlug } from "@/lib/content/load-page";
import { findAsset, organizationLogos } from "@/lib/content/assets";
import { BlogArchiveList } from "@/components/sections/blog-archive-list";
import { OrgLogoStrip } from "@/components/sections/org-logo-strip";

export const BLOG_CATEGORY_LINKS = [
  { label: "All", href: "/blog/" },
  { label: "All Blogs", href: "/category/all-blogs/" },
  { label: "Strategy", href: "/blog/strategy/" },
  { label: "Accountability", href: "/category/accountability/" },
  { label: "Human Capital Management", href: "/category/hcm/" },
  { label: "Leadership Development", href: "/category/leadership/" },
  { label: "Build the Organizational System", href: "/category/build-the-organizational-system/" },
  { label: "Confront the Leadership Reality", href: "/category/confront-the-leadership-reality/" },
  { label: "Create the Conditions for Greatness", href: "/category/create-the-conditions-for-greatness/" },
  { label: "Make Greatness Sustainable", href: "/category/make-greatness-sustainable/" },
] as const;

type Props = {
  pageSlug: "blog" | "blog--strategy";
  activeCategoryHref?: string;
};

export function BlogHubView({ pageSlug, activeCategoryHref }: Props) {
  const page = getPageBySlug(pageSlug);
  const blogPage = getPageBySlug("blog");
  const banner = blogPage ? findAsset(blogPage, "blog-banner") : undefined;
  const orgLogos = blogPage ? organizationLogos(blogPage) : [];
  const subtitle =
    page?.contentBlocks.find((b) => b.tag === "h5")?.text ??
    "Expert advice and insight for entrepreneurs and leadership teams looking to propel their companies to the next level of success!";

  return (
    <>
      <section className="relative bg-[#e8ecee]">
        <div className="relative mx-auto max-w-7xl">
          <div className="relative h-[220px] sm:h-[280px] md:h-[340px]">
            {banner && (
              <Image
                src={banner}
                alt="Howard M. Shore speaking"
                fill
                priority
                className="object-cover object-[70%_30%]"
                sizes="100vw"
              />
            )}
          </div>
          <div className="absolute top-1/2 left-4 z-10 max-w-md -translate-y-1/2 bg-primary px-6 py-8 text-white shadow-lg md:left-8 md:px-10 md:py-10 lg:left-12">
            <h2 className="text-3xl font-normal text-white! md:text-4xl">Howard&apos;s Blog</h2>
            <p className="mt-3 text-sm font-light leading-relaxed text-white/95 md:text-base">
              {subtitle}
            </p>
          </div>
        </div>
      </section>

      <OrgLogoStrip logos={orgLogos} />

      <section className="border-b border-border bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-2 px-4 py-5">
          {BLOG_CATEGORY_LINKS.map((cat) => {
            const active = activeCategoryHref === cat.href;
            return (
              <Link
                key={cat.href}
                href={cat.href}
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
      </section>

      <BlogArchiveList />
    </>
  );
}