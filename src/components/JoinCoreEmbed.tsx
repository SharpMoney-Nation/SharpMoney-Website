'use client';

import { Component, useEffect, useMemo, useState, type ReactNode } from 'react';
import nextDynamic from 'next/dynamic';
import { CORE_SIGNUP_FALLBACK, freeOrder, joinBoxEnabled, JOIN_EMBED_ENABLED, type BoxOrder } from '@/lib/whop';
import { FIRST_TOUCH_COOKIE, readFirstTouchCookie, utmFromFirstTouch } from '@/lib/firstTouch';

// ============================================================================
// The part of a pop-up that Whop draws: the FREE Core join (email + terms +
// Join; the $0 plan collects no card) or, with the paid lever on, a plan's
// checkout. The Elements tree lives in JoinElementsBox.tsx, ssr:false.
//
// Completion is a redirect to /join/complete (the Core checkout
// configuration's redirect_url), which fires the sign-up events and hands the
// visitor to the app's login door. Plan: sharpmoney-whop-app
// tasks/plans/website-join-elements-plan.md.
//
// A person must always be able to sign up, so:
//   - slow box (an ad blocker, a bad connection): a link to the app's sign-up page appears
//   - lever off, no configuration, script failed twice, the box crashed, or its
//     file is gone after a deploy: `fallback` takes the box's place
// ============================================================================

const JoinElementsBox = nextDynamic(() => import('./JoinElementsBox'), { ssr: false });

/** Fetch our box code early, and with `script` also hint Whop's script to the browser. Safe to call many times. */
export async function warmJoinBox(script: boolean): Promise<void> {
  if (!JOIN_EMBED_ENABLED) return;
  try {
    const box = await import('./JoinElementsBox');
    if (script) box.addPreloadHints();
  } catch {
    // Only a head start. The pop-up tries again, then falls back to the link.
  }
}

const SLOW_EMBED_MS = 6_000;

type EmbedState = 'loading' | 'ready' | 'disabled';

function readUtmFromLocation(): Record<string, string> | undefined {
  if (typeof window === 'undefined') return undefined;
  const params: Record<string, string> = {};
  new URLSearchParams(window.location.search).forEach((value, key) => {
    if (key.startsWith('utm_')) params[key] = value;
  });
  if (Object.keys(params).length > 0) return params;
  // No tags on this page: use where the visitor first came from (sm_ft cookie).
  const fromFirstTouch = utmFromFirstTouch(readFirstTouchCookie(document.cookie));
  return Object.keys(fromFirstTouch).length > 0 ? fromFirstTouch : undefined;
}

/** The raw sm_ft cookie value (a primitive memo key for the box's metadata). */
function readFirstTouchRaw(): string {
  if (typeof document === 'undefined') return '';
  for (const part of document.cookie.split(';')) {
    const [k, ...rest] = part.trim().split('=');
    if (k === FIRST_TOUCH_COOKIE) return rest.join('=');
  }
  return '';
}

/** Any crash inside the box, or its file failing to load, becomes the plain link. */
class BoxGuard extends Component<{ onFail: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

interface Props {
  /** Default: the free Core join. */
  order?: BoxOrder;
  /** Shown instead of the box when it cannot work. Default: a Join free link to the app's sign-up page. */
  fallback?: ReactNode;
  /** Where "use our sign-up page" goes while the box is slow. */
  escapeHref?: string;
}

export default function JoinCoreEmbed({ order, fallback, escapeHref = CORE_SIGNUP_FALLBACK }: Props) {
  // Only ever mounted in the browser, inside an open pop-up (PopUps.tsx).
  const box = useMemo(() => order ?? freeOrder(window.location.origin), [order]);
  const [utm] = useState<Record<string, string> | undefined>(() => readUtmFromLocation());
  const [firstTouchRaw] = useState<string>(() => readFirstTouchRaw());
  const utmKey = utm ? new URLSearchParams(utm).toString() : '';
  const enabled = joinBoxEnabled(JOIN_EMBED_ENABLED, box.configId);
  // 'loading' -> 'ready' (box painted) or 'disabled' (the link takes its place).
  const [state, setState] = useState<EmbedState>('loading');
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    if (!enabled || state !== 'loading') return;
    const timer = setTimeout(() => setSlow(true), SLOW_EMBED_MS);
    return () => clearTimeout(timer);
  }, [enabled, state]);

  if (!enabled || state === 'disabled')
    return (
      fallback ?? (
        <a className="btn jo" href={CORE_SIGNUP_FALLBACK}>
          Join free
        </a>
      )
    );

  const loading = state === 'loading';
  return (
    <>
      <div className="bx" style={{ minHeight: loading ? (box.kind === 'free' ? 308 : 640) : undefined }}>
        {loading && (
          <div className="sk" role="status" aria-label="Loading">
            <i style={{ height: 52 }} />
            <i style={{ height: 18, width: 210 }} />
            <i style={{ height: 52, background: '#22d3ee40' }} />
            <i style={{ height: 40 }} />
          </div>
        )}
        <div className="in">
          <BoxGuard onFail={() => setState('disabled')}>
            <JoinElementsBox order={box} utm={utm} utmKey={utmKey} firstTouchRaw={firstTouchRaw} onStateChange={setState} />
          </BoxGuard>
        </div>
      </div>
      {slow && loading && (
        <p className="al slow">
          Not loading? <a href={escapeHref}>Use our sign-up page</a>
        </p>
      )}
    </>
  );
}
