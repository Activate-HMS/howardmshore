import legacyMedia from "../content/site/legacy-media.json";

const LAUNCHPAD = "/book/the-leader-launchpad/";
const LEAKY_BUCKET = "/book/your-business-is-a-leaky-bucket/";
const DOWNLOADS = "/tools/downloads/";

/** WordPress addresses that no longer have their own page → the page that now carries the content. */
const PAGES: Record<string, string> = {
  "/blog/accountability": "/category/accountability/",
  "/blog/hcm": "/category/hcm/",
  "/blog/leadership": "/category/leadership/",
  "/blog/planning": "/blog/",
  "/blog/stewardship": "/blog/",
  "/book": "/books/",
  "/dont-be-a-hero": "/book/dont-be-a-hero/",
  "/shop": "/books/",
  "/tools": DOWNLOADS,
  "/tools-2": DOWNLOADS,
  "/resources": DOWNLOADS,
  "/resources/downloads": DOWNLOADS,
  "/freecalc": DOWNLOADS,
  "/test": "/",
  "/speak/:slug*": "/speaking/",
  "/photo/:slug*": "/media/",
  "/video/:slug*": "/media/",
  "/author/:slug*": "/about/",
  "/:map([a-z_]+-sitemap\\d*\\.xml|sitemap_index\\.xml)": "/sitemap.xml",
  // Testimonials now live on the page that shows them; anything unlisted is a Leader Launchpad review.
  "/testimonial/:slug(jerry-fons|mazal-yehezkely|eillen-aguirre|mark-springer|rick-crossland)": `${LEAKY_BUCKET}#readreview`,
  "/testimonial/:slug(gaston-blanch|josh-hobbs|russ-palmer|sylvia-alvarez)": "/coaching/",
  "/testimonial/:slug*": `${LAUNCHPAD}#readreview`,
};

export function legacyRedirects() {
  const all = { ...PAGES, ...(legacyMedia as Record<string, string>) };
  return [
    ...Object.entries(all).map(([source, destination]) => ({ source, destination, statusCode: 301 as const })),
    // Printed in the new book. Temporary: remove once this address has its own landing page.
    { source: "/dontbeahero", destination: "/book/dont-be-a-hero/", statusCode: 302 as const },
  ];
}
