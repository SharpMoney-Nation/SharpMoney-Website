// Looks for layout trouble on every page at 7 widths: sideways scroll, text running over other text, cut-off text, small tap targets, low contrast.
// AXE=<path to axe.min.js> node ~/dev/site-mock/check-look.cjs [1/2|2/2]
const { chromium } = require('playwright-core'), fs = require('fs');
const B = 'http://localhost:4600'; let n = 0, bad = 0; const seen = new Set();
const ok = (t, c, x = '') => { n++; if (!c) { bad++; console.log('FAIL', t, x); } };
const APP = ['home', 'ev', 'odds', 'dfs', 'signal', 'picks', 'tools', 'promo', 'bets', 'settings'];
const PAGES = ['/', '/features', '/plans', '/free-ev-bets', '/results', '/guides', '/course', '/tools', '/promotions', '/about', '/help', '/terms', '/map', '/review', '/nope', '/guides/what-is-sharp-money', '/guides/mlb-plus-ev-betting-guide-2026', '/guides/casino-kiosk-plus-ev-betting-experiment', '/tools/ev-calculator', '/tools/no-vig-calculator', '/tools/parlay-calculator', '/tools/odds-probability-chart', '/tools/bankroll-simulator', '/join', '/join?login=1', '/join?plan=pro', '/welcome', '/welcome#q1', '/welcome#q2', '/welcome#place', '/welcome#books', '/welcome#ready', ...APP.map(v => '/app?plan=pro#' + v), '/app?plan=core#ev', '/app?plan=core#dfs', '/app?plan=alpha#signal', '/app?plan=core&ended=1'];
const [pt, of] = (process.argv[2] || '1/1').split('/').map(Number), list = PAGES.filter((_, i) => i % of === pt - 1);
const look = phone => {
  const out = [], W = innerWidth, vis = e => { const s = getComputedStyle(e), r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1 && s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > .05; };
  const skip = e => e.closest('.zig,.deck,.blur,[aria-hidden=true],.hole,.cv,.stk,.stick,.nav,.bot,.pop,.tip');
  const name = e => (e.className && typeof e.className === 'string' ? '.' + e.className.split(' ')[0] : e.tagName) + ' "' + (e.innerText || '').trim().slice(0, 30).replace(/\n/g, ' ') + '"';
  if (document.documentElement.scrollWidth > W) out.push('page scrolls sideways by ' + (document.documentElement.scrollWidth - W));
  // boxes of real text lines
  const T = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) { const t = w.currentNode, p = t.parentElement; if (!t.data.trim() || !p || /SCRIPT|STYLE|OPTION/.test(p.tagName) || skip(p) || !vis(p) || (p.closest('details:not([open])') && !p.closest('summary'))) continue; const g = document.createRange(); g.selectNodeContents(t); for (const r of g.getClientRects()) if (r.width > 2 && r.height > 4) T.push([r, p]); }
  const slide = e => { for (let x = e; x && x !== document.body; x = x.parentElement) { const s = getComputedStyle(x).overflowX; if (s === 'auto' || s === 'scroll') return true; } };
  for (const [r, p] of T) if ((r.right > W + 1 || r.left < -1) && !slide(p)) out.push('text runs off the screen: ' + name(p));
  for (let i = 0; i < T.length; i++) for (let j = i + 1; j < Math.min(T.length, i + 40); j++) { const [a, p] = T[i], [b, q] = T[j]; if (p === q || p.contains(q) && a.top === b.top) continue; { const cut = (e, r) => { const s = e.closest('.toc'); return s && r.bottom > s.getBoundingClientRect().bottom + 1; }; if (cut(p, a) || cut(q, b)) continue; } /* scrolled out of its own list */ const x = Math.min(a.right, b.right) - Math.max(a.left, b.left), y = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); if (x > 3 && y > Math.min(a.height, b.height) * .45) { out.push('text over text: ' + name(p) + ' / ' + name(q)); break; } }
  for (const e of document.querySelectorAll('main *')) { if (skip(e) || !vis(e)) continue; const s = getComputedStyle(e); if (s.overflowX === 'hidden' && e.scrollWidth > e.clientWidth + 2 && e.innerText && !e.closest('.shot,.pic,.hero') && e.tagName !== 'MAIN') out.push('cut off: ' + name(e)); }
  if (phone) for (const e of document.querySelectorAll('a[href],button,select,input:not([type=hidden])')) { if (skip(e) && !e.closest('.nav,.bot,.stk') || !vis(e)) continue; const r = (e.type === 'checkbox' && e.closest('label') || e).getBoundingClientRect(); /* the whole label row taps */ if (getComputedStyle(e).display === 'inline' || e.closest('.agree')) continue; if (r.height < 30 || r.width < 24) out.push('small tap target ' + Math.round(r.width) + 'x' + Math.round(r.height) + ': ' + name(e)); }
  return [...new Set(out)].slice(0, 6);
};
(async () => {
  const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true }), jobs = list.flatMap(u => [[320, 640], [360, 740], [390, 844], [768, 1024], [1024, 768], [1440, 900], [1920, 1080]].map(v => [u, ...v]));
  await Promise.all([...Array(5)].map(async () => {
    const cx = {}; for (let j; (j = jobs.shift());) {
      const [u, w, h] = j, m = w < 800; const c = cx[m] ??= await b.newContext({ isMobile: m, hasTouch: m, reducedMotion: 'reduce' }), p = await c.newPage(); await p.setViewportSize({ width: w, height: h });
      try { await Promise.race([new Promise((_, r) => setTimeout(() => r(Error('stuck for 25 seconds')), 25000)), (async () => {
        await p.goto(B + u); await p.locator('h1').first().waitFor({ timeout: 8000 }); await p.waitForTimeout(150); await p.evaluate(() => document.fonts.ready);
        const o = await p.evaluate(look, w <= 390); ok(`${w} ${u}`, !o.length, o.join(' ; '));
        if (process.env.AXE && (w === 390 || w === 1440)) { await p.evaluate(fs.readFileSync(process.env.AXE, 'utf8')); const v = await p.evaluate(async () => (await axe.run(document, { exclude: [['.blur']], runOnly: ['wcag2a', 'wcag2aa'], resultTypes: ['violations'] })).violations.map(x => [x.id, x.nodes.length, x.nodes[0].target.join(' '), (x.nodes[0].any[0]?.message || '').slice(0, 120)])); for (const x of v) { const k = x[0] + x[2]; if (!seen.has(k)) { seen.add(k); ok(`reading help ${w} ${u}`, false, x.join(' | ')); } } n++; }
      })()]); } catch (e) { ok(`${w} ${u} opens`, false, e.message.slice(0, 160)); } await Promise.race([p.close(), new Promise(r => setTimeout(r, 3000))]);
    }
  }));
  console.log('CHECKS', n, 'FAILS', bad);process.exit(bad?1:0);
})();
