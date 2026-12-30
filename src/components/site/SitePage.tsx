import Link from 'next/link';
import type { ReactNode } from 'react';
import { FOOTER } from './links';
import HashLand from './HashLand';
import PopUps from './PopUps';
import SiteHeader from './SiteHeader';

/**
 * The frame every page shares: menu, page, footer, sign-up pop-ups.
 * /join/complete does not use it on purpose: that page only finishes a join.
 * `look` picks the page styles (src/styles/home.css, plans.css, pages.css).
 */
export default function SitePage({ look, current, children }: { look: 'home' | 'plans' | 'page' | 'page au'; current?: string; children: ReactNode }) {
  return (
    <>
      <div data-behind>
        <SiteHeader current={current} />
        <main className={look}>{children}</main>
        <footer>
          <div className="wrap">
            <img src="/img/brand/sm-logo.png" alt="SharpMoney" width={80} height={51} loading="lazy" />
            <div className="fg">
              {FOOTER.map(([title, links]) => (
                <div key={title}>
                  <b>{title}</b>
                  {links.map(([name, href]) => (href.startsWith('/') ? <Link key={name} href={href} prefetch={false}>{name}</Link> : <a key={name} href={href}>{name}</a>))}
                </div>
              ))}
            </div>
            <p>SharpMoney is not a sportsbook. We don’t take bets. We may get paid when you use a partner link.</p>
            <p>21+. Betting has risk. A better price is not a sure win. Gambling problem? Call 1-800-GAMBLER. © 2026 SharpMoney</p>
          </div>
        </footer>
      </div>
      <HashLand />
      <PopUps />
    </>
  );
}
