// Tries to break sign-up: bad emails, typos, double clicks, Enter, Back, refresh, log out, saving turned off.
// Chrome and a Safari-type browser, computer and phone. WK=<path to the Safari-type browser> node ~/dev/site-mock/check-signup.cjs
const { chromium, webkit } = require('playwright-core');
const B = 'http://localhost:4600'; let n = 0, bad = 0;
const ok = (t, c, x = '') => { n++; if (!c) { bad++; console.log('FAIL', t, x); } };
const BADS = [['', 'Type your email'], ['   ', 'Type your email'], ['bettor', 'needs an @'], ['a@b', 'Check the end'], ['a b@gmail.com', 'needs an @'], ['a@gmail.', 'Check the end'], ['a@@gmail.com', 'needs an @'], ['a@gmail..com', 'Check the end'], ['a@gmail.com,', 'Check the end']];
const TYPO = [['joe@gmail.con', 'joe@gmail.com'], ['joe@gmial.com', 'joe@gmail.com'], ['joe@gamil.com', 'joe@gmail.com'], ['joe@gmai.com', 'joe@gmail.com'], ['joe@gmail.co', 'joe@gmail.com'], ['joe@yaho.com', 'joe@yahoo.com'], ['joe@hotmial.com', 'joe@hotmail.com'], ['joe@outlok.com', 'joe@outlook.com'], ['joe@icloud.con', 'joe@icloud.com'], ['joe@mywork.con', 'joe@mywork.com']];
const FINE = ['joe@gmail.com', 'JOE@Gmail.com', 'joe+bets@gmail.com', 'joe.b@mail.yahoo.co.uk', 'joe@ymail.com', 'joe@me.com', 'joe@aol.com', 'joe@school.edu', 'joe@company.co', 'joe@mail.com', 'joe@gmx.com', 'joe@live.com', 'joe@proton.me', 'joe@att.net', 'joe@msn.com', 'joe@comcast.net', "o'neil@gmail.com", 'joe@yahoo.ca', 'joe@hotmail.co.uk', 'joe@outlook.fr', 'joe@googlemail.com'];
const forget = p => p.evaluate(() => localStorage.clear());
const said = p => p.locator('.er').last().innerText().catch(() => '');
const parts = {
  async box(p, T) {
    for (const u of ['/', '/features', '/free-ev-bets', '/plans', '/tools/ev-calculator', '/guides/what-is-ev-betting', '/course', '/join', '/join?plan=pro', '/join?plan=alpha&yr=1']) {
      await p.goto(B + u); const f = p.locator('form').filter({ has: p.locator('input[type=email]') }).last(), i = f.locator('input[type=email]'); await i.waitFor();
      for (const [v, m] of u === '/' ? BADS : BADS.slice(0, 3)) { await i.fill(v); await f.locator('button.btn').click(); ok(`${T} ${u} "${v}" says why`, (await said(p)).includes(m), await said(p)); ok(`${T} ${u} "${v}" stays put`, !/welcome|app/.test(new URL(p.url()).pathname)); }
      const r = await p.locator('.er').last().boundingBox(); ok(`${T} ${u} message fits`, r.x >= 0 && r.x + r.width <= p.viewportSize().width);
      await i.fill('x'); ok(`${T} ${u} message clears when typing`, await p.locator('.er').count() === 0);
    }
  },
  async typo(p, T) {
    await p.goto(B); const w = await p.evaluate(([t, f]) => [...t.filter(([a, b]) => mailFix(a) !== b).map(x => x[0] + '>' + mailFix(x[0])), ...f.filter(a => mailFix(a) !== null || mailBad(a)).map(a => 'good email flagged: ' + a + '>' + mailFix(a) + mailBad(a))], [TYPO, FINE]);
    ok(T + ' typos caught, good emails left alone', !w.length, w.join(' | '));
    const i = p.locator('#hero input[type=email]'), go = p.locator('#hero .join .btn');
    await i.fill('joe@gmail.con'); await go.click(); ok(T + ' asks about the typo', /Did you mean joe@gmail\.com/.test(await said(p))); await p.locator('[data-yes]').click(); await p.waitForURL('**/welcome'); ok(T + ' typo fixed on the way in', /joe@gmail\.com/.test(await p.locator('.who').innerText()));
    await forget(p); await p.goto(B); await i.fill('joe@gmail.co'); await go.click(); await p.locator('[data-no]').click(); await p.waitForURL('**/welcome'); ok(T + ' can keep an odd email', /joe@gmail\.co\b/.test(await p.locator('.who').innerText()));
  },
  async moves(p, T) {
    const i = p.locator('#hero input[type=email]'), go = p.locator('#hero .join .btn'); let hits = 0; p.on('framenavigated', f => { if (f === p.mainFrame() && /welcome/.test(f.url())) hits++; });
    await p.goto(B); await i.fill('  Joe@Gmail.com '); await go.dblclick(); await p.waitForURL('**/welcome'); await p.waitForTimeout(500); ok(T + ' double click joins once', hits === 1, hits); ok(T + ' spaces are trimmed', /as Joe@Gmail\.com\./.test(await p.locator('.who').innerText()));
    await p.reload(); ok(T + ' refresh keeps you in onboarding', await p.getByText('3 days of free Pro left').isVisible()); await p.goBack(); await p.locator('#hero h1').waitFor(); await p.waitForTimeout(400); ok(T + ' Back does not leave a dead button', await p.locator('#hero [aria-busy]').count() === 0);
    await forget(p); await p.goto(B); await i.fill('enter@gmail.com'); await i.press('Enter'); await p.waitForURL('**/welcome');
    await p.getByRole('button', { name: 'Get started' }).click(); for (const x of ['Beginner', 'OddsJam', 'Short videos']) await p.locator(`[data-o="${x}"]`).click(); await p.reload(); ok(T + ' refresh keeps answers', await p.locator('.op .on').count() === 3 && await p.locator('[data-need]').isEnabled());
    await p.locator('[data-o="None yet"]').click(); ok(T + ' None yet clears the others', await p.locator('[data-q=tools] .on').count() === 1); await p.locator('[data-need]').click();
    for (const x of ['Google', 'Parlays']) await p.locator(`[data-o="${x}"]`).click(); await p.locator('[data-need]').click(); await p.locator('#st').selectOption('Texas'); await p.locator('[data-need]').click();
    const save = p.locator('.stk .btn'); await p.locator('[data-b=fanduel]').click(); await p.evaluate(() => scrollTo(0, document.body.scrollHeight)); await p.waitForTimeout(500); const a = await save.boundingBox(), q = await p.locator('.quiet').boundingBox(), l = await p.locator('.bk').last().boundingBox();
    ok(T + ' Save button covers nothing at the bottom', a.y >= l.y + l.height - 1 && q.y >= a.y + a.height - 1, JSON.stringify([a, q, l])); await save.click();
    await p.getByRole('button', { name: 'Start the tour' }).click(); await p.locator('.tip').waitFor(); await p.reload(); await p.locator('.tip').waitFor(); await p.locator('[data-skip]').click(); ok(T + ' tour can be skipped', await p.locator('.tip').count() === 0);
    const out = async () => { await p.goto('about:blank'); await p.goto(B + '/app#settings'); await p.locator('[data-logout]').click(); await p.locator('#hero h1').waitFor(); };
    await out(); await i.fill('ENTER@gmail.com'); await go.click(); ok(T + ' a known email is told to log in', /already have an account/.test(await said(p))); await p.locator('[data-yes]').click(); await p.waitForURL('**/app**'); await p.locator('.list .play').first().waitFor(); ok(T + ' and lands on bets, no onboarding', true);
    await out(); await i.fill('second@gmail.com'); await go.click(); await p.waitForURL('**/welcome'); ok(T + ' a new email starts fresh', await p.evaluate(() => { const m = JSON.parse(localStorage['smmock.me']); return m.email === 'second@gmail.com' && !m.books.length && !m.state; }));
  },
  async paid(p, T) {
    for (const [u, due, name] of [['/join?plan=pro', '$0', 'Pro'], ['/join?plan=pro&yr=1', '$879', 'Pro'], ['/join?plan=alpha', '$0', 'Alpha'], ['/join?plan=alpha&yr=1', '$2,199', 'Alpha']]) {
      await p.goto(B + u); await forget(p); await p.reload(); ok(`${T} ${u} due`, await p.locator('.tot b').innerText() === due); await p.locator('input[type=email]').fill('pay@gmail.com'); await p.locator('form .btn').dblclick(); await p.waitForURL('**/welcome');
      ok(`${T} ${u} welcomes a ${name} member`, await p.getByText(name + ' member').isVisible()); ok(`${T} ${u} never says free Pro`, !/free Pro/i.test(await p.locator('main').innerText()));
    }
    for (const u of ['/join?plan=nope', '/join?plan=core', '/join?plan=']) { await p.goto(B + u); ok(`${T} ${u} is the free page`, /start free/i.test(await p.locator('h1').innerText())); }
  },
  async nosave(p, T) {
    await p.addInitScript(() => { Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } }); });
    await p.goto(B + '/oneclick'); await p.locator('#hero input[type=email]').fill('priv@gmail.com'); await p.locator('#hero .join .btn').click(); await p.waitForURL('**/welcome'); await p.getByRole('button', { name: 'Get started' }).click(); ok(T + ' works with saving blocked', await p.locator('.q').count() === 3);
  }
};
(async () => {
  const br = [['chrome', await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true })]];
  if (process.env.WK) br.push(['safari', await webkit.launch({ executablePath: process.env.WK, headless: true })]); else console.log('NOTE: Safari-type browser not tested');
  const jobs = br.flatMap(([bn, b]) => [[1440, 900, 0], [390, 664, 1], [320, 568, 1]].flatMap(([w, h, m]) => Object.entries(parts).filter(([k]) => w !== 320 || k === 'moves').map(([k, f]) => [bn, b, w, h, m, k, f])));
  await Promise.all([...Array(8)].map(async () => {
    for (let j; (j = jobs.shift());) {
      const [bn, b, w, h, m, k, f] = j, c = await b.newContext({ viewport: { width: w, height: h }, isMobile: !!m, hasTouch: !!m }), one = await c.addInitScript(() => { try { localStorage.setItem('smmock.one', '1'); } catch {} }) /* this one tests the one-click idea; check-launch.cjs tests the launch version */, p = await c.newPage(), er = [], T = `${bn} ${w} ${k}`; p.setDefaultTimeout(9000); p.on('pageerror', e => er.push(e.message));
      try { await f(p, T); } catch (e) { ok(T + ' run', false, e.message.slice(0, 300)); }
      ok(T + ' no page errors', !er.length, er[0]); await c.close();
    }
  }));
  console.log('CHECKS', n, 'FAILS', bad);process.exit(bad?1:0);
})();
