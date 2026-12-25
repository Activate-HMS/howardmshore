import { getPageBySlug, blocksAfterHeading } from "@/lib/content/load-page";
import { getHomeImageMap } from "@/lib/content/assets";
import { getKeynoteTopics } from "@/lib/content/speaking-topics";

/** No longer on the live homepage, which now features Don't Be a Hero; kept for the books carousel. */
const LAUNCHPAD_COPY = {
  intro:
    "The Leader Launchpad helps you develop a strategy that breaks down the barriers which slow your business growth. Howard provides the roadmap to navigate the five critical areas affecting the operations of each and every corporate organization to set you and your company up for short-term and long-term success.",
  bullets: [
    "Identify leadership mindsets essential to going from ‘good to great’",
    "Master employee engagement",
    "Drive more cash flow and higher profitability",
    "Align your team’s priorities for superior impact",
    "Ensure ‘right people, right seats, doing the right things’",
    "Build a culture of accountability and sustainable success",
  ],
};

export function getHomeSections() {
  const page = getPageBySlug("index");
  if (!page) throw new Error("Run npm run content:sync — index page missing");

  const images = getHomeImageMap(page);
  const meetBlocks = blocksAfterHeading(page.contentBlocks, "Meet Howard");
  const highlightsBlocks = blocksAfterHeading(page.contentBlocks, "Professional Highlights");
  const heroBookBlocks = blocksAfterHeading(page.contentBlocks, "Don't Be A Hero");
  const heroBookParagraphs = heroBookBlocks.filter((b) => b.tag === "p").map((b) => b.text);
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
        "I’ve been to numerous management workshops over the span of my 25+ year career and I can honestly say Howard Shore’s group training session was my favorite by far. There was not a moment or exercise wasted. The information provided was relevant and concise. It’s not easy to take an entire day away from a busy desk; however, it is worth it when you come back to the office with great ideas that help refresh approaches to stale processes as well as shake the dust off of old but effective practices we stopped using for whatever reason. In addition, there is a perspective shift on how you view issues in your organization when Howard shares his personal business learning experiences as well as how he’s helped clients resolve numerous business struggles. It reminds us that most of our problems are not unique and that there is at least one really good approach to resolving an issue.",
      name: "Sylvia Alvarez",
      role: "CFO, StevenDouglas",
      avatar: images.testimonialAvatars[1],
    },
    {
      quote:
        "On behalf of our IAC BIG members, I would like to thank you for your wonderful thorough presentation. Our members are business leaders and C-level executives in different firms. They all expressed their interest in how to improve processes and your presentation gave them a good starting point. We are certain that your book will help us all to further explore ways to make things easier for clients and employees.",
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
        "Howard is very high energy and passionate about what he does. One of the things I like about Howard’s message is that it was simple and hit you right in the gut with a lot of energy. He kept me on the edge of my seat.",
      name: "Josh Hobbs",
      role: "Production Manager, Dalworth Restoration",
      avatar: images.testimonialAvatars[4],
    },
    {
      quote:
        "Howard gave a really great presentation. Simple and down to earth. He gave me a ton of information that I can take back and use right away in my company and impact my bottom line.",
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
    launchpad: LAUNCHPAD_COPY,
    // Scraped order: subtitle, intro, "Packed with…", bullets, closing line
    dontBeAHero: {
      subtitle: heroBookParagraphs[0] ?? "",
      intro: heroBookParagraphs[1] ?? "",
      bullets: heroBookBlocks.filter((b) => b.tag === "li").map((b) => b.text),
    },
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