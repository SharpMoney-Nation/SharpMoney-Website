import type { Metadata } from 'next';
import Link from 'next/link';
import { EndBand, Top } from '@/components/site/bits';
import { DISCORD, X_URL, YOUTUBE } from '@/components/site/links';
import SitePage from '@/components/site/SitePage';
import { pageMeta } from '@/lib/pageMeta';

export const metadata: Metadata = pageMeta('/about', 'About', 'Who is behind SharpMoney, how it started, and how we find bets that pay more than they should.');

export default function AboutPage() {
  return (
    <SitePage look="page">
      <div className="wrap">
        <Top
          title={
            <>
              Sports betting <span className="foil t1">made simple</span>
            </>
          }
        />
        <div className="tx">
          <h2 style={{ marginTop: 0 }}>Robbie Peterson</h2>
          <p>
            I grew up watching my dad read NFL spreads out of the Sunday newspaper. For years I bet the way most people do: hunches, and fading the public.
            None of it worked.
          </p>
          <p>
            Then betting became legal in Massachusetts, and I found +EV betting on YouTube. I started with $2,000, betting at 5 AM before work, at lunch and at
            night, with a paper ledger.
          </p>
          <p>The tools out there were missing features or cost too much. So I got winning bettors together in a Discord and started building. That became SharpMoney.</p>
        </div>
        <section className="sec">
          <h2>How it works</h2>
          <div className="n3">
            <div className="card">
              <h3>Prices</h3>
              <p>We watch odds from 23 sportsbooks, plus 5 exchanges and prediction markets.</p>
            </div>
            <div className="card">
              <h3>Fair price</h3>
              <p>We work out what each bet should pay. Then we look for a book that pays more.</p>
            </div>
            <div className="card">
              <h3>Results</h3>
              <p>We grade plays after the game. When there is a final price, we check against it.</p>
            </div>
          </div>
        </section>
        <section className="sec">
          <h2>Find us</h2>
          <div className="chips">
            <a href={X_URL}>X</a>
            <a href={YOUTUBE}>YouTube</a>
            <a href={DISCORD}>Discord</a>
            <Link href="/help">Contact</Link>
          </div>
        </section>
        <EndBand />
      </div>
    </SitePage>
  );
}
