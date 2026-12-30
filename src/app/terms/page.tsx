import type { Metadata } from 'next';
import { Top } from '@/components/site/bits';
import { PRIVACY_PDF, SUPPORT_EMAIL } from '@/components/site/links';
import SitePage from '@/components/site/SitePage';
import { pageMeta } from '@/lib/pageMeta';

export const metadata: Metadata = pageMeta('/terms', 'Terms of Service and Refund Policy', 'The SharpMoney Terms of Service and the Refund and Return Policy.');

// Word for word from the two policies Whop shows at our checkout (Terms of
// Service updated Jan 23, 2026; Refund & Return Policy updated Aug 19, 2025).
// Change them there first, then here, so the two never disagree.
type Part = [title: string, intro: string | null, points?: string[], after?: string];
const TERMS: Part[] = [
  [
    'Definitions',
    null,
    [
      '"Services": Subscription products offered by SharpMoney LLC, including SharpMoney, SharpMoney Signal, and legacy products SharpMoney +EV Bots and SharpMoney VIP.',
      '"User," "you," or "your": Any person who accesses or uses the Services.',
      '"Subscription": Recurring, auto-renewing plan providing access to Services.',
      '"Whop": Third-party vendor used by SharpMoney for billing, subscription management, and payment processing.',
    ],
  ],
  ['Introduction', 'By using the Services, you agree to these Terms of Service. If you do not agree, you may not access or use the Services.'],
  ['Eligibility', 'Users must be at least 21 years old. Services are available worldwide, but you are solely responsible for complying with your local laws.'],
  [
    'Subscriptions and Billing',
    null,
    [
      'Subscriptions auto-renew by default.',
      'You may manage or cancel through Whop.',
      'No refunds will be issued for auto-renewals where you fail to cancel.',
      'Free trials or promotions will renew at full current price when the promotional period ends.',
    ],
  ],
  [
    'User Conduct',
    'You agree not to:',
    ['Share accounts or content outside your subscription.', "Resell, redistribute, or exploit SharpMoney's content.", 'Harass or abuse other users.'],
    'SharpMoney may ban accounts for misconduct without refund.',
  ],
  ['Disclaimers', 'The Services are for informational and educational purposes only. SharpMoney does not guarantee profits or outcomes.'],
  ['Limitation of Liability', "SharpMoney's liability is capped at the fees you paid in the 12 months preceding any claim."],
  [
    'Dispute Resolution; No Class Actions',
    null,
    [
      'All disputes shall be resolved by binding arbitration under the American Arbitration Association.',
      'You waive any right to participate in a class action, class arbitration, or representative action. Disputes must be brought on an individual basis only.',
      'Massachusetts law governs these Terms.',
    ],
  ],
  ['Severability', 'If any provision of these Terms is found invalid or unenforceable, the remaining provisions remain in full force and effect.'],
  ['Modifications', 'SharpMoney may update these Terms at any time. Continued use after changes constitutes acceptance.'],
];
const REFUNDS: Part[] = [
  [
    'Definitions',
    null,
    [
      '"Subscription": Recurring plan purchased through Whop.',
      '"Refund": Return of subscription fees.',
      '"Chargeback": Payment reversal initiated through a financial institution.',
    ],
  ],
  [
    'Refund Policy',
    null,
    [
      "Refunds may be considered case-by-case at SharpMoney's discretion.",
      'No refunds for auto-renewals not canceled in time.',
      'No pro-rated refunds for mid-subscription cancellations.',
    ],
  ],
  [
    'Fraudulent Activity',
    null,
    [
      'Accounts may be terminated without refund for fraudulent chargebacks.',
      'Multiple accounts used to evade fees or abuse promotions will be banned.',
      'Fraud may result in legal action.',
    ],
  ],
  ['Severability', 'If any provision is unenforceable, the remainder remains in effect.'],
  ['Contact', `Refund inquiries: ${SUPPORT_EMAIL}`],
];

const Policy = ({ parts }: { parts: Part[] }) =>
  parts.map(([title, intro, points, after], i) => (
    <div key={title}>
      <h3>
        {i + 1}. {title}
      </h3>
      {intro && <p>{intro}</p>}
      {points && (
        <ul>
          {points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}
      {after && <p>{after}</p>}
    </div>
  ));

export default function TermsPage() {
  return (
    <SitePage look="page">
      <div className="wrap">
        <Top title="Terms" />
        <div className="tx">
          <div className="chips">
            <a href="#service">Terms of Service</a>
            <a href="#refunds">Refund policy</a>
            <a href={PRIVACY_PDF}>Privacy Policy</a>
          </div>
          <h2 id="service">Terms of Service</h2>
          <p className="mute">Effective Oct 1, 2024. Updated Jan 23, 2026.</p>
          <Policy parts={TERMS} />
          <h2 id="refunds">Refund &amp; Return Policy</h2>
          <p className="mute">Effective Oct 1, 2024. Updated Aug 19, 2025.</p>
          <Policy parts={REFUNDS} />
        </div>
      </div>
    </SitePage>
  );
}
