export type ContentBlock = {
  tag: string;
  text: string;
};

export type PageAsset = {
  kind: string;
  originalUrl: string;
  localPath: string;
};

export type SeoMeta = {
  title?: string;
  description?: string;
};

export type PageDocument = {
  url: string;
  pathname: string;
  pageSlug: string;
  title: string;
  description?: string;
  contentBlocks: ContentBlock[];
  contentText?: string;
  assets: PageAsset[];
  seo?: SeoMeta;
  routeType: RouteType;
};

export type RouteType =
  | "home"
  | "static"
  | "post"
  | "category"
  | "categoryPage"
  | "book"
  | "blogHub"
  | "skip";

export type RouteEntry = {
  slug: string;
  pathname: string;
  routeType: RouteType;
  pageSlug: string;
};

export type BlogPostMeta = {
  slug: string;
  title: string;
  excerpt: string;
  status: "draft" | "published";
  publishedAt: string;
  updatedAt: string;
  categories: string[];
  tags: string[];
  featuredImage?: { src: string; alt: string };
  author: { name: string; title: string };
  seo: SeoMeta;
  relatedSlugs?: string[];
  /** Written or edited in the admin area, so its own SEO fields are used. */
  managed?: boolean;
  /** Has been public before, so republishing keeps the original date. */
  everPublished?: boolean;
};