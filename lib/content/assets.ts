import type { PageAsset, PageDocument } from "@/lib/content/types";

const CHROME_PATTERNS = [
  "howard-logo",
  "HMS-Logo",
  "LogoTag",
  "LogoFoot",
  "AGI_Footer",
  "transparent-bg",
  "/logo",
  "store",
  "sign-mark",
  "font-awesome",
  "howardshore/assets/img/bgi/transparent",
];

export function isContentImage(asset: PageAsset): boolean {
  if (asset.kind !== "image") return false;
  const url = asset.originalUrl.toLowerCase();
  return !CHROME_PATTERNS.some((p) => url.includes(p.toLowerCase()));
}

export function findAsset(page: PageDocument, urlPart: string): string | undefined {
  return page.assets.find(
    (a) => a.kind === "image" && a.originalUrl.includes(urlPart),
  )?.localPath;
}

export function pageBanner(page: PageDocument): string | undefined {
  return (
    findAsset(page, "about-banner2") ??
    findAsset(page, "book-landing-banner") ??
    findAsset(page, "banner2") ??
    page.assets.find((a) => isContentImage(a) && a.localPath.includes("/pages/"))?.localPath
  );
}

export function contentImages(page: PageDocument): PageAsset[] {
  return page.assets.filter(isContentImage);
}

/** Homepage images in original section order (from scraped asset URLs). */
export function getHomeImageMap(page: PageDocument) {
  return {
    heroPhoto: findAsset(page, "SHAY2717-Edit"),
    heroBanner: findAsset(page, "bgi/banner2"),
    signature: findAsset(page, "sign-mark"),
    meetHoward: findAsset(page, "HMS-2689"),
    leaderLaunchpad:
      findAsset(page, "leader_launch_HC") ?? "/pages/index/images/8e43adc8-leader_launch_HC-e1591375909325b.png",
    dontBeAHeroCover: findAsset(page, "Dont-Be-A-Hero-2x") ?? "/assets/shared/dont-be-a-hero-cover.jpg",
    trilogy: findAsset(page, "hand-key-img"),
    selfCheckBg: findAsset(page, "transparent-bg1"),
    coachingBusiness: findAsset(page, "btn-bg1"),
    coachingExecutive: findAsset(page, "btn-bg2"),
    coachingEducation: findAsset(page, "btn-bg3"),
    speakingBackground: findAsset(page, "past-speacker-bg"),
    speakingEvent1: findAsset(page, "StevenDouglas_40years"),
    speakingEvent2: findAsset(page, "12-Mavens.jpg"),
    blogFeatured: [
      { slug: "hero-leader-or-greatness-activator", src: findAsset(page, "Dont-be-a-Hero.jpg") },
      {
        slug: "how-to-stop-being-the-bottleneck-lessons-from-a-recovering-hero",
        src: findAsset(page, "Depositphotos_85659644"),
      },
      { slug: "leader-as-coach", src: findAsset(page, "Depositphotos_179980568") },
    ],
    testimonialAvatars: [
      findAsset(page, "testimonial-author1") ?? "/assets/shared/c1e3564f-testimonial-author1.jpg",
      findAsset(page, "SylviaAlvarez"),
      findAsset(page, "IMG_1664"),
      findAsset(page, "Richard_Outram"),
      findAsset(page, "Josh-Hobbs"),
      findAsset(page, "russ-palmer"),
    ],
    agiLogos: [findAsset(page, "logo1.svg"), findAsset(page, "logo3.svg")],
    certificationLogos: [findAsset(page, "logo1.svg"), findAsset(page, "logo3.svg")].filter(
      (src): src is string => Boolean(src),
    ),
    portraitBand: findAsset(page, "HMS-2689"),
    meetHowardBackground: findAsset(page, "transparent-bg1"),
  };
}

export function postFeaturedImage(
  assets: PageAsset[],
  pageSlug: string,
): { src: string; alt: string } | undefined {
  const images = assets.filter(isContentImage);
  const onPage = images.filter((a) => a.localPath.includes(`/pages/${pageSlug}/`));
  const pick = onPage[0] ?? images.find((a) => a.localPath.includes("/pages/")) ?? images[0];
  if (!pick) return undefined;
  return { src: pick.localPath, alt: `Howard M. Shore — article image` };
}

export function organizationLogos(page: PageDocument): string[] {
  return page.assets
    .filter((a) => a.kind === "image" && /logo[5-9]\.svg/i.test(a.originalUrl))
    .map((a) => a.localPath);
}