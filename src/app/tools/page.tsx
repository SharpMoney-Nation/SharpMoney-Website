import type { Metadata } from "next";
import Calculator from "@/components/site/Calculator";
import { EndBand, Top } from "@/components/site/bits";
import { CoverDefs } from "@/components/site/Cover";
import SitePage from "@/components/site/SitePage";
import { ToolCard } from "@/components/site/ToolCard";
import { defaults, getTool, readForm, TOOLS, type ToolGroup } from "@/lib/calculators";

export const metadata: Metadata = {
  title: "Free Betting Calculators & Tools",
  description:
    "15 free sports betting calculators. EV calculator, no-vig calculator, odds converter, Kelly Criterion, hedge calculator, arbitrage calculator, parlay calculator, and more. No sign-up required.",
  keywords: [
    "EV calculator",
    "expected value calculator",
    "no vig calculator",
    "devig calculator",
    "odds converter",
    "kelly criterion calculator",
    "hedge calculator",
    "arbitrage calculator",
    "parlay calculator",
    "hold calculator",
    "bankroll simulator",
    "sports betting calculator",
    "betting tools",
    "free betting calculators",
    "+EV calculator",
    "plus EV calculator",
  ],
  openGraph: {
    title: "Free Betting Calculators & Tools | SharpMoney",
    description:
      "15 free sports betting calculators. EV, no-vig, odds converter, Kelly, hedge, arbitrage, parlay, and more.",
    url: "https://www.betsharpmoney.com/tools",
  },
  twitter: {
    title: "Free Betting Calculators & Tools | SharpMoney",
    description:
      "15 free sports betting calculators — EV, no-vig, odds converter, Kelly, hedge, arb, parlay & more. No sign-up required.",
  },
  alternates: {
    canonical: "https://www.betsharpmoney.com/tools",
  },
};

const GROUPS: [ToolGroup, string][] = [
  ["bet", "Is it a good bet?"],
  ["money", "How much should I bet?"],
  ["math", "Parlays and hedges"],
  ["dfs", "Boosts, DFS and prediction markets"],
  ["learn", "Learn the odds"],
];

export default function ToolsPage() {
  const ev = getTool("ev-calculator")!;
  return (
    <SitePage look="page" current="Tools">
      <CoverDefs />
      <div className="wrap">
        <div className="th">
          <Top
            title={
              <>
                Free betting <span className="c">calculators</span>
              </>
            }
            lead="No sign-up."
          />
          <Calculator
            slug={ev.slug}
            first={readForm(ev, defaults(ev)).result}
            heading={
              <h2>
                Is your bet <span className="foil t1">+EV?</span>
              </h2>
            }
          />
        </div>
        {GROUPS.map(([group, title]) => (
          <section className="sec" key={group}>
            <h2>{title}</h2>
            <div className="tg">
              {TOOLS.filter((t) => t.group === group).map((t) => (
                <ToolCard key={t.slug} tool={t} />
              ))}
            </div>
          </section>
        ))}
        <EndBand />
      </div>
    </SitePage>
  );
}
