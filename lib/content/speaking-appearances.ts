import { findAsset } from "@/lib/content/assets";
import { getPageBySlug } from "@/lib/content/load-page";

export type PastSpeakingAppearance = {
  logo: string;
  label: string;
  logoAlt: string;
};

export function getPastSpeakingAppearances(): {
  background?: string;
  items: PastSpeakingAppearance[];
} {
  const page = getPageBySlug("index");
  if (!page) return { items: [] };

  const background = findAsset(page, "past-speacker-bg");
  const stevenDouglas = findAsset(page, "StevenDouglas_40years");
  const twelveMavens = findAsset(page, "12-Mavens");

  const items: PastSpeakingAppearance[] = [];

  if (stevenDouglas) {
    items.push({
      logo: stevenDouglas,
      label: "Podcast - Trust is Everything",
      logoAlt: "StevenDouglas — Celebrating 40 Years",
    });
  }
  if (twelveMavens) {
    items.push({
      logo: twelveMavens,
      label: "CEO Roundtable",
      logoAlt: "Twelve Mavens",
    });
  }
  if (stevenDouglas) {
    items.push({
      logo: stevenDouglas,
      label: "Podcast - Let People Grow",
      logoAlt: "StevenDouglas — Celebrating 40 Years",
    });
  }

  return { background, items };
}