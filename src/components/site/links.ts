import { APP_URL } from '@/lib/app-url';

export const DISCORD = 'https://discord.gg/sharpmoney';
export const X_URL = 'https://x.com/BetSharpMoney';
export const YOUTUBE = 'https://www.youtube.com/@BetSharpMoneyYT';
export const PRIVACY_PDF = 'https://assets-2-prod.whop.com/public/uploads/2025-08-19/user_3417000_f9761b71-e940-4eba-8b5b-ecfc092ed500.pdf';
export const SUPPORT_EMAIL = 'team@betsharpmoney.com';

export const NAV: [string, string][] = [
  ['/features', 'Features'],
  ['/plans', 'Plans'],
  ['/tools', 'Tools'],
  ['/guides', 'Guides'],
  ['/results', 'Results'],
];

export const FOOTER: [string, [string, string][]][] = [
  ['SharpMoney', [['Features', '/features'], ['Plans', '/plans'], ['Free +EV bets', '/free-ev-bets'], ['Results', '/results'], ['Free course', '/course']]],
  ['Calculators', [['EV', '/tools/ev-calculator'], ['No-vig', '/tools/no-vig-calculator'], ['Odds converter', '/tools/odds-converter'], ['Kelly', '/tools/kelly-calculator'], ['See all', '/tools']]],
  ['Guides', [['What is +EV betting?', '/guides/what-is-ev-betting'], ['What is sharp money?', '/guides/what-is-sharp-money'], ['Find +EV bets for free', '/guides/find-positive-ev-bets-for-free'], ['Is +EV betting worth it?', '/guides/is-ev-betting-worth-it'], ['Closing line value', '/guides/closing-line-value'], ['See all', '/guides']]],
  ['Company', [['About', '/about'], ['Help', '/help'], ['Partner offers', '/promotions'], ['Terms', '/terms'], ['Privacy', PRIVACY_PDF], ['Contest rules', `${APP_URL}/survivor/official-rules`]]],
  ['Follow', [['Discord', DISCORD], ['X', X_URL], ['YouTube', YOUTUBE]]],
];
