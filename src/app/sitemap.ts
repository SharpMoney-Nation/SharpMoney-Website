import type { MetadataRoute } from "next";
import { ARTICLES } from "@/app/guides/articles";
import { TOOLS } from "@/lib/calculators";

// Guides come from ARTICLES and calculators from TOOLS, so a new one is listed
// automatically (src/app/sitemap.test.ts checks). Only guides carry a date:
// it is the day the guide really changed. A made-up date teaches Google to
// ignore all of them.
export const TOOL_SLUGS = TOOLS.map((t) => t.slug);

const PAGES = ["", "/plans", "/features", "/free-ev-bets", "/tools", "/results", "/guides", "/promotions", "/about", "/help", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.betsharpmoney.com";
  return [
    ...PAGES.map((path) => ({ url: baseUrl + path })),
    ...ARTICLES.map((a) => ({ url: `${baseUrl}/guides/${a.slug}`, lastModified: a.updatedAt })),
    ...TOOL_SLUGS.map((slug) => ({ url: `${baseUrl}/tools/${slug}` })),
  ];
}
