"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const POPUP_DELAY_MS = 10_000;
const STORAGE_KEY = "sm_newsletter_popup_dismissed";
const DISMISS_DURATION_DAYS = 3;
// Pages that ask for something themselves: the front page, Plans, the course, and the hop after a join.
const QUIET = /^\/(?:$|join(?:\/|$)|plans$|course$|terms$)/;

declare global {
  interface Window {
    _scq?: Array<[string, ...unknown[]]>;
  }
}

function dismissedRecently(): boolean {
  try {
    const dismissed = localStorage.getItem(STORAGE_KEY);
    if (!dismissed) return false;
    return (Date.now() - parseInt(dismissed, 10)) / (1000 * 60 * 60 * 24) < DISMISS_DURATION_DAYS;
  } catch {
    return false;
  }
}
function remember(at: number) {
  try {
    localStorage.setItem(STORAGE_KEY, String(at));
  } catch {
    // storage is blocked: it may show again next time
  }
}

export default function NewsletterPopup() {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const pathname = usePathname();
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (QUIET.test(pathname) || dismissedRecently()) return;
    const timer = setTimeout(() => {
      // Never over, or right after, a sign-up pop-up on the same page (PopUps.tsx sets this).
      if (document.documentElement.dataset.popped === pathname) return;
      // Nor while someone is typing in a calculator or the search box.
      if (document.activeElement?.matches("input, select, textarea")) return;
      setVisible(true);
    }, POPUP_DELAY_MS);
    return () => clearTimeout(timer);
  }, [pathname]);

  const dismiss = () => {
    setVisible(false);
    // After a sign-up the stored date is a year ahead; keep it.
    if (!done) remember(Date.now());
  };

  useEffect(() => {
    if (!visible) return;
    card.current?.focus({ preventScroll: true });
    const key = (e: KeyboardEvent) => e.key === "Escape" && dismiss();
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- dismiss only reads `done`
  }, [visible, done]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    window._scq?.push([
      "identify",
      {
        email: email,
        tags: ["website-newsletter", "newsletter-popup"],
        source: "website-newsletter-popup",
      },
    ]);
    setDone(true);
    remember(Date.now() + 1000 * 60 * 60 * 24 * 365);
  };

  if (!visible) return null;

  return (
    <div className="pop nl" role="dialog" aria-modal="true" aria-label="Newsletter" onClick={(e) => e.target === e.currentTarget && dismiss()}>
      <div className="card" ref={card} tabIndex={-1}>
        <button type="button" className="wx" aria-label="Close" onClick={dismiss}>
          <svg width="14" height="14" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M2 2l10 10M12 2L2 12" />
          </svg>
        </button>
        {done ? (
          <>
            <h2>
              You’re on <span className="c">the list</span>
            </h2>
            <p>Watch your inbox.</p>
          </>
        ) : (
          <>
            <h2>
              Free weekly <span className="c">betting tips</span>
            </h2>
            <p>One email a week. Stop any time.</p>
            <form onSubmit={submit}>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" aria-label="Your email" autoComplete="email" />
              <button type="submit" className="btn">
                Send it
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
