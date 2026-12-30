import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { EndBand, PlayRow, Top } from '@/components/site/bits';
import SitePage from '@/components/site/SitePage';
import type { PlanId } from '@/data/plans';
import { PLAYS } from '@/data/plays';
import { pageMeta } from '@/lib/pageMeta';

export const metadata: Metadata = pageMeta(
  '/features',
  'Features: Rankings, +EV Bets, Odds Screen, DFS and Signal',
  'What you get with SharpMoney: Gold, Silver and Bronze rankings, +EV bets, an odds screen, a promo optimizer, DFS plays and Signal, and which plan has each one.',
);

const Shot = ({ id, name, phone }: { id: string; name: string; phone?: boolean }) => (
  <div className={phone ? 'shot ph' : 'shot'}>
    <picture>
      {phone && <source media="(max-width:860px)" srcSet={`/img/shots/${id}-m.webp`} />}
      <img src={`/img/shots/${id}.webp`} alt={`${name} in the SharpMoney app`} loading="lazy" />
    </picture>
  </div>
);

const TAG: Record<PlanId, string> = { core: 'Free on Core', pro: 'Pro, free for 3 days', alpha: 'Alpha' };

const FEATURES: { id: string; name: string; plan: PlanId; text: string; show: ReactNode }[] = [
  {
    id: 'rankings',
    name: 'Rankings',
    plan: 'pro',
    text: 'Gold, Silver, Bronze. One switch puts our best plays first.',
    show: (
      <div className="li">
        {(['cavs', 'lions', 'suns', 'wsu', 'ovi'] as const).map((p) => (
          <PlayRow key={p} play={PLAYS[p]} />
        ))}
      </div>
    ),
  },
  { id: 'ev', name: '+EV bets', plan: 'core', text: 'Bets that pay more than they should, with the book, the price and how much to bet.', show: <Shot id="ev" name="+EV bets" /> },
  { id: 'odds', name: 'Odds Screen', plan: 'core', text: 'Prices from your books on one screen. The best one stands out.', show: <Shot id="odds" name="Odds Screen" /> },
  {
    id: 'promo',
    name: 'Promo Optimizer',
    plan: 'core',
    text: 'Got a profit boost? We build the best +EV parlays to use it on.',
    show: <Shot id="promo" name="Promo Optimizer" />,
  },
  {
    id: 'dfs',
    name: 'DFS and player props',
    plan: 'pro',
    text: 'PrizePicks, Underdog, Sleeper, Dabble, Pick 6 and Betr, checked against the sportsbooks.',
    show: <Shot id="dfs" name="DFS and player props" phone />,
  },
  { id: 'signal', name: 'Signal', plan: 'alpha', text: 'Plays from our own model.', show: <Shot id="signal" name="Signal" /> },
];

const ALSO = [
  ['My Bets', 'Save a bet in one tap. We grade it and keep your record.', 'Free on Core'],
  ['Alerts', 'Gold plays and more, sent to Telegram or Discord.', 'Pro'],
  ['Picks', 'Plays from our handicappers.', 'Alpha'],
];

export default function FeaturesPage() {
  return (
    <SitePage look="page au" current="Features">
      <div className="wrap">
        <Top
          title={
            <>
              What you <span className="foil t1">get</span>
            </>
          }
        />
        <div className="chips">
          {FEATURES.map((f) => (
            <a key={f.id} href={`#${f.id}`}>
              {f.name}
            </a>
          ))}
        </div>
        {FEATURES.map((f) => (
          <section className="ft" id={f.id} key={f.id}>
            <div>
              <span className={`tag ${f.plan}`}>{TAG[f.plan]}</span>
              <h2>{f.name}</h2>
              <p>{f.text}</p>
            </div>
            {f.show}
          </section>
        ))}
        <section className="sec">
          <h2>Also inside</h2>
          <div className="n3">
            {ALSO.map(([name, text, plan]) => (
              <div className="card" key={name}>
                <h3>{name}</h3>
                <p>{text}</p>
                <p className="lab">{plan}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 22 }}>
            <Link href="/plans">Compare the plans →</Link>
          </p>
        </section>
        <EndBand />
      </div>
    </SitePage>
  );
}
