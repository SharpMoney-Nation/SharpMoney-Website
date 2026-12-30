import { APP_URL } from '@/lib/app-url';
import type { PaidPlan, Period } from '@/data/plans';

// ============================================================================
// Whop constants for the landing-page join box (plan: core-first landing;
// Elements port: sharpmoney-whop-app tasks/plans/website-join-elements-plan.md).
//
// CORE_PLAN_ID: the $0 "free forever" Core plan. The SOURCE OF TRUTH is the
// app repo, sharpmoney-whop-app/src/config/tiers.ts (WHOP_PLANS.CORE, which is
// itself overridable there by WHOP_PLAN_CORE). If the plan id ever changes,
// change it in BOTH repos, or set NEXT_PUBLIC_WHOP_CORE_PLAN_ID on the site.
//
// JOIN_EMBED_ENABLED: build-time lever (NEXT_PUBLIC_* is inlined by Next).
// Setting NEXT_PUBLIC_JOIN_EMBED=off on Railway and rebuilding swaps the
// Whop box for a plain button to the app's /signup page.
//
// JOIN_CHECKOUT_CONFIG: the Whop checkout configuration (`ch_...`) that gives
// the Elements box its SUCCESS redirect (/join/complete on this site). The id
// is PUBLIC (it is inlined into the page either way), so it lives here as a
// constant and the deploy carries it; no hosting setting is needed. Created
// 2026-10-16 by the ops kit dev/sm-ops/website-join-elements/create-config.mjs
// (operator paste, account key): mode payment, plan CORE_PLAN_ID, redirect_url
// https://www.betsharpmoney.com/join/complete, dark band + cyan button.
// NEXT_PUBLIC_JOIN_CHECKOUT_CONFIG (build-time) overrides it, e.g. to point a
// test build at a configuration whose redirect_url is that build's host.
// Without a valid `ch_` value the box is NOT rendered (a plan-only Elements
// session would land the buyer on whop.com); the plain button renders instead.
// ============================================================================

export const CORE_PLAN_ID =
  process.env.NEXT_PUBLIC_WHOP_CORE_PLAN_ID || 'plan_q2zQ6EHBluewl';

/** Affiliate slug carried into Whop for attribution (do not change). */
export const CORE_AFFILIATE = 'websitecore';

export const JOIN_EMBED_ENABLED = process.env.NEXT_PUBLIC_JOIN_EMBED !== 'off';

/** The live Core checkout configuration for www.betsharpmoney.com (see the header note). */
export const JOIN_CHECKOUT_CONFIG_DEFAULT = 'ch_OIp7WFXpcc0ilrj';

export const JOIN_CHECKOUT_CONFIG =
  process.env.NEXT_PUBLIC_JOIN_CHECKOUT_CONFIG || JOIN_CHECKOUT_CONFIG_DEFAULT;

const CHECKOUT_CONFIG_ID_PATTERN = /^ch_[A-Za-z0-9]{6,40}$/;

/** True when the Elements box may render: the lever is on AND a real `ch_` id is configured. */
export function joinBoxEnabled(
  enabled: boolean = JOIN_EMBED_ENABLED,
  configId: string = JOIN_CHECKOUT_CONFIG,
): boolean {
  return enabled && CHECKOUT_CONFIG_ID_PATTERN.test(configId);
}

/** Where a finished Elements join lands (the configuration's redirect_url and the element's returnUrl). */
export const JOIN_COMPLETE_PATH = '/join/complete';

/** The app's own signup page — the escape hatch when the box cannot load. */
export const CORE_SIGNUP_FALLBACK = `${APP_URL}/signup?plan=core&a=${CORE_AFFILIATE}`;

/** Existing members: the app's "Sign in with Whop" door, landing on the tool. */
export const LOGIN_URL = `${APP_URL}/api/oauth/init?next=%2Fev`;

/**
 * After the join completes: the same login door, plus just_bought=1 so the
 * app can guard against a slow Whop grant (auto-retry + "setting up" banner).
 */
export const JOIN_DONE_URL = `${APP_URL}/api/oauth/init?next=%2Fev&just_bought=1`;

// ============================================================================
// Which Whop box to show. `free` is the join box above. The paid ones use the
// app's own public checkout configurations (sharpmoney-whop-app, Vercel
// Production; same ids its /signup page puts in the browser). They finish on
// the app's /signup/complete page, which needs nothing from this site.
// ============================================================================

export interface BoxOrder {
  kind: 'free' | 'paid';
  configId: string;
  affiliate: string;
  returnUrl: string;
  /** Checkout metadata: which plan and, for paid, which period. */
  tier: 'CORE' | 'PRO' | 'ALPHA';
  period?: Period;
}

/** Whop only accepts https here (http for localhost). On any other host, use the live site: the configuration sends people there anyway. */
export function joinReturnUrl(origin: string): string {
  const ok = /^https:\/\//.test(origin) || /^http:\/\/localhost(:\d+)?$/.test(origin);
  return `${ok ? origin : 'https://www.betsharpmoney.com'}${JOIN_COMPLETE_PATH}`;
}

export const freeOrder = (origin: string): BoxOrder => ({
  kind: 'free',
  configId: JOIN_CHECKOUT_CONFIG,
  affiliate: CORE_AFFILIATE,
  returnUrl: joinReturnUrl(origin),
  tier: 'CORE',
});

/**
 * Build-time lever for Whop's checkout inside Get Pro / Get Alpha.
 * Off unless NEXT_PUBLIC_PAID_BOX=on. Off = the pop-up sends the buyer to the
 * app's own checkout page, as the site always has. Do not turn it on for the
 * live site before one real test purchase passes.
 */
export const PAID_BOX_ENABLED = process.env.NEXT_PUBLIC_PAID_BOX === 'on';

export const PAID_CONFIG: Record<PaidPlan, Record<Period, string>> = {
  pro: { monthly: 'ch_1SwMHKPjYMjE1IK', annual: 'ch_DuM5z8TiVmud6s8' },
  alpha: { monthly: 'ch_yRcyFGKv426jrgf', annual: 'ch_SmgMUpj2F94NjOO' },
};
export const PAID_AFFILIATE: Record<PaidPlan, string> = { pro: 'websitepro', alpha: 'websitealpha' };

export function paidOrder(plan: PaidPlan, period: Period): BoxOrder {
  const tier = plan === 'pro' ? 'PRO' : 'ALPHA';
  return {
    kind: 'paid',
    configId: PAID_CONFIG[plan][period],
    affiliate: PAID_AFFILIATE[plan],
    returnUrl: `${APP_URL}/signup/complete/sm/${tier}/${period}`,
    tier,
    period,
  };
}

/** The app's own checkout page for a paid plan. */
export function paidSignupUrl(plan: PaidPlan, period: Period = 'monthly'): string {
  return `${APP_URL}/signup?plan=${plan}&a=${PAID_AFFILIATE[plan]}${period === 'annual' ? '&period=annual' : ''}`;
}

/** For people who already have an account: log in, then change the plan there, so nobody ends up with two. */
export function upgradeLoginUrl(plan: PaidPlan, period: Period = 'monthly'): string {
  const next = `/upgrade?tier=${plan}${period === 'annual' ? '&period=annual' : ''}`;
  return `${APP_URL}/api/oauth/init?next=${encodeURIComponent(next)}`;
}
