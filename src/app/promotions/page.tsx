import type { Metadata } from "next";
import { EndBand, Top } from "@/components/site/bits";
import SitePage from "@/components/site/SitePage";

export const metadata: Metadata = {
  title: "Promotions & Partner Deals",
  description:
    "Exclusive sports betting promotions and partner deals for SharpMoney members. Deposit bonuses, cash back offers, and special discounts on betting tools and platforms.",
  keywords: [
    "sports betting promotions",
    "betting bonuses",
    "sportsbook deposit bonus",
    "betting deals",
    "NoVig promo",
    "EdgeBoost promo",
    "ProphetX promo",
    "Pikkit Pro discount",
    "sports betting offers",
  ],
  openGraph: {
    title: "Promotions & Partner Deals | SharpMoney",
    description:
      "Exclusive sports betting promotions and partner deals. Deposit bonuses, cash back, and special discounts.",
    url: "https://www.betsharpmoney.com/promotions",
  },
  twitter: {
    title: "Promotions & Partner Deals | SharpMoney",
    description:
      "Exclusive sports betting promos and partner deals. Deposit bonuses, cash back & more.",
  },
  alternates: {
    canonical: "https://www.betsharpmoney.com/promotions",
  },
};

const OFFERS = [
  {
    logo: "novig",
    name: "Novig",
    offer: "10% deposit bonus, up to $100",
    about: "An exchange. You bet against other people, not the house.",
    how: "Code SharpMoney",
    href: "https://novig.onelink.me/JHQQ/cw47x45a",
  },
  {
    logo: "prophetx",
    name: "ProphetX",
    offer: "Up to $200 in Prophet Cash",
    about: "An exchange. 1.5% back on your bets for the first 30 days.",
    how: "Our link",
    href: "https://prophetx.onelink.me/E5Yi/DIME",
  },
  {
    logo: "pikkit",
    name: "Pikkit Pro",
    offer: "10% off",
    about: "Track every bet from every book in one app.",
    how: "Code SHARPMONEY",
    href: "https://app.pikkit.com/subscribe?ref=SHARPMONEY",
  },
  {
    logo: "edgeboost",
    name: "Edge Boost",
    offer: "$100 deposit match",
    about: "A debit card for bettors. Keep betting money apart from bills.",
    how: "Our link",
    href: "https://www.edgeboost.bet/guide/?oid=313&affid=246",
  },
];

export default function PromotionsPage() {
  return (
    <SitePage look="page">
      <div className="wrap">
        <Top
          title={
            <>
              Partner <span className="c">offers</span>
            </>
          }
          lead="We may get paid if you sign up through these links."
        />
        {OFFERS.map((o) => (
          <article className="card pt" key={o.name}>
            <div className="lg">
              <img src={`/img/partners/${o.logo}.webp`} alt={o.name} />
            </div>
            <div>
              <h3>{o.name}</h3>
              <div className="of">{o.offer}</div>
              <p>{o.about}</p>
              <p className="lab" style={{ marginTop: 10 }}>
                {o.how}
              </p>
            </div>
            {/* rel tells Google these are paid links */}
            <a className="btn" href={o.href} target="_blank" rel="sponsored nofollow noopener">
              Get the offer
            </a>
          </article>
        ))}
        <p className="fine">Offers change. Read the full terms on the partner’s site. 21+.</p>
        <EndBand />
      </div>
    </SitePage>
  );
}
