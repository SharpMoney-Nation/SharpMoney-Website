import type { Metadata } from 'next';
import Link from 'next/link';
import { BookLogo, EndBand, Faq, JoinBlock } from '@/components/site/bits';
import SitePage from '@/components/site/SitePage';
import { FREE_BETS, FREE_BETS_DATE, type FreeBet } from '@/data/freeBets';
import { pageMeta } from '@/lib/pageMeta';

export const metadata: Metadata = pageMeta(
  '/free-ev-bets',
  'Free +EV Bets',
  'See +EV bets for free: spreads, totals and moneylines from 17 sportsbooks, with the fair price and bet size. No card.',
);

const Team = ({ t }: { t: FreeBet['home'] }) => <span className="chip">{t.logo ? <img src={t.logo} alt={t.name} loading="lazy" /> : t.abbr.slice(0, 3)}</span>;

const QUESTIONS = [
  ['Is it really free?', 'Yes. Core is $0 with no card. You also get 3 days of Pro when you first open the app. After that you stay on Core unless you pick a plan.'],
  ['What does +EV mean?', 'The price is better than it should be. You can still lose the bet.'],
  ['Can I find +EV bets by hand?', 'Yes. Our free guide shows you how, step by step.'],
];

export default function FreeEvBetsPage() {
  return (
    <SitePage look="page" current="Features">
      <div className="wrap">
        <div className="big" style={{ padding: '52px 0 60px' }}>
          <div>
            <h1 style={{ fontSize: 'clamp(40px,5.6vw,72px)' }}>
              Free <span className="c">+EV bets</span>
            </h1>
            <p className="lead" style={{ fontSize: 19, color: 'var(--ink2)', margin: '18px 0 26px' }}>
              A +EV bet pays more than it should. We look for them all day. Core is free for good.
            </p>
            <JoinBlock />
          </div>
          <div className="fr">
            {FREE_BETS.map((b) => (
              <div key={b.title + b.home.name}>
                <span className="pair">
                  <Team t={b.away} />
                  <Team t={b.home} />
                </span>
                <div>
                  <strong>{b.title}</strong>
                  <small>
                    {b.league} · {b.market}
                  </small>
                </div>
                <span className="num" style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <BookLogo id={b.book} size={28} />
                  {b.odds}
                </span>
                <span className="num ev">+{b.ev.toFixed(1)}%</span>
              </div>
            ))}
            {/* These are real but not live, so the page says when they were found. */}
            <p className="fine">Found {FREE_BETS_DATE}</p>
          </div>
        </div>
        <section className="two">
          <div>
            <h2>
              Free on <span className="c">Core</span>
            </h2>
            <div>
              <ul className="ck">
                <li>Spreads, totals and moneylines</li>
                <li>Odds from 17 sportsbooks</li>
                <li>Fair price and bet size on every play</li>
                <li>Promo Optimizer and My Bets</li>
              </ul>
            </div>
          </div>
          <div>
            <h2>
              Needs <span className="c">Pro</span>
            </h2>
            <div>
              <ul className="ck" style={{ '--k': 'var(--cyan)' } as React.CSSProperties}>
                <li>Gold, Silver and Bronze rankings</li>
                <li>Pinnacle, Circa and 4 more books</li>
                <li>Player props</li>
                <li>Halves and quarters</li>
                <li>DFS, Novig, ProphetX, Kalshi, Polymarket, SX Bet</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="sec">
          <h2>Questions</h2>
          <Faq items={QUESTIONS} />
          <p style={{ marginTop: 20 }}>
            <Link href="/guides/find-positive-ev-bets-for-free">How to find +EV bets for free →</Link>
          </p>
        </section>
        <EndBand />
      </div>
    </SitePage>
  );
}
