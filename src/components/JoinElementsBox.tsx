'use client';

import { useEffect, useMemo, useRef } from 'react';
import { loadWhop, preloadHints } from '@whop/elements';
import { Checkout, CheckoutElement, WhopElements } from '@whop/elements-react';
import { parseFirstTouch } from '@/lib/firstTouch';
import { joinAttribution, joinMetadata, PAID_ATTRIBUTION_SOURCE } from '@/lib/joinMetadata';
import type { BoxOrder } from '@/lib/whop';

// ============================================================================
// Whop's own checkout box (plan: sharpmoney-whop-app
// tasks/plans/website-join-elements-plan.md, Phase 3), shown inside the
// Join free, Get Pro and Get Alpha pop-ups.
//
// The full Checkout element opens its own session (no access token, no server
// confirm). Completion is a REDIRECT, never a callback: the checkout
// configuration's `redirect_url` sends the finished tab to /join/complete on
// this site, or to the app for a paid plan (the element's `returnUrl` covers
// off-site steps like 3DS only). Fulfilment comes from Whop's webhooks into
// the app, as before.
//
// Every <Checkout> option is set at create and a changed option object is
// refused, so every object option below is memoized on a PRIMITIVE key
// (never on an object that the parent can re-create on a state change).
//
// loadWhop() HOLDS a failed load (one shared rejected promise, no self-retry);
// one automatic retry, then `disabled` (the parent shows a plain link).
// That is why nothing calls loadWhop() ahead of time: see addPreloadHints.
//
// This file is the ONLY importer of @whop/elements* (src/lib/legacyEmbedGone.test.ts)
// and is loaded with next/dynamic ssr:false by JoinCoreEmbed.
// ============================================================================

export interface JoinElementsBoxProps {
  /** Which box: configuration, affiliate, return page, plan. The parent keeps it stable per configId. */
  order: BoxOrder;
  /** utm_* tags for this visit (URL first, else the first-touch cookie); undefined = none. */
  utm?: Record<string, string>;
  /** Primitive memo key for `utm`. */
  utmKey: string;
  /** The raw sm_ft cookie value (primitive memo key for the metadata). */
  firstTouchRaw: string;
  onStateChange: (state: 'loading' | 'ready' | 'disabled') => void;
}

const theme = { appearance: 'dark' as const, accentColor: 'cyan' as const };
const hide = { display: 'none' };
const bare = { padding: '0px', background: 'transparent' };
// The pop-up already says what this is and what it costs, so Whop's box is set
// tight. Tested on the real boxes, view only, Dec 30, 2026. The terms and the
// policy links always stay.
const common = {
  'whop-Checkout': { ...bare, gap: '8px' },
  'whop-CheckoutCollection': { ...bare, gap: '10px' },
  'whop-EmailInput': { minHeight: '52px', background: '#0d1422', borderRadius: '8px' },
  'whop-EmailLabel': hide,
  'whop-CheckoutPayButton': { minHeight: '52px', borderRadius: '8px', fontWeight: '700' },
};
const APPEARANCE = {
  free: {
    theme,
    classes: { ...common, 'whop-CheckoutDetails': hide, 'whop-CheckoutTerms': { fontSize: '11px', lineHeight: '14px' } },
  },
  paid: {
    theme,
    classes: {
      ...common,
      'whop-CheckoutDetails': { ...bare, color: '#eef3f8' },
      'whop-CheckoutSummary': { ...bare, color: '#eef3f8' },
      'whop-CheckoutSeller': hide,
      'whop-CheckoutSellerLogo': hide,
      'whop-CheckoutItem': hide,
      'whop-CheckoutItemHeadline': hide,
      'whop-CheckoutTotal': { color: '#ffffff', fontWeight: '700' },
      'whop-CheckoutPriceContext': { color: '#c8d3e0', fontSize: '14px' },
      'whop-CheckoutDetailsToggle': { color: '#c8d3e0' },
    },
  },
};

/** Ask the browser to fetch Whop's script early. Only a hint: a failure here uses up nothing. */
export function addPreloadHints(): void {
  for (const hint of preloadHints()) {
    if (document.head.querySelector(`link[rel="${hint.rel}"][href="${hint.href}"]`)) continue;
    const link = document.createElement('link');
    link.rel = hint.rel;
    link.href = hint.href;
    if (hint.as) link.as = hint.as;
    document.head.appendChild(link);
  }
}

export default function JoinElementsBox({ order, utm, utmKey, firstTouchRaw, onStateChange }: JoinElementsBoxProps) {
  const { kind, configId, affiliate, returnUrl, tier, period } = order;
  // eslint-disable-next-line react-hooks/exhaustive-deps -- utmKey is the primitive key for utm on purpose
  const attribution = useMemo(() => joinAttribution(utm, kind === 'paid' ? PAID_ATTRIBUTION_SOURCE : undefined), [utmKey, kind]);
  const metadata = useMemo(
    () => joinMetadata(parseFirstTouch(firstTouchRaw), tier !== 'CORE' && period ? { tier, period } : undefined),
    [firstTouchRaw, tier, period],
  );
  const elements = useMemo(() => loadWhop(), []);
  const retried = useRef(false);
  // Once this mount reports an error, a later loading-finished signal must not
  // hide the escape link; only the element's own onReady clears it.
  const errored = useRef(false);
  const report = (state: 'loading' | 'ready' | 'disabled') => {
    if (state === 'disabled') errored.current = true;
    if (errored.current && state !== 'disabled') return;
    onStateChange(state);
  };

  useEffect(() => {
    onStateChange('loading');
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per mount on purpose
  }, []);

  return (
    <WhopElements
      elements={elements}
      environment="production"
      appearance={APPEARANCE[kind]}
      toasts={false}
      onLoadError={(_error, retry) => {
        if (!retried.current) {
          retried.current = true;
          retry();
          return;
        }
        report('disabled');
      }}
    >
      <Checkout
        key={configId}
        checkoutConfiguration={configId}
        affiliateCode={affiliate}
        attribution={attribution}
        metadata={metadata}
        returnUrl={returnUrl}
        fallback={<div style={{ minHeight: 308 }} />}
        onLoadingChange={(loading) => report(loading ? 'loading' : 'ready')}
      >
        <CheckoutElement
          onReady={() => {
            errored.current = false;
            onStateChange('ready');
          }}
          onError={() => report('disabled')}
        />
      </Checkout>
    </WhopElements>
  );
}
