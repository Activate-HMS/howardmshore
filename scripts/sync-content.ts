import fs from "fs";
import path from "path";
import YAML from "yaml";

const ROOT = path.join(__dirname, "..");
const MANIFEST = path.join(ROOT, "data/scraped/manifest.json");
const SCRAPED_DIR = path.join(ROOT, "data/scraped/pages");
const GENERATED_DIR = path.join(ROOT, "content/generated/pages");
const BLOG_DIR = path.join(ROOT, "content/blog");
const ROUTES_OUT = path.join(ROOT, "content/generated/routes.json");

const STATIC_SLUGS = new Set(["about", "coaching", "books", "speaking", "media", "blog"]);

type ManifestPage = {
  slug: string;
  pathname: string;
  title: string;
  jsonPath: string;
};

function loadGlobalReplacements(): Record<string, string> {
  const p = path.join(ROOT, "content/overrides/global.yaml");
  if (!fs.existsSync(p)) return {};
  const doc = YAML.parse(fs.readFileSync(p, "utf8")) as { replacements?: Record<string, string> };
  return doc.replacements ?? {};
}

function applyReplacements(text: string, replacements: Record<string, string>): string {
  let out = text;
  for (const [from, to] of Object.entries(replacements)) {
    out = out.split(from).join(to);
  }
  return out.replace(/\s{2,}/g, " ").trim();
}

function classifyRoute(pathname: string, slug: string): import("@/lib/content/types").RouteType {
  if (pathname === "/") return "home";
  if (slug.startsWith("post-sitemap") || slug.includes("sitemap-xml")) return "skip";
  if (pathname.startsWith("/wp-content/")) return "skip";
  if (STATIC_SLUGS.has(slug)) return "static";
  if (pathname === "/blog/strategy/" || slug === "blog--strategy") return "blogHub";
  if (pathname.startsWith("/book/")) return "book";
  if (pathname.match(/\/category\/[^/]+\/page\/\d+\//)) return "categoryPage";
  if (pathname.startsWith("/category/")) return "category";
  if (pathname.split("/").filter(Boolean).length === 1 && !STATIC_SLUGS.has(slug)) return "post";
  return "skip";
}

function blocksToMarkdown(blocks: { tag: string; text: string }[]): string {
  const lines: string[] = [];
  let inList = false;
  for (const block of blocks) {
    const text = block.text.trim();
    if (!text) continue;
    if (block.tag === "li") {
      if (!inList) {
        inList = true;
      }
      lines.push(`- ${text}`);
      continue;
    }
    if (inList) {
      lines.push("");
      inList = false;
    }
    if (block.tag === "h1") lines.push(`# ${text}\n`);
    else if (block.tag === "h2") lines.push(`## ${text}\n`);
    else if (block.tag === "h3") lines.push(`### ${text}\n`);
    else if (block.tag === "h4") lines.push(`#### ${text}\n`);
    else if (block.tag === "h5") lines.push(`##### ${text}\n`);
    else if (block.tag === "h6") lines.push(`###### ${text}\n`);
    else lines.push(`${text}\n`);
  }
  return lines.join("\n").trim();
}

function postFeaturedFromAssets(
  assets: { kind: string; localPath: string; originalUrl: string }[],
  pageSlug: string,
): { src: string; alt: string } | undefined {
  const chrome = /logo|footer|transparent-bg|howard-logo|LogoTag|LogoFoot/i;
  const images = assets.filter((a) => a.kind === "image" && !chrome.test(a.originalUrl));
  const onPage = images.filter((a) => a.localPath.includes(`/pages/${pageSlug}/`));
  const pick = onPage[0] ?? images.find((a) => a.localPath.includes("/pages/")) ?? images[0];
  if (!pick) return undefined;
  return { src: pick.localPath, alt: "Howard M. Shore — article image" };
}

function excerptFromBlocks(blocks: { tag: string; text: string }[]): string {
  const p = blocks.find((b) => b.tag === "p");
  if (!p) return "";
  return p.text.slice(0, 200);
}

function main() {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST, "utf8")) as {
    pages: ManifestPage[];
  };
  const replacements = loadGlobalReplacements();

  fs.mkdirSync(GENERATED_DIR, { recursive: true });
  fs.mkdirSync(path.dirname(ROUTES_OUT), { recursive: true });

  const routes: import("@/lib/content/types").RouteEntry[] = [];

  for (const entry of manifest.pages) {
    const routeType = classifyRoute(entry.pathname, entry.slug);
    if (routeType === "skip") continue;

    const jsonPath = path.join(ROOT, entry.jsonPath.replace(/\//g, path.sep));
    if (!fs.existsSync(jsonPath)) continue;

    const raw = JSON.parse(fs.readFileSync(jsonPath, "utf8")) as {
      url: string;
      pathname: string;
      pageSlug: string;
      title: string;
      description?: string;
      contentBlocks?: { tag: string; text: string }[];
      contentText?: string;
      assets?: { kind: string; originalUrl: string; localPath: string }[];
    };

    const contentBlocks = (raw.contentBlocks ?? []).map((b) => ({
      ...b,
      text: applyReplacements(b.text, replacements),
    }));
    const contentText = raw.contentText
      ? applyReplacements(raw.contentText, replacements)
      : undefined;

    const doc = {
      ...raw,
      contentBlocks,
      contentText,
      assets: raw.assets ?? [],
      routeType,
    };

    fs.writeFileSync(
      path.join(GENERATED_DIR, `${entry.slug}.json`),
      JSON.stringify(doc, null, 2),
      "utf8",
    );

    routes.push({
      slug: entry.slug,
      pathname: entry.pathname,
      routeType,
      pageSlug: entry.slug,
    });

    if (routeType === "post") {
      const postSlug = entry.pathname.replace(/^\/|\/$/g, "");
      const postDir = path.join(BLOG_DIR, postSlug);
      fs.mkdirSync(postDir, { recursive: true });

      const title = applyReplacements(raw.title.replace(/ - Howard M\. Shore$/, ""), replacements);
      const featured = postFeaturedFromAssets(raw.assets ?? [], entry.slug);
      const meta = {
        slug: postSlug,
        title,
        excerpt: excerptFromBlocks(contentBlocks),
        status: "published" as const,
        publishedAt:
          (raw as { crawledAt?: string }).crawledAt?.split("T")[0] ?? "2021-01-01",
        updatedAt: new Date().toISOString().split("T")[0],
        categories: [],
        tags: [],
        featuredImage: featured
          ? { src: featured.src, alt: `Illustration for ${title} — Howard M. Shore` }
          : undefined,
        author: { name: "Howard M. Shore", title: "Founder, CEO & President" },
        seo: {
          title: `${title} | Howard M. Shore`,
          description: excerptFromBlocks(contentBlocks),
        },
      };

      fs.writeFileSync(path.join(postDir, "meta.json"), JSON.stringify(meta, null, 2), "utf8");
      fs.writeFileSync(path.join(postDir, "index.mdx"), blocksToMarkdown(contentBlocks), "utf8");
    }
  }

  fs.writeFileSync(ROUTES_OUT, JSON.stringify({ routes }, null, 2), "utf8");
  console.log(`Synced ${routes.length} routes to content/generated`);
}

main();