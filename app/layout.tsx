import type { Metadata } from "next";
import { DM_Sans, Source_Serif_4 } from "next/font/google";
import { BookHowardProvider } from "@/components/layout/book-howard-provider";
import { SiteHeader } from "@/components/layout/site-header";
import navigation from "@/content/site/navigation.json";
import { SiteFooter } from "@/components/layout/site-footer";
import { LinkedInFab } from "@/components/layout/linkedin-fab";
import { SelfCheckPromoDialog } from "@/components/layout/self-check-promo-dialog";
import { PersonSchema } from "@/components/seo/json-ld";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://howardmshore.com"),
  title: {
    default: "Howard M. Shore",
    template: "%s | Howard M. Shore",
  },
  description:
    "Howard M. Shore — author, keynote speaker, and Founder, CEO & President of Activate Group, Inc.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} ${sourceSerif.variable} min-h-screen flex flex-col`}>
        <PersonSchema />
        <BookHowardProvider>
          <SiteHeader links={navigation.links} />
          <LinkedInFab />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <SelfCheckPromoDialog />
        </BookHowardProvider>
      </body>
    </html>
  );
}