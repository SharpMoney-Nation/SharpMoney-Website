import type { Metadata } from "next";
import { EndBand, Top } from "@/components/site/bits";
import { CoverDefs } from "@/components/site/Cover";
import { GuideCard } from "@/components/site/GuideCard";
import GuideList from "@/components/site/GuideList";
import SitePage from "@/components/site/SitePage";
import { renderArticle } from "@/lib/articleHtml";
import { ARTICLES, getArticleBySlug } from "./articles";

export const metadata: Metadata = {
  title: "Free Sports Betting Guides — Learn +EV Betting",
  description:
    "Free guides and articles on +EV sports betting, expected value, odds, vig, line movement, bankroll management, and profitable betting strategies. Written by Robbie Peterson of SharpMoney.",
  keywords: [
    "sports betting guide",
    "+EV betting guide",
    "how to bet on sports",
    "expected value sports betting",
    "sports betting for beginners",
    "learn sports betting",
    "profitable sports betting",
    "sports betting strategy",
    "sharp betting guide",
    "sports betting education",
  ],
  openGraph: {
    title: "Free Sports Betting Guides — Learn +EV Betting | SharpMoney",
    description:
      "Free guides on +EV sports betting, expected value, odds, and profitable strategies.",
    url: "https://www.betsharpmoney.com/guides",
  },
  twitter: {
    title: "Free Sports Betting Guides | SharpMoney",
    description:
      "Free guides on +EV sports betting, expected value, odds, and profitable strategies.",
  },
  alternates: {
    canonical: "https://www.betsharpmoney.com/guides",
  },
};

const START = ["what-is-ev-betting", "what-is-sharp-money", "find-positive-ev-bets-for-free", "is-ev-betting-worth-it"];

export default function GuidesPage() {
  const start = START.map((slug) => getArticleBySlug(slug)).filter((g) => !!g);
  // Newest first. Every guide is in the page's HTML, so Google sees each link.
  const items = [...ARTICLES]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt) || b.publishedAt.localeCompare(a.publishedAt))
    .map((g) => ({
      slug: g.slug,
      category: g.category,
      video: !!g.video,
      start: START.includes(g.slug),
      text: [g.title, g.description, g.categoryLabel, g.shortAnswer ?? "", ...renderArticle(g.content).toc.map((t) => t.title), ...g.relatedTools.map((t) => t.name)]
        .join(" ")
        .toLowerCase(),
      card: <GuideCard key={g.slug} guide={g} thumb />,
    }));
  return (
    <SitePage look="page" current="Guides">
      <CoverDefs />
      <div className="wrap">
        <Top
          title={
            <>
              Learn to <span className="c">bet smarter</span>
            </>
          }
        />
        <section>
          <h2>
            New here? <span className="foil t1">Read these first</span>
          </h2>
          <div className="path swipe">
            {start.map((g) => (
              <GuideCard key={g.slug} guide={g} />
            ))}
          </div>
        </section>
        <section className="sec">
          <h2>More guides</h2>
          <GuideList items={items} />
        </section>
        <EndBand />
      </div>
    </SitePage>
  );
}
