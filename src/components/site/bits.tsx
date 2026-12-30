import type { ReactNode } from 'react';
import { BOOKS, type BookId } from '@/data/books';
import { BEAT_THE_CLOSE, PLAYS_BACKTESTED, TIER_NAME, type Play } from '@/data/plays';
import type { PaidPlan, Period } from '@/data/plans';
import { CORE_SIGNUP_FALLBACK, paidSignupUrl } from '@/lib/whop';

// Small shared pieces, used on every page. No browser code here.

/** The faint lines behind headers and pop-ups. */
export function Zig({ style }: { style?: React.CSSProperties }) {
  return (
    <svg className="zig" style={style} viewBox="0 0 500 300" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth={12} aria-hidden="true">
      <polyline points="10,180 130,120 250,160 370,80 490,78" stroke="#2a8fc4" />
      <polyline points="10,280 130,220 250,90 370,140 490,138" stroke="#6ee0e6" />
      <polyline points="10,212 130,262 250,190 370,222 490,40" stroke="#19d3ec" />
    </svg>
  );
}

export function BookLogo({ id, size }: { id: BookId; size?: number }) {
  const b = BOOKS[id];
  return <img className="logo" src={b.logo} alt={b.name} title={b.name} width={size ?? 26} height={size ?? 26} style={size ? { width: size, height: size } : undefined} loading="lazy" />;
}
export const Logos = ({ ids, size }: { ids: BookId[]; size?: number }) => ids.map((id) => <BookLogo key={id} id={id} size={size} />);

export const Medals = () => (
  <>
    <span className="pill t1">Gold</span>
    <span className="pill t2">Silver</span>
    <span className="pill t3">Bronze</span>
  </>
);

export function Face({ play, size, lazy }: { play: Play; size: number; lazy?: boolean }) {
  return <img className={play.player ? 'face pl' : 'face'} src={play.image} alt="" width={size} height={size} style={{ width: size, height: size }} loading={lazy ? 'lazy' : undefined} />;
}

export function CardFrame({ tone, title, art, name, sub, foot }: { tone: string; title: string; art: ReactNode; name: string; sub: string; foot?: ReactNode }) {
  return (
    <div className={`tc ${tone}`}>
      <div>
        <div className="ttl">
          <span className="foil">{title}</span>
          <img src="/img/brand/sm-logo.png" alt="" width={46} height={29} />
        </div>
        <div className="art">{art}</div>
        <h3>{name}</h3>
        <div className="v">{sub}</div>
        {foot}
      </div>
    </div>
  );
}

/** One ranked play as a Gold, Silver or Bronze card. */
export function PlayCard({ play }: { play: Play }) {
  return (
    <CardFrame
      tone={`t${play.tier}`}
      title={TIER_NAME[play.tier] + (play.tier === 1 ? ' Card' : '')}
      art={<Face play={play} size={play.player ? 200 : 190} />}
      name={play.pick}
      sub={play.game}
      foot={
        <div className="ft">
          <span className="price">
            <BookLogo id={play.book} size={34} />
            {BOOKS[play.book].name}
          </span>
          <span className="num">{play.odds}</span>
        </div>
      }
    />
  );
}

/** One ranked play as a row. */
export function PlayRow({ play, id }: { play: Play; id?: string }) {
  return (
    <div className={`ro t${play.tier}`} data-k={id}>
      <Face play={play} size={42} lazy />
      <div>
        <strong>{play.pick}</strong>
        <small>{play.game}</small>
      </div>
      <span className="pill">{TIER_NAME[play.tier]}</span>
      <BookLogo id={play.book} size={28} />
      <span className="num">{play.odds}</span>
    </div>
  );
}

/**
 * Sign-up links. The address is a page that works by itself (new tab, no
 * script, our script blocked). PopUps.tsx opens the pop-up on a plain click.
 */
export function JoinLink({ className = 'btn', children = 'Join free' }: { className?: string; children?: ReactNode }) {
  return (
    <a className={className} href={CORE_SIGNUP_FALLBACK} data-join="free">
      {children}
    </a>
  );
}
export function PlanLink({ plan, period = 'monthly', className = 'btn', children }: { plan: PaidPlan; period?: Period; className?: string; children: ReactNode }) {
  return (
    <a className={className} href={paidSignupUrl(plan, period)} data-join={plan} data-yr={period === 'annual' ? 1 : undefined}>
      {children}
    </a>
  );
}

/** Join free with what you get, under a page's headline. */
export const JoinBlock = () => (
  <div className="wbh">
    <JoinLink className="btn jo" />
    <div className="under wp">
      <span>3 days of Rankings</span>
      <span>No card</span>
      <span>Then $0</span>
    </div>
  </div>
);

/** The gold band that closes a page. */
export const EndBand = () => (
  <div className="end" id="end">
    <h2>
      See today’s <span className="foil t1">Gold</span>
    </h2>
    <JoinLink />
  </div>
);

export const Faq = ({ items }: { items: (readonly [string, string] | string[])[] }) =>
  items.map(([q, a]) => (
    <details key={q}>
      <summary>{q}</summary>
      <p>{a}</p>
    </details>
  ));

/** How often each rank beat the final price. This is not a win rate. */
export function RankBars() {
  return (
    <div className="bar" style={{ '--bh': '84px' } as React.CSSProperties}>
      {BEAT_THE_CLOSE.map(([tier, share], i) => (
        <div key={tier} className={`t${tier}`} style={{ '--w': `${share}%`, animationDelay: `${i * 0.12}s` } as React.CSSProperties}>
          {TIER_NAME[tier]}
          <span className="n">{share}%</span>
        </div>
      ))}
    </div>
  );
}
export const RankNote = () => <p className="tested">{PLAYS_BACKTESTED.toLocaleString('en-US')} plays backtested</p>;

export function Crumb({ path }: { path: [string, string?][] }) {
  return (
    <nav className="crumb" aria-label="Breadcrumb">
      {path.map(([label, href]) => (href ? <a key={label} href={href}>{label}</a> : <span key={label}>{label}</span>))}
    </nav>
  );
}

export function Top({ title, lead, crumb }: { title: ReactNode; lead?: string; crumb?: [string, string?][] }) {
  return (
    <div className="top">
      {crumb && <Crumb path={crumb} />}
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}

/** Facts for Google, as schema.org data. */
export const JsonLd = ({ data }: { data: object }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
);

/** Members' own words from Whop reviews (src/data/reviews.ts). `swipe` = one row on phones. */
export function Reviews({ items, swipe }: { items: [name: string, words: string, date: string][]; swipe?: boolean }) {
  return (
    <div {...(swipe ? { className: 'rv swipe', tabIndex: 0, role: 'region', 'aria-label': 'Member reviews' } : { className: 'rv' })}>
      {items.map(([name, words, date]) => (
        <div className="card" key={name}>
          <span className="st" role="img" aria-label="5 stars">
            ★★★★★
          </span>
          <p>“{words}”</p>
          <div className="who">
            <i>
              {name
                .split(' ')
                .map((x) => x[0])
                .join('')}
            </i>
            <span>
              <b>{name}</b>
              <small>{date}</small>
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
