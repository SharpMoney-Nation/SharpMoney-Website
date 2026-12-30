// Log-in stand-in, and the one-click idea's join and pay pages. On the launch version, joining and paying open the pop-ups. Nothing here is sent anywhere.
const jq = new URLSearchParams(location.search), jump = LAUNCH && !jq.has('login') && (['pro', 'alpha'].includes(jq.get('plan')) ? `/plans?get=${jq.get('plan')}${jq.get('yr') === '1' ? '&yr=1' : ''}${jq.has('up') ? '&up=1' : ''}` : `/${jq.get('email') ? '?email=' + encodeURIComponent(jq.get('email')) : ''}#join`);
if (jump) location.replace(jump); else {
const q = new URLSearchParams(location.search), esc = s => String(s).replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
const me = store.get('me', {}), up = me.done && (q.has('up') || ['pro', 'alpha'].includes(q.get('plan'))), login = q.has('login');
const want = ['pro', 'alpha'].includes(q.get('plan')) ? q.get('plan') : null, yr = q.get('yr') === '1';
const N = { pro: 'Pro', alpha: 'Alpha' }, PR = { pro: ['$79.99', '$879'], alpha: ['$199.99', '$2,199'] };
// Whop adds a 5% buyer fee to monthly plans (77 real bills, Nov 20 to Dec 29 2026). The one full-price yearly bill had none. Sales tax depends on the state.
const FEE = { pro: ['$4.00', '$83.99'], alpha: ['$10.00', '$209.99'] };
const PILLS = '<div class="ps"><span class="pill t1">Gold</span><span class="pill t2">Silver</span><span class="pill t3">Bronze</span></div>';
const LOGO = '<a href="/" aria-label="SharpMoney"><img class="lg" src="img/brand/sm-logo.png" alt="SharpMoney"></a>';
const box = `<input type="email" name="email" required placeholder="Your email" aria-label="Your email" autocomplete="email" inputmode="email" autocapitalize="none" spellcheck="false" enterkeyhint="go" value="${esc(q.get('email') || (login || up ? me.email || '' : ''))}">`;
const price = want && PR[want][+yr], trial = want && !yr && !(up && ['pro', 'alpha'].includes(store.get('plan', 'free'))), due = want && (yr ? price : FEE[want][1]), word = trial ? 'Start free trial' : 'Pay ' + due;
$('#m').innerHTML = LOGO + (login ? `<h1>Log in</h1><form>${box}<button class="btn">Log in</button></form>`
  : want ? `<h1>Get ${N[want]}</h1><form>${up ? `<div class="card ml"><span class="lab">Your account</span><strong>${esc(me.email)}</strong></div>` : box}<div class="card bill"><div><span>${N[want]}, ${yr ? 'yearly' : 'monthly'}</span><b>${price}</b></div>${yr ? '' : `<div><span>Whop fee, 5%</span><b>${FEE[want][0]}</b></div>`}${trial ? `<div class="g"><span>3-day free trial</span><b>−${due}</b></div>` : ''}<div class="tot"><span>Due today</span><b>${trial ? '$0' : due}</b></div><div class="then"><span>${trial ? 'After 3 days' : 'Renews'}</span><b>${due} / ${yr ? 'year' : 'month'}</b></div><small>Some states add sales tax.</small></div><div class="card ml"><span class="lab">Card (made up)</span><strong class="num">•••• 4242</strong></div><button class="btn">${word}</button>${AGREE(word)}</form><a class="quiet" href="/plans${up ? '?up=1' : ''}">Back to plans</a>`
  : `${PILLS}<h1>Start free</h1><form>${box}<button class="btn">Start free</button>${AGREE('Start free')}</form><a class="quiet" href="/join?login=1">Log in</a>`);
$('form').noValidate = true; if (login) $('form').dataset.login = 1;
mailForm($('form'), v => {
  if (up) v = me.email;
  if (login && v.toLowerCase() !== (me.email || '').toLowerCase()) { $('#m').innerHTML = `${LOGO}<h1>No plan on this email</h1><div class="card ml"><span class="lab">You typed</span><strong>${esc(v)}</strong></div><a class="btn" href="/join?email=${encodeURIComponent(v)}">${SF} with it</a><a class="quiet" href="/join?login=1">Try another email</a>`; return; }
  if (login && me.out) store.set('me', { ...me, done: true, out: false });
  if (want) store.set('hello', want);
  goIn(v, want);
}, want ? `/join?plan=${want}${yr ? '&yr=1' : ''}&up=1` : '');
}
