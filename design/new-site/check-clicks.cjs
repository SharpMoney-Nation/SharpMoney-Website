// Clicks every visible link, button, tab, switch and question on every page, each from a fresh load, and lists any that do nothing or break.
// node ~/dev/site-mock/check-clicks.cjs d 1/3   (d = computer, m = phone). LIST=1 prints where everything goes.
const { chromium } = require('playwright-core');
const B = 'http://localhost:4600', [kind = 'd', part = '1/1'] = process.argv.slice(2), [pt, of] = part.split('/').map(Number);
const APP = ['home', 'ev', 'odds', 'dfs', 'signal', 'picks', 'tools', 'promo', 'bets', 'settings'];
const P = ['/', '/features', '/plans', '/free-ev-bets', '/results', '/guides', '/course', '/tools', '/promotions', '/about', '/help', '/terms', '/map', '/nope', '/guides/what-is-sharp-money', '/guides/closing-line-value', '/tools/ev-calculator', '/tools/no-vig-calculator', '/tools/parlay-calculator', '/tools/hedge-calculator', '/tools/bankroll-simulator', '/join', '/join?login=1', '/join?plan=pro', '/join?plan=alpha&yr=1', '/welcome', '/welcome#q1', '/welcome#q2', '/welcome#place', '/welcome#books', '/welcome#ready', ...['core', 'pro', 'alpha'].flatMap(k => APP.map(v => `/app?plan=${k}#${v}`)), '/app?plan=core&ended=1'];
const SEL = 'a[href],button,summary,select,[role=button],[role=tab],[role=switch],[data-go],[onclick],label:has(input)';
const list = P.filter((_, i) => i % of === pt - 1); let n = 0, bad = 0;
const say = (t, u, l, x = '') => { bad++; console.log(t, u, '|', l, '|', x); };
(async () => {
  const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true }), m = kind === 'm';
  const mk = async () => { const c = await b.newContext({ viewport: m ? { width: 390, height: 844 } : { width: 1440, height: 900 }, isMobile: m, hasTouch: m, reducedMotion: 'reduce' }); await c.addInitScript(() => { try { if (!localStorage.getItem('smmock.me')) { localStorage.setItem('smmock.me', JSON.stringify({ email: 'new@x.com', books: ['fanduel'], state: 'OH' })); localStorage.setItem('smmock.toured', 'true'); } } catch {} }); await c.route(/^https?:\/\/(?!localhost)/, r => r.fulfill({ status: 200, contentType: 'text/html', body: '<title>outside</title>' })); return c; };
  const tag = (sel) => { let k = 0; return [...document.querySelectorAll(sel)].map((e, i) => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return { i, on: r.width > 1 && r.height > 1 && s.visibility !== 'hidden' && s.display !== 'none' && (!e.checkVisibility || e.checkVisibility()), dis: e.disabled || e.getAttribute('aria-disabled') === 'true', cur: /\b(on|cur|sel|active)\b/.test(e.className) || ['true', 'page'].includes(e.getAttribute('aria-selected') || e.getAttribute('aria-pressed') || e.getAttribute('aria-current') || ''), tag: e.tagName, href: e.getAttribute('href'), where: e.closest('.nav,header') ? 'nav' : e.closest('footer') ? 'foot' : e.closest('.bot,.side') ? 'menu' : '', l: (e.innerText || e.getAttribute('aria-label') || e.title || e.className || '').trim().replace(/\s+/g, ' ').slice(0, 46) }; }).filter(x => x.on); };
  const seen = new Set(), jobs = []; const c0 = await mk();
  await Promise.all(list.map(async u => { const p = await c0.newPage(); await p.goto(B + u); await p.locator('h1').first().waitFor({ timeout: 9000 }).catch(() => say('NO HEADING', u, '')); await p.waitForTimeout(250); for (const e of await p.evaluate(tag, SEL)) { if (e.where === 'nav' || e.where === 'foot') { const k = e.where + e.l + e.href; if (seen.has(k)) continue; seen.add(k); } jobs.push([u, e]); } await p.close(); })); await c0.close();
  await Promise.all([...Array(4)].map(async () => { for (let j; j = jobs.shift();) {
    const [u, e] = j, c = await mk(), p = await c.newPage(), er = []; n++; p.on('pageerror', x => er.push(x.message)); p.on('dialog', d => { er.push('dialog'); d.dismiss(); });
    try {
      await p.goto(B + u); await p.locator('h1').first().waitFor({ timeout: 9000 }); await p.waitForTimeout(120);
      await p.evaluate(() => { window.__m = 0; window.__y = scrollY; new MutationObserver(r => window.__m += r.length).observe(document, { subtree: true, childList: true, attributes: true, characterData: true }); });
      const el = p.locator(SEL).nth(e.i), before = p.url(); let pop = null; c.on('page', q => pop = q);
      if (e.tag === 'SELECT') { const v = await el.evaluate(s => [...s.options].map(o => o.value)); if (v.length < 2) say('ONE CHOICE', u, e.l); else await el.selectOption({ index: (await el.evaluate(s => s.selectedIndex)) ? 0 : 1 }); }
      else await el.click({ timeout: 2500 });
      await p.waitForTimeout(220); await p.waitForLoadState('domcontentloaded');
      const after = p.url(), st = await p.evaluate(() => ({ m: window.__m, dy: Math.abs(scrollY - (window.__y || 0)), h: document.querySelector('h1')?.innerText.slice(0, 40), nf: /page not found|can.t find/i.test(document.querySelector('h1')?.innerText || '') })).catch(() => ({}));
      const did = pop ? 'new tab ' + pop.url().slice(0, 90) : after !== before ? 'goes ' + after.replace(B, '') : st.m ? 'changes ' + st.m : st.dy > 4 ? 'scrolls' : '';
      if (st.nf && u !== '/nope') say('BROKEN LINK', u, e.l, after); if (er.length) say('ERROR', u, e.l, er[0]); if (!did && !e.dis) say(e.cur ? 'same (already on)' : 'DEAD', u, e.l, e.tag + ' ' + (e.href || ''));
      if (process.env.LIST) console.log('  ok', u, '|', e.l, '|', did);
    } catch (x) { say(e.dis ? 'off' : 'CANT CLICK', u, e.l, x.message.split('\n').find(l => /intercept|not visible|outside/.test(l))?.trim().slice(0, 170) || x.message.slice(0, 120)); } await c.close();
  } })); console.log('CLICKED', kind, part, n, 'NOTES', bad); process.exit(0);
})();
