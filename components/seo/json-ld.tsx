import externalLinks from "@/content/site/external-links.json";

export function PersonSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Howard M. Shore",
    jobTitle: "Founder, CEO & President",
    worksFor: {
      "@type": "Organization",
      name: "Activate Group, Inc.",
      url: externalLinks.agiHome,
    },
    url: "https://howardmshore.com/",
    sameAs: [externalLinks.linkedIn, externalLinks.youtube],
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Florida International University" },
      { "@type": "EducationalOrganization", name: "Harvard Law School" },
      { "@type": "EducationalOrganization", name: "University of Chicago" },
    ],
    knowsAbout: [
      "CEO coaching",
      "Leadership development",
      "Business growth",
      "Keynote speaking",
    ],
  };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}

export function BookSchemaList({
  books,
}: {
  books: { name: string; description: string; datePublished?: string }[];
}) {
  const graph = books.map((book) => ({
    "@context": "https://schema.org",
    "@type": "Book",
    name: book.name,
    author: { "@type": "Person", name: "Howard M. Shore" },
    description: book.description,
    ...(book.datePublished ? { datePublished: book.datePublished } : {}),
  }));
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
  );
}

export function ArticleSchema({
  title,
  description,
  datePublished,
  url,
}: {
  title: string;
  description: string;
  datePublished: string;
  url: string;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished,
    author: { "@type": "Person", name: "Howard M. Shore" },
    url,
  };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}