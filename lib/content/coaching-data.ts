import { getPageBySlug, blocksAfterHeading } from "@/lib/content/load-page";
import { findAsset, getHomeImageMap, organizationLogos } from "@/lib/content/assets";
import { getHomeSections } from "@/lib/content/home-data";

const GROW_COPY = [
  `Sooner or later, all business owners find themselves working too much “in” the business rather than “on” the business. While working harder than ever, they know their organization could be growing faster and generating greater profits. To generate the traction and significant growth they seek, leaders need strategies to create and sustain a great business as well as ways to break through the invisible barriers preventing forward movement.`,
  `Your business is competing every day to generate new leads and revenue with others in your industry. Failure to prepare your organization will make it challenging to attain new customers, keep existing ones, and improve your profit margins. As a business mentor and executive coach, Howard has spent decades passionately researching, designing, and implementing his trademarked Business Acceleration System.`,
  `All business comes down to five things: Stewardship, Human Capital Management, Strategy, Planning, and Accountability. By making adjustments to each of these five areas, Howard has shown companies around the world how they can uncover millions of dollars in hidden revenue and profit.`,
];

const EXECUTIVE_GAINS = [
  {
    title: "Self-Recognition",
    body: 'A deeper understanding of "true self" and the potential for greater leadership effectiveness.',
  },
  {
    title: "Efficacy",
    body: "Uncovering new traits to be leveraged for greater capability in leadership and achievement of success.",
  },
  {
    title: "Understanding",
    body: "A powerful sense of how to more resourcefully tackle the root cause of challenges.",
  },
  {
    title: "Targeted Success",
    body: "Clearly articulated aspirations with specific corresponding action plans.",
  },
  {
    title: "Awareness of Others",
    body: "A better understanding of interactions with others and how to better negotiate personal and professional relationships.",
  },
  {
    title: "Fulfillment",
    body: "Engage and gain more fulfillment from professional and life pursuits.",
  },
];

const READ_POSTS = [
  {
    title: "Are You Sending Mixed Motivational Messages?",
    href: "/are-you-sending-mixed-motivational-messages/",
    excerpt:
      "It is so easy to send mixed messages to an employee, especially while many of us continue to work remotely.",
  },
  {
    title: "How to Increase Accountability",
    href: "/how-to-increase-accountability/",
    excerpt:
      "This post addresses a topic I am frequently asked about now that workforces have become remote: accountability.",
  },
  {
    title: "Adapting for Success: Managing Change",
    href: "/adapting-for-success-managing-change/",
    excerpt: "Have you ever wondered why some companies are more successful than others in similar circumstances?",
  },
];

const VIDEOS = ["Yl0wT-ci9NY", "5g9bgssdpaE", "Z42bMMsXxtc"] as const;

const PDF_50_WAYS =
  "https://howardmshore.com/wp-content/uploads/2026/09/50-Ways-To-Improve-Cash_Brochure_HMS_print-v2026-3.pdf";

const PODCAST =
  "https://howardmshore.com/wp-content/uploads/2020/03/fpd2q6xwwsgsft17tzennequvb7b.mp3";

export function getCoachingPageData() {
  const page = getPageBySlug("coaching");
  const index = getPageBySlug("index");
  if (!page) throw new Error("Run npm run content:sync — coaching page missing");

  const home = getHomeSections();
  const coachingWithHoward = blocksAfterHeading(page.contentBlocks, "Coaching with Howard");
  const businessBlocks = blocksAfterHeading(page.contentBlocks, "Business Coaching");
  const executiveBlocks = blocksAfterHeading(page.contentBlocks, "Executive Coaching");
  const bookBlocks = blocksAfterHeading(page.contentBlocks, "Latest Book Release");
  const storyBlocks = blocksAfterHeading(page.contentBlocks, "The Story of Howard M. Shore");

  const businessOutcomes = businessBlocks.filter((b) => b.tag === "li").map((b) => b.text);
  const bookBullets = bookBlocks.filter((b) => b.tag === "li").map((b) => b.text);

  const storyRaw = storyBlocks
    .filter((b) => b.tag === "p")
    .map((b) => b.text.replace(/Scaling Up and Gazelles/g, "Scaling Up"));
  const storyParagraphs: string[] = [];
  for (const text of storyRaw) {
    const dupIdx = storyParagraphs.findIndex(
      (existing) =>
        existing.slice(0, 80) === text.slice(0, 80) ||
        existing.startsWith(text) ||
        text.startsWith(existing),
    );
    if (dupIdx >= 0) {
      if (text.length > storyParagraphs[dupIdx].length) storyParagraphs[dupIdx] = text;
    } else {
      storyParagraphs.push(text);
    }
  }

  const orgLogos = [
    ...organizationLogos(page),
    findAsset(page, "12-Mavens"),
  ].filter((src): src is string => Boolean(src));

  const indexImages = index ? getHomeImageMap(index) : null;

  return {
    hero: {
      title: page.contentBlocks.find((b) => b.tag === "h1")?.text ?? "Getting Started",
      subtitle:
        page.contentBlocks.find((b) => b.tag === "h5")?.text ??
        "Expert advice and insight for entrepreneurs and leadership teams looking to propel their companies to the next level of success!",
      banner: findAsset(page, "coaching-banner"),
    },
    orgLogos,
    grow: {
      title: "Grow Your Company with Ease, Speed, and Confidence",
      paragraphs: GROW_COPY,
      background: findAsset(page, "transparent-bg2"),
    },
    selfCheck: {
      title: "Greatness Activator™ Self-Check",
      body:
        blocksAfterHeading(page.contentBlocks, "Greatness Activator™ Self-Check").find((b) => b.tag === "p")?.text ??
        "",
    },
    fiftyWays: {
      title: "50 WAYS TO IMPROVE CASH, PROFITS, AND GROWTH NOW!",
      body:
        blocksAfterHeading(page.contentBlocks, "50 WAYS TO IMPROVE CASH, PROFITS, AND GROWTH NOW!").find(
          (b) => b.tag === "p",
        )?.text ?? "",
      href: PDF_50_WAYS,
    },
    resources: {
      textIcon: findAsset(page, "text-icon"),
      playIcon: findAsset(page, "play-icon"),
      mikeIcon: findAsset(page, "mike-img"),
      readPosts: READ_POSTS,
      videos: VIDEOS,
      podcast: {
        title: "Prepare4Growth with Richard Outram – Howard M. Shore",
        href: PODCAST,
      },
    },
    coachingQuote:
      coachingWithHoward.find((b) => b.tag === "p")?.text ??
      "I believe that every leader can achieve more profits and more fulfillment than they ever imagined possible.",
    business: {
      title: "Business Coaching",
      body: businessBlocks.find((b) => b.tag === "p")?.text ?? "",
      outcomes: businessOutcomes,
    },
    executive: {
      title: "Executive Coaching",
      body: executiveBlocks.find((b) => b.tag === "p")?.text ?? "",
      gains: EXECUTIVE_GAINS,
    },
    book: {
      title: "Latest Book Release",
      intro: bookBlocks.find((b) => b.tag === "p")?.text ?? "",
      bullets: bookBullets,
      cover: findAsset(page, "leader_launch_HC"),
    },
    story: {
      title: "The Story of Howard M. Shore",
      tagline: "Results matter – so much so that Howard guarantees them.",
      paragraphs: storyParagraphs,
    },
    testimonials: home.testimonials.slice(0, 5),
    ctaBackground: findAsset(page, "about-banner2") ?? "/assets/shared/3ef5fd81-about-banner2.jpg",
    coachingTiles: indexImages
      ? {
          business: indexImages.coachingBusiness,
          executive: indexImages.coachingExecutive,
          education: indexImages.coachingEducation,
        }
      : null,
  };
}