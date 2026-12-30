import type { Metadata } from 'next';
import { EndBand, Faq, Zig } from '@/components/site/bits';
import { PlansFull } from '@/components/site/PlanCards';
import SitePage from '@/components/site/SitePage';
import { pageMeta } from '@/lib/pageMeta';

export const metadata: Metadata = pageMeta(
  '/plans',
  'Plans and Pricing',
  'Core is free forever, no card. Pro adds SharpMoney Rankings, player props, DFS and 23 sportsbooks. Alpha adds Signal and Picks. Compare every feature side by side.',
);

const QUESTIONS = [
  [
    'Do I need a card for the 3 days of Pro?',
    'No. Start on Core and you get 3 days of Pro with no card. After that you stay on Core, $0, unless you pick a plan. Alerts start with a paid plan.',
  ],
  [
    'What will my card be charged?',
    'The first time you buy a monthly plan, you pay $0 for 3 days. Then Pro is $83.99 a month and Alpha is $209.99. That includes a 5% fee from Whop, the company that takes our payments. Yearly Pro is $922.95 with the fee, and yearly Alpha is $2,199. Some states add sales tax.',
  ],
  ['When does a paid plan renew?', 'Every month or every year, until you cancel.'],
  ['Can I cancel?', 'Yes, any time. You keep your plan until the end of the time you paid for.'],
];

export default function PlansPage() {
  return (
    <SitePage look="plans" current="Plans">
      <div className="wrap">
        <Zig style={{ top: -120, right: -140, width: 860, zIndex: 0 }} />
        <h1>
          Free to start. <span className="c">Yours to grow.</span>
        </h1>
        <PlansFull />
        <h2 style={{ margin: '90px 0 22px' }}>Questions</h2>
        <Faq items={QUESTIONS} />
        <EndBand />
      </div>
    </SitePage>
  );
}
