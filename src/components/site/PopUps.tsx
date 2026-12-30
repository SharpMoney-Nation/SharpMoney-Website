'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import JoinCoreEmbed, { warmJoinBox } from '@/components/JoinCoreEmbed';
import { CHECKOUT_PRICE, POPUP_ROWS, type PaidPlan, type Period } from '@/data/plans';
import { PLAYS } from '@/data/plays';
import { opensPopUp, sendSiteEvent } from '@/lib/siteEvents';
import { LOGIN_URL, PAID_BOX_ENABLED, paidOrder, paidSignupUrl, upgradeLoginUrl } from '@/lib/whop';
import { CardFrame, Logos, Medals, PlayCard, Zig } from './bits';

// ============================================================================
// The sign-up pop-ups: Join free, Get Pro, Get Alpha. On every page.
//
// Any link marked data-join, and any link to /#join or /plans?get=pro|alpha
// (guides, emails, videos), opens one here. The links also work without this
// file: they go to the app's own sign-up page.
//
// A plain fixed layer on purpose. No <dialog>.showModal() and no `inert`:
// Whop can add its own screens (sign-in code, captcha, bank check) to the page
// body, and those must stay clickable. Focus is only pulled back when it lands
// on the page behind ([data-behind], SitePage.tsx).
//
// A box is created the first time its pop-up opens and then kept, so closing
// does not lose a typed email.
// ============================================================================

type Which = 'free' | PaidPlan;
interface Ask {
  which: Which;
  period: Period;
}

/** What a link asks for, or null when it is not a sign-up link. */
export function askFrom(link: { join?: string | null; yr?: string | null; href: string }, origin: string): Ask | null {
  const { join } = link;
  if (join === 'free') return { which: 'free', period: 'monthly' };
  if (join === 'pro' || join === 'alpha') return { which: join, period: link.yr ? 'annual' : 'monthly' };
  let u: URL;
  try {
    u = new URL(link.href, origin);
  } catch {
    return null;
  }
  if (u.origin !== origin) return null;
  if (u.hash === '#join') return { which: 'free', period: 'monthly' };
  const get = u.searchParams.get('get');
  if (u.pathname === '/plans' && (get === 'pro' || get === 'alpha')) return { which: get, period: u.searchParams.get('yr') === '1' ? 'annual' : 'monthly' };
  return null;
}

/** Addresses that already opened a pop-up in this tab, so Back does not open it a second time. */
const openedFor = new Set<string>();

export default function PopUps() {
  const [ask, setAsk] = useState<Ask | null>(null);
  // Pop-ups opened so far on this page. They stay in the page, hidden, so nothing typed is lost.
  const [made, setMade] = useState<Which[]>([]);
  const back = useRef<HTMLElement | null>(null);
  const pushed = useRef(false);
  const seen = useRef(false);

  const open = useCallback((next: Ask, link?: HTMLElement) => {
    // Safari does not focus a clicked link, so remember the link itself.
    back.current = link ?? null;
    // The phone's Back button should close the pop-up, not leave the page. Same address, so nothing counts it as a page view.
    if (link && !pushed.current) {
      window.history.pushState(window.history.state, '', window.location.href);
      pushed.current = true;
    }
    // Tells the newsletter pop-up to stay away on this page (NewsletterPopup.tsx).
    document.documentElement.dataset.popped = window.location.pathname;
    if (next.which === 'free' && !seen.current) {
      seen.current = true;
      sendSiteEvent({ name: 'join_box_view', params: { page: window.location.pathname } });
    }
    setMade((m) => (m.includes(next.which) ? m : [...m, next.which]));
    setAsk(next);
  }, []);

  const close = useCallback(() => {
    setAsk(null);
    if (pushed.current) {
      pushed.current = false;
      window.history.back();
    }
  }, []);

  useEffect(() => {
    const warm = (script: boolean) => () => void warmJoinBox(script);
    const linkOf = (e: Event) => (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href]');
    const askOf = (a: HTMLAnchorElement | null | undefined) =>
      a ? askFrom({ join: a.dataset.join, yr: a.dataset.yr, href: a.getAttribute('href') ?? '' }, window.location.origin) : null;

    const click = (e: MouseEvent) => {
      if (e.defaultPrevented || !opensPopUp(e)) return;
      const link = linkOf(e);
      const next = askOf(link);
      if (!link || !next) return;
      e.preventDefault();
      open(next, link);
    };
    const near = (e: Event) => {
      if (askOf(linkOf(e))) warm(true)();
    };
    const fromAddress = () => {
      const href = window.location.href;
      const next = askFrom({ href }, window.location.origin);
      if (!next || openedFor.has(href)) return;
      openedFor.add(href);
      open(next);
    };
    const popped = () => {
      pushed.current = false;
      setAsk(null);
    };
    // Capture: our menu closes on click too, and a link inside a card may stop the event.
    document.addEventListener('click', click, true);
    document.addEventListener('pointerover', near, { passive: true });
    document.addEventListener('touchstart', near, { passive: true });
    document.addEventListener('focusin', near);
    addEventListener('popstate', popped);
    addEventListener('hashchange', fromAddress);
    fromAddress();

    // A head start, once the page itself is done: our small file everywhere, Whop's script only on the front page.
    let idle = 0;
    const later = () => {
      idle = window.setTimeout(warm(window.location.pathname === '/'), 2500);
    };
    if (document.readyState === 'complete') later();
    else addEventListener('load', later, { once: true });
    return () => {
      document.removeEventListener('click', click, true);
      document.removeEventListener('pointerover', near);
      document.removeEventListener('touchstart', near);
      document.removeEventListener('focusin', near);
      removeEventListener('popstate', popped);
      removeEventListener('hashchange', fromAddress);
      removeEventListener('load', later);
      clearTimeout(idle);
    };
  }, [open]);

  // While open: Escape closes, the page behind does not scroll, focus does not wander behind.
  const isOpen = !!ask;
  useEffect(() => {
    if (!isOpen) return;
    const root = document.documentElement;
    root.classList.add('noscroll');
    const key = (e: KeyboardEvent) => e.key === 'Escape' && close();
    const focus = (e: FocusEvent) => {
      if ((e.target as Element | null)?.closest?.('[data-behind]')) document.querySelector<HTMLElement>('.ws.open')?.focus({ preventScroll: true });
    };
    addEventListener('keydown', key);
    document.addEventListener('focusin', focus);
    return () => {
      root.classList.remove('noscroll');
      removeEventListener('keydown', key);
      document.removeEventListener('focusin', focus);
      back.current?.focus?.({ preventScroll: true });
    };
  }, [isOpen, close]);

  return made.map((which) => {
    const on = ask?.which === which;
    return which === 'free' ? (
      <FreePop key={which} on={on} close={close} />
    ) : (
      <PaidPop key={which} plan={which} on={on} period={ask?.period ?? 'monthly'} close={close} setPeriod={(period) => setAsk({ which, period })} />
    );
  });
}

function Shell({ tone, name, on, close, head, gets, act }: { tone: string; name: string; on: boolean; close: () => void; head: ReactNode; gets: ReactNode; act: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const openedAt = useRef(0);
  useEffect(() => {
    if (!on) return;
    openedAt.current = performance.now();
    box.current?.focus({ preventScroll: true });
  }, [on]);
  // The second half of a double click on the button lands out here. It must not close what the first half opened.
  const outside = () => performance.now() - openedAt.current > 600 && close();
  return (
    <div
      ref={box}
      className={`ws ${on ? 'open ' : ''}${tone}`}
      role="dialog"
      aria-modal="true"
      aria-label={name}
      tabIndex={-1}
      onClick={(e) => e.target === e.currentTarget && outside()}
    >
      <div className="wc">
        <div className="wi">
          <Zig />
          <button className="wx" type="button" aria-label="Close" onClick={close}>
            <svg width="14" height="14" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M2 2l10 10M12 2L2 12" />
            </svg>
          </button>
          <div className="wh">{head}</div>
          <div className="wg">{gets}</div>
          <div className="wf">{act}</div>
        </div>
      </div>
    </div>
  );
}

function FreePop({ on, close }: { on: boolean; close: () => void }) {
  return (
    <Shell
      tone="t1"
      name="Join free"
      on={on}
      close={close}
      head={
        <>
          <h2 className="jf">
            Join <span className="foil t1">free</span>
          </h2>
          <p>
            All you need is an email.
            <br />
            No credit card required.
          </p>
        </>
      }
      gets={
        <>
          <div>
            <h3>3 days of Pro, free</h3>
            <ul>
              <li>SharpMoney Rankings</li>
              <li>Player props</li>
              <li>DFS plays</li>
              <li>23 sportsbooks</li>
              <li>Line charts</li>
            </ul>
            <small>Then Core, our free plan.</small>
          </div>
          <div className="wd" aria-hidden="true">
            <PlayCard play={PLAYS.cavs} />
            <PlayCard play={PLAYS.suns} />
            <PlayCard play={PLAYS.mitch} />
          </div>
        </>
      }
      act={
        <>
          <JoinCoreEmbed />
          <p className="al">
            Already a member? <a href={LOGIN_URL}>Log in</a>
          </p>
        </>
      }
    />
  );
}

const Icon = ({ children }: { children: ReactNode }) => (
  <svg width="190" height="190" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);
const SignalCard = () => (
  <CardFrame
    tone="ts"
    title="Signal"
    name="Our own model"
    sub="NBA, WNBA, NFL, NHL, MLB"
    art={
      <Icon>
        <g fill="currentColor" stroke="none">
          <rect x="2" y="15.5" width="4" height="5.5" rx="1" />
          <rect x="7.33" y="11.5" width="4" height="9.5" rx="1" />
          <rect x="12.67" y="7.5" width="4" height="13.5" rx="1" />
          <rect x="18" y="3" width="4" height="18" rx="1" />
        </g>
      </Icon>
    }
  />
);
const PicksCard = () => (
  <CardFrame
    tone="tp"
    title="Picks"
    name="From our handicappers"
    sub="Sent when they play it"
    art={
      <Icon>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.2" fill="currentColor" />
      </Icon>
    }
  />
);

const PAID_LOOK = {
  pro: { name: 'Pro', tone: 'tp', foil: 'fp', btn: '' },
  alpha: { name: 'Alpha', tone: 't1', foil: 't1', btn: ' gold' },
};

function PaidPop({ plan, on, period, close, setPeriod }: { plan: PaidPlan; on: boolean; period: Period; close: () => void; setPeriod: (p: Period) => void }) {
  const look = PAID_LOOK[plan];
  // A hidden pop-up keeps the period it had, so its box is not rebuilt behind the scenes.
  const [kept, setKept] = useState(period);
  if (on && kept !== period) setKept(period);
  const time = on ? period : kept;
  const order = useMemo(() => paidOrder(plan, time), [plan, time]);
  const counted = useRef(false);
  useEffect(() => {
    if (!on || !PAID_BOX_ENABLED || counted.current) return;
    counted.current = true;
    sendSiteEvent({ name: 'paid_box_view', params: { plan, page: window.location.pathname } });
  }, [on, plan]);

  const price = CHECKOUT_PRICE[plan][time];
  const toApp = (
    <div className="go">
      <b>{time === 'annual' ? price : '3 days free'}</b>
      <p>{time === 'annual' ? 'a year' : `Then ${price} a month. The free days are for new members.`}</p>
      <a className={`btn${look.btn}`} href={paidSignupUrl(plan, time)}>
        Get {look.name}
      </a>
    </div>
  );

  return (
    <Shell
      tone={`${look.tone} paid`}
      name={`Get ${look.name}`}
      on={on}
      close={close}
      head={
        <>
          <h2 className="jf">
            Get <span className={`foil ${look.foil}`}>{look.name}</span>
          </h2>
          <div className="tog" role="group" aria-label="Billing">
            {(['monthly', 'annual'] as const).map((p) => (
              <button key={p} type="button" className={p === time ? 'on' : undefined} aria-pressed={p === time} onClick={() => setPeriod(p)}>
                {p === 'monthly' ? 'Monthly' : 'Yearly'}
              </button>
            ))}
          </div>
        </>
      }
      gets={
        <>
          <div>
            <h3>What you get</h3>
            <ul className="wr">
              {POPUP_ROWS[plan].map((r) => (
                <li key={r.text}>
                  <span>{r.text}</span>
                  {r.extra && <em className={r.inline ? undefined : 'w'}>{r.extra === 'medals' ? <Medals /> : <Logos ids={r.extra} size={26} />}</em>}
                </li>
              ))}
            </ul>
          </div>
          <div className="wd" aria-hidden="true">
            {plan === 'pro' ? (
              <>
                <PlayCard play={PLAYS.cavs} />
                <PlayCard play={PLAYS.suns} />
                <PlayCard play={PLAYS.mitch} />
              </>
            ) : (
              <>
                <SignalCard />
                <PlayCard play={PLAYS.cavs} />
                <PicksCard />
              </>
            )}
          </div>
        </>
      }
      act={
        <>
          {/* Keyed by configuration: a new plan or period starts clean, with its own return page and tags. */}
          {PAID_BOX_ENABLED ? <JoinCoreEmbed key={order.configId} order={order} fallback={toApp} escapeHref={paidSignupUrl(plan, time)} /> : toApp}
          <p className="al">
            Already a member? <a href={upgradeLoginUrl(plan, time)}>Log in to change your plan</a>
          </p>
        </>
      }
    />
  );
}
