import type { Metadata } from "next";
import { EndBand, RankBars, RankNote, Top } from "@/components/site/bits";
import { MemberBoard } from "@/components/site/Members";
import SitePage from "@/components/site/SitePage";
import { MEMBERS } from "@/data/members";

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

// Members' own words from Whop reviews. "…" marks where a longer review was cut.
const REVIEWS = [
  ["Steve DiMartino", "The community within the SharpMoney discord are building something special and I am greatly thankful to be a part of this community…", "Aug 2025"],
  ["Kyle DeLong", "…From day one, the community alone makes it worth joining — knowledgeable, welcoming, and genuinely supportive. Everyone wants to see each other win, and that kind of environment is rare.", "Feb 2026"],
  ["Peyton Rhodes", "Best service in the industry hands down. The owners and community have completely changed the way I see +EV betting.", "Jan 2026"],
  ["Hayden Newton", "Great owners that are very interactive with the community! Great tools and education to get yourself on great bets and beat the sports betting market!", "Feb 2026"],
  ["John Furcick", "…The discord also provides a fun community full of successful members willing to help share all of their experiences to help you grow as a bettor…", "Aug 2025"],
  ["Joshua Hughes", "…I’ve learned so much during this time & it has completely changed how I bet. I will definitely be a member for life!", "Feb 2026"],
];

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
          <div className="rv">
            {REVIEWS.map(([name, words, date]) => (
              <div className="card" key={name}>
                <span className="st" role="img" aria-label="5 stars">
                  ★★★★★
                </span>
                <p>“{words}”</p>
                <div className="who">
                  <i>
                    {name
                      .split(" ")
                      .map((x) => x[0])
                      .join("")}
                  </i>
                  <span>
                    <b>{name}</b>
                    <small>{date}</small>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
        <EndBand />
      </div>
    </SitePage>
  );
}
