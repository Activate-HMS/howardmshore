import type { Metadata } from "next";
import liveSeo from "@/content/site/seo.json";

export const SITE_URL = "https://howardmshore.com";
export const SITE_NAME = "Howard M. Shore";
const DEFAULT_IMAGE = "/pages/index/images/41b709d5-SHAY2717-Edit-scaled-e1797299689553.jpg";

export const absoluteUrl = (src: string) => new URL(src, SITE_URL).href;

type SeoEntry = { title?: string; description?: string; image?: string };
type PageSeo = {
  title: string;
  description?: string;
  image?: string;
  /** Edited in the admin area: use these values, not the ones recorded from WordPress. */
  managed?: boolean;
  article?: { publishedTime: string; modifiedTime: string; section?: string };
};

/**
 * Page title, description and share image. Values recorded from the WordPress site
 * (content/site/seo.json) win over the fallbacks, so search listings stay the same.
 */
export function resolveSeo(pathname: string, fallback: PageSeo) {
  const live = (!fallback.managed && (liveSeo as Record<string, SeoEntry>)[pathname]) || {};
  return {
    title: live.title ?? `${fallback.title} - ${SITE_NAME}`,
    description: live.description ?? fallback.description,
    image: live.image ?? fallback.image ?? DEFAULT_IMAGE,
  };
}

export function pageMetadata(pathname: string, fallback: PageSeo): Metadata {
  const { title, description, image } = resolveSeo(pathname, fallback);
  const shared = { title, description, url: pathname, siteName: SITE_NAME, locale: "en_US", images: [image] };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: pathname },
    openGraph: fallback.article
      ? { ...shared, type: "article", authors: [SITE_NAME], ...fallback.article }
      : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    robots: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  };
}
