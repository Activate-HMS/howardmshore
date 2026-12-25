import { BookHowardProvider } from "@/components/layout/book-howard-provider";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { LinkedInFab } from "@/components/layout/linkedin-fab";
import { SelfCheckPromoDialog } from "@/components/layout/self-check-promo-dialog";
import { SiteSchema } from "@/components/seo/json-ld";
import navigation from "@/content/site/navigation.json";

/** Header, footer and pop-ups around every public page. The admin area does not use it. */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteSchema />
      <BookHowardProvider>
        <SiteHeader links={navigation.links} />
        <LinkedInFab />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <SelfCheckPromoDialog />
      </BookHowardProvider>
    </>
  );
}
