import { describe, expect, it } from 'vitest';
import { APP_URL } from './app-url';
import {
  CORE_AFFILIATE,
  CORE_PLAN_ID,
  JOIN_CHECKOUT_CONFIG,
  JOIN_CHECKOUT_CONFIG_DEFAULT,
  JOIN_COMPLETE_PATH,
  freeOrder,
  joinBoxEnabled,
  joinReturnUrl,
  PAID_BOX_ENABLED,
  PAID_CONFIG,
  paidOrder,
  paidSignupUrl,
  upgradeLoginUrl,
} from './whop';

// The built-in configuration id is what the deploy carries (no hosting
// setting). These pin the facts the live box depends on.
describe('join box constants', () => {
  it('ships a valid built-in checkout configuration id', () => {
    expect(JOIN_CHECKOUT_CONFIG_DEFAULT).toBe('ch_OIp7WFXpcc0ilrj');
    expect(joinBoxEnabled(true, JOIN_CHECKOUT_CONFIG_DEFAULT)).toBe(true);
  });

  it('uses the built-in id when no override is set (the test env sets none)', () => {
    expect(JOIN_CHECKOUT_CONFIG).toBe(JOIN_CHECKOUT_CONFIG_DEFAULT);
    expect(joinBoxEnabled()).toBe(true);
  });

  it('hides the box when the lever is off or the id is not a ch_ id', () => {
    expect(joinBoxEnabled(false, JOIN_CHECKOUT_CONFIG_DEFAULT)).toBe(false);
    expect(joinBoxEnabled(true, '')).toBe(false);
    expect(joinBoxEnabled(true, 'plan_q2zQ6EHBluewl')).toBe(false);
    expect(joinBoxEnabled(true, 'ch_')).toBe(false);
  });

  it('keeps the plan, affiliate and completion path fixed', () => {
    expect(CORE_PLAN_ID).toBe('plan_q2zQ6EHBluewl');
    expect(CORE_AFFILIATE).toBe('websitecore');
    expect(JOIN_COMPLETE_PATH).toBe('/join/complete');
  });
});

describe('paid checkout', () => {
  it('stays on the app’s own checkout page unless the build says otherwise', () => {
    expect(PAID_BOX_ENABLED).toBe(false);
    expect(paidSignupUrl('pro')).toBe(`${APP_URL}/signup?plan=pro&a=websitepro`);
    expect(paidSignupUrl('alpha', 'annual')).toBe(`${APP_URL}/signup?plan=alpha&a=websitealpha&period=annual`);
  });
  it('ties each plan and period to its own configuration, affiliate and finish page', () => {
    expect(PAID_CONFIG).toEqual({
      pro: { monthly: 'ch_1SwMHKPjYMjE1IK', annual: 'ch_DuM5z8TiVmud6s8' },
      alpha: { monthly: 'ch_yRcyFGKv426jrgf', annual: 'ch_SmgMUpj2F94NjOO' },
    });
    expect(paidOrder('pro', 'annual')).toMatchObject({ kind: 'paid', configId: 'ch_DuM5z8TiVmud6s8', affiliate: 'websitepro', returnUrl: `${APP_URL}/signup/complete/sm/PRO/annual` });
    expect(paidOrder('alpha', 'monthly')).toMatchObject({ configId: 'ch_yRcyFGKv426jrgf', affiliate: 'websitealpha', returnUrl: `${APP_URL}/signup/complete/sm/ALPHA/monthly` });
  });
  it('sends members to the upgrade page after log-in, with its own query kept whole', () => {
    const u = new URL(upgradeLoginUrl('alpha', 'annual'));
    expect(u.pathname).toBe('/api/oauth/init');
    expect(u.searchParams.get('next')).toBe('/upgrade?tier=alpha&period=annual');
    expect([...u.searchParams.keys()]).toEqual(['next']);
  });
});

describe('where a free join finishes', () => {
  it('uses this site when Whop accepts the address, else the live site', () => {
    expect(joinReturnUrl('https://www.betsharpmoney.com')).toBe('https://www.betsharpmoney.com/join/complete');
    expect(joinReturnUrl('http://localhost:4700')).toBe('http://localhost:4700/join/complete');
    expect(joinReturnUrl('http://my-mac.local:4700')).toBe('https://www.betsharpmoney.com/join/complete');
    expect(freeOrder('https://www.betsharpmoney.com')).toMatchObject({ kind: 'free', configId: JOIN_CHECKOUT_CONFIG, affiliate: 'websitecore', tier: 'CORE' });
  });
});
