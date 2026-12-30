import type { Metadata } from "next";
import { EndBand, RankBars, RankNote, Reviews, Top } from "@/components/site/bits";
import { MemberBoard } from "@/components/site/Members";
import SitePage from "@/components/site/SitePage";
import { MEMBERS } from "@/data/members";
import { REVIEWS } from "@/data/reviews";

export const metadata: Metadata = {
  title: "Member Results & Reviews",
  description:
    "Results from SharpMoney members, tracked on Pikkit: profit, ROI and each member's own chart. Plus what members say.",
  keywords: [
    "sports betting results",
    "+EV betting results",
    "sharp betting profits",
    "sports betting ROI",
    "SharpMoney reviews",
    "betting tool reviews",
    "profitable sports betting",
  ],
  openGraph: {
    title: "Member Results & Reviews | SharpMoney",
    description:
      "Results from SharpMoney members, tracked on Pikkit: profit, ROI and each member's own chart.",
    url: "https://www.betsharpmoney.com/results",
  },
  twitter: {
    title: "Member Results & Reviews | SharpMoney",
    description:
      "Results from SharpMoney members, tracked on Pikkit: profit, ROI and each member's own chart.",
  },
  alternates: {
    canonical: "https://www.betsharpmoney.com/results",
  },
};

export default function ResultsPage() {
  return (
    <SitePage look="page" current="Results">
      <div className="wrap">
        <Top
          title={
            <>
              Member <span className="foil t1">results</span>
            </>
          }
          lead="Real members, tracked on Pikkit. Tap one to see their Pikkit chart."
        />
        <MemberBoard members={MEMBERS} />
        <p className="fine">These are some of our best results, not what most members make. You can lose money.</p>
        <section className="sec">
          <h2>
            How often our rankings <span className="c">beat the final price</span>
          </h2>
          <RankBars />
          <RankNote />
        </section>
        <section className="sec">
          <h2>What members say</h2>
          <Reviews items={REVIEWS} />
        </section>
        <EndBand />
      </div>
    </SitePage>
  );
}
