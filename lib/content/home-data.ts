import { getPageBySlug, blocksAfterHeading } from "@/lib/content/load-page";
import { getHomeImageMap } from "@/lib/content/assets";
import { getKeynoteTopics } from "@/lib/content/speaking-topics";

export function getHomeSections() {
  const page = getPageBySlug("index");
  if (!page) throw new Error("Run npm run content:sync — index page missing");

  const images = getHomeImageMap(page);
  const meetBlocks = blocksAfterHeading(page.contentBlocks, "Meet Howard");
  const highlightsBlocks = blocksAfterHeading(page.contentBlocks, "Professional Highlights");
  const launchpadBlocks = blocksAfterHeading(page.contentBlocks, "The Leader Launchpad");
  const trilogyBlocks = blocksAfterHeading(
    page.contentBlocks,
    "The Leadership Trilogy: Problem. Method. Obstruction.",
  );
  const selfCheckBlocks = blocksAfterHeading(page.contentBlocks, "Greatness Activator™ Self-Check");

  const testimonialData = [
    {
      quote:
        "Howard Shore is a tremendous asset to any executive management team... He never made us feel as though he was not invested in our success.",
      name: "Daniel Cassara",
      role: "CEO, DKI Ventures",
      avatar: images.testimonialAvatars[0],
    },
    {
      quote:
        "I've been to numerous management workshops... Howard Shore's group training session was my favorite by far. There was not a moment or exercise wasted.",
      name: "Sylvia Alvarez",
      role: "CFO, StevenDouglas",
      avatar: images.testimonialAvatars[1],
    },
    {
      quote:
        "Our members are business leaders and C-level executives... your presentation gave them a good starting point.",
      name: "Mazal Yehezkely",
      role: "Senior Wealth Director, BNY Mellon Wealth Management",
      avatar: images.testimonialAvatars[2],
    },
    {
      quote:
        "Howard brings a refreshing engagement style. His approach, cutting edge technologies and frameworks help get companies to their next level of growth.",
      name: "Richard Outram",
      role: "CFO, Cross Country Home Services",
      avatar: images.testimonialAvatars[3],
    },
    {
      quote:
        "Howard is very high energy and passionate about what he does... He kept me on the edge of my seat.",
      name: "Josh Hobbs",
      role: "Production Manager, Dalworth Restoration",
      avatar: images.testimonialAvatars[4],
    },
    {
      quote:
        "Howard gave a really great presentation... He gave me a ton of information that I can take back and use right away in my company.",
      name: "Russ Palmer",
      role: "CEO, Titan Restoration",
      avatar: images.testimonialAvatars[5],
    },
  ];

  const keynotes = getKeynoteTopics();

  return {
    images,
    headline:
      page.contentBlocks.find((b) => b.tag === "h1")?.text ??
      '"My passion is helping you find more growth and freedom in your business!"',
    meetParagraphs: meetBlocks.filter((b) => b.tag === "p").map((b) => b.text),
    highlightParagraphs: highlightsBlocks.filter((b) => b.tag === "p").map((b) => b.text),
    launchpadBullets: launchpadBlocks.filter((b) => b.tag === "li").map((b) => b.text),
    launchpadIntro: launchpadBlocks.find((b) => b.tag === "p")?.text ?? "",
    trilogyParagraphs: trilogyBlocks.filter((b) => b.tag === "p").map((b) => b.text),
    selfCheckCopy: selfCheckBlocks.find((b) => b.tag === "p")?.text ?? "",
    credentials: blocksAfterHeading(page.contentBlocks, "Credentials")
      .filter((b) => b.tag === "li")
      .map((b) => b.text),
    education: blocksAfterHeading(page.contentBlocks, "Education")
      .filter((b) => b.tag === "li")
      .map((b) => b.text),
    testimonials: testimonialData,
    keynotes,
  };
}