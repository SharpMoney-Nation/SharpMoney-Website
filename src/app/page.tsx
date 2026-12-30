import Link from 'next/link';
import { EndBand, Faq, JoinBlock, JsonLd, PlayCard, RankBars, RankNote, Reviews, Zig } from '@/components/site/bits';
import Deck from '@/components/site/Deck';
import { DISCORD, X_URL, YOUTUBE } from '@/components/site/links';
import { MemberTop } from '@/components/site/Members';
import { PlansShort } from '@/components/site/PlanCards';
import RankSwitch from '@/components/site/RankSwitch';
import SitePage from '@/components/site/SitePage';
import StickyJoin from '@/components/site/StickyJoin';
import { MEMBERS } from '@/data/members';
import { PLAYS } from '@/data/plays';
import { HOME_REVIEWS } from '@/data/reviews';

// Title and description come from layout.tsx.

const QUESTIONS = [
  [
    'Is it really free?',
    'Yes. Core is $0 and needs no card. You also get 3 days of Pro when you first open the app. After that you stay on Core unless you pick a plan.',
  ],
  [
    'What makes a bet good?',
    'It pays more than it should. If a fair price is +321 and a book gives you +340, you get paid extra when it wins. Bettors call this +EV. You can still lose the bet.',
  ],
  ['Will a Gold play always win?', 'No. Gold is our strongest rating, not a promise for one bet. Any bet can lose.'],
  ['Do you place bets for me?', 'No. You tap Bet and we open your sportsbook. You place the bet there.'],
  ['Can I cancel?', 'Yes, any time. You keep your plan until the end of the time you paid for.'],
];

export default function Home() {
  return (
    <SitePage look="home">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'SharpMoney',
          url: 'https://www.betsharpmoney.com',
          logo: 'https://www.betsharpmoney.com/logo.jpg',
          sameAs: [X_URL, YOUTUBE, DISCORD],
        }}
      />
      <div className="hero hb" id="top">
        <Zig />
        <div className="wrap">
          <div>
            <h1>
              Sports betting
              <br />
              <span className="foil t1">made simple</span>
            </h1>
            <p className="lead">Our built-in logic ranks the plays. You skip the research.</p>
            <JoinBlock />
          </div>
          <Deck>
            <PlayCard play={PLAYS.cavs} />
            <PlayCard play={PLAYS.suns} />
            <PlayCard play={PLAYS.mitch} />
          </Deck>
        </div>
      </div>

      <section className="wrap" id="switch">
        <div className="duo">
          <h2>
            One switch.
            <br />
            <span className="foil t1">Best plays first.</span>
          </h2>
          <RankSwitch />
        </div>
      </section>

      <section className="wrap" id="proof">
        <div className="sh">
          <h2>
            How often they <span className="c">beat the final price</span>
          </h2>
        </div>
        <RankBars />
        <RankNote />
      </section>

      <section className="wrap" id="results">
        <div className="sh">
          <h2>
            Member results, <span className="c">tracked on Pikkit</span>
          </h2>
        </div>
        <MemberTop members={MEMBERS.slice(0, 4)} />
        <p className="fine">These are some of our best results, not what most members make. You can lose money.</p>
        <p style={{ marginTop: 20 }}>
          <Link href="/results">See all {MEMBERS.length} results →</Link>
        </p>
      </section>

      <section className="wrap" id="reviews">
        <div className="sh">
          <h2>
            What <span className="c">members say</span>
          </h2>
        </div>
        <Reviews items={HOME_REVIEWS} swipe />
      </section>

      <section className="wrap" id="pricing">
        <div className="sh">
          <h2>
            Keep the <span className="foil t1">Gold</span>
          </h2>
        </div>
        <PlansShort />
        <p style={{ marginTop: 20 }}>
          <Link href="/plans">See every feature side by side →</Link>
        </p>
      </section>

      <section className="wrap" id="faq">
        <div className="sh">
          <h2>Questions</h2>
        </div>
        <Faq items={QUESTIONS} />
      </section>

      <div className="wrap">
        <EndBand />
      </div>
      <StickyJoin />
    </SitePage>
  );
}
