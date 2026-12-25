import externalLinks from "@/content/site/external-links.json";
import { absoluteUrl, SITE_NAME, SITE_URL } from "@/lib/seo";

/** Same identifiers the WordPress site used, so search engines keep recognising one person and one website. */
const PERSON_ID = `${SITE_URL}/#/schema/person/883b82d32b08cb042328cb0fea4e72ad`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const PORTRAIT = `${SITE_URL}/pages/index/images/41b709d5-SHAY2717-Edit-scaled-e1797299689553.jpg`;

function JsonLd({ data }: { data: object }) {
  const json = JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

/** WebSite + Person, on every page. */
export function SiteSchema() {
  return (
    <JsonLd
      data={{
        "@graph": [
          {
            "@type": "WebSite",
            "@id": WEBSITE_ID,
            url: `${SITE_URL}/`,
            name: SITE_NAME,
            publisher: { "@id": PERSON_ID },
            inLanguage: "en-US",
          },
          {
            "@type": ["Person", "Organization"],
            "@id": PERSON_ID,
            name: SITE_NAME,
            url: `${SITE_URL}/`,
            image: PORTRAIT,
            logo: PORTRAIT,
            jobTitle: "Founder, CEO & President",
            worksFor: { "@type": "Organization", name: "Activate Group, Inc.", url: externalLinks.agiHome },
            sameAs: [externalLinks.linkedIn, externalLinks.youtube],
            alumniOf: [
              { "@type": "CollegeOrUniversity", name: "Florida International University" },
              { "@type": "EducationalOrganization", name: "Harvard Law School" },
              { "@type": "EducationalOrganization", name: "University of Chicago" },
            ],
            knowsAbout: ["CEO coaching", "Leadership development", "Business growth", "Keynote speaking"],
          },
        ],
      }}
    />
  );
}

export type Crumb = { name: string; pathname: string };

/** WebPage + breadcrumb trail. `trail` is the path below Home and ends with the page itself. */
export function PageSchema({
  type = "WebPage",
  description,
  trail,
}: {
  type?: "WebPage" | "CollectionPage";
  description?: string;
  trail: Crumb[];
}) {
  const page = trail[trail.length - 1] ?? { name: SITE_NAME, pathname: "/" };
  const url = `${SITE_URL}${page.pathname}`;
  const crumbs = [{ name: "Home", pathname: "/" }, ...trail];
  return (
    <JsonLd
      data={{
        "@graph": [
          {
            "@type": type,
            "@id": url,
            url,
            name: page.name,
            description,
            isPartOf: { "@id": WEBSITE_ID },
            about: page.pathname === "/" ? { "@id": PERSON_ID } : undefined,
            breadcrumb: { "@id": `${url}#breadcrumb` },
            inLanguage: "en-US",
          },
          {
            "@type": "BreadcrumbList",
            "@id": `${url}#breadcrumb`,
            itemListElement: crumbs.map((c, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: c.name,
              item: `${SITE_URL}${c.pathname}`,
            })),
          },
        ],
      }}
    />
  );
}

export type BookSchemaItem = {
  name: string;
  description: string;
  pathname: string;
  image?: string;
  datePublished?: string;
};

export function BookSchemaList({ books }: { books: BookSchemaItem[] }) {
  return (
    <JsonLd
      data={{
        "@graph": books.map((book) => ({
          "@type": "Book",
          "@id": `${SITE_URL}${book.pathname}#book`,
          name: book.name,
          url: `${SITE_URL}${book.pathname}`,
          author: { "@id": PERSON_ID },
          description: book.description,
          image: book.image && absoluteUrl(book.image),
          datePublished: book.datePublished,
          inLanguage: "en",
        })),
      }}
    />
  );
}

export function ArticleSchema({
  title,
  description,
  datePublished,
  dateModified,
  image,
  sections,
  pathname,
}: {
  title: string;
  description?: string;
  datePublished: string;
  dateModified: string;
  image?: string;
  sections: string[];
  pathname: string;
}) {
  const url = `${SITE_URL}${pathname}`;
  return (
    <JsonLd
      data={{
        "@type": "Article",
        "@id": `${url}#article`,
        headline: title,
        description,
        datePublished,
        dateModified,
        image: image && absoluteUrl(image),
        articleSection: sections,
        author: { "@type": "Person", "@id": PERSON_ID, name: SITE_NAME, url: `${SITE_URL}/about/` },
        publisher: { "@id": PERSON_ID },
        mainEntityOfPage: { "@id": url },
        isPartOf: { "@id": WEBSITE_ID },
        inLanguage: "en-US",
        url,
      }}
    />
  );
}
