'use client';

import { CORE_SIGNUP_FALLBACK, LOGIN_URL } from '@/lib/whop';

/** Last resort: the whole page crashed. Plain styles only, and people can still sign up or log in. */
export default function GlobalError() {
  const link = { display: 'inline-block', margin: 8, padding: '16px 26px', borderRadius: 8, fontWeight: 700, textDecoration: 'none' };
  return (
    <html lang="en">
      <body style={{ margin: 0, minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#070b14', color: '#eef3f8', font: '16px/1.5 system-ui, sans-serif' }}>
        <main style={{ padding: 24, textAlign: 'center' }}>
          <h1 style={{ fontSize: 34 }}>Something broke on our side</h1>
          <p>
            <a href={CORE_SIGNUP_FALLBACK} style={{ ...link, background: '#19d3ec', color: '#04121a' }}>
              Join free
            </a>
            <a href={LOGIN_URL} style={{ ...link, border: '1px solid #3b4f73', color: '#eef3f8' }}>
              Log in
            </a>
          </p>
          <p>
            {/* A plain link on purpose: it loads the page fresh. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" style={{ color: '#19d3ec' }}>
              Home page
            </a>
          </p>
        </main>
      </body>
    </html>
  );
}
