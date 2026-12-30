// Regression checks for the Dec 29 break-it review: errors next to the box, tour never covers its target, plan buttons, purchase kept through log-in.
// node check-fixes.cjs   ART=1 node check-fixes.cjs
const { chromium } = require('./art-page.cjs');
const B = 'http://localhost:4600', O = (process.env.SHOTS || require('os').tmpdir() + '/site-mock-shots') + '/';
require('fs').mkdirSync(O, { recursive: true });
let n = 0, bad = 0;
const ok = (t, c, x = '') => { n++; if (!c) { bad++; console.log('FAIL', t, x); } };
const SZ = [[1440, 900], [390, 664, 1], [390, 844, 1], [844, 390, 1], [320, 568, 1], [820, 1180, 1]];
const put = (p, k, v) => p.evaluate(([k, v]) => localStorage.setItem('smmock.' + k, JSON.stringify(v)), [k, v]);
async function one(b, [w, h, m]) {
  const T = w + 'x' + h, c = await b.newContext({ viewport: { width: w, height: h }, isMobile: !!m, hasTouch: !!m }), p = await c.newPage();
  p.setDefaultTimeout(8000); p.on('pageerror', e => ok(T + ' error', 0, e.message));
  const app = async v => { await p.goto(B + '/map'); await p.goto(B + '/app#' + v); await p.waitForTimeout(400); };
  try {
    for (const u of ['/', '/join?plan=pro', '/join', '/plans']) {
      await p.goto(B + u); const f = p.locator('form').filter({ has: p.locator('input[type=email]') }).last(); await f.locator('button.btn').click(); await p.waitForTimeout(400);
      const e = await p.locator('.er').boundingBox(), i = await f.locator('input[type=email]').boundingBox();
      ok(`${T} ${u} error next to box, on screen`, e.y >= i.y && e.y - (i.y + i.height) < 40 && e.y + e.height <= h && e.y > 0, JSON.stringify([e, i]));
      if (u !== '/plans') await p.screenshot({ path: O + T + u.replace(/\W+/g, '_') + 'err.png' });
    }
    await p.goto(B + '/join?login=1'); await p.locator('input[type=email]').fill('new@gmail.com'); await p.locator('form .btn').click();
    ok(T + ' unknown log in', await p.getByText(/no plan on this email/i).waitFor().then(() => 1, () => 0));
    for (let k = 0; k < 2; k++) { await p.goto(B); await p.locator('#hero input[type=email]').fill('half@gmail.com'); await p.locator('#hero .btn').click(); await p.waitForURL('**/welcome'); }
    for (const pl of ['free', 'core']) {
      await p.goto(B + '/map'); await put(p, 'me', { email: 'a@b.co', done: true, on: true, state: 'Ohio', books: ['fanduel'], a: {} }); await put(p, 'plan', pl); await put(p, 'tour', 0); await put(p, 'bets2', []); await p.goto(B + '/app#home');
      for (let k = 0; k < 14; k++) {
        if (!await p.locator('.tip').waitFor({ timeout: 2500 }).then(() => 1, () => 0)) break; await p.waitForTimeout(450);
        const r = await p.evaluate(() => { const q = x => document.querySelector(x), h = q('.hole').getBoundingClientRect(), t = q('.tip').getBoundingClientRect(), e = { left: h.left + 9, right: h.right - 9, top: h.top + 9, bottom: h.bottom - 9 }, ox = Math.max(0, Math.min(e.right, t.right) - Math.max(e.left, t.left)), oy = Math.max(0, Math.min(e.bottom, t.bottom) - Math.max(e.top, t.top)); return { s: q('.tip h3').innerText, ov: Math.round(ox * oy), hole: [h.left, h.top, h.right, h.bottom].map(Math.round), tip: [t.left, t.top, t.right, t.bottom].map(Math.round), W: innerWidth, H: innerHeight }; });
        ok(`${T} ${pl} tour "${r.s}" target on screen`, r.hole[3] - r.hole[1] > 24 && r.hole[1] >= 0 && r.hole[3] <= r.H, JSON.stringify(r));
        ok(`${T} ${pl} tour "${r.s}" clear`, r.ov === 0 && r.tip[0] >= 0 && r.tip[1] >= 0 && r.tip[2] <= r.W && r.tip[3] <= r.H, JSON.stringify(r));
        if (pl === 'free') await p.screenshot({ path: `${O}${T}_t${k}.png` }); await p.locator('[data-next]').click();
      }
      const d = await p.locator('.pop').innerText().catch(() => ''); ok(`${T} ${pl} tour end`, /tour done/i.test(d) && /gold/i.test(d) === (pl === 'free'), d);
    }
    await put(p, 'plan', 'pro');
    for (const v of ['dfs', 'ev', 'home']) { await app(v); await p.screenshot({ path: `${O}${T}_${v}.png` }); }
    await app('ev'); await p.locator('[data-bet]').first().click();
    for (const [v, g] of [['0.5', 0], ['1', 1], ['25.5', 1], ['9999999', 0], ['', 0]]) { await p.locator('#amt').fill(v); ok(`${T} bet "${v}"`, await p.locator('[data-place]').isEnabled() === !!g); }
    await p.locator('#amt').fill('25'); await p.screenshot({ path: `${O}${T}_bet.png` }); await p.locator('[data-place]').click();
    await app('ev'); await p.locator('[data-bet]').first().click(); ok(T + ' keeps amount', await p.locator('#amt').inputValue() === '25');
    await p.goto(B + '/'); const L = await p.locator('#pl .btn').allInnerTexts(); ok(T + ' front page knows plan', /go back to core/i.test(L[0]) && /your plan/i.test(L[1]) && /get alpha/i.test(L[2]), L.join('|'));
    const hr = await p.locator('#pl .btn').last().getAttribute('href'); ok(T + ' alpha link', /up=1/.test(hr), hr);
    const ow = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(T + ' front page width', ow <= 0, ow);
    const wide = await p.evaluate(() => [...document.querySelectorAll('main *')].filter(e => !e.closest('.zig,.deck,.swipe') && e.getBoundingClientRect().right > innerWidth + 1).map(e => e.className || e.tagName).slice(0, 5)); ok(T + ' nothing cut at the side', !wide.length, wide.join());
    await p.locator('#switch').scrollIntoViewIfNeeded(); await p.waitForTimeout(2600); await p.locator('#switch').screenshot({ path: `${O}${T}_switch.png` }); await p.locator('#proof').screenshot({ path: `${O}${T}_bars.png` });
    await p.goto(B + '/plans'); await p.waitForTimeout(300); await p.screenshot({ path: `${O}${T}_plans.png` });
    await app('settings'); await p.locator('[data-logout]').click(); await p.waitForURL('**/'); await (process.env.ART ? p.evaluate(() => smGo('/app')) : p.goto(B + '/app')); await p.waitForURL('**/join?login=1');
    await p.goto(B + '/join?plan=alpha'); await p.locator('input[type=email]').fill('a@b.co'); await p.locator('form .btn').click(); await p.locator('[data-yes]').click(); await p.waitForURL('**/join?plan=alpha&up=1'); ok(T + ' purchase kept', /get alpha/i.test(await p.locator('h1').innerText()));
    await p.locator('form .btn').click(); await p.waitForURL('**/app**'); ok(T + ' on alpha', /on alpha/i.test(await p.locator('.pop').innerText()));
    await p.goto(B + '/tools/odds-converter');
    for (const [v, fr] of [['-110', '10/11'], ['+150', '3/2'], ['-50000', '1/500'], ['+100', '1/1'], ['-150', '2/3']]) { await p.locator('[data-f=x]').fill(v); const t = await p.locator('#res').innerText(); ok(`${T} ${v} fraction`, t.includes(fr), t); }
    await p.goto(B + '/tools/parlay-calculator'); await p.locator('[data-leg="1"]').fill('50'); ok(T + ' bad leg is red', await p.locator('[data-leg="1"]').getAttribute('aria-invalid') === 'true' && /red/.test(await p.locator('#res').innerText()));
    await p.locator('[data-leg="1"]').fill('-110'); while (await p.locator('.add').count()) await p.locator('.add').click(); ok(T + ' 15 legs', await p.locator('[data-leg]').count() === 15);
    await p.goto(B + '/tools/ev-calculator'); await p.locator('[data-f=p]').fill('43.5'); ok(T + ' 43.5 works', !/red/.test(await p.locator('#res').innerText()));
    for (const q of ['vig', 'hedge', 'unit']) { await p.goto(B + '/guides'); await p.locator('#find').fill(q); await p.waitForTimeout(700); ok(`${T} search ${q}`, await p.locator('#all .gc').count() > 0); }
    if (w <= 860) { await p.goto(B + '/'); await p.locator('.burger').click(); ok(T + ' menu opens', await p.locator('.nav.open').count() === 1); const nb = await p.locator('.nav').boundingBox(); if (nb.height < h - 60) { await p.mouse.click(w / 2, h - 20); ok(T + ' menu shuts', await p.locator('.nav.open').count() === 0); } }
    await p.goto(B + '/'); await p.locator('[data-terms]').first().click(); ok(T + ' terms open at top', await p.locator('#terms .card').evaluate(e => e.scrollTop) === 0);
    for (const u of ['/plans/', '/app/', '/join/', '/welcome/', '/guides/']) { await p.goto(B + u); ok(`${T} ${u} opens`, !/no page here/i.test(await p.locator('body').innerText()) && !p.url().endsWith('/')); }
  } catch (e) { ok(T + ' stopped', 0, e.message.slice(0, 300)); }
  await c.close();
}
(async () => {
  const b = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
  await Promise.all(SZ.map(s => one(b, s))); console.log('CHECKS', n, 'FAILS', bad); await Promise.race([b.close(), new Promise(r => setTimeout(r, 4000))]); process.exit(bad ? 1 : 0);
})();
