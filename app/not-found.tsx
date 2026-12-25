import Link from "next/link";
import { SiteChrome } from "@/components/layout/site-chrome";

export default function NotFound() {
  return (
    <SiteChrome>
      <div className="mx-auto max-w-3xl px-4 py-24 text-center lg:px-8">
        <h1 className="text-4xl font-serif">Page not found</h1>
        <p className="mt-4 text-muted-foreground">This page may have moved or no longer exists.</p>
        <div className="mt-8 flex justify-center gap-6 font-semibold text-primary underline">
          <Link href="/">Home</Link>
          <Link href="/blog/">Howard&apos;s Blog</Link>
        </div>
      </div>
    </SiteChrome>
  );
}
