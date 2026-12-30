import type { Metadata } from 'next';
import { Faq, Top } from '@/components/site/bits';
import { DISCORD, SUPPORT_EMAIL } from '@/components/site/links';
import SitePage from '@/components/site/SitePage';
import { pageMeta } from '@/lib/pageMeta';

export const metadata: Metadata = pageMeta('/help', 'Help', 'Get help with SharpMoney: log-in, billing, how to cancel, and how to reach us.');

const QUESTIONS = [
  ['I can’t log in', 'Use the same email you joined with. If you have more than one Whop account, log out and pick the right one.'],
  ['How do I cancel?', 'Any time. In the app, open Settings and tap Manage Subscription. You keep your plan until the end of the time you paid for.'],
  ['Do you place bets for me?', 'No. We open your sportsbook. You place the bet.'],
  ['When does a paid plan renew?', 'Every month or every year, until you cancel.'],
  ['How do I set a limit?', 'Sportsbooks let you set a deposit limit or take a break. Look for Responsible Gaming in its app.'],
];

export default function HelpPage() {
  return (
    <SitePage look="page">
      <div className="wrap">
        <Top
          title={
            <>
              Get <span className="c">help</span>
            </>
          }
        />
        <div className="n3">
          <div className="card">
            <h3>Email us</h3>
            <p>
              <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
            </p>
          </div>
          <div className="card">
            <h3>Ask in Discord</h3>
            <p>
              <a href={DISCORD}>Join the Discord</a>
            </p>
          </div>
          <div className="card">
            <h3>Betting problem?</h3>
            <p>Call 1-800-GAMBLER. It is free, private and open all day.</p>
          </div>
        </div>
        <section className="sec">
          <h2>Questions</h2>
          <Faq items={QUESTIONS} />
        </section>
      </div>
    </SitePage>
  );
}
