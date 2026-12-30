import { describe, expect, it } from 'vitest';
import { askFrom } from './PopUps';

const SITE = 'https://www.betsharpmoney.com';
const ask = (href: string, join?: string, yr?: string) => askFrom({ href, join, yr }, SITE);

describe('which links open a pop-up', () => {
  it.each([
    ['/#join', { which: 'free', period: 'monthly' }],
    [`${SITE}/#join`, { which: 'free', period: 'monthly' }],
    ['/plans?get=pro', { which: 'pro', period: 'monthly' }],
    ['/plans?get=alpha&yr=1&utm_source=x', { which: 'alpha', period: 'annual' }],
  ])('%s', (href, want) => expect(ask(href)).toEqual(want));

  it.each(['/plans', '/plans?get=vip', '/#pricing', '/guides/x', 'https://app.betsharpmoney.com/signup?plan=pro', 'https://evil.example/plans?get=pro', 'mailto:a@b.c'])(
    '%s is a normal link',
    (href) => expect(ask(href)).toBeNull(),
  );

  it('data-join wins over the address, which is only the way out without scripts', () => {
    expect(ask('https://app.betsharpmoney.com/signup?plan=pro', 'pro', '1')).toEqual({ which: 'pro', period: 'annual' });
    expect(ask('https://app.betsharpmoney.com/signup?plan=core', 'free')).toEqual({ which: 'free', period: 'monthly' });
  });
});
