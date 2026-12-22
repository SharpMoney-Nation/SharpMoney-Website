// ============================================================================
// Guide articles data — add new articles here
// ============================================================================

export interface GuideArticle {
  slug: string;
  title: string;
  headline: string; // H1 on the page (can differ from SEO title)
  description: string;
  metaTitle: string; // SEO title
  metaDescription: string;
  keywords: string[];
  publishedAt: string; // ISO date
  updatedAt: string;
  readTime: string;
  category: "beginner" | "strategy" | "tools";
  categoryLabel: string;
  relatedTools: { name: string; slug: string }[];
  content: string; // HTML content
}

// ============================================================================
// All articles
// ============================================================================
export const ARTICLES: GuideArticle[] = [
  {
    slug: "what-is-ev-betting",
    title: "What is +EV Betting?",
    headline:
      "What is +EV Betting? A Complete Beginner's Guide to Expected Value in Sports Betting",
    description:
      "Learn what +EV (positive expected value) betting is, how it works, and how to tell when a sportsbook's price is better than it should be.",
    metaTitle:
      "What is +EV Betting? Expected Value Sports Betting Explained (2026)",
    metaDescription:
      "Learn what +EV (positive expected value) betting is, how it works, and how to spot a price that is better than it should be. Free guide with worked examples.",
    keywords: [
      "what is ev betting",
      "what is plus ev betting",
      "what is expected value sports betting",
      "+ev betting explained",
      "positive expected value betting",
      "ev betting meaning",
      "what does ev mean in sports betting",
      "how does expected value work in betting",
      "is ev betting profitable",
      "how to bet on sports profitably",
      "sports betting expected value",
      "ev sports betting explained",
      "sharp betting strategy",
      "how to win at sports betting",
      "mathematical sports betting",
      "plus ev meaning",
      "+ev meaning sports betting",
      "expected value formula sports betting",
      "ev betting for beginners",
    ],
    publishedAt: "2026-03-14",
    updatedAt: "2026-12-21",
    readTime: "8 min read",
    category: "beginner",
    categoryLabel: "Beginner Guide",
    relatedTools: [
      { name: "EV Calculator", slug: "ev-calculator" },
      { name: "No-Vig Calculator", slug: "no-vig-calculator" },
      { name: "Odds Converter", slug: "odds-converter" },
    ],
    content: `
<p>Here's the uncomfortable truth about sports betting: <strong>most people lose money over time</strong>. Not because they're dumb. Not because they don't watch enough games. The sportsbook builds its cut into every price, so an average bet at an average price loses a little.</p>

<p>+EV bettors start with a different question. They don't ask who will win the game. They ask: <strong>is this price better than it should be?</strong></p>

<p>That's +EV betting. It gives you a real way to judge a bet before you place it. It does not promise a profit.</p>

<h2>What Does +EV Mean?</h2>

<p>EV stands for <strong>Expected Value</strong>. It's the average amount you expect to win (or lose) per bet over the long run. When a bet has <em>positive</em> expected value (+EV), it means the payout is higher than the actual risk — the odds are in your favor.</p>

<p>Think of it like this: a casino has a small edge on almost every game it offers. It loses plenty of hands, but the edge adds up over many of them. +EV betting tries to put that small edge on your side.</p>

<h2>How Expected Value Works — A Simple Example</h2>

<p>Let's say you flip a fair coin. Heads or tails, 50/50. Someone offers you a bet:</p>

<ul>
<li>You bet $100</li>
<li>If heads, you win $120</li>
<li>If tails, you lose $100</li>
</ul>

<p>Should you take it? Let's do the math:</p>

<p><strong>EV = (Win Probability × Profit) − (Loss Probability × Loss)</strong></p>
<p>EV = (0.50 × $120) − (0.50 × $100)</p>
<p>EV = $60 − $50 = <strong>+$10 per bet</strong></p>

<p>That's a +EV bet. You won't win every flip, but over 100, 500, or 1,000 flips, your average should move toward +$10 per bet.</p>

<p>Now apply that same logic to sports betting. Instead of a coin flip, you're looking at sportsbook odds — and asking whether the price they're offering is better than the true probability of the outcome.</p>

<h2>How +EV Bettors Think Differently</h2>

<p>Most bettors think like this: "I think the Lakers will win tonight, so I'll bet on them." They're making decisions based on gut feelings, fandom, or what some handicapper said on Twitter.</p>

<p>+EV bettors think differently: "The sportsbook has this line at +150, but the true odds are closer to +130. That gap is my edge."</p>

<p>Here's the key difference:</p>

<ul>
<li><strong>Traditional bettors</strong> try to predict who wins</li>
<li><strong>+EV bettors</strong> find bets where the price is wrong</li>
</ul>

<p>You don't need to be right every time. You don't need to know anything about the teams. You need to keep betting only when the price is in your favor, and give it enough bets for the edge to show.</p>

<h2>How Sportsbooks Set Odds (And Where the Edge Comes From)</h2>

<p>To understand +EV betting, you need to understand how sportsbooks make money. It comes down to one word: <strong>vig</strong> (also called "juice").</p>

<p>The house doesn't need to be smarter than you. They just need to charge you more than the bet is worth.</p>

<p>Here's a simple example. A true 50/50 coin flip should be priced at +100 on both sides (even money). But a sportsbook will price it at <strong>-110 on both sides</strong>. At -110, you're risking $110 to win $100 — each side implies a 52.4% chance, which adds up to 104.8%. That extra 4.8% is the vig. It's how the book gets paid when both sides are bet evenly.</p>

<p>Now here's where it gets interesting: <strong>sportsbooks don't all agree on the price</strong>. There are 20+ legal sportsbooks in the US, and they each set their own odds. When one book's price is significantly different from the "true" market price, that's where +EV opportunities appear.</p>

<p>The "true" price is typically set by the <strong>sharpest books</strong> — Pinnacle, Circa, and Bookmaker — these are the sportsbooks that accept the biggest bets from professional bettors. Their lines represent the consensus of where the smart money is. When a retail sportsbook like DraftKings or FanDuel has a line that differs from the sharp books, that's often a +EV bet.</p>

<h2>A Real-World +EV Betting Example</h2>

<p>Let's say you're looking at an NFL game. First, you check the <strong>sharp book</strong> to find the true probability:</p>

<ul>
<li><strong>Pinnacle</strong> has the Bears moneyline at <strong>+130 / -150</strong></li>
</ul>

<p>Important: you can't just use +130 as the true odds — that line still has vig in it. You need <em>both sides</em> of Pinnacle's line and then <a href="/tools/no-vig-calculator">strip the vig</a> to find the real probability.</p>

<ul>
<li>+130 implies 43.5%</li>
<li>-150 implies 60.0%</li>
<li>Total: 103.5% (the extra 3.5% is Pinnacle's vig)</li>
</ul>

<p>After removing the vig, the <strong>true probabilities</strong> are roughly: Bears <strong>42.0%</strong> / Opponent <strong>58.0%</strong>.</p>

<p>Now you check the retail books and find:</p>

<ul>
<li><strong>DraftKings</strong> has the Bears at <strong>+155</strong></li>
</ul>

<p>At +155, DraftKings is pricing the Bears as if they only have a 39.2% chance. But you know the true probability is 42.0%. That gap is where your edge comes from. You're getting paid more than the bet is worth.</p>

<p>One bet like this can still lose. The edge only shows up over hundreds of bets, and only if your fair price was right.</p>

<h2>The EV Formula for Sports Betting</h2>

<p>Here's the exact formula for calculating expected value on any bet:</p>

<p><strong>EV = (True Win Probability × Profit if Win) − (True Loss Probability × Amount Risked)</strong></p>

<p>Using our example above ($100 bet on Bears +155 with a 42.0% true probability after removing the vig):</p>

<ul>
<li>Profit if win: $155</li>
<li>Amount risked: $100</li>
<li>Win probability: 42.0% (0.42)</li>
<li>Loss probability: 58.0% (0.58)</li>
</ul>

<p>EV = (0.42 × $155) − (0.58 × $100)</p>
<p>EV = $65.10 − $58.00 = <strong>+$7.10 per bet</strong></p>

<p>That's a +7.1% EV bet. For every $100 you wager on bets like this, you expect to profit $7.10 on average. That is a large edge for an example. Many real ones are smaller, and any single bet can still lose.</p>

<p>Don't want to do this math by hand? <a href="/tools/ev-calculator">Try our free EV Calculator</a> — plug in your odds and true probability and it does the work for you.</p>

<h2>Why Volume Matters in +EV Betting</h2>

<p>Here's something that trips up beginners: you can place a +EV bet and still lose. In fact, you'll lose plenty of individual bets. That's normal.</p>

<p>The power of +EV betting is in <strong>volume</strong>. It's the law of large numbers — the more bets you place, the closer your actual results get to the expected value.</p>

<p>Think about it this way:</p>

<ul>
<li>Flip a coin 10 times — you might get 7 heads or 3 heads. High variance.</li>
<li>Flip it 10,000 times — you'll be very close to 50/50.</li>
</ul>

<p>The same applies to +EV betting. A single day or week might be negative. Across hundreds or thousands of bets, your results should move closer to your real edge. That is why +EV bettors care about placing many good bets, not a few big ones.</p>

<h2>Is +EV Betting Actually Profitable?</h2>

<p>It can be, but nobody can promise it. Three things have to go right: your fair price is accurate, you get the price you saw, and you place enough bets.</p>

<p>There is some outside evidence. A research team bet real money on soccer for five months by comparing each price with the market average. They made <strong>$957.50 on 265 bets of $50</strong>. Then bookmakers began to limit their accounts, and they had to stop (<a href="https://www.technologyreview.com/2017/10/19/67760/the-secret-betting-strategy-that-beats-online-bookmakers/" target="_blank" rel="noopener noreferrer">MIT Technology Review</a>). That is one small test from years ago, not a forecast.</p>

<p>Luck also matters for longer than most people expect. Say you place flat bets at -110 with a <strong>true 2% edge</strong>. By our math, your chance of still being behind is about:</p>

<ul>
<li><strong>43%</strong> after 100 bets</li>
<li><strong>25%</strong> after 1,000 bets</li>
<li><strong>7%</strong> after 5,000 bets</li>
</ul>

<p>So bet small, track every bet, and only use money you can afford to lose. You can test your own numbers in our free <a href="/tools/bankroll-simulator">bankroll simulator</a>, or read <a href="/guides/is-ev-betting-worth-it">is +EV betting worth it?</a></p>

<h2>How to Find +EV Bets</h2>

<p>You can do it by hand for free. It takes time, because you have to compare many prices and act before they move. Our guide on <a href="/guides/find-positive-ev-bets-for-free">how to find +EV bets for free</a> walks through each step.</p>

<p>Tools make it faster. A no-vig calculator can help you <a href="/tools/no-vig-calculator">strip the vig from any line</a> to reveal the true fair odds. An <a href="/tools/ev-calculator">EV calculator</a> tells you exactly how much edge you have on a given bet. And an <a href="/tools/odds-converter">odds converter</a> helps you compare odds across different formats.</p>

<p>For those who want the full picture — real-time +EV feeds, sharp book data, line movement charts, and Kelly Criterion bet sizing — that's what tools like <a href="https://whop.com/c/pro-7e/websitepro">SharpMoney Pro</a> are built for.</p>

<h2>+EV Betting vs. Traditional Handicapping</h2>

<p>Traditional handicapping means studying teams, matchups, injuries, and trends to predict outcomes. It can work, but it requires deep expertise and even the best handicappers rarely sustain win rates above 55%.</p>

<p>+EV betting is fundamentally different:</p>

<table>
<thead>
<tr><th></th><th>Traditional Handicapping</th><th>+EV Betting</th></tr>
</thead>
<tbody>
<tr><td><strong>Based on</strong></td><td>Predictions & knowledge</td><td>Math & pricing</td></tr>
<tr><td><strong>Need to know the sport?</strong></td><td>Yes, deeply</td><td>No</td></tr>
<tr><td><strong>Volume</strong></td><td>A few bets</td><td>Many small bets</td></tr>
<tr><td><strong>Edge source</strong></td><td>Being smarter than the market</td><td>Finding mispriced lines</td></tr>
<tr><td><strong>Scalability</strong></td><td>Limited by your time</td><td>Limited by how much books let you bet</td></tr>
<tr><td><strong>Consistency</strong></td><td>Varies widely</td><td>Swings a lot in the short run</td></tr>
</tbody>
</table>

<p>You can even bet leagues you've never watched, like Korean baseball or Finnish hockey. You don't need to know the teams. You do need a fair price you can trust, and that is harder to find in small leagues.</p>

<h2>Key Terms Every +EV Bettor Should Know</h2>

<dl>
<dt><strong>Expected Value (EV)</strong></dt>
<dd>The average profit or loss per bet over the long run.</dd>

<dt><strong>Vig (Juice)</strong></dt>
<dd>The sportsbook's built-in commission. It's how they make money on a balanced market.</dd>

<dt><strong>Sharp Books</strong></dt>
<dd>Sportsbooks like Pinnacle, Circa, and Bookmaker that accept large bets and set the most accurate lines.</dd>

<dt><strong>No-Vig Line (Fair Odds)</strong></dt>
<dd>The true odds of an outcome after stripping out the sportsbook's vig. <a href="/tools/no-vig-calculator">Calculate no-vig odds here.</a></dd>

<dt><strong>CLV (Closing Line Value)</strong></dt>
<dd>Whether you got better odds than the closing line. Beating it often is a good sign, but it does not promise a profit.</dd>

<dt><strong>Kelly Criterion</strong></dt>
<dd>A mathematical formula for calculating optimal bet size based on your edge and bankroll. <a href="/tools/kelly-calculator">Try our Kelly Calculator.</a></dd>

<dt><strong>Line Movement</strong></dt>
<dd>When odds change between opening and closing. Understanding why lines move helps you time your bets.</dd>
</dl>

<h2>Getting Started with +EV Betting</h2>

<p>If you're new to +EV betting, here's a simple roadmap:</p>

<ol>
<li><strong>Understand the concept</strong> — You're already doing this by reading this guide.</li>
<li><strong>Learn to read odds</strong> — Use our <a href="/tools/odds-converter">free odds converter</a> to get comfortable with American, Decimal, and Fractional formats.</li>
<li><strong>Practice calculating EV</strong> — Use our <a href="/tools/ev-calculator">EV Calculator</a> to see how different odds and probabilities affect expected value.</li>
<li><strong>Learn about the vig</strong> — Use our <a href="/tools/no-vig-calculator">No-Vig Calculator</a> to see the true fair odds behind any sportsbook line.</li>
<li><strong>Start placing small bets</strong> — Open accounts at multiple sportsbooks so you can always grab the best line.</li>
<li><strong>Scale with volume</strong> — As you get comfortable, increase the number of bets you place per day.</li>
</ol>

<h2>The Bottom Line</h2>

<p>+EV betting is still gambling, but with a clear rule: only bet when the price is better than it should be. You're not trying to predict the future. You're comparing prices.</p>

<p>Most bettors will never learn this. They'll keep chasing parlays and following handicappers. Now you know the difference.</p>

<p>Start small, use the free calculators, and track every bet. Your own record will tell you more than any promise can.</p>
`,
  },
  {
    slug: "beginners-guide-to-sharpmoney",
    title: "A Beginner's Guide to SharpMoney",
    headline:
      "A Beginner's Guide to SharpMoney: How to Use Sharp Book Data, Line Movement & the +EV Engine",
    description:
      "Learn how SharpMoney works — from Pinnacle limits and line movement charts to the +EV engine, Kelly Criterion sizing, and one-click bet links. Everything you need to get started.",
    metaTitle:
      "Beginner's Guide to SharpMoney — Sharp Books, Line Movement & +EV Tools (2026)",
    metaDescription:
      "Complete beginner's guide to SharpMoney. Learn how the +EV engine finds mispriced bets using Pinnacle limits, line movement, no-vig odds, and Kelly Criterion — plus how to use every feature.",
    keywords: [
      "sharpmoney guide",
      "how to use sharpmoney",
      "sharpmoney review",
      "sharpmoney tutorial",
      "sharpmoney +ev tool",
      "pinnacle limits betting",
      "what are pinnacle limits",
      "line movement sports betting",
      "line movement explained betting",
      "how to read line movement",
      "sharp books sports betting",
      "what is a sharp sportsbook",
      "pinnacle sports betting",
      "closing line value explained",
      "CLV sports betting",
      "kelly criterion sports betting",
      "no vig calculator",
      "+ev engine how it works",
      "sharpmoney pro vs alpha",
      "best +ev betting tool",
      "ev betting software",
      "sports betting tools",
      "how to find +ev bets",
      "sharpmoney beginner",
    ],
    publishedAt: "2026-03-14",
    updatedAt: "2026-12-21",
    readTime: "12 min read",
    category: "beginner",
    categoryLabel: "Beginner Guide",
    relatedTools: [
      { name: "EV Calculator", slug: "ev-calculator" },
      { name: "No-Vig Calculator", slug: "no-vig-calculator" },
      { name: "Kelly Calculator", slug: "kelly-calculator" },
    ],
    content: `
<p>So you've heard about +EV betting. Maybe you've even read our <a href="/guides/what-is-ev-betting">guide on what +EV betting is</a>. Now you're wondering: <strong>how does SharpMoney actually help me do this?</strong></p>

<p>This guide walks you through every core concept behind the SharpMoney platform — from sharp books and Pinnacle limits to line movement charts, the +EV engine, and how it all comes together to help you look for +EV bets.</p>

<h2>What Is SharpMoney?</h2>

<p>SharpMoney is a +EV betting platform that scans <strong>20+ sportsbooks in real time</strong> — including sharp books, retail books, exchanges, and prediction markets — to find bets where the price is in your favor.</p>

<p>Instead of trying to predict who wins a game, SharpMoney tells you when a sportsbook's odds are mispriced compared to the true market value. You don't need to know anything about the teams, the players, or the sport. You just need to follow the math.</p>

<p>The platform does the heavy lifting — finding the bets, calculating your edge, sizing your wagers, and linking you directly to the sportsbook's bet slip. Your job is to show up, review the feed, and place the bets.</p>

<h2>Sharp Books: The Foundation of Everything</h2>

<p>To understand SharpMoney, you first need to understand what makes a sportsbook "sharp."</p>

<p>Not all sportsbooks are created equal. <strong>Retail books</strong> like DraftKings, FanDuel, and BetMGM are designed for recreational bettors. They run promotions, boost parlays, and generally have softer lines — meaning their odds are less precise.</p>

<p><strong>Sharp books</strong> — primarily <strong>Pinnacle</strong>, <strong>Circa</strong>, and <strong>Bookmaker</strong> — are fundamentally different. These sportsbooks:</p>

<ul>
<li>Accept massive bets from professional bettors (sometimes $50,000+ on a single wager)</li>
<li>Don't limit or ban winning players</li>
<li>Set their lines based on where the smartest money in the world is going</li>
<li>Have the tightest vig (lowest margins) in the industry</li>
</ul>

<p>Because sharp books take huge action from the sharpest bettors on the planet, their lines are considered the <strong>closest thing to the "true" price</strong> of any sporting event. When Pinnacle says a team has a 55% chance of winning, that's the consensus of billions of dollars in professional betting activity.</p>

<p>This is why SharpMoney uses sharp book data as the <strong>benchmark for fair value</strong>. When a retail book like DraftKings has a line that differs significantly from Pinnacle's, that gap is often a +EV opportunity.</p>

<h2>What Are Pinnacle Limits?</h2>

<p>You'll see the term "Pinnacle limits" referenced a lot in SharpMoney. Here's what it means and why it matters.</p>

<p>Pinnacle has dynamic bet limits — the maximum amount you can wager on a given market. These limits start low when a line first opens and <strong>increase as more money flows in</strong> and the line becomes more efficient.</p>

<ul>
<li><strong>Low limits</strong> = the line just opened, hasn't been tested by much money yet, and may still be soft (less reliable)</li>
<li><strong>High limits</strong> = heavy professional action has shaped the line, making it a strong indicator of true probability</li>
</ul>

<p>Why does this matter for you? Because <strong>not all +EV bets are created equal</strong>. A bet that shows +5% EV against a low-limit Pinnacle line is less trustworthy than one showing +3% EV against a high-limit line. High limits mean the sharp market has spoken with real money — you can trust that price.</p>

<p>SharpMoney displays Pinnacle limits right in the tool so you can filter and prioritize bets backed by the strongest market data. Many experienced +EV bettors set a minimum Pinnacle limit threshold in their filters to avoid betting against lines that haven't been fully shaped yet.</p>

<h2>Line Movement: Reading the Story Behind the Odds</h2>

<p>Odds aren't static. From the moment a line opens to when the game starts, the numbers move — and those movements tell a story.</p>

<p><strong>Line movement</strong> is simply the change in odds over time. Understanding <em>why</em> lines move is one of the most important skills in +EV betting.</p>

<h3>Why Do Lines Move?</h3>

<p>Lines move for two main reasons:</p>

<ol>
<li><strong>Sharp money</strong> — Professional bettors place large wagers, and sportsbooks adjust the line in response. If Pinnacle's line on the Bears moves from +130 to +120, it means sharp bettors are backing the Bears, and the market is pricing them as more likely to win.</li>
<li><strong>News and information</strong> — Injuries, weather, lineup changes, and other factors can cause lines to shift. A star player being ruled out will move the line significantly.</li>
</ol>

<h3>How to Read Line Movement in SharpMoney</h3>

<p>SharpMoney includes <strong>line movement charts</strong> that show how odds have changed over time across multiple sportsbooks. Here's what to look for:</p>

<ul>
<li><strong>Line moving in your direction</strong> — If you're considering a bet on the Bears +155 and you see that sharp books have moved the Bears from +140 to +130 (meaning the market is becoming <em>more</em> confident in the Bears), that's <strong>confirmation</strong>. The sharp money agrees with your side.</li>
<li><strong>Line moving against you</strong> — If the sharp line is moving <em>away</em> from your bet (say the Bears are drifting from +130 to +145), that's a warning sign. The market may be telling you the edge isn't real — or the line you're looking at on the retail book is stale and about to correct.</li>
<li><strong>Stable, high-limit lines</strong> — A line that hasn't moved much and has high Pinnacle limits is a strong, well-tested price. +EV bets against stable sharp lines tend to be the most reliable.</li>
</ul>

<p>Before placing any bet, checking the line movement chart takes seconds and can save you from betting into a stale or unreliable line. It's one of the simplest habits that separates profitable bettors from everyone else.</p>

<h2>The +EV Engine: How SharpMoney Finds Your Bets</h2>

<p>At the heart of SharpMoney is the <strong>+EV engine</strong> — the real-time system that does the work of comparing odds across every sportsbook to find mispriced bets.</p>

<p>Here's how it works, step by step:</p>

<ol>
<li><strong>Pulls live odds from 20+ sportsbooks</strong> — Retail books, sharp books, exchanges, and prediction markets. Every line, every market, every sport — updated constantly.</li>
<li><strong>Determines the "true" price</strong> — Using sharp book data (primarily Pinnacle), the engine strips the vig from the line to calculate the <a href="/tools/no-vig-calculator">no-vig fair odds</a> — the actual probability of each outcome.</li>
<li><strong>Compares every available bet to the true price</strong> — When a retail book like DraftKings or FanDuel is offering better odds than the true price, the engine flags it as +EV.</li>
<li><strong>Calculates your edge</strong> — Each bet shows its <strong>EV%</strong>, which tells you exactly how much mathematical edge you have. A 5% EV bet means that for every $100 wagered, you expect to profit $5 on average.</li>
<li><strong>Surfaces the opportunity in your feed</strong> — All +EV bets appear in a clean, filterable feed sorted by edge, sport, sportsbook, and market type.</li>
</ol>

<p>The engine runs continuously. As lines shift throughout the day, new +EV opportunities appear and old ones disappear. Speed matters — which is why SharpMoney is built to be one of the <strong>fastest +EV engines in the industry</strong>.</p>

<h2>No-Vig Fair Odds: The True Price</h2>

<p>We've mentioned "stripping the vig" a few times. Let's break down exactly what this means.</p>

<p>Every sportsbook line has <strong>vig</strong> (juice) built in — it's the sportsbook's commission. A standard -110 / -110 line implies each side has a 52.4% chance, which totals 104.8%. That extra 4.8% is the vig.</p>

<p>To find the <strong>true probability</strong>, you need to remove the vig from both sides of the line. This is called <strong>devigging</strong>. After devigging, the probabilities add up to exactly 100% — giving you the market's actual assessment of each outcome.</p>

<p>SharpMoney does this automatically using sharp book lines. But if you ever want to do it manually, you can use our <a href="/tools/no-vig-calculator">free No-Vig Calculator</a> — plug in both sides of a sportsbook's line and it strips the vig for you using industry-standard methods (multiplicative, additive, Shin, and power).</p>

<p>Understanding no-vig odds is essential because it's the foundation of how we determine whether a bet has positive expected value. If the no-vig fair odds say a team has a 42% chance of winning, and a sportsbook is paying you as if they only have a 38% chance, that gap is where your edge comes from.</p>

<h2>EV% — Your Edge on Every Bet</h2>

<p>Every bet in the SharpMoney feed shows its <strong>EV%</strong> (Expected Value percentage). This is the single most important number in the tool.</p>

<p>EV% tells you how much mathematical edge you have on a bet. Here's how to think about it:</p>

<ul>
<li><strong>3% EV</strong> — For every $100 bet, you expect to profit $3 on average</li>
<li><strong>5% EV</strong> — You expect $5 per $100</li>
<li><strong>10% EV</strong> — You expect $10 per $100 (these are rare and often a mistake, so check them twice)</li>
</ul>

<p>Higher EV% doesn't always mean a better bet, though. Context matters:</p>

<ul>
<li>A 3% EV bet backed by a high-limit Pinnacle line and confirming line movement is often <strong>more reliable</strong> than a 10% EV bet on a low-limit market where the line hasn't been tested</li>
<li>Some bettors set a minimum EV% filter (say 2% or 3%) to focus only on the strongest opportunities</li>
<li>Others cast a wide net with 1%+ to maximize volume</li>
</ul>

<p>The right approach depends on your bankroll, available time, and risk tolerance. Be patient. Even with a real 2% edge, about one bettor in four is still behind after 1,000 bets at -110, by our math.</p>

<p>Want to calculate EV on your own? Use our <a href="/tools/ev-calculator">free EV Calculator</a>.</p>

<h2>Kelly Criterion: How Much to Bet</h2>

<p>Finding +EV bets is only half the equation. The other half is <strong>how much to bet</strong> on each one — and getting this wrong can blow up your bankroll even when the edge is real.</p>

<p>The <strong>Kelly Criterion</strong> is a mathematical formula that calculates the optimal bet size based on two things:</p>

<ol>
<li>Your <strong>edge</strong> (the EV%)</li>
<li>The <strong>odds</strong> you're getting</li>
</ol>

<p>The formula outputs the percentage of your bankroll you should risk on a given bet. Bigger edge and better odds = larger bet. Smaller edge = smaller bet.</p>

<p>SharpMoney calculates Kelly sizing for every bet in the feed automatically. You just enter your bankroll size and the tool tells you exactly how much to wager.</p>

<p>A few tips from experienced bettors:</p>

<ul>
<li><strong>Use fractional Kelly</strong> — Full Kelly can be aggressive. Most pros use half-Kelly or quarter-Kelly to reduce variance while still capturing the edge. This means you bet half (or a quarter) of what Kelly recommends.</li>
<li><strong>Never over-bet</strong> — Consistently risking too much on a single bet increases your risk of ruin. Even with a genuine edge, variance is real. Protect your bankroll.</li>
<li><strong>Stay consistent</strong> — Use Kelly sizing on every bet, not just the ones you "feel good" about. The whole point of +EV betting is removing emotion from the equation.</li>
</ul>

<p>Try it yourself with our <a href="/tools/kelly-calculator">free Kelly Criterion Calculator</a>.</p>

<h2>One-Click Bet Links & Speed</h2>

<p>In +EV betting, <strong>speed matters</strong>. Lines move fast — sometimes within minutes of the engine finding an edge. The longer you wait, the more likely the line corrects and the edge disappears.</p>

<p>SharpMoney includes <strong>one-click deep links</strong> on every bet. Click the link and you're taken directly to the sportsbook's bet slip with the bet pre-populated. No searching for the game, no navigating menus — just click and place.</p>

<p>This isn't a gimmick. On a busy day, you might place 20, 50, or even 100+ bets. Saving 30 seconds per bet adds up to hours of time saved — and more importantly, it means you're getting to the bet before the line moves.</p>

<h2>Filters: Dialing In Your Feed</h2>

<p>Not every +EV bet is relevant to you. Maybe you only have accounts at certain sportsbooks. Maybe you prefer higher EV% bets. Maybe you only bet on specific sports or markets.</p>

<p>SharpMoney has the <strong>most advanced filter system in the industry</strong>, letting you customize exactly what shows up in your feed:</p>

<ul>
<li><strong>EV% threshold</strong> — Only show bets above a certain edge (e.g., 3%+)</li>
<li><strong>Pinnacle limits</strong> — Filter by minimum Pinnacle limit to focus on well-tested lines</li>
<li><strong>Sportsbooks</strong> — Only show bets on books where you have an account</li>
<li><strong>Market types</strong> — Moneylines, spreads, totals, player props, alternate lines, and more</li>
<li><strong>Sports and leagues</strong> — NFL, NBA, MLB, NHL, soccer, tennis, and dozens more</li>
<li><strong>Per-book thresholds</strong> — Set different EV% minimums for different sportsbooks</li>
</ul>

<p>The more dialed in your filters, the more relevant your feed. Take time to set them up well.</p>

<h2>Closing Line Value (CLV): A Useful Check</h2>

<p>Here's a concept that most bettors never learn, but it's one of the <strong>most useful numbers</strong> you can track in +EV betting: <strong>Closing Line Value (CLV)</strong>.</p>

<p>CLV measures whether you got better odds than the <strong>closing line</strong> — the final odds right before the game starts. The closing line is considered the most efficient price because it's been shaped by all available information and professional betting action.</p>

<p>Here's why CLV matters:</p>

<ul>
<li>If you consistently <strong>beat the closing line</strong> (got better odds than the close), that's a good sign your process is sound, even during a losing streak. It is not proof of profit.</li>
<li>If you consistently <strong>get worse odds than the close</strong>, that's a warning sign, even if you're on a hot streak right now</li>
<li>The posted close still has the book's cut in it. For a fair test, <a href="/tools/no-vig-calculator">remove the vig</a> from the closing line first.</li>
</ul>

<p>Example: You bet the Bears at +155 in the morning. By game time, the closing line is Bears +140. You beat the close by 15 cents. That's positive CLV. Doing it again and again is a better sign than one winning week.</p>

<p>This is why experienced +EV bettors don't obsess over daily wins and losses. They track their CLV. CLV can tell you sooner than your profit whether you're getting good prices. Just don't treat it as a promise. Our <a href="/guides/closing-line-value">closing line value guide</a> shows how to work it out.</p>

<h2>A Day in the Life of a SharpMoney Member</h2>

<p>Wondering what the daily workflow actually looks like? Here's a typical day for a SharpMoney Pro member:</p>

<h3>Morning</h3>
<ul>
<li>Open SharpMoney. The +EV feed is already populated with mispriced bets across 20+ sportsbooks.</li>
<li>Filter by EV% (say 3%+), your preferred sportsbooks, and market types.</li>
<li>Check line movement charts — see which bets have lines moving in your direction (confirmation) or against (caution).</li>
<li>Kelly Criterion tells you exactly how much to bet on each play.</li>
</ul>

<h3>Throughout the Day</h3>
<ul>
<li>New +EV opportunities surface as lines shift. The engine catches them in real time.</li>
<li>One-click deep links take you straight into the bet slip. No searching, no delays.</li>
<li>Place 10, 20, 50+ bets depending on your bankroll and the day's volume.</li>
</ul>

<h3>End of Day</h3>
<ul>
<li>Review what you placed. Track your bets in a tracker like Pikkit to monitor P&L and CLV.</li>
<li>Some months will lose. Your own record shows whether your edge is real.</li>
</ul>

<p>That's it. No gut feelings. No watching games hoping for a cover. Just a system. Show up, follow the math, place the bets, and let volume do the work.</p>

<h2>Common Mistakes New Members Make</h2>

<p>Before you dive in, here are the three most common mistakes — and how to avoid them:</p>

<h3>Mistake #1: Only Betting on Sports You "Know"</h3>
<p>+EV betting isn't about knowing the sport. It's about knowing the price is wrong. You can even bet leagues you've never watched, like Korean baseball or Finnish hockey. You do need a fair price you can trust, and that is harder to find in small leagues.</p>

<h3>Mistake #2: Betting Too Big, Too Fast</h3>
<p>Kelly Criterion exists for a reason. When you're starting out, consider using half-Kelly or quarter-Kelly to reduce variance while you build confidence. The edge is real — but variance is real too. Protect your bankroll first.</p>

<h3>Mistake #3: Skipping Bets Because "It Doesn't Feel Right"</h3>
<p>Check the price and the news first. If both still look right, a gut feeling is not a good reason to skip. A positive EV% is an estimate, not a promise, so any one bet can lose.</p>

<h2>SharpMoney Plans: Core, Pro & Alpha</h2>

<p>SharpMoney offers three tiers, each designed for different levels of experience and commitment:</p>

<h3>Core — FREE</h3>
<p>Best for beginners who want to learn +EV betting with basic tools. You get core +EV tool access, a basic odds screen, basic filters, and community access. You <em>don't</em> get sharp book data, line movement charts, or advanced filters.</p>

<h3>Pro — $79.99/month (Most Popular)</h3>
<p>Best for bettors ready to use professional-grade data to find real value. Full +EV feed, live odds from 20+ books, 3 sharp books (Pinnacle, Circa, Bookmaker), 4 exchanges, line movement charts, Kelly Criterion sizing, one-click bet links, and advanced filters.</p>

<h3>Alpha — $199.99/month (Maximum Edge)</h3>
<p>Everything in Pro <em>plus</em> SharpMoney Signal — a proprietary system with a tracked 55.9% win rate and significant verified profit. Alpha members also get professional handicapped plays, signal strength ratings, and per-book custom thresholds. If you want every possible advantage, this is it.</p>

<p>Not sure which to pick? Start with Core. It's free. You can move up to Pro or Alpha anytime.</p>

<p><a href="/#pricing">View all plans and pricing →</a></p>

<h2>Getting Started: Your First Week Checklist</h2>

<p>Here's exactly what to do in your first week as a SharpMoney member:</p>

<ol>
<li><strong>Set your filters</strong> — Choose the sportsbooks you have accounts with, set your minimum EV% threshold, and select the leagues and market types you want to bet on.</li>
<li><strong>Start with the +EV feed</strong> — Review the bets, check line movement, and note the EV% and Kelly sizing on each.</li>
<li><strong>Place your first +EV bet</strong> — Find a bet with solid EV%, confirmed line movement, and a high Pinnacle limit. Use Kelly sizing. Click the deep link. Place it.</li>
<li><strong>Track everything</strong> — Log every bet in a tracker. Focus on CLV over win/loss rate.</li>
<li><strong>Build the habit</strong> — Check the feed 2–3 times a day. Volume matters. The more +EV bets you place, the faster the math converges.</li>
</ol>

<p>Don't overthink it. The system is designed to do the heavy lifting. You just need to show up and click.</p>

<h2>The Bottom Line</h2>

<p>SharpMoney isn't a magic formula. It's a professional-grade tool that gives you the same data and capabilities that sharp bettors have used to profit for years — packaged in a way that anyone can use.</p>

<p>The concepts behind it are straightforward: use the sharpest books in the world to determine true fair value, compare that to what retail books are offering, and bet when the price is in your favor. Size your bets with Kelly Criterion, track your CLV, and let volume smooth out the variance.</p>

<p>Start small, track every bet, and only use money you can afford to lose.</p>

<p><strong>Ready to start?</strong> <a href="/#pricing">Choose your plan</a> and place your first +EV bet today.</p>
`,
  },
  {
    slug: "sharpmoney-filter-settings-guide",
    title: "SharpMoney Filter Settings Guide",
    headline:
      "SharpMoney Filter Settings Guide: How to Set Up Your +EV Filters by Sport",
    description:
      "Learn how to configure your SharpMoney +EV filter settings for maximum efficiency. Sport-by-sport breakdown of EV thresholds, Pinnacle limits, odds ranges, market types, and bankroll settings.",
    metaTitle:
      "SharpMoney Filter Settings Guide — +EV Filters by Sport (2026)",
    metaDescription:
      "Complete guide to setting up SharpMoney +EV filter settings. Learn the optimal EV%, Pinnacle limit, and odds range settings for NBA, NFL, college basketball, soccer, tennis, NHL, and more.",
    keywords: [
      "sharpmoney filter settings",
      "sharpmoney filters",
      "+ev filter settings",
      "plus ev filter settings",
      "how to set up sharpmoney",
      "sharpmoney settings guide",
      "pinnacle limits filter",
      "ev percentage filter",
      "sports betting filter settings",
      "+ev tool settings",
      "sharpmoney nba settings",
      "sharpmoney college basketball settings",
      "sharpmoney soccer settings",
      "sharpmoney tennis settings",
      "sharpmoney nhl settings",
      "plus ev betting filters",
      "kelly criterion bet sizing",
      "bankroll management sharpmoney",
      "quarter kelly betting",
      "sharpmoney per book settings",
      "advanced ev filters",
      "how to filter ev bets",
      "best ev filter settings",
      "sharpmoney tutorial",
      "sharpmoney walkthrough",
    ],
    publishedAt: "2026-03-14",
    updatedAt: "2026-03-14",
    readTime: "15 min read",
    category: "strategy",
    categoryLabel: "Strategy & Settings",
    relatedTools: [
      { name: "EV Calculator", slug: "ev-calculator" },
      { name: "Kelly Calculator", slug: "kelly-calculator" },
      { name: "No-Vig Calculator", slug: "no-vig-calculator" },
    ],
    content: `
<p>SharpMoney gives you the most customizable +EV filter settings in the industry. But here's the thing — <strong>if your filters aren't dialed in properly, you're either scanning bad plays or missing the ones that actually matter.</strong></p>

<p>This guide walks you through exactly how to set up your filters sport by sport, including EV thresholds, Pinnacle limit minimums, odds ranges, market types, and bankroll settings. These are the same settings that have helped generate over $75,000 in tracked +EV profit.</p>

<p>Use these as a <strong>baseline</strong> — then adjust based on your own experience, risk tolerance, and account limitations.</p>

<h2>Watch the Full Video Walkthrough</h2>

<p>Prefer to watch? Here's the full filter settings tutorial:</p>

<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;margin-bottom:2rem;">
<iframe style="position:absolute;top:0;left:0;width:100%;height:100%;" src="https://www.youtube.com/embed/OXzKX-cFTFs" title="SharpMoney Filter Settings Tutorial" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

<h2>Why Filter Settings Matter</h2>

<p>When you first open SharpMoney, you might see 60, 70, or even 80+ plays on the board. That's overwhelming — and not all of them are worth your time or money.</p>

<p>The goal of your filter settings is to <strong>narrow the board down to only the plays worth looking at</strong>. By the time you're done configuring, you should have maybe 30–40 plays — and out of those, you'll actually place maybe 10–15 after reviewing line movement.</p>

<p>Good filter settings don't just save you time. They save you money by keeping you off low-confidence plays that look like value but aren't.</p>

<h2>The Three Core Filters</h2>

<p>Every sport uses the same three core filter settings. Understanding what each one does is essential before we get into sport-specific configurations:</p>

<h3>1. Odds Range</h3>

<p>This controls the range of odds you're willing to bet on. The recommendation is <strong>+150 to -200</strong> across most sports.</p>

<p>Why cap it at +150? Because anything above +150 implies roughly a 40% win probability or less. While there <em>is</em> value in those ranges, the variance is significantly higher — you'll experience longer losing streaks. If you're comfortable with that, you can extend to +200. But for a smoother ride, +150 is the sweet spot.</p>

<h3>2. Minimum EV%</h3>

<p>This is the minimum expected value percentage a bet needs to show up in your feed. The right threshold depends entirely on the <strong>market type</strong>:</p>

<ul>
<li><strong>Main markets</strong> (spreads, moneylines, totals) → Keep it low (0.5%). These are efficient markets — you won't find 5% or 10% EV plays sitting around on main lines. If you set your EV% filter too high, you'll miss the best main market plays.</li>
<li><strong>Player props</strong> → Higher thresholds (3–5%). Props are less liquid and less efficient, so you need a bigger buffer to trust the edge.</li>
<li><strong>Less liquid sports</strong> (soccer corners, NHL props) → Even higher (2–5%). Less liquidity means less certainty in the true price.</li>
</ul>

<p>The key insight: <strong>a low EV% in an efficient main market is often more trustworthy than a high EV% in a thin prop market.</strong></p>

<h3>3. Minimum Pinnacle Limit (Most Important)</h3>

<p>This is <strong>by far the most important filter setting</strong>. If you only take one thing from this guide, let it be this.</p>

<p><a href="/guides/beginners-guide-to-sharpmoney">Pinnacle</a> is one of the sharpest sportsbooks in the world — they accept large bets from professional bettors and don't limit winners. Their limits are <em>dynamic</em>: they start low when a line opens and increase as more money flows in and the line becomes more efficient.</p>

<p>Here's the logic:</p>

<ul>
<li><strong>$1,000 Pinnacle limit</strong> → The line is still new, hasn't been tested by much professional money, and can be easily manipulated</li>
<li><strong>$3,000+ Pinnacle limit</strong> → Significant professional action has shaped this line — you can trust it as a reliable benchmark for fair value</li>
<li><strong>$10,000–$50,000+ Pinnacle limit</strong> → Extremely efficient market (NFL spreads, for example) — beating the closing line here is a very strong indicator of long-term profit</li>
</ul>

<p>Setting a higher minimum Pinnacle limit means you'll see fewer plays, but the plays you <em>do</em> see are backed by stronger, more reliable market data. It's the difference between betting into a line that's been tested by $500 worth of action vs. $50,000.</p>

<h2>Sport-by-Sport Filter Settings</h2>

<p>Now let's break it down for each sport. These are the baseline settings — adjust based on your own experience.</p>

<h3>NBA — Main Lines</h3>

<table>
<thead><tr><th>Setting</th><th>Value</th></tr></thead>
<tbody>
<tr><td><strong>Markets</strong></td><td>Point spreads, moneylines, total points</td></tr>
<tr><td><strong>Periods</strong></td><td>Full game, 1st half, 1st quarter only</td></tr>
<tr><td><strong>Odds Range</strong></td><td>+150 to -200</td></tr>
<tr><td><strong>Minimum EV%</strong></td><td>0.5%</td></tr>
<tr><td><strong>Min Pinnacle Limit</strong></td><td>$3,000</td></tr>
<tr><td><strong>Show Without Limits</strong></td><td>Yes (allows Circa/Bookmaker devig)</td></tr>
<tr><td><strong>Date Range</strong></td><td>Today only</td></tr>
</tbody>
</table>

<p><strong>Why $3,000 Pinnacle limits?</strong> Markets can be easily manipulated overnight and in early morning when limits are low. The $3,000 threshold typically kicks in around 8–9 AM for totals. Any line movement after that threshold is much more trustworthy.</p>

<p><strong>Why show without limits?</strong> Circa and Bookmaker are also very sharp in the NBA. Toggling this on allows you to see plays devigged against Circa and Bookmaker lines even when Pinnacle limits aren't available yet.</p>

<h3>NBA — Player Props</h3>

<table>
<thead><tr><th>Setting</th><th>Value</th></tr></thead>
<tbody>
<tr><td><strong>Markets</strong></td><td>Points, rebounds, assists, combos (PRA, PR, PA, RA), three-pointers</td></tr>
<tr><td><strong>Odds Range</strong></td><td>+150 to -200</td></tr>
<tr><td><strong>Minimum EV%</strong></td><td>3%</td></tr>
<tr><td><strong>Min Pinnacle Limit</strong></td><td>$500</td></tr>
<tr><td><strong>Show Without Limits</strong></td><td>Yes</td></tr>
<tr><td><strong>Date Range</strong></td><td>Today only</td></tr>
</tbody>
</table>

<p><strong>Why 3% EV for props?</strong> The props market is less liquid than main markets. It's harder to determine and trust the true EV, so you need a bigger buffer. Only showing 3%+ ensures you're looking at plays with a real edge, not noise.</p>

<p><strong>Why $500 Pinnacle limits?</strong> Pinnacle opens most player props at $250 minimum limits, then bumps to $500 a couple hours before game time (usually around when injury reports come out). $500 ensures you're getting the sharper lines. If you want to be more aggressive, you can go $250 — but there's more market manipulation at that level.</p>

<p><strong>Note on limited accounts:</strong> If your sportsbook accounts are limited, consider narrowing props to just points (the most liquid prop market). Steals, blocks, turnovers, and double-doubles are left off because most books won't let you bet meaningful amounts on those.</p>

<h3>College Basketball — Main Lines</h3>

<table>
<thead><tr><th>Setting</th><th>Value</th></tr></thead>
<tbody>
<tr><td><strong>Markets</strong></td><td>Point spreads, moneylines, total points</td></tr>
<tr><td><strong>Periods</strong></td><td>Full game, 1st half</td></tr>
<tr><td><strong>Odds Range</strong></td><td>+150 to -200</td></tr>
<tr><td><strong>Minimum EV%</strong></td><td>0.5%</td></tr>
<tr><td><strong>Min Pinnacle Limit</strong></td><td>$2,000</td></tr>
<tr><td><strong>Show Without Limits</strong></td><td>Yes</td></tr>
<tr><td><strong>Date Range</strong></td><td>Today only</td></tr>
</tbody>
</table>

<p><strong>Why $2,000?</strong> This keeps you off smaller school action where lines are less trustworthy. Small schools might only close at $500–$1,000 Pinnacle limits, which means beating the closing line there is less meaningful. $2,000 focuses you on bigger schools with more liquid, efficient markets. You could even go $3,000 for a more conservative approach.</p>

<p><strong>Important note on college sports:</strong> For college basketball (and college sports in general), <strong>Circa is often sharper than Pinnacle</strong>. Circa is a US-based book and typically takes higher limits on American college sports, while Pinnacle is international (based in Canada) and doesn't get as much college action. That's why showing plays without Pinnacle limits (devigged to Circa/Bookmaker) is especially valuable for college markets.</p>

<h3>Soccer</h3>

<table>
<thead><tr><th>Setting</th><th>Value</th></tr></thead>
<tbody>
<tr><td><strong>Markets</strong></td><td>All main leagues</td></tr>
<tr><td><strong>Odds Range</strong></td><td>+150 to -200</td></tr>
<tr><td><strong>Minimum EV%</strong></td><td>2%</td></tr>
<tr><td><strong>Min Pinnacle Limit</strong></td><td>$100</td></tr>
<tr><td><strong>Show Without Limits</strong></td><td>No (Pinnacle only)</td></tr>
<tr><td><strong>Date Range</strong></td><td>Next 7 days</td></tr>
</tbody>
</table>

<p><strong>Why 2% EV?</strong> Soccer markets are less liquid than NBA or NFL, so you want a higher EV buffer to account for less certainty in the true price.</p>

<p><strong>Why only $100 Pinnacle limits?</strong> This is set low intentionally because soccer corners and other niche markets are actually very sharp even at low limits. You don't want to filter those out.</p>

<p><strong>Why Pinnacle only (no Circa/Bookmaker)?</strong> Pinnacle is the international sharp book — for soccer, they are significantly sharper than US-based books like Circa and Bookmaker. You want to anchor all your soccer plays to Pinnacle's pricing.</p>

<p><strong>Why 7 days?</strong> Soccer isn't played daily. Games often happen weekly, so extending the date range lets you catch lines early when there's often the most value.</p>

<h3>Tennis</h3>

<table>
<thead><tr><th>Setting</th><th>Value</th></tr></thead>
<tbody>
<tr><td><strong>Markets</strong></td><td>Full game spreads and totals (ATP, WTA)</td></tr>
<tr><td><strong>Odds Range</strong></td><td>+150 to -200</td></tr>
<tr><td><strong>Minimum EV%</strong></td><td>0.5%</td></tr>
<tr><td><strong>Min Pinnacle Limit</strong></td><td>$1,000</td></tr>
<tr><td><strong>Show Without Limits</strong></td><td>No (Pinnacle only)</td></tr>
<tr><td><strong>Date Range</strong></td><td>Today only</td></tr>
</tbody>
</table>

<p><strong>Why 0.5% EV?</strong> Tennis is all main markets — efficient lines where low EV% plays are often the most trustworthy.</p>

<p><strong>Why Pinnacle only?</strong> Same logic as soccer — Pinnacle is the sharpest international book for tennis. Their lines are the most reliable benchmark.</p>

<h3>NHL — Main Lines</h3>

<table>
<thead><tr><th>Setting</th><th>Value</th></tr></thead>
<tbody>
<tr><td><strong>Markets</strong></td><td>Full game puck lines, totals, moneylines</td></tr>
<tr><td><strong>Odds Range</strong></td><td>+150 to -200</td></tr>
<tr><td><strong>Minimum EV%</strong></td><td>0.5%</td></tr>
<tr><td><strong>Min Pinnacle Limit</strong></td><td>$1,000</td></tr>
<tr><td><strong>Show Without Limits</strong></td><td>Yes</td></tr>
<tr><td><strong>Date Range</strong></td><td>Today only</td></tr>
</tbody>
</table>

<p><strong>Why $1,000?</strong> NHL doesn't get as high in limits as NBA or NFL. Puck lines often close around $5,000–$10,000 max. $1,000 gets you a semi-efficient market without filtering out too many plays.</p>

<h3>NHL — Player Props</h3>

<table>
<thead><tr><th>Setting</th><th>Value</th></tr></thead>
<tbody>
<tr><td><strong>Markets</strong></td><td>Points, assists, goals, saves, shots on goal</td></tr>
<tr><td><strong>Odds Range</strong></td><td>+150 to -200</td></tr>
<tr><td><strong>Minimum EV%</strong></td><td>5%</td></tr>
<tr><td><strong>Min Pinnacle Limit</strong></td><td>$500</td></tr>
<tr><td><strong>Show Without Limits</strong></td><td>Yes</td></tr>
<tr><td><strong>Date Range</strong></td><td>Today only</td></tr>
</tbody>
</table>

<p><strong>Why 5% EV?</strong> Hockey is even more random than basketball on an individual player level. It's harder to predict one goal than 18+ points. The higher EV threshold gives you a bigger buffer on these thin, less liquid markets.</p>

<h3>UFC / MMA</h3>

<table>
<thead><tr><th>Setting</th><th>Value</th></tr></thead>
<tbody>
<tr><td><strong>Odds Range</strong></td><td>+150 to -200</td></tr>
<tr><td><strong>Minimum EV%</strong></td><td>0.5%</td></tr>
<tr><td><strong>Min Pinnacle Limit</strong></td><td>$1,000</td></tr>
<tr><td><strong>Show Without Limits</strong></td><td>Yes</td></tr>
<tr><td><strong>Date Range</strong></td><td>Next 7 days</td></tr>
</tbody>
</table>

<p>UFC events happen weekly, so extending to 7 days lets you catch early lines. Including Circa and Bookmaker expands your play options for fight cards.</p>

<h2>Quick Filters: Toggling Between Views</h2>

<p>Once all your sport-specific settings are dialed in, you can use the <strong>quick filter toggles</strong> at the top to quickly switch between views:</p>

<ul>
<li>Show only <strong>main lines</strong> (hide player props)</li>
<li>Show only <strong>player props</strong> (hide main lines)</li>
<li>Show/hide <strong>first half and first quarter</strong> markets</li>
</ul>

<p>This is useful throughout the day. In the morning, you might focus on main lines. Closer to game time when prop limits increase, switch to props. The quick toggles let you flip between these views instantly without changing your underlying sport-by-sport settings.</p>

<h2>Bankroll & Bet Sizing Settings</h2>

<p>Once your +EV filters are set, the next step is configuring your <strong>bankroll management settings</strong>. This tells SharpMoney exactly how much to bet on each play.</p>

<h3>Setting Your Bankroll</h3>

<p>Enter your total bankroll — the amount of money you have spread across your sportsbooks dedicated to +EV betting. For example, $25,000.</p>

<p><strong>Tip:</strong> Switch the display to <strong>dollars instead of units</strong>. It makes the math 100 times easier — the tool will tell you the exact dollar amount to bet on each play instead of making you convert units in your head.</p>

<h3>Bet Sizing Method</h3>

<p>You have two main options:</p>

<h4>Option 1: Flat Betting (1 Unit to Win)</h4>

<p>Set the display to "win" and flat bet one unit per play. With a $25,000 bankroll, one unit is $250 (1% of bankroll). The tool calculates how much you need to <em>risk</em> to win that $250 based on the odds.</p>

<p>For example, on a -105 play, you'd need to bet $263 to win your $250 unit.</p>

<h4>Option 2: Quarter Kelly (Recommended)</h4>

<p>The <a href="/tools/kelly-calculator">Kelly Criterion</a> sizes your bets based on your edge and win probability. Bigger edge = bigger bet. Higher win probability = bigger bet.</p>

<p>Key recommendations:</p>

<ul>
<li><strong>Quarter Kelly</strong> is the recommended staking method for most bettors — it maximizes upswings while minimizing downswings</li>
<li><strong>Half Kelly</strong> is slightly more aggressive but still reasonable</li>
<li><strong>Full Kelly</strong> is way too aggressive for sports betting — the markets are volatile and your true edge is hard to know precisely</li>
<li>Set it to <strong>"risk"</strong> the quarter Kelly amount (not "win") — the Kelly formula determines your risk amount</li>
</ul>

<p>Example of how Kelly adjusts: if you have two plays both at 3% EV, but one is -200 (66% win probability) and the other is +200 (33% win probability), Kelly will tell you to bet significantly more on the -200 play because the higher win probability means less variance.</p>

<h2>Advanced Per-Book Settings (Alpha)</h2>

<p>If you're on the Alpha plan, you get access to <strong>per-book filter settings</strong> — the ability to set completely different filters for each individual sportsbook.</p>

<p>Why would you want this? Because your strategy on FanDuel might be very different than your strategy on BetMGM:</p>

<ul>
<li>On <strong>FanDuel</strong>, you might still be able to bet first quarter moneylines and get a couple hundred dollars down</li>
<li>On <strong>BetMGM</strong>, trying to bet a first quarter moneyline might only let you get down $0.65 due to account limits</li>
</ul>

<p>With per-book settings, you can turn off first quarter markets for BetMGM while keeping them on for FanDuel. You can set different EV% thresholds, different Pinnacle limit minimums, and different market types for every single book.</p>

<p>It takes time to set up — potentially hours if you really want to dial it in — but the result is a feed that's perfectly optimized for <em>your</em> specific accounts and limitations.</p>

<h2>The Filtering Mindset</h2>

<p>Here's the big takeaway: <strong>your EV% alone should not determine whether you place a bet.</strong></p>

<p>The filter settings get the board down to plays worth <em>looking at</em>. From there, you make your final decision by <a href="/guides/beginners-guide-to-sharpmoney">reading the line movement chart</a>. A 2% EV play with strong confirming line movement and high Pinnacle limits is a better bet than a 7% EV play with no line movement support on a thin market.</p>

<p>Use these filter settings as your starting point. Over time, you'll learn what works best for your bankroll, your accounts, and your style. The key is to start with a solid baseline and iterate from there.</p>

<p><strong>Ready to get started?</strong> <a href="/#pricing">Choose your plan</a> and start dialing in your filter settings today.</p>
`,
  },
  {
    slug: "i-quit-my-9-to-5-for-sports-betting",
    title: "I Quit My 9-to-5 to Bet on Sports Full-Time",
    headline:
      "I Quit My 9-to-5 Job to Bet on Sports Full-Time — Here's How I Got Here",
    description:
      "How Robbie Peterson went from a $2,000 bankroll and a full-time job to making $80,000+ sports betting and building SharpMoney into a full-time career. The real story behind the leap.",
    metaTitle:
      "I Quit My 9-to-5 for Sports Betting — How I Built SharpMoney Full-Time (2026)",
    metaDescription:
      "The real story of how Robbie Peterson quit his 9-to-5 job to pursue +EV sports betting and build SharpMoney full-time. From a $2,000 bankroll to $80,000+ in profit and a growing sports betting company.",
    keywords: [
      "quit job for sports betting",
      "full time sports betting",
      "can you make a living sports betting",
      "professional sports bettor",
      "quit 9 to 5 sports betting",
      "sports betting full time income",
      "how to become a professional sports bettor",
      "sports betting as a career",
      "sharpmoney story",
      "sharpmoney founder",
      "+ev betting career",
      "make money sports betting",
      "sports betting income",
      "quit my job to gamble",
      "professional gambler story",
      "sports betting success story",
      "how much can you make sports betting",
      "is sports betting profitable",
      "sharpmoney review",
      "ev betting results",
    ],
    publishedAt: "2026-03-14",
    updatedAt: "2026-03-14",
    readTime: "10 min read",
    category: "beginner",
    categoryLabel: "Behind the Scenes",
    relatedTools: [
      { name: "EV Calculator", slug: "ev-calculator" },
      { name: "Kelly Calculator", slug: "kelly-calculator" },
      { name: "Bankroll Simulator", slug: "bankroll-simulator" },
    ],
    content: `
<p>This is kind of a surreal moment. I just left my 9-to-5 job to continue my path as a professional sports bettor and as the business owner of SharpMoney.</p>

<p>When I started SharpMoney with Jay, Jeff, and Adam, this was the goal I set — to become a full-time employee of my own company. And it's surreal to be here now after putting in my two weeks' notice.</p>

<p>This article is a reflection on the last couple years — how I got here, what this means for SharpMoney, and where we're going next.</p>

<h2>Watch the Full Video</h2>

<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;margin-bottom:2rem;">
<iframe style="position:absolute;top:0;left:0;width:100%;height:100%;" src="https://www.youtube.com/embed/xNbs-1ZxV4o" title="I Quit My 9-to-5 for Sports Betting" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

<h2>From a \$2,000 Bankroll to \$80,000+ in Profit</h2>

<p>Over the last few years, I've made over <strong>\$80,000</strong> personally just betting on sports.</p>

<p>I started with a <strong>\$2,000 bankroll</strong> and absolutely grinded. I had a full-time job. When I first started betting, I had one kid — now I have two. So I went through the process of having a second child while juggling a full-time job and trying to make a reasonable income just from sports betting.</p>

<p>I never got into arbitrage betting. I was always pregame <a href="/guides/what-is-ev-betting">+EV betting</a> — small edges, lots of volume. My long-term ROI is about 2.5%. That might not sound like much, but across thousands of bets and a growing bankroll, it compounds fast.</p>

<p>After about a year of betting, I realized I was pretty good at it. I became obsessed with the process. I love math. I love sports. Love money. And it all clicked together.</p>

<h2>How SharpMoney Started</h2>

<p>The business idea came from using other +EV tools and noticing gaps — things I wanted to set up differently, information I wanted presented in a better way.</p>

<p>The beginning of SharpMoney was very simple. I teamed up with <strong>Jay (Jay's Plays)</strong> and <strong>Jeff (MathWins)</strong>. The three of us each had a decent following and free Discords, so we combined them and created SharpMoney.</p>

<p>We first hosted <strong>Discord bots</strong> — very simple, but very profitable and kind of the first of their kind. We were tracking historical Pinnacle limits along with Pinnacle odds and using that information together. Even our most simple bots in the beginning still represent our core values today.</p>

<p>We were together for close to a year — just the three of us — and then we met <strong>Adam (Sigma Squirrel)</strong>.</p>

<h2>The Team That Built It</h2>

<p>Each person on the team brings something completely different:</p>

<h3>Jay — Community & Growth</h3>
<p>Jay brought in a large community — many of the original SharpMoney members came from his following. He gave us that base. Now he works as our head of sales, managing affiliates and helping us grow, while also running all the Discord operations — bugs, new projects, and keeping things stable through our transition from Discord bots to full software.</p>

<h3>Jeff (MathWins) — The Math Genius</h3>
<p>Jeff brings something most +EV companies don't have: the ability to <strong>handicap plays profitably</strong>. He's a math teacher and a serious talent when it comes to NBA player props and mathematical modeling. He brought a whole new element to the business — bottom-up analysis alongside our top-down +EV approach.</p>

<p>Me and Jeff have been up grinding his models at 5 AM until 7 when our kids wake up, for months at a time, trying to win on the exchanges. We're similar in a lot of ways and opposites in others. I throw out about 10 ideas a week and he shoots down about nine of them — but when we find the one we both agree on, it's something good.</p>

<h3>Adam (Sigma Squirrel) — The Game Changer</h3>
<p>Bringing in Adam was the best decision SharpMoney has ever made. He already owned a software company and was a true businessman. He turned SharpMoney from a disorganized group of guys making a few bucks on the side into a <strong>full-grown business with serious structure and growth strategy</strong>.</p>

<p>On top of that — and we didn't know we were going to get this — he became our lead software developer. He runs all the projects, builds everything, and codes everything himself. The entire software is built in-house, by the people who actually use it.</p>

<p>He even taught me and Jeff about modeling and bottom-up betting. Jeff became an extremely successful NBA modeler by picking Adam's brain. I've done running back projections that absolutely crushed — with the help of Adam and Jeff.</p>

<h2>From Discord Bots to Full Software</h2>

<p>We've grown from a Discord with bots to a <strong>fully operational sports betting software company</strong>:</p>

<ul>
<li>Started with simple Discord bots tracking Pinnacle data</li>
<li>Grew to <strong>30+ sportsbooks</strong> including Circa, Pinnacle, and Bookmaker odds and limits</li>
<li>Built a full web app and mobile app — every feature available on both</li>
<li>Created <strong>SharpMoney Signal</strong> — a proprietary system beating the market at over 5% ROI across tens of thousands of bets</li>
<li>Developed the most advanced <a href="/guides/sharpmoney-filter-settings-guide">filter settings</a> in the industry</li>
</ul>

<p>And we did all of this while every single one of us had full-time jobs and families. The amount we accomplished as part-time workers is something I'm incredibly proud of.</p>

<h2>Why I Made the Leap</h2>

<p>We'd reached the point where the company was <strong>asking more from us than what we were giving it</strong>. We could all see the potential, and the team made the investment in getting me on full-time to really scale things.</p>

<p>The risk? Honestly, I don't think it's that high. The downside versus the upside made this kind of a no-brainer:</p>

<ul>
<li>I could fall back on my previous career any day of the week — I have licenses in water treatment that make me a good job prospect</li>
<li>Yes, I gave up a pension, great vacation benefits, and healthcare</li>
<li>But that field is always going to be there</li>
<li>The upside of going full-time with SharpMoney far outweighs what I'm leaving behind</li>
</ul>

<p>My previous job as a water treatment operator was great — hands-on, social, math-oriented. The biggest challenge switching to a desk job is the mental aspect of working alone. But breaking up the day with workouts and getting into a rhythm — I know I'll adjust.</p>

<h2>What Full-Time Means for SharpMoney</h2>

<p>Going full-time frees up <strong>40 hours a week</strong>. Think about that — everything we built happened <em>without</em> that time available. I can't even comprehend what we'll accomplish with it.</p>

<p>Here's what changes:</p>

<h3>More Educational Content</h3>
<p>YouTube videos, <a href="/guides">guides and articles</a>, live streams, tutorials — the content pipeline is going to scale significantly. Teaching members how to use the tools and make money is the foundation of everything we do.</p>

<h3>More Support</h3>
<p>I'll be in the Discord pretty much 24/7 answering questions. I'm also planning to open up one-on-one coaching calls via Zoom for members who want personalized help.</p>

<h3>More Product Development</h3>
<p>With the advancements in AI and our tech stack, I've been able to start developing products myself. I designed and built the entire Signal system — my first shot at it, and it's beating the market at over 5% ROI. That's just the beginning.</p>

<h3>Better Structure</h3>
<p>Me taking on the extra workload frees up the other three owners to focus on their own betting, their personal brands, and the areas where they're strongest. The whole operation becomes more efficient.</p>

<h2>The Mindset Behind the Grind</h2>

<p>Reaching this goal has been something I've been working toward since we started SharpMoney. And there's something I've been thinking about a lot:</p>

<p><strong>Reaching your goals can be scary — because then you have to set new ones.</strong></p>

<p>There's a quote that's stuck with me: <em>"Life isn't about the pursuit of happiness. It's the happiness in the pursuit."</em></p>

<p>The last couple years have been some of the happiest of my life — starting a family, starting the business, grinding toward this goal. The happiness was in the journey, not just the destination. Now that I've hit this milestone, the process resets: new goals, same grind, same enjoyment along the way.</p>

<p>If you're always chasing a goal and not happy until you get there, you'll live a miserable life. Be happy on the way there. The grind itself is the reward.</p>

<h2>What's Next</h2>

<p>This is just the beginning. We are going to build the most amazing products. We will be one of the most innovative companies in the space — always leading the next trend. We will find edges that no one else has.</p>

<p>SharpMoney will be <strong>the</strong> place to go for +EV betting.</p>

<p>Thank you to everyone who's been a part of this journey — the members, the community, and especially the families behind the scenes who made all of this possible.</p>

<p>Can't wait to see what happens next.</p>

<p><strong>Want to see what we've built?</strong> <a href="/#pricing">Check out SharpMoney</a> and start your +EV betting journey today.</p>
`,
  },
  {
    slug: "line-movement-charts-ev-betting-strategy",
    title: "How to Read Line Movement Charts for +EV Betting",
    headline:
      "How to Read Line Movement Charts: The Most Important Skill in +EV Sports Betting",
    description:
      "Learn how to read line movement charts, understand Pinnacle limits, and use market movement to find stronger +EV bets. The strategy that separates profitable bettors from everyone else.",
    metaTitle:
      "How to Read Line Movement Charts | +EV Betting Strategy Guide (2026)",
    metaDescription:
      "Master line movement charts for +EV sports betting. Learn Pinnacle limits, the X pattern (limits up + odds down), and when to bet vs. when to stay away. Advanced strategy guide.",
    keywords: [
      "line movement charts sports betting",
      "how to read line movement",
      "pinnacle limits explained",
      "line movement strategy",
      "+ev betting strategy",
      "sharp money line movement",
      "sports betting market movement",
      "closing line value strategy",
      "when to bet sports betting",
      "reading odds movement",
      "pinnacle odds movement",
      "sports betting line movement analysis",
      "advanced sports betting strategy",
      "line movement ev betting",
      "how to read sharp book odds",
      "clv sports betting",
      "sports betting chart analysis",
    ],
    publishedAt: "2026-03-18",
    updatedAt: "2026-03-18",
    readTime: "14 min read",
    category: "strategy",
    categoryLabel: "Advanced Strategy",
    relatedTools: [
      { name: "EV Calculator", slug: "ev-calculator" },
      { name: "No-Vig Calculator", slug: "no-vig-calculator" },
      { name: "Kelly Calculator", slug: "kelly-calculator" },
    ],
    content: `
<p>Here's something most +EV betting services won't tell you: <strong>EV% alone should not determine whether you place a bet.</strong></p>

<p>A 5% EV play with the market moving against you can be a terrible bet. A 0.5% EV play with strong line movement can be a slam dunk. The difference? Understanding how to read line movement charts.</p>

<p>This is the skill that separates professional bettors from everyone else. Once you learn it, you'll never look at a +EV feed the same way again.</p>

<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;margin-bottom:2rem;">
<iframe style="position:absolute;top:0;left:0;width:100%;height:100%;" src="https://www.youtube.com/embed/INr5pMhezQc" title="How to Read Line Movement Charts for +EV Betting" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

<h2>Why Line Movement Matters More Than EV%</h2>

<p>When I first started +EV betting, I did what most people do — I looked at the EV percentage, checked the Kelly sizing, and placed the bet. Simple, right?</p>

<p>But I kept noticing something. Lines that opened at -110 would close at -200 over the course of a day. A massive 90-cent movement in one direction. Yet at no point during that move did a traditional +EV play show up, because the retail books were adjusting fast enough to stay close to fair value.</p>

<p>Here's what hit me: <strong>if I could have gotten in at -150 on that line and it closed at -200, I would have had incredible closing line value</strong> — even if the "EV%" at the time of my bet was only 0.5%.</p>

<p>That realization changed everything about how I bet. I stopped treating EV% as the gospel truth and started reading the market — the direction it's moving, the speed of the movement, and most importantly, <strong>the Pinnacle limits</strong>.</p>

<h2>What Are Pinnacle Limits and Why Do They Matter?</h2>

<p><a href="/guides/beginners-guide-to-sharpmoney">Pinnacle</a> is one of the sharpest sportsbooks in the world because they don't limit bettors. They'll take large wagers from anyone — professionals included. This makes their lines some of the most efficient in the market.</p>

<p>But Pinnacle doesn't just open up at full limits. They start low and gradually increase:</p>

<ul>
<li><strong>Early morning:</strong> A line might open with a $1,000 limit — Pinnacle isn't very confident yet</li>
<li><strong>Midday:</strong> Limits bump to $3,000–$5,000 as more information comes in</li>
<li><strong>Before game time:</strong> Limits can reach $10,000–$50,000+ depending on the sport — Pinnacle is very confident in the number</li>
</ul>

<p>The key insight: <strong>the higher the limit, the more confident the book is in their line.</strong> A $1,000 limit line is still being shaped. A $20,000 limit line has been tested by professional money and is extremely efficient.</p>

<p>This is why Pinnacle limits are tracked on SharpMoney's line movement charts — they tell you when to trust the market and when a line is still too early to act on.</p>

<h2>The Two Things to Watch on Every Chart</h2>

<p>Every SharpMoney line movement chart shows two critical pieces of information:</p>

<ol>
<li><strong>The odds line</strong> — showing how Pinnacle, Circa, and Bookmaker are pricing the bet over time</li>
<li><strong>The limits line</strong> — showing how much Pinnacle is willing to accept on that wager</li>
</ol>

<p>By watching how these two lines interact, you can determine whether a +EV play is worth taking — or whether you should run the other way.</p>

<h2>The X Pattern: Limits Up + Odds Down = Take the Bet</h2>

<p>This is the most important pattern in line movement analysis. When you see it, you bet aggressively.</p>

<p><strong>What it looks like:</strong></p>
<ul>
<li>Pinnacle limits increase (e.g., from $5,000 to $10,000)</li>
<li>At the same time, Pinnacle's odds drop sharply in the direction of your bet</li>
</ul>

<p><strong>What it means:</strong> Professional bettors were waiting for that higher limit before hammering the line. They wanted to get serious money down, and they pounced the moment Pinnacle raised the limit. Pinnacle saw the sharp action and adjusted their odds accordingly.</p>

<p><strong>Why it's valuable:</strong> If professional bettors are confident enough to bet $10,000+ at minus-110 and move the line to minus-120, then you know there's real value there. If you can grab that same side at minus-105 on a retail book like FanDuel, you're getting a better price than the pros got.</p>

<h3>Real Example: The Textbook Slam Dunk</h3>

<p>Pirates vs. Reds — Total Under 6.5 runs (alt line). Available on MGM at +185 odds. The EV calculation shows just 1.04% — most people would skip this bet.</p>

<p>But look at the chart:</p>

<ul>
<li>Pinnacle limits just increased from $7,500 to $10,000</li>
<li>During that increase, sharp bettors hammered the line from +184 down to +175 — a 9-cent move in favor of the under</li>
</ul>

<p>Professional bettors hit this at +184 — the worst price available — at a $10,000 limit. And we can get +185 on MGM? <strong>That's a play you take every single time.</strong></p>

<p>The EV calculator says 1%. The chart says slam dunk. Trust the chart.</p>

<h2>The Danger Pattern: Limits Up + Odds Up = Stay Away</h2>

<p>This is the pattern that saves you money. When you see it, don't bet — no matter what the EV% says.</p>

<p><strong>What it looks like:</strong></p>
<ul>
<li>Pinnacle limits increase</li>
<li>But the odds also go up (moving against the side you'd bet)</li>
</ul>

<p><strong>What it means:</strong> The sharp action is coming in on the other side. Pinnacle is giving you a better payout because nobody is betting your side — they're all betting the opposite.</p>

<h3>Real Example: The Play to Avoid</h3>

<p>Dodgers vs. Diamondbacks — First half total under 5.5 runs. Available at -103, flagged as a 1.74% EV play. Pinnacle is at -114. On paper, that looks great — we're getting -103 while the sharp book says -114.</p>

<p>But the chart tells a completely different story:</p>

<ul>
<li>Limits went from $1,600 to $2,500 (not very high to begin with)</li>
<li>During that increase, odds went UP — from -122 to -114</li>
</ul>

<p>Pinnacle is offering a <em>better</em> payout on the under with each limit increase. That means the sharp action is on the over. If this trend continues and the line moves toward -103, you'll have grabbed the worst possible number.</p>

<p><strong>Sometimes the best play is no play.</strong> By losing less, you will win more.</p>

<h2>Understanding Limit Decreases</h2>

<p>While limit increases are common and predictable, <strong>limit decreases</strong> are rare — and they're a red flag.</p>

<p>When Pinnacle lowers their limits, it means they've lost confidence in their line. This usually happens because of:</p>

<ul>
<li>An injury report — a key player goes from questionable to doubtful</li>
<li>Weather changes affecting the game</li>
<li>A surprise lineup change</li>
</ul>

<p>The book is essentially saying: "We don't know what's going on with this event, so we're not going to accept big wagers until we figure it out."</p>

<p><strong>My approach:</strong> I stay completely away from any market where limits are decreasing. It's going to be a volatile mess of people guessing about injuries and lineups. Let that chaos play out and focus your energy elsewhere.</p>

<h2>Why I Bet Low EV Plays (and You Should Too)</h2>

<p>Here's something that goes against conventional +EV wisdom: <strong>I often place larger wagers on 0.5% EV plays than on 5% EV plays.</strong></p>

<p>That sounds insane if you're only looking at the numbers. The Kelly Criterion formula would tell you the opposite. But Kelly assumes you know your exact edge — and in sports betting, you don't always.</p>

<p>What I <em>do</em> know is what the chart is telling me:</p>

<ul>
<li>If a 0.5% EV play has the X pattern (limits up, odds down, strong directional movement), I'm going a full unit</li>
<li>If a 5% EV play has odds moving against me, I'm either betting small or staying off entirely</li>
</ul>

<p>The reason this works: <strong>main markets are efficient.</strong> You're rarely going to find a 5% EV spread or money line just sitting on DraftKings. The value in main markets lives in the 0.5%–2% range. If you filter those out, you're missing the best plays available.</p>

<p>My long-term ROI? Over 3.5% — despite most of my individual bets being in the 1–2% EV range. The edge comes from reading the market, not from chasing big EV numbers.</p>

<h2>The Complete Decision Framework</h2>

<p>Here's exactly how to evaluate any +EV play using line movement:</p>

<h3>Step 1: Check the EV%</h3>
<p>Is it positive? Good — it's at least worth looking at. Don't bet based on this number alone.</p>

<h3>Step 2: Check Pinnacle Limits</h3>
<p>Are limits at a meaningful level for the sport? (At least $3,000 for NBA main markets, $2,000 for college basketball, $500 for player props). If limits are too low, the line hasn't been tested enough to trust.</p>

<h3>Step 3: Read the Chart</h3>
<p>This is where the real decision happens:</p>

<table>
<thead>
<tr><th>Pattern</th><th>Limits</th><th>Odds</th><th>Action</th></tr>
</thead>
<tbody>
<tr><td><strong>X Pattern</strong></td><td>Going up</td><td>Dropping (your direction)</td><td>Bet aggressively</td></tr>
<tr><td><strong>Danger Pattern</strong></td><td>Going up</td><td>Going up (against you)</td><td>Stay away</td></tr>
<tr><td><strong>Flat</strong></td><td>Stable</td><td>Not moving</td><td>Bet normally based on EV</td></tr>
<tr><td><strong>Limit Decrease</strong></td><td>Going down</td><td>Volatile</td><td>Stay away completely</td></tr>
</tbody>
</table>

<h3>Step 4: Size Your Bet</h3>
<p>Strong X pattern with high limits? Go full unit or more. Moderate movement? Stick with what <a href="/tools/kelly-calculator">Kelly</a> recommends. Flat chart with no movement? Bet smaller — you're less sure about the edge.</p>

<h2>Why Most Bettors Miss This</h2>

<p>Most +EV services show you a number and tell you to bet. They treat every 3% EV play the same, whether the market is confirming your bet or screaming at you to stay away.</p>

<p>The problem is clear: <strong>a lot of people lose money placing EV bets that aren't actually EV because the market is moving against them.</strong> By the time the game starts, their "3% edge" has evaporated because the line continued moving in the wrong direction.</p>

<p>SharpMoney is built differently. We show you Pinnacle limits, Circa odds, Bookmaker odds, and the market trend line — all in one chart. You have everything you need to make an informed decision, not just an EV percentage.</p>

<h2>Key Takeaways</h2>

<ul>
<li><strong>EV% is a starting point, not a verdict.</strong> Always check the line movement chart before placing a bet.</li>
<li><strong>Limits up + odds down = strong bet.</strong> This is the X pattern — it means sharp money is confirming your side.</li>
<li><strong>Limits up + odds up = stay away.</strong> The sharp action is on the other side.</li>
<li><strong>Limits going down = chaos.</strong> Don't bet into uncertainty — wait for the market to stabilize.</li>
<li><strong>Low EV + strong movement > High EV + no movement.</strong> A 0.5% EV play with confirming steam is often better than a 5% EV play with no chart support.</li>
<li><strong>Beating the closing line on liquid markets is how you build long-term profit.</strong> Get in early on the right side of the movement and ride it to CLV.</li>
</ul>

<p>Reading line movement is the single highest-leverage skill you can develop as a +EV bettor. It's the difference between blindly following numbers and actually understanding <em>why</em> a bet has value.</p>

<p><strong>Ready to see line movement charts in action?</strong> <a href="/#pricing">Start with SharpMoney</a> and see Pinnacle limits, sharp book odds, and market trends on every play.</p>
`,
  },

  // =========================================================================
  // Article 6 — March Madness Betting Guide
  // =========================================================================
  {
    slug: "march-madness-betting-guide-sharpmoney",
    title: "How to Bet March Madness with SharpMoney",
    headline:
      "How to Bet March Madness Using SharpMoney: A +EV Approach to the NCAA Tournament",
    description:
      "Learn how to find +EV bets during March Madness using SharpMoney's tools — sharp book data, line movement charts, and advanced filters for NCAA Tournament basketball.",
    metaTitle:
      "How to Bet March Madness with SharpMoney | +EV NCAA Tournament Strategy (2027)",
    metaDescription:
      "Learn how to look for +EV bets in the 76-team 2027 NCAA Tournament using sharp book data and line movement charts, plus key dates and bankroll tips.",
    keywords: [
      "march madness betting strategy",
      "how to bet march madness",
      "ncaa tournament betting",
      "march madness ev betting",
      "sharpmoney march madness",
      "ncaa basketball betting strategy",
      "march madness sharp money",
      "college basketball betting tips",
      "march madness plus ev",
      "+ev march madness",
      "march madness line movement",
      "ncaa tournament odds",
      "march madness 2027 betting",
      "how to bet college basketball",
      "march madness sharp bets",
      "ncaa tournament spread betting",
      "march madness totals betting",
      "profitable march madness betting",
      "college basketball ev betting",
      "march madness value bets",
    ],
    publishedAt: "2026-03-19",
    updatedAt: "2026-12-21",
    readTime: "10 min read",
    category: "strategy",
    categoryLabel: "Strategy Guide",
    relatedTools: [
      { name: "EV Calculator", slug: "ev-calculator" },
      { name: "Kelly Calculator", slug: "kelly-calculator" },
      { name: "Odds Converter", slug: "odds-converter" },
    ],
    content: `
<p>March Madness is the single biggest betting event of the year — and it's not even close. <strong>76 teams and 75 games in three weeks, with lines posted across 20+ sportsbooks.</strong> That many games gives +EV bettors a lot of prices to compare.</p>

<h2>What's New for 2027</h2>

<p>The men's tournament grows <strong>from 68 teams to 76</strong>. A 12-game <strong>Opening Round</strong> replaces the First Four (<a href="https://www.espn.com/mens-college-basketball/story/_/id/48704864/ncaa-mens-women-basketball-tournaments-expand-76-teams" target="_blank" rel="noopener noreferrer">ESPN</a>). The main bracket still has 64 teams.</p>

<table>
<thead>
<tr><th>Round</th><th>2027 dates</th></tr>
</thead>
<tbody>
<tr><td>Selection Sunday</td><td>March 14</td></tr>
<tr><td>Opening Round (12 games, Dayton and Wichita)</td><td>March 16 and 17</td></tr>
<tr><td>First round (32 games)</td><td>March 18 and 19</td></tr>
<tr><td>Second round (16 games)</td><td>March 20 and 21</td></tr>
<tr><td>Sweet 16 and Elite 8</td><td>March 25 to 28</td></tr>
<tr><td>Final Four and title game (Detroit)</td><td>April 3 and 5</td></tr>
</tbody>
</table>

<p>Dates are from <a href="https://www.espn.com/mens-college-basketball/story/_/id/50134929/mens-college-basketball-march-madness-2027-schedule-sites-locations-selection-sunday" target="_blank" rel="noopener noreferrer">ESPN's 2027 schedule</a>.</p>

<p>But here's the catch. March Madness is also where recreational bettors lose the most. They chase upsets, bet parlays based on bracket vibes, and treat it like a lottery ticket. The sharps? They treat it like what it is — a massive, inefficient market where books are scrambling to price hundreds of college basketball games they don't normally cover.</p>

<p>This guide breaks down exactly how to use SharpMoney to find +EV plays throughout the NCAA Tournament — from the Opening Round all the way to the National Championship.</p>

<h2>Why March Madness Has More Prices to Compare</h2>

<p>During the regular NBA or NFL season, sportsbooks have months of data to sharpen their lines. They know the teams inside and out. The lines are tight. The edges are small.</p>

<p>March Madness is different:</p>

<ul>
<li><strong>Books price 32 first-round games in two days.</strong> That's a lot of spreads, totals and props to get right at once.</li>
<li><strong>Public money floods in on name brands.</strong> Everyone bets Duke, Kentucky, and Kansas regardless of the line. That creates value on the other side.</li>
<li><strong>Matchup novelty.</strong> A 5-seed from the Big East playing a 12-seed from the WCC? Books don't have a deep history to lean on. The market is softer.</li>
<li><strong>Totals are wildly inefficient.</strong> Tempo differences between conferences create pricing errors that sharp books catch first.</li>
</ul>

<p>In short: <strong>more games + softer lines + public bias = more +EV opportunities.</strong> And SharpMoney is built to surface exactly those opportunities.</p>

<h2>Step 1: Set Up Your SharpMoney Filters for March Madness</h2>

<p>The first thing you want to do is configure your filters specifically for NCAA Tournament games. Here's the setup:</p>

<ul>
<li><strong>Sport:</strong> NCAAB (College Basketball)</li>
<li><strong>Market Types:</strong> Spread, Total, Moneyline — run all three. Totals tend to have the most value in college basketball.</li>
<li><strong>Minimum EV%:</strong> Start at 1%. During the first round, you'll find plenty of plays above 2-3% because of the volume and market inefficiency.</li>
<li><strong>Books:</strong> Make sure you have all your active sportsbooks selected. The more books you're comparing, the better your odds of finding mispriced lines.</li>
<li><strong>Sharp Books:</strong> If you're on Pro or Alpha, enable Pinnacle, Circa, and Bookmaker. These are the sharp books that move first — they're your true odds benchmark.</li>
</ul>

<p>During the first two rounds especially, refresh often. Lines are moving constantly as sharp money comes in, and the best +EV plays don't last long.</p>

<h2>Step 2: Read the Line Movement Charts</h2>

<p>This is where SharpMoney separates you from everyone else using a basic +EV tool. <strong>The line movement chart tells you whether the sharp money agrees with your bet.</strong></p>

<p>Here's what to look for during March Madness:</p>

<h3>The Confirmation Pattern (Green Light)</h3>
<p>You see a +EV play on a 12-seed spread. You pull up the line movement chart and see:</p>
<ul>
<li>The line is moving <em>toward</em> the 12-seed (spread getting tighter)</li>
<li>Pinnacle limits are going <em>up</em> (sharp books are confident)</li>
<li>Multiple sharp books have already moved</li>
</ul>
<p>This is the pattern you want. Sharp money is on the same side as your +EV play. <strong>That is a good sign, not proof.</strong></p>

<h3>The Warning Pattern (Red Light)</h3>
<p>You see a +EV play on a 3-seed moneyline. But the chart shows:</p>
<ul>
<li>The line is moving <em>against</em> your side</li>
<li>Pinnacle limits are going <em>down</em> (sharp books aren't sure about this game)</li>
<li>The EV is coming from a single soft book that hasn't moved yet</li>
</ul>
<p>This is a trap. The "edge" will likely disappear by tipoff as that one book corrects their line. <strong>Pass on it.</strong></p>

<h3>The Tempo Mismatch (Total Plays)</h3>
<p>College basketball has massive tempo differences. A Big Ten team that plays 62 possessions per game facing a Big East team that plays 72 creates real pricing problems for books. When you see a total play with +EV and the line movement chart shows the total moving in your direction with increasing limits — <strong>that's a spot worth a close look.</strong></p>

<h2>Step 3: Bankroll Management During the Tournament</h2>

<p>The first round can show you a lot of plays in one day. That's exciting, but it's also where bettors blow up their bankroll by oversizing.</p>

<p><strong>Use the Kelly Criterion to size every bet.</strong> SharpMoney shows you the Kelly-optimal bet size right on the play card. During high-volume stretches like the first round:</p>

<ul>
<li><strong>Use fractional Kelly (quarter or half Kelly).</strong> With this many simultaneous bets, you need to account for variance. Going full Kelly on 15 plays at once is a recipe for a bad day.</li>
<li><strong>Set a daily max.</strong> Even if you find 20 +EV plays, don't risk more than 10-15% of your total bankroll in a single day.</li>
<li><strong>Don't chase.</strong> If you go 2-8 on the first slate, don't bet bigger to catch up. Stick to your plan.</li>
</ul>

<p>Use our <a href="/tools/kelly-calculator">Kelly Calculator</a> to get the exact bet size for each play, and scale it down for tournament volume.</p>

<h2>Step 4: Target the Sweet Spots</h2>

<p>Not all rounds of March Madness are created equal. Here's where the best value tends to live:</p>

<h3>First Round (Best Volume)</h3>
<p>32 games in two days. This is the highest-volume, highest-opportunity window of the entire year. Books are stretched thin. Public money is everywhere. <strong>This is where you grind.</strong></p>

<ul>
<li>Focus on spreads and totals — moneylines on heavy favorites are usually priced correctly</li>
<li>12-vs-5 and 11-vs-6 matchups historically have the softest lines</li>
<li>Opening Round games get less attention than the main bracket, so compare prices closely. Betting limits may be lower too</li>
</ul>

<h3>Second Round (Best Value Per Game)</h3>
<p>16 games. The public has already made their bracket bets and is doubling down on their picks. <strong>The emotional bias is at its peak here.</strong> If a public darling won in the first round, their line will be inflated in the second round. Look for value on their opponent.</p>

<h3>Sweet 16 / Elite 8 (Sharpest Lines)</h3>
<p>Lines get tighter here because the remaining teams are well-known and heavily analyzed. Edges are smaller, but they still exist — especially on totals and first-half lines. <strong>Be more selective.</strong> Only take plays with strong line movement confirmation.</p>

<h3>Final Four / Championship (Low Volume, Occasional Value)</h3>
<p>Only 2-3 games. The lines are extremely sharp by this point. If you find a +EV play here, it's usually small. <strong>Don't force bets.</strong> If nothing shows value, sit it out and enjoy the games.</p>

<h2>Common March Madness Betting Mistakes</h2>

<p>Even +EV bettors can get caught up in the madness. Avoid these traps:</p>

<ul>
<li><strong>Betting your bracket.</strong> Your bracket picks are for fun. Your real bets should come from data. These are two completely separate activities — never let your bracket influence your +EV plays.</li>
<li><strong>Overvaluing upsets.</strong> Yes, 12-seeds beat 5-seeds about 35% of the time. But that doesn't mean every 12-seed moneyline at +350 is +EV. Check the math.</li>
<li><strong>Ignoring first-half markets.</strong> Books spend less time pricing first-half lines, especially in the early rounds. If you see +EV on a first-half spread with line movement confirmation, take it seriously.</li>
<li><strong>Parlaying tournament games.</strong> Most parlays stack the book's cut on every leg, and they make your swings bigger. Keep your +EV plays as single bets.</li>
<li><strong>Not adjusting for tempo.</strong> College basketball tempo varies wildly between conferences. If a book doesn't properly adjust for a slow-tempo team facing a fast-tempo team, the total will be mispriced. This is one of the most consistent edges in the tournament.</li>
</ul>

<h2>The March Madness +EV Checklist</h2>

<p>Before you place any March Madness bet, run through this checklist:</p>

<ol>
<li><strong>Does SharpMoney show it as +EV?</strong> If not, pass. No gut bets.</li>
<li><strong>What does the line movement chart say?</strong> Is the movement confirming your side? Are limits going up?</li>
<li><strong>Is the EV coming from one book or multiple?</strong> Multi-book EV is stronger than a single outlier.</li>
<li><strong>Have you sized it correctly?</strong> Use quarter or half Kelly during high-volume days.</li>
<li><strong>Are you within your daily risk limit?</strong> Don't exceed 10-15% of your bankroll in a single day, no matter how many plays you find.</li>
<li><strong>Is this a bracket bet or a data bet?</strong> Be honest with yourself. If you're betting it because "they're due for an upset," it's a bracket bet. Close the bet slip.</li>
</ol>

<h2>Key Takeaways</h2>

<ul>
<li><strong>March Madness is a busy time for +EV bettors.</strong> More games and more public betting can create more price gaps.</li>
<li><strong>Use SharpMoney's filters to surface NCAA Tournament +EV plays.</strong> Set your minimum EV%, select NCAAB, and refresh often — especially during the first round.</li>
<li><strong>Line movement charts are your secret weapon.</strong> Don't take a +EV play without checking whether sharp money confirms it.</li>
<li><strong>Keep your bets small.</strong> Use fractional Kelly and set daily limits. The swings on a 16-game day are real.</li>
<li><strong>Target first and second round games for volume, totals for inefficiency, and the Signal for highest-conviction plays.</strong></li>
<li><strong>Don't let your bracket brain make your real-money decisions.</strong> Data over narrative. Always.</li>
</ul>

<p>March Madness is chaos for most bettors. A clear process helps: compare prices, size your bets small, and skip the ones without an edge.</p>

<p><strong>Ready to bet March Madness the smart way?</strong> <a href="/#pricing">Get started with SharpMoney</a> and start finding +EV tournament plays today.</p>
`,
  },

  // =========================================================================
  // SharpMoney Promo Optimizer
  // =========================================================================
  {
    slug: "sharpmoney-promo-optimizer",
    title: "SharpMoney Promo Optimizer",
    headline:
      "SharpMoney Promo Optimizer: How to Maximize Profit Boosts & Sportsbook Promos",
    description:
      "Learn how the SharpMoney Promo Optimizer turns real +EV legs into better boosted parlays — safe, balanced, or long-shot builds — plus custom slips and SGP mode. Full video walkthrough included.",
    metaTitle:
      "SharpMoney Promo Optimizer Guide — Profit Boost Parlays & +EV Promos (2026)",
    metaDescription:
      "Use SharpMoney's Promo Optimizer to build data-driven profit boost parlays: match your sportsbook promo, get safe/balanced/long-shot combos, fair value vs boosted price, Kelly sizing, and custom SGP builds. Video tutorial included.",
    keywords: [
      "sharpmoney promo optimizer",
      "promo optimizer sports betting",
      "profit boost optimizer",
      "sportsbook promo tool",
      "boosted parlay ev",
      "profit boost parlay strategy",
      "fanduel profit boost",
      "how to use profit boosts",
      "+ev parlay",
      "sharp money promo",
      "sgp profit boost",
      "custom parlay builder",
      "sports betting promos",
      "maximize sportsbook promos",
      "promo combination tool",
    ],
    publishedAt: "2026-03-23",
    updatedAt: "2026-03-23",
    readTime: "9 min read",
    category: "tools",
    categoryLabel: "Tools & Features",
    relatedTools: [
      { name: "EV Calculator", slug: "ev-calculator" },
      { name: "Kelly Calculator", slug: "kelly-calculator" },
      { name: "Odds Converter", slug: "odds-converter" },
    ],
    content: `
<p>Sportsbook profit boosts can be one of the best ways to gain an edge — but they can also fool you into thinking every bet is good just because you have a boost. <strong>The boost itself is not the edge.</strong> The legs matter. The structure matters. The price matters.</p>

<p>That's why we built the <strong>SharpMoney Promo Optimizer</strong>: to help you maximize promos in a data-driven way. Instead of randomly scrolling markets and guessing which legs belong in a boosted parlay, the tool starts from real edge-based opportunities and helps you assemble stronger combinations.</p>

<h2>Watch the Full Video Walkthrough</h2>

<p>Here's the complete Promo Optimizer tutorial on YouTube:</p>

<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;margin-bottom:2rem;">
<iframe style="position:absolute;top:0;left:0;width:100%;height:100%;" src="https://www.youtube.com/embed/6t2GJzAsuxo" title="SharpMoney Promo Optimizer Tutorial" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

<p><a href="https://www.youtube.com/watch?v=6t2GJzAsuxo" target="_blank" rel="noopener noreferrer">Open on YouTube →</a></p>

<h2>What the Promo Optimizer Does</h2>

<p>You select the sportsbook, match the boost percentage to the promo you actually have, and set the rules the book requires (minimum legs, odds floor, leagues, etc.). The optimizer then searches the leg pool and surfaces combinations that fit the structure — <strong>much more reliably than building something manually from narrative picks.</strong></p>

<p>Promos matter because they're one of the few places in sports betting where you can create genuinely strong edges. A lot of straight bets only carry a small edge, even when they're good. <strong>Apply a boost to the right structure</strong> and that edge can get a lot bigger. That's why promos are valuable for both beginners and experienced bettors — and why most people still waste them.</p>

<p>The typical mistake: you see a boost, throw together legs you "like," and assume the promo did the work. The tool exists to fix that.</p>

<h2>Pricing &amp; Access</h2>

<p>The Promo Optimizer is included in <strong>all SharpMoney packages</strong>, including <strong>Core</strong> (free), so you can use promos smarter without jumping to the highest tier.</p>

<p>At checkout you can use code <strong>YouTube</strong> for <strong>10% off</strong> (as mentioned in the video).</p>

<h2>Step 1: Match the Promo at the Sportsbook</h2>

<p>Before you touch the optimizer, open your book and read the promo rules. Example from the walkthrough: a <strong>50% profit boost</strong> on FanDuel for college basketball — eligible for same game parlays (SGP), SGP+, or traditional parlays; pregame or live; minimum odds often around <strong>-200</strong>; sometimes no minimum leg count.</p>

<p><strong>Important:</strong> The Promo Optimizer is built for <strong>pregame</strong> legs. If your promo allows live betting, you'll still want to build in the tool using pregame prices to stay consistent with the edge model.</p>

<p>Write down: book name, boost %, minimum legs (if any), minimum odds, allowed leagues/markets, and whether SGP or SGP+ is required.</p>

<h2>Step 2: Enter Your Settings in the Tool</h2>

<ul>
<li><strong>Sportsbook</strong> — Select the book you're playing at (e.g. FanDuel).</li>
<li><strong>Profit boost %</strong> — Type the exact boost (e.g. 50%) or use a preset. Odd boosts like 33% are common — use manual entry when needed.</li>
<li><strong>Minimum legs</strong> — If the promo doesn't require a minimum, you can still set a floor (e.g. 2) to match how you want to build.</li>
<li><strong>Leg types</strong> — Include all leg types, or narrow to main lines vs props only depending on the promo.</li>
<li><strong>League / sport</strong> — Restrict to the sport the promo applies to (e.g. college basketball only).</li>
</ul>

<p>Then hit <strong>Build optimal parlays</strong>. The engine returns multiple structures designed to fit your rules.</p>

<h2>Step 3: Safe, Balanced, and Long-Shot Builds</h2>

<p>The optimizer typically gives you three flavors:</p>

<ul>
<li><strong>Safe play</strong> — The minimum legs and lowest odds needed to satisfy the promo. Lowest variance, highest win rate.</li>
<li><strong>Balanced play</strong> — Often around roughly <strong>10:1 to 20:1</strong> — more upside, more variance.</li>
<li><strong>Long-shot play</strong> — Often in the <strong>30:1 to 50:1</strong> range — highest EV potential, lowest hit rate.</li>
</ul>

<p>If you're newer or building a bankroll, lean toward the <strong>safe</strong> builds and keep the ticket as small as the promo allows. If you're limited across books and need to maximize promo value when you can get down, you might lean <strong>balanced</strong> or <strong>long shot</strong> — knowing your win percentage drops sharply even when long-term value rises.</p>

<p>As you add legs, <strong>EV% often increases</strong> — but variance increases too. Pick the profile that matches your risk tolerance and account situation.</p>

<h2>Reading the Slip: Odds, Fair Value, and Kelly</h2>

<p>Each suggested parlay shows:</p>

<ul>
<li><strong>Original parlay odds</strong> (before boost)</li>
<li><strong>Boosted odds</strong> after the profit boost</li>
<li><strong>Fair value odds</strong> — SharpMoney's estimate of the fair price</li>
<li><strong>Win probability</strong></li>
<li><strong>Expected value (EV%)</strong> after the boost</li>
<li><strong>Recommended stake (Kelly)</strong> — e.g. quarter Kelly sizing when applicable</li>
</ul>

<p>The core rule: <strong>if the price you're getting is better than fair value, the play is +EV.</strong> A 50% boost can produce very large EV% on the right structure — but a low win rate (e.g. ~29%) can still be correct if the payout and edge justify it. That's the math working, not a reason to avoid the bet — as long as sizing matches your bankroll.</p>

<p>Always <strong>double-check the built odds at the sportsbook</strong> before you place: confirm the pre-boost parlay price matches what the optimizer showed, then apply the boost and confirm the boosted price matches. If something drifts, refresh and rebuild.</p>

<h2>Build Your Own Custom Slip</h2>

<p>Switch to <strong>custom slip</strong> mode when you don't want only the top automated builds. You'll see the full list of +EV opportunities on that book, sortable (e.g. by EV% or by odds). You can add legs across leagues — NBA, college hoops, soccer, tennis, etc. — and remove or swap legs as you go.</p>

<p>This is useful when you have a specific narrative or game stack in mind but still want to see whether each leg clears the EV bar before you lock the ticket.</p>

<h2>SGP and SGP+ Mode</h2>

<p>When the promo requires a <strong>same game parlay</strong> or <strong>SGP+</strong>, use the SGP workflow: pick your first leg, and the tool <strong>highlights other legs</strong> that are +EV and can complete the same-game structure the book allows. Add a second leg in the same game (e.g. spread + quarter total), then extend to <strong>SGP+</strong> if you need multiple games — mixing leagues only when the promo allows it.</p>

<h2>Why You Should Use Promos While You Have Them</h2>

<p>Profit boosts and promos are among the best bankroll builders for newer bettors — you can structure parlays with <strong>20–30%+ edges</strong> that are hard to replicate in straight markets. Books also tend to <strong>pull back promos</strong> for winning accounts over time. The goal is to extract maximum value from what's available <em>now</em>, with discipline, rather than leaving free EV on the table.</p>

<p><strong>Bottom line:</strong> Don't treat boosts as a substitute for edge. Use the Promo Optimizer so every boosted ticket starts from real +EV legs and a structure that fits the rules — then verify at the window and size with Kelly.</p>

<p><strong>Ready to try it?</strong> <a href="/#pricing">Pick a SharpMoney plan</a> — Promo Optimizer is included on Core and up. Use code <strong>YouTube</strong> for 10% off at checkout.</p>
`,
  },

  // =========================================================================
  // MLB +EV Betting — 2026 video companion guide
  // =========================================================================
  {
    slug: "mlb-plus-ev-betting-guide-2026",
    title: "MLB Plus EV Betting Guide 2026",
    headline:
      "MLB Plus EV Betting in 2026: Tips, Common Mistakes & How SharpMoney Fits",
    description:
      "Companion to our YouTube MLB +EV guide: MLB vs NBA market behavior, Pinnacle limits & devig (no-vig fair odds from sharp books), home run props, prop-market sharpness, line movement, and the filter settings we actually run.",
    metaTitle:
      "MLB Plus EV Betting Guide 2026 | Tips, Mistakes & SharpMoney Strategy",
    metaDescription:
      "MLB +EV betting from our 2026 YouTube guide: stable markets vs NBA, when to trust EV without steam, home run prop discipline, Pinnacle limit lifts, prop vs main-line sharp books, line movement, filters & SharpMoney.",
    keywords: [
      "mlb plus ev betting",
      "mlb +ev strategy",
      "how to bet mlb sharp",
      "baseball sports betting ev",
      "mlb line movement betting",
      "sharp money mlb",
      "profitable mlb betting",
      "mlb betting mistakes",
      "mlb props ev",
      "pinnacle mlb lines",
      "mlb totals betting strategy",
      "expected value baseball betting",
      "sharpmoney mlb",
      "mlb betting guide 2026",
      "early season mlb betting",
      "mlb home run props ev",
      "pinnacle limits mlb betting",
      "mlb devig sharp books",
    ],
    publishedAt: "2026-03-27",
    updatedAt: "2026-03-27",
    readTime: "13 min read",
    category: "strategy",
    categoryLabel: "Strategy Guide",
    relatedTools: [
      { name: "EV Calculator", slug: "ev-calculator" },
      { name: "No-Vig Calculator", slug: "no-vig-calculator" },
      { name: "Kelly Calculator", slug: "kelly-calculator" },
    ],
    content: `
<p>A lot of bettors sleep on MLB (&quot;dead time in the summer&quot;) &mdash; but the video makes the case that baseball can be one of the <strong>best sports for +EV</strong>: enormous daily slates, tons of markets, and opportunities that add up over a long season. The catch is that <strong>MLB markets behave differently than the NBA and NFL</strong>, and betting <strong>main lines vs. props</strong> is almost two different games.</p>

<p>This page is a written companion to <strong>MLB Plus EV Betting Guide 2026 | Tips, Mistakes, and SharpMoney Strategy</strong> on YouTube. Watch the walkthrough for screen recordings and examples; use this as a checklist when you build your own filters.</p>

<h2>Watch the Full Video</h2>

<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;margin-bottom:2rem;">
<iframe style="position:absolute;top:0;left:0;width:100%;height:100%;" src="https://www.youtube.com/embed/W7oN8IvJrKs" title="MLB Plus EV Betting Guide 2026 | Tips, Mistakes, and SharpMoney Strategy" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

<p><a href="https://www.youtube.com/watch?v=W7oN8IvJrKs" target="_blank" rel="noopener noreferrer">Open on YouTube &rarr;</a></p>

<h2>MLB vs. Other Sports: Calmer Markets (Usually)</h2>

<p>In baseball, <strong>starting pitchers are scheduled</strong>; lineups are often close to projections. Yes, there are rest days and injuries &mdash; but you typically do not get the same <strong>last-second &quot;star ruled out&quot;</strong> nukes that send NBA totals and spreads flying five minutes before tip. In the NBA, a huge chunk of &quot;steam&quot; is the market repricing who is actually playing. In MLB, <strong>movement is more often driven by betting action and handle</strong> once the core matchup info is known.</p>

<p>Practical shift: if you are used to <strong>chasing massive steam</strong> on NBA injury news, <strong>MLB will feel quiet</strong>. That does not mean the edge is gone &mdash; it means you should <strong>lean more on EV% and devig quality</strong> (how many sharp books agree) when the board is stable.</p>

<h3>Devig / sharp books: a simple rule of thumb</h3>

<p>As covered in the video, think in tiers: <strong>one</strong> sharp book in the devig can be acceptable; <strong>two</strong> is strong; <strong>Pinnacle, Bookmaker, and Circa all in the devig</strong> is about as good as it gets on main lines. On those plays, you can often fire when the number is stable or not moving <em>against</em> you &mdash; even if you do not see dramatic steam. Line movement still helps, but the video argues you should be <strong>less dependent on movement on MLB main lines</strong> than in the NBA, for the reasons above.</p>

<h2>Mistake #1: Hammering Every +EV Home Run Prop</h2>

<p>Home run props can show fat EV tags, but they are betting on a <strong>high-variance yes/no</strong> outcome. It is much harder to pin fair value than &quot;how many combined runs&quot; on a full game. In the video, the guidance is: <strong>do not let HR props become a big slice of your MLB book</strong> &mdash; think on the order of <strong>~5% of your baseball action</strong>, not the core portfolio.</p>

<p>If you still want to play them, be selective: situational edges (park, weather, bullpen quality) can matter, favor <strong>higher EV%</strong> (the video suggests thinking in terms of <strong>10%+</strong> if you are firing more often), and avoid treating extreme longshots like &quot;free lottery tickets&quot; just because hitting one feels like it pays for five misses.</p>

<h2>Tip: Watch Pinnacle Limit Increases (and What Happens Next)</h2>

<p>Sharps often <strong>wait for higher limits</strong> to get meaningful size down. Pinnacle lifts limits as a market matures; when limits step up and you see <strong>odds shorten on the side that mattered</strong>, that is often a tell that money showed up at the sharpest price.</p>

<p>The video walks through a real example (Royals alt line): limits climb, Pinnacle moves off a better price, and a retail number lags. The logic: <strong>if the sharp price was bet at +190, you can be confident there was edge at +190</strong> &mdash; so <strong>+200 on a soft book</strong> can still be a play even before you overthink every fair-value model. SharpMoney shows limit history and movement so you can spot that pattern.</p>

<h2>Bankroll &amp; Keeping Betting Money Separate</h2>

<p>The video also touches on <strong>keeping your betting roll separate from everyday spending</strong> &mdash; cleaner accounting, fewer declined deposits, and room to scale professionally. Our partner <strong>EdgeBoost</strong> is built as a betting-focused bank card; full offer details are on their site. If you want the SharpMoney partner link, start here: <a href="https://www.edgeboost.bet/guide/?oid=313&amp;affid=246" target="_blank" rel="noopener noreferrer">EdgeBoost &rarr;</a> (terms and promos can change &mdash; verify on their page).</p>

<h2>Mistake #2: Ignoring Line Movement Entirely</h2>

<p>This sounds like the opposite of &quot;MLB is calmer&quot; &mdash; it is not. <strong>Markets move all the time.</strong> A <strong>small EV%</strong> play with <strong>strong, sustained movement in your direction</strong> can turn into a much bigger edge by close. A <strong>fat EV%</strong> play with the wrong kind of drift can be <strong>negative EV by the time the game starts</strong> if the market keeps correcting against you.</p>

<p>The point is not to require NBA-style steam on every MLB bet; it is to <strong>never bet blind to direction</strong> if you care about <a href="/guides/line-movement-charts-ev-betting-strategy">closing line value</a>. Use the chart: it helps you size down on dead tickets and lean in when movement confirms.</p>

<h2>Mistake #3: Treating Sharp Books as Automatically Sharp on <em>Props</em></h2>

<p>Pinnacle may take <strong>tens of thousands</strong> on a big-league moneyline, but the same book might only hang <strong>a few hundred dollars</strong> on a niche prop. When limits are tiny, the &quot;sharp&quot; line is less battle-tested. A retail giant might actually have the <strong>tighter, more consensus price</strong> on some props because more handle shaped it.</p>

<p>The video&apos;s filter: look for your play to be a <strong>true outlier vs. the whole market</strong>. If FanDuel is -110 but half the industry is clustered there, a lone sharp book at -130 does not automatically make -110 a smash. If <strong>everyone</strong> lines up with the outlier, that is a different story.</p>

<h2>Timing, Filters &amp; Props (How We Actually Run MLB)</h2>

<p>These are the settings and habits from the video &mdash; tune them to what you track and your risk tolerance:</p>

<ul>
<li><strong>Main lines &mdash; &quot;today only.&quot;</strong> Skip most &quot;overnight&quot; MLB card plays; lines are less tested until limits and time of day catch up.</li>
<li><strong>Odds range:</strong> baseball often justifies a <strong>higher ceiling</strong> than other sports &mdash; the video mentions being comfortable up to around <strong>+200</strong> on some setups.</li>
<li><strong>EV floor on main lines:</strong> can go down to about <strong>0.5%</strong> <em>when</em> limits and line movement support the bet.</li>
<li><strong>Minimum Pinnacle limit (~$3,000):</strong> helps screen out the very earliest, untested postings; many lines get their first meaningful limit bump in the morning block.</li>
<li><strong>Props:</strong> stay <strong>same-day</strong>; demand <strong>higher EV%</strong> than main lines (think more like <strong>3&ndash;6%+</strong>) because liquidity is thinner; many bettors focus <strong>pitcher strikeouts</strong> and <strong>unders</strong> on counting stats (total bases, runs, hits, etc.) and trim exotic markets they do not want to trust.</li>
</ul>

<h2>Why SharpMoney for MLB</h2>

<p>The through-line in the video: MLB rewards tools that are <strong>fast</strong>, show <strong>Pinnacle limits and history</strong>, compare <strong>multiple sharp books</strong>, and pair <strong>EV% with movement</strong> so you are not guessing on a 15-book tab salvo every night. That is how SharpMoney is built.</p>

<p>New to the stack? Read <a href="/guides/beginners-guide-to-sharpmoney">A Beginner&apos;s Guide to SharpMoney</a>. Want more on charts? See <a href="/guides/line-movement-charts-ev-betting-strategy">How to Read Line Movement Charts for +EV Betting</a>.</p>

<h2>Key Takeaways</h2>

<ul>
<li><strong>MLB is often &quot;stable&quot; vs. the NBA:</strong> less injury chaos, more handle-driven movement &mdash; adjust how much you lean on steam.</li>
<li><strong>Main-line EV + strong devig</strong> can be enough when the line is not moving against you.</li>
<li><strong>Home run props:</strong> sprinkle and be selective; do not build your season around them.</li>
<li><strong>Limit increases + odds shifts</strong> on Pinnacle are a cheat code for seeing when sharp money finally sized.</li>
<li><strong>Props need higher EV%</strong> and a <strong>whole-market outlier</strong> test &mdash; sharp books are not automatically truth on thin markets.</li>
<li><strong>Line movement still matters</strong> for CLV even when MLB feels slower.</li>
</ul>

<p><strong>Plans:</strong> <a href="/#pricing">SharpMoney pricing</a>. The video mentions code <strong>YouTube10</strong> for <strong>10% off your first month</strong> at checkout. <strong>Core, Pro, and Alpha</strong> each include a <strong>3-day free trial</strong> &mdash; confirm current terms on Whop when you sign up.</p>
`,
  },

  // =========================================================================
  // &quot;Vegas Always Wins&quot; myth — YouTube companion (2026)
  // =========================================================================
  {
    slug: "vegas-always-wins-myth-sports-betting",
    title: '“Vegas Always Wins” — Why That\'s a Myth',
    headline:
      "“Vegas Always Wins” Is a Myth: What Books Actually Control (and What You Can Learn)",
    description:
      "Companion to our YouTube video: why “Vegas” isn’t one entity, how lines are shaped by money and bettors, why books can lose short-term, and why education—not picks—separates losing bettors from the few who win long term.",
    metaTitle:
      '“Vegas Always Wins” Myth Explained | Sports Betting Education | SharpMoney',
    metaDescription:
      "Sports betting myth busted: who “Vegas” really refers to, how sharp action moves lines, why books aren’t omniscient, short-term losses vs long-term hold, and the concepts (+EV, line movement, limits) that matter.",
    keywords: [
      "vegas always wins myth",
      "do sportsbooks always win",
      "how sportsbooks make money",
      "sharp money line movement",
      "profitable sports betting education",
      "expected value betting explained",
      "sports betting myths",
      "betting against the house",
      "recreational vs sharp bettors",
    ],
    publishedAt: "2026-04-16",
    updatedAt: "2026-04-16",
    readTime: "8 min read",
    category: "beginner",
    categoryLabel: "Beginner Guide",
    relatedTools: [
      { name: "EV Calculator", slug: "ev-calculator" },
      { name: "No-Vig Calculator", slug: "no-vig-calculator" },
      { name: "Odds Converter", slug: "odds-converter" },
    ],
    content: `
<p>After a bad beat or a backdoor cover, you hear it everywhere: <strong>&quot;Vegas always wins.&quot;</strong> That phrase does real damage: it makes sportsbooks sound like <strong>unknowable machines</strong> that can never be beaten. The video &mdash; <strong>&quot;Vegas Always Wins&quot; Is the Biggest Sports Betting Myth</strong> &mdash; argues the opposite: the reality is about <strong>who &quot;Vegas&quot; even is</strong>, <strong>what information books actually have</strong>, and <strong>why education</strong> is what separates the tiny slice of long-term winners from everyone else.</p>

<p>This page is a written companion. Watch the full video for the full tone and examples; use the sections below as a bookmark or shareable summary.</p>

<h2>Watch the Full Video</h2>

<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;margin-bottom:2rem;">
<iframe style="position:absolute;top:0;left:0;width:100%;height:100%;" src="https://www.youtube.com/embed/ZuKMiM_Z6Iw" title="&quot;Vegas Always Wins&quot; Is the Biggest Sports Betting Myth" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

<p><a href="https://www.youtube.com/watch?v=ZuKMiM_Z6Iw" target="_blank" rel="noopener noreferrer">Open on YouTube &rarr;</a></p>

<h2>Myth #1: &quot;Vegas&quot; Is One Thing</h2>

<p>There is no single &quot;Vegas&quot; in the sense of one brain setting every number. You have <strong>Strip books</strong>, <strong>state-regulated retail</strong>, <strong>offshore</strong>, <strong>exchanges</strong>, <strong>prediction markets</strong> &mdash; different liquidity, different rules, different prices. Saying &quot;Vegas always wins&quot; without defining <em>who</em> you mean makes the claim impossible to reason about.</p>

<p>Where the phrase is closer to true: <strong>the industry as a whole</strong> stays profitable because of <strong>volume</strong>, <strong>vig</strong>, and a huge pool of recreational bettors. That is not the same as &quot;you cannot win&quot; or &quot;the line is always perfect.&quot;</p>

<h2>What Books Actually Have: Information + Dollars</h2>

<p>Books&apos; models matter, but <strong>lines move because money hits them</strong>. A spread might open at one number and walk to the close because <strong>betting action</strong> (including sharp action) tells the book where the market wants to be. The edge is often <strong>flow of betting dollars</strong>, not a crystal ball that knew the final score in advance.</p>

<p>So when a game lands near the number, it can feel like the book &quot;knew&quot; &mdash; it is often that <strong>efficient pricing</strong> met <strong>random outcomes</strong>, not omniscience.</p>

<h2>Smart Bettors Make Books Sharp</h2>

<p>Another core idea: <strong>sharp books look sharp because sharp bettors bet into them</strong>. If you are betting <strong>minutes before kickoff</strong> on a market that has already been refined by serious money, you are fighting a <strong>very efficient</strong> price. That is a different problem than &quot;no one can win.&quot;</p>

<p>There are still <strong>many angles and times</strong> in the market; the video&apos;s point is to be honest about <strong>when</strong> you are taking a fair price vs when you are late to the number.</p>

<h2>Short-Term Losses vs Long-Term Hold</h2>

<p>Books are not guaranteed to balance 50/50 on every side. If they are comfortable with a line, they can take <strong>lopsided handle</strong> and still lose on a <strong>single game</strong>, a <strong>week</strong>, or longer when results run against them. <strong>Long-term</strong>, they still operate on efficient pricing and a massive recreational base &mdash; but <strong>&quot;never loses&quot;</strong> is not the same as <strong>&quot;wins every week.&quot;</strong></p>

<p>Recreational bettors also fund a lot of the ecosystem: <strong>heavy parlay and SGP</strong> play is high-margin for books. That does not mean you have to be a donor; it means the <strong>aggregate pool</strong> keeps the model working.</p>

<h2>Education Is the Divider</h2>

<p>The video stresses that the gap between losing and winning bettors is not mostly &quot;who knows ball&quot; &mdash; it is whether you understand <strong>how markets work</strong>. Concepts like <a href="/guides/what-is-ev-betting">+EV (positive expected value)</a>, <a href="/guides/line-movement-charts-ev-betting-strategy">line movement</a>, limits, <strong>hold</strong>, and <strong>why prices move</strong> are the vocabulary of people who last.</p>

<p>If those terms are new, you&apos;re not &quot;behind&quot; for good &mdash; you have a clear roadmap: learn the mechanics before you size up.</p>

<h2>Where SharpMoney Fits</h2>

<p>Our stack is built around <strong>finding value before the line moves</strong>, seeing <strong>movement and limits</strong> in context, and <strong>filtering</strong> +EV in a way you can execute. For a product-level overview, see <a href="/guides/beginners-guide-to-sharpmoney">A Beginner&apos;s Guide to SharpMoney</a> or watch <a href="https://www.youtube.com/watch?v=bfb63ANIa8M" target="_blank" rel="noopener noreferrer">SharpMoney +EV explained on YouTube</a>.</p>

<h2>Key Takeaways</h2>

<ul>
<li><strong>&quot;Vegas&quot; isn&apos;t one monolith</strong> &mdash; clarify who you mean before you generalize.</li>
<li><strong>Lines are shaped by betting</strong>, not only by a model that &quot;knew&quot; the final.</li>
<li><strong>Efficient markets</strong> are especially tough <strong>right before game time</strong> &mdash; timing matters.</li>
<li><strong>Books can lose</strong> over short windows; <strong>long-term industry</strong> profitability is a different claim.</li>
<li><strong>Education</strong> (+EV, movement, limits) is what separates sustainable process from vibes.</li>
</ul>

<p><strong>Plans:</strong> <a href="/#pricing">SharpMoney pricing</a>. The YouTube description mentions code <strong>YOUTUBE</strong> / <strong>YouTube10</strong> for <strong>10% off your first month</strong> at checkout &mdash; use whichever code Whop shows at checkout. <strong>Core, Pro, and Alpha</strong> include a <strong>3-day free trial</strong> &mdash; confirm current terms on Whop when you sign up.</p>
`,
  },

  // =========================================================================
  // DFS: PrizePicks & Underdog — YouTube companion (2026)
  // =========================================================================
  {
    slug: "dfs-prize-picks-underdog-payout-strategy",
    title:
      "DFS Pick ’Em: How PrizePicks & Underdog Really Pay (and Where the Edge Is)",
    headline:
      "Profitable DFS Pick ’Em: Payout Structures on PrizePicks & Underdog (Written Guide)",
    description:
      "Why pick ’em apps feel simple but aren’t: power vs flex, average leg odds, PrizePicks vs Underdog payouts, and how SharpMoney DFS helps you compare books and build +EV slips — companion to our YouTube breakdown.",
    metaTitle:
      "DFS PrizePicks & Underdog Strategy | Payout Structure & +EV | SharpMoney (2026)",
    metaDescription:
      "PrizePicks power vs flex, optimal leg counts and average odds, Underdog non-insured vs insured, why payout structure beats ‘good picks’ alone, and how SharpMoney DFS surfaces edges across books.",
    keywords: [
      "dfs pick em strategy",
      "prizepicks flex play",
      "prizepicks power play",
      "underdog fantasy insured",
      "underdog fantasy non insured",
      "average leg odds dfs",
      "profitable prizepicks",
      "sharp money dfs",
      "dfs payout structure",
      "prizepicks vs underdog",
      "positive expected value dfs",
    ],
    publishedAt: "2026-04-21",
    updatedAt: "2026-12-21",
    readTime: "11 min read",
    category: "strategy",
    categoryLabel: "DFS Strategy",
    relatedTools: [
      { name: "EV Calculator", slug: "ev-calculator" },
      { name: "Parlay Calculator", slug: "parlay-calculator" },
      { name: "Odds Converter", slug: "odds-converter" },
    ],
    content: `
<p>Daily fantasy pick ’em apps like <strong>PrizePicks</strong> and <strong>Underdog Fantasy</strong> look effortless: pick a few players, stack a multiplier, cash if you run pure. That simplicity is a feature &mdash; and also the trap. Under the hood, <strong>how</strong> you structure the slip (power vs flex, insured vs non-insured, leg count) changes the <strong>implied odds per leg</strong> as much as your player research does. This guide condenses our YouTube breakdown: payout math, book-by-book differences, and how <strong>SharpMoney DFS</strong> ties it together.</p>

<h2>Watch the Full Video</h2>

<p>Walkthrough of PrizePicks vs Underdog payout math, the SharpMoney DFS tool, slip building, and filters.</p>

<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;margin-bottom:1rem;">
<iframe style="position:absolute;top:0;left:0;width:100%;height:100%;" src="https://www.youtube.com/embed/ZcIwGacCJ3M" title="DFS pick &apos;em: PrizePicks, Underdog &amp; SharpMoney DFS" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

<p><a href="https://www.youtube.com/watch?v=ZcIwGacCJ3M" target="_blank" rel="noopener noreferrer">Open on YouTube &rarr;</a> &middot; Check the description for <strong>YouTube10</strong> (<strong>10% off</strong> your first month where applicable) and links to <a href="/#pricing">SharpMoney pricing</a>.</p>

<h2>Why the UI Feels Like an Arcade (and Why That Masks the Math)</h2>

<p>Pick ’em products lean into <strong>props, parlays, and multipliers</strong>. They are real-money markets with <strong>different payout physics</strong> than a straight bet at a sportsbook: boosted lines, discounted legs, flex vs power (or insured vs non-insured), and cross-slip multipliers can all change the <strong>effective price</strong> of the same prop. Most of the house edge isn&apos;t only &quot;bettors pick badly&quot; &mdash; it&apos;s bettors <strong>building the wrong <em>structure</em></strong> for the prices they pay per leg.</p>

<h2>Power Play vs Flex (PrizePicks) &mdash; Same Picks, Different Economics</h2>

<ul>
<li><strong>Power play</strong> (all legs must hit): classic parlay. One miss and the slip is dead; multipliers are higher when you nail every leg.</li>
<li><strong>Flex play</strong>: you trade top-end payout for <strong>partial credit</strong> when one or more legs miss (e.g. hit five of six and still get paid).</li>
</ul>

<p>Take a <strong>six-pick</strong> entry at PrizePicks&apos; base rates. A power play pays <strong>37.5x</strong> when all six hit, and nothing if one misses. A <strong>six-pick flex</strong> pays <strong>25x</strong> when all six hit, <strong>2x</strong> on five of six, and <strong>0.4x</strong> on four of six. That last one means you get back 40 cents for each dollar, so it is still a loss. The numbers on your screen are the source of truth. The lesson is: <strong>flex is insurance, and insurance has a cost in upside.</strong></p>

<h3>PrizePicks payout structure (reference)</h3>

<p>Payouts change over time, and some differ from the numbers in our video. Always confirm in the app before you lock a slip.</p>

<table>
<thead>
<tr><th>Entry</th><th>Payout</th><th>Break-even per pick</th><th>Same as odds of</th></tr>
</thead>
<tbody>
<tr><td>2-pick Power</td><td>2 of 2: 3x</td><td>57.7%</td><td>-137</td></tr>
<tr><td>3-pick Power</td><td>3 of 3: 6x</td><td>55.0%</td><td>-122</td></tr>
<tr><td>4-pick Power</td><td>4 of 4: 10x</td><td>56.2%</td><td>-128</td></tr>
<tr><td>5-pick Power</td><td>5 of 5: 20x</td><td>54.9%</td><td>-122</td></tr>
<tr><td>6-pick Power</td><td>6 of 6: 37.5x</td><td>54.7%</td><td>-121</td></tr>
<tr><td>2-pick Flex</td><td>2 of 2: 2x<br>1 of 2: 0.5x</td><td>61.8%</td><td>-162</td></tr>
<tr><td>3-pick Flex</td><td>3 of 3: 3x<br>2 of 3: 1x</td><td>57.7%</td><td>-137</td></tr>
<tr><td>4-pick Flex</td><td>4 of 4: 6x<br>3 of 4: 1.5x</td><td>55.0%</td><td>-122</td></tr>
<tr><td>5-pick Flex</td><td>5 of 5: 10x<br>4 of 5: 2x<br>3 of 5: 0.4x</td><td>54.3%</td><td>-119</td></tr>
<tr><td>6-pick Flex</td><td>6 of 6: 25x<br>5 of 6: 2x<br>4 of 6: 0.4x</td><td>54.2%</td><td>-118</td></tr>
</tbody>
</table>

<p>Payouts are the base rates on <a href="https://www.prizepicks.com/help-center/payouts" target="_blank" rel="noopener noreferrer">PrizePicks&apos; payout page</a>, checked December 21, 2026. The break-even numbers are our math. They assume standard picks, no ties, and the same chance on each pick. Demons, goblins and picks from the same game can change your payout.</p>

<h2>Average Leg Odds: The Number Sharp Bettors Actually Use</h2>

<p>Multipliers are flashy; <strong>average implied odds per leg</strong> is comparable to what you already know from American odds at a book. Roughly: the tighter the average juice per leg (e.g. closer to <strong>&minus;115</strong> than <strong>&minus;150</strong>), the <strong>easier</strong> it is for an edge to survive variance long term. That&apos;s why two-pick ladders that &quot;feel easy&quot; can still be <strong>-EV</strong> if each leg is priced like a heavy favorite &mdash; you need either an enormous edge per leg or a structure that returns better average leg prices.</p>

<h2>PrizePicks: What to Build (and What to Avoid)</h2>

<p>From the breakdown:</p>
<ul>
<li><strong>Favored structures:</strong> <strong>Five- or six-pick flex</strong> &mdash; these need about <strong>54.2% to 54.3%</strong> per pick to break even, the lowest on the PrizePicks table.</li>
<li><strong>Acceptable power:</strong> <strong>Three-pick power</strong> at roughly <strong>&minus;122</strong> average per leg if you only have a handful of strong legs and need an all-or-nothing ticket.</li>
<li><strong>Usually avoid:</strong> <strong>Two-pick power.</strong> You need about <strong>57.7%</strong> on each pick just to break even.</li>
<li><strong>Avoid:</strong> <strong>Two-pick flex.</strong> At about <strong>61.8%</strong> per pick, it is the hardest entry on the table to beat.</li>
</ul>

<p>If you only see one or two +EV props, the answer isn&apos;t always &quot;force a two-pick&quot;; it&apos;s often &quot;wait for more legs,&quot; shift to a <strong>better leg-count tier</strong>, or use a different book whose <strong>payout ladder</strong> fits that slip size.</p>

<h2>Underdog: The Ladder Is Different (and That Changes Everything)</h2>

<p>Underdog labels the same idea <strong>non-insured</strong> (&asymp; power) vs <strong>insured</strong> (&asymp; flex). The surprise in the video: <strong>the two-pick is weak on PrizePicks and one of the better entries on Underdog.</strong></p>

<h3>Underdog payout structure (reference)</h3>

<p>These are the payouts from our April 2026 video. Underdog may have changed them since, so check the app first. The break-even numbers are our math.</p>

<table>
<thead>
<tr><th>Entry</th><th>Payout in our April 2026 video</th><th>Break-even per pick</th><th>Same as odds of</th></tr>
</thead>
<tbody>
<tr><td>2-pick, not insured</td><td>2 of 2: 3.5x</td><td>53.5%</td><td>-115</td></tr>
<tr><td>3-pick, not insured</td><td>3 of 3: 6.5x</td><td>53.6%</td><td>-115</td></tr>
<tr><td>4-pick, not insured</td><td>4 of 4: 10x</td><td>56.2%</td><td>-128</td></tr>
<tr><td>5-pick, not insured</td><td>5 of 5: 20x</td><td>54.9%</td><td>-122</td></tr>
<tr><td>3-pick insured</td><td>3 of 3: 3.25x<br>2 of 3: 1.09x</td><td>55.4%</td><td>-124</td></tr>
<tr><td>4-pick insured</td><td>4 of 4: 6x<br>3 of 4: 1.5x</td><td>55.0%</td><td>-122</td></tr>
<tr><td>5-pick insured</td><td>5 of 5: 10x<br>4 of 5: 2.5x<br>3 of 5: 0.4x</td><td>52.8%</td><td>-112</td></tr>
</tbody>
</table>

<ul>
<li><strong>Non-insured two-pick:</strong> highlighted as unusually strong &mdash; about a <strong>3.5x</strong> payout in the example vs a lower multiplier ladder on two-pick PrizePicks, with average leg odds near <strong>&minus;115</strong>.</li>
<li><strong>All-or-nothing entries:</strong> on these payouts, <strong>two- and three-pick non-insured</strong> are the easiest of that kind to beat.</li>
<li><strong>Insured:</strong> <strong>Five-pick insured</strong> has the lowest break-even in this table, at about 52.8% per pick.</li>
</ul>

<p><strong>Takeaway:</strong> &quot;I only play PrizePicks&quot; vs &quot;I only play Underdog&quot; isn&apos;t cosmetic &mdash; you should mentally run <strong>different default slip recipes</strong> on each.</p>

<h2>Other Books (and Why SharpMoney Lists Them Together)</h2>

<p>The tool walkthrough mentions additional integrations (e.g. <strong>Sleeper</strong>, <strong>Dabble</strong>, <strong>DraftKings Pick6</strong>) with the same core idea: <strong>pick the payout preset that matches how you&apos;re actually building</strong>, then compare props against retail, sharp, and exchange prices.</p>

<h2>SharpMoney DFS: Payout Presets + Strategies</h2>

<p>Inside the app:</p>
<ul>
<li><strong>Book selector + payout dropdown</strong> &mdash; mirrors the structures above (e.g. Underdog two-man non-insured at &minus;115 average) so EV math matches what you&apos;re about to build.</li>
<li><strong>Handicapper plays</strong> &mdash; staff cappers publish edges; you can carry that opinion onto DFS books when the price still clears (e.g. &quot;good to&quot; line vs current DFS price).</li>
<li><strong>Pinnacle / &quot;top-down&quot; value</strong> &mdash; props priced weak vs a sharp reference.</li>
<li><strong>FanDuel-as-reference</strong> &mdash; useful on player props where the main line tracks sharper than pick &apos;em mirrors.</li>
<li><strong>Sharp book discrepancies</strong> &mdash; full-point (or more) gaps vs main lines at Tier-1 books.</li>
<li><strong>DFS book vs DFS book</strong> &mdash; niche markets (e.g. batting fantasy scores) where the <strong>same stat</strong> isn&apos;t apples-to-apples; the video example: an over on Underdog can pair with a higher line on PrizePicks when scoring rules favor hitters differently.</li>
<li><strong>Market blend</strong> &mdash; consensus retail pricing vs your DFS leg price.</li>
<li><strong>Exchange liquidity</strong> &mdash; large posted sizes on <strong>Novig</strong> / <strong>ProphetX</strong>-style venues treated as sharp opinion; compare to your &minus;115-style DFS leg.</li>
</ul>

<p>The UI also surfaces <strong>negative EV</strong> legs on purpose: in a parlay, a small negative leg paired with stronger edges can still yield a <strong>positive package EV</strong> &mdash; so hiding only &quot;green&quot; rows can mislead slip builders.</p>

<h2>Execution: Building and Getting the Bet Down</h2>

<p>The demo builds a <strong>five-pick PrizePicks flex</strong>, shows combined EV, and uses a <strong>one-click deep link</strong> where PrizePicks supports prefilled legs (Underdog often still needs manual entry). Filter settings let you hide books you don&apos;t use, trim strategies you don&apos;t trust, raise the minimum EV floor, and narrow to a sport.</p>

<h2>Plans &amp; Beta</h2>

<p><strong>SharpMoney DFS is live in beta</strong> on the <strong>Pro</strong> and <strong>Alpha</strong> packages &mdash; see the <a href="/#pricing">pricing page</a>. We&apos;re polishing features and coverage; your feedback in Discord and under the YouTube video helps set priorities.</p>

<p>We&apos;re here for the same thing as the rest of SharpMoney: <strong>price, structure, and process</strong> &mdash; not vibes. Pair this guide with <a href="/guides/what-is-ev-betting">our +EV primer</a> if terminology is new.</p>

<h2>Key Takeaways</h2>

<ul>
<li><strong>Structure is half the battle</strong> &mdash; flex vs power (or insured vs non-insured) changes implied leg odds.</li>
<li><strong>PrizePicks:</strong> favor <strong>5&ndash;6 pick flex</strong>; <strong>3-pick power</strong> is workable; <strong>2-pick power</strong> is usually structurally tax-heavy.</li>
<li><strong>Underdog:</strong> on our April 2026 payouts, <strong>5-pick insured</strong> and <strong>2- or 3-pick non-insured</strong> need the fewest wins to break even.</li>
<li><strong>Use average leg odds</strong> to compare ladders apples-to-apples.</li>
<li><strong>SharpMoney DFS</strong> bakes in book-specific payout presets plus multi-strategy scanning so you&apos;re not guessing.</li>
</ul>

<p><strong>Plans:</strong> <a href="/#pricing">SharpMoney pricing (DFS on Pro / Alpha)</a>. Confirm trial terms and promos on Whop at checkout; video description may list <strong>YouTube10</strong> for <strong>10% off your first month</strong>.</p>
`,
  },

  // =========================================================================
  // Plus EV indicators — Pro & Alpha (2026)
  // =========================================================================
  {
    slug: "sharpmoney-plus-ev-indicators-guide",
    title: "SharpMoney Plus EV Indicators: How to Read the Icons and Gold Cards",
    headline:
      "Plus EV Indicators Explained: Limit Moves, Fair Value, and Gold Cards (Pro & Alpha)",
    description:
      "How to use SharpMoney Plus EV indicators on the feed: positive and caution signals, the in-app Indicator Guide, 1H/Open % in expanded view, and Sharp Money Gold Cards. Available on Pro and Alpha.",
    metaTitle:
      "Plus EV Indicators Guide | SharpMoney Gold Cards & Line Signals (2026)",
    metaDescription:
      "Learn every Plus EV indicator on SharpMoney: Limit Up/Down, fair value moves, Value to the Open, expanded 1H and Open percentages, and Gold Card rules. Pro and Alpha.",
    keywords: [
      "sharpmoney plus ev indicators",
      "plus ev indicators explained",
      "sharp money gold card",
      "pinnacle limit indicator",
      "fair value betting indicator",
      "line movement plus ev",
      "sharpmoney pro alpha",
      "sports betting ev feed",
    ],
    publishedAt: "2026-05-19",
    updatedAt: "2026-05-19",
    readTime: "9 min read",
    category: "tools",
    categoryLabel: "Tools & Features",
    relatedTools: [
      { name: "EV Calculator", slug: "ev-calculator" },
      { name: "No-Vig Calculator", slug: "no-vig-calculator" },
    ],
    content: `
<p>If you have ever passed on a +EV play because the number &quot;felt stale,&quot; or taken one because the line was still moving your way, you already understand why <strong>timing</strong> matters as much as <strong>edge</strong>. SharpMoney&apos;s <strong>Plus EV indicators</strong> put that context on every row: small icons beside the price, <strong>1H</strong> and <strong>Open</strong> percentages when you expand, and <strong>Sharp Money Gold Cards</strong> when several signals line up at once.</p>

<p>This guide walks through what each icon means, how to read them on the live feed, and how they fit a normal +EV workflow. Definitions match the in-app <strong>Indicator Guide</strong> on Pro and Alpha.</p>

<p><strong>Who gets indicators:</strong> <strong>Pro</strong> and <strong>Alpha</strong> only. Core includes the +EV feed without this layer. <a href="/#pricing">Compare plans</a> or start a Whop trial when offered.</p>

<h2>Plus EV Indicators at a Glance</h2>

<ul>
<li><strong>On the feed</strong> &mdash; up to three icons next to the sportsbook odds (limit move, last-hour fair value move, value vs. open).</li>
<li><strong>In expanded view</strong> &mdash; numeric <strong>1H</strong> and <strong>Open</strong> % next to EV and fair value.</li>
<li><strong>Gold Card</strong> &mdash; amber highlight when price and limit action strongly confirm the +EV side (game markets only; not player props).</li>
<li><strong>Indicator Guide</strong> &mdash; tap the button on the +EV page for the full legend anytime.</li>
</ul>

<h2>Reading the +EV Feed (With Icons)</h2>

<p>Each row is still a standard +EV alert: EV%, recommended risk units, matchup, market, book, and Bet. Indicators sit <strong>between the book logo and the odds</strong>, so you can scan movement without opening charts on every play.</p>

<figure style="margin:1.5rem 0 2rem;">
<img src="/images/plus-ev/plus-ev-feed-with-indicators.png" alt="SharpMoney Plus EV feed showing EV percentage, risk units, matchups, sportsbook odds with indicator icons, and bet buttons" width="1200" height="auto" style="width:100%;max-width:720px;height:auto;border-radius:12px;border:1px solid rgba(255,255,255,0.12);display:block;margin:0 auto;" loading="lazy" decoding="async" />
<figcaption style="text-align:center;color:#888888;font-size:0.875rem;margin-top:0.75rem;line-height:1.5;">Plus EV feed &mdash; icons appear beside the price on each play (Pro and Alpha)</figcaption>
</figure>

<p><strong>Left to right on a typical row:</strong></p>
<ul>
<li><strong>EV %</strong> and <strong>risk units</strong> (Kelly-style sizing for your bankroll settings)</li>
<li>League badge, start time, teams, and market (e.g. moneyline, total)</li>
<li>Sportsbook, <strong>indicator icons</strong>, then <strong>odds</strong> and <strong>Bet</strong></li>
<li><strong>Limit / liquidity</strong> on the right when Pinnacle data is available</li>
</ul>

<p>Icons only render when there is enough history to compute a move. No icons does not mean &quot;bad play&quot; &mdash; it often means the market has been quiet in the last hour.</p>

<h2>Indicator Guide (In-App Legend)</h2>

<p>Open <strong>Indicator Guide</strong> from the +EV screen. It groups signals into <strong>positive</strong>, <strong>caution</strong>, and <strong>Gold Card</strong> rules. The sections below mirror that modal.</p>

<figure style="margin:1.5rem 0 2rem;">
<img src="/images/plus-ev/indicator-guide-modal.png" alt="SharpMoney Indicator Guide modal listing positive signals, caution signals, and Sharp Money Gold Card requirements" width="520" height="auto" style="width:100%;max-width:520px;height:auto;border-radius:12px;border:1px solid rgba(255,255,255,0.12);display:block;margin:0 auto;" loading="lazy" decoding="async" />
<figcaption style="text-align:center;color:#888888;font-size:0.875rem;margin-top:0.75rem;line-height:1.5;">Indicator Guide modal on the +EV page</figcaption>
</figure>

<h2>Icon-by-Icon Reference</h2>

<p>On the feed, icons appear in this order when multiple signals fire: <strong>limit</strong>, then <strong>last hour</strong>, then <strong>vs. open</strong>.</p>

<table style="width:100%;border-collapse:collapse;margin:1rem 0 1.5rem;font-size:0.9rem;">
<thead>
<tr style="border-bottom:1px solid rgba(255,255,255,0.15);">
<th style="text-align:left;padding:0.5rem 0.75rem;color:#fff;">Signal</th>
<th style="text-align:left;padding:0.5rem 0.75rem;color:#fff;">What it tracks</th>
<th style="text-align:left;padding:0.5rem 0.75rem;color:#fff;">Typical read</th>
</tr>
</thead>
<tbody>
<tr style="border-bottom:1px solid rgba(255,255,255,0.08);">
<td style="padding:0.5rem 0.75rem;"><strong>Limit Up</strong></td>
<td style="padding:0.5rem 0.75rem;">Pinnacle limit rose <strong>$500+</strong> in the last hour</td>
<td style="padding:0.5rem 0.75rem;">Books willing to take more volume on this market</td>
</tr>
<tr style="border-bottom:1px solid rgba(255,255,255,0.08);">
<td style="padding:0.5rem 0.75rem;"><strong>Limit Down</strong></td>
<td style="padding:0.5rem 0.75rem;">Pinnacle limit fell <strong>$500+</strong> in the last hour</td>
<td style="padding:0.5rem 0.75rem;">Caution &mdash; less confidence or liquidity pulled back</td>
</tr>
<tr style="border-bottom:1px solid rgba(255,255,255,0.08);">
<td style="padding:0.5rem 0.75rem;"><strong>Fair Value Down</strong></td>
<td style="padding:0.5rem 0.75rem;">Fair price moved <strong>down 1%+</strong> in the last hour</td>
<td style="padding:0.5rem 0.75rem;">Market moving toward your side recently</td>
</tr>
<tr style="border-bottom:1px solid rgba(255,255,255,0.08);">
<td style="padding:0.5rem 0.75rem;"><strong>Fair Value Up</strong></td>
<td style="padding:0.5rem 0.75rem;">Fair price moved <strong>up 1%+</strong> in the last hour</td>
<td style="padding:0.5rem 0.75rem;">Caution &mdash; edge may be shrinking</td>
</tr>
<tr>
<td style="padding:0.5rem 0.75rem;"><strong>Value to the Open</strong></td>
<td style="padding:0.5rem 0.75rem;">Fair value is <strong>favorable vs. the opening</strong> reference on that market</td>
<td style="padding:0.5rem 0.75rem;">Confirmation the move is not only a one-hour blip</td>
</tr>
</tbody>
</table>

<p>Fair value comes from SharpMoney&apos;s sharp-book devig (Pinnacle, BookMaker, Circa), or your <strong>custom devig</strong> settings on Pro+. Indicators follow the same fair value you see on the card.</p>

<h2>Positive Signals</h2>

<p>These are the &quot;green light&quot; icons in the Indicator Guide. They do not replace EV math, but they answer: <strong>is sharp money still on my side?</strong></p>

<ul>
<li><strong>Limit Up</strong> &mdash; Pinnacle raised limits by at least <strong>$500</strong> within the last hour. Often pairs with sharp action hammering a side once more limit is available (see our <a href="/guides/line-movement-charts-ev-betting-strategy">line movement guide</a> for the limits-up / odds-down pattern).</li>
<li><strong>Fair Value Down</strong> &mdash; fair price on your side moved down <strong>1% or more</strong> in the last hour. On a +EV bet, that usually means the market is adjusting toward you.</li>
<li><strong>Value to the Open</strong> &mdash; you still have favorable value relative to where the market opened. Helps separate a fresh steam move from noise.</li>
</ul>

<h2>Caution Signals</h2>

<p>Red-flag icons are not auto-fades. They mean: <strong>pause and look at the chart</strong> before you bet max units.</p>

<ul>
<li><strong>Fair Value Up</strong> &mdash; fair price moved up <strong>1% or more</strong> in the last hour. The book&apos;s view of fair may be drifting away from your bet.</li>
<li><strong>Limit Down</strong> &mdash; Pinnacle cut limits by <strong>$500+</strong> in the last hour. Common when books are uncertain (injury news, weather, lineup chaos). Many bettors skip these entirely until limits stabilize.</li>
</ul>

<h2>Expanded View: 1H and Open %</h2>

<p>Tap a row to expand it. Beside EV and fair value you will see:</p>

<ul>
<li><strong>1H</strong> &mdash; percent change in fair value vs. about one hour ago (same threshold family as the hour icon: moves under 1% may show as flat).</li>
<li><strong>Open</strong> &mdash; percent change vs. the opening reference for that market on the feed.</li>
</ul>

<p>Color coding in expanded view makes direction obvious at a glance. Use <strong>icons</strong> when you are scrolling 50+ plays; use <strong>1H / Open %</strong> when you are deciding bet size on a short list.</p>

<h2>Sharp Money Gold Card</h2>

<p>A <strong>Gold Card</strong> is the highest-confidence highlight on the feed: amber border, &quot;Sharp Money Gold Card&quot; label, and styling that stands out from normal rows. The Indicator Guide requires <strong>all</strong> of the following at once:</p>

<ul>
<li>Fair value / odds moved down <strong>more than 2%</strong> in the last hour</li>
<li>Moved down <strong>more than 2%</strong> from the open</li>
<li>Pinnacle limit <strong>increased</strong> in the last hour</li>
<li>Current Pinnacle limit is at least <strong>$3,000</strong> (spreads and run lines may use a higher minimum)</li>
</ul>

<p>Gold Cards appear on <strong>game markets</strong> (moneylines, spreads, totals, etc.), not <strong>player props</strong>. Think of them as: <strong>sharp price move + limit confirmation + enough liquidity to matter</strong>.</p>

<p>They are still not locks. They are a fast filter for &quot;everything we track is pointing the same way&quot; so you spend chart time on the best candidates.</p>

<h2>Example Scenarios</h2>

<h3>High EV, caution icons</h3>
<p>A 3% EV play with <strong>Fair Value Up</strong> and <strong>Limit Down</strong> can still be +EV on paper, but the market may be telling you the number is dying. Many users pass or bet small until the chart confirms.</p>

<h3>Modest EV, strong icons</h3>
<p>A 0.8% EV row with <strong>Limit Up</strong>, <strong>Fair Value Down</strong>, and <strong>Value to the Open</strong> is exactly the kind of play line-movement bettors size up &mdash; the math is thin, the <strong>flow</strong> is not. That logic is the same reason our <a href="/guides/line-movement-charts-ev-betting-strategy">line movement strategy guide</a> emphasizes charts over headline EV% alone.</p>

<h3>Gold Card on a mid-tier EV%</h3>
<p>When a play qualifies as a Gold Card, you are often looking at coordinated price and limit action. Pair it with your book filter and Kelly units, then open the movement chart if you want the full Pinnacle history.</p>

<h2>Recommended +EV Workflow With Indicators</h2>

<ol>
<li><strong>Set filters</strong> &mdash; books, sports, min EV, markets (<a href="/guides/sharpmoney-filter-settings-guide">filter settings guide</a>).</li>
<li><strong>Scan EV% and risk units</strong> &mdash; your usual first cut.</li>
<li><strong>Glance at icons</strong> &mdash; favor limit up + fair value down; be careful on fair value up or limit down.</li>
<li><strong>Expand finalists</strong> &mdash; compare 1H vs. Open % before sizing.</li>
<li><strong>Prioritize Gold Cards</strong> when you want the strictest confirmation.</li>
<li><strong>Open charts</strong> on anything you are betting meaningful units on.</li>
</ol>

<p>New to +EV? Start with <a href="/guides/what-is-ev-betting">what is +EV betting</a> and <a href="/guides/beginners-guide-to-sharpmoney">A Beginner&apos;s Guide to SharpMoney</a>.</p>

<h2>FAQ</h2>

<p><strong>Why don&apos;t I see any icons on a play?</strong><br />Usually insufficient odds history in the last hour or no qualifying Pinnacle limit move ($500+). The bet can still be +EV.</p>

<p><strong>Do indicators change my EV%?</strong><br />No. EV% is computed from fair value vs. the retail price. Indicators describe <em>movement</em> around that snapshot.</p>

<p><strong>Can Core users upgrade mid-cycle?</strong><br />Yes via Whop &mdash; move to <a href="https://whop.com/c/pro-7e/websitepro">Pro</a> or <a href="https://whop.com/c/alpha-4e/websitealpha">Alpha</a> to unlock indicators on the live feed.</p>

<p><strong>Does Alpha get more indicators than Pro?</strong><br />The indicator layer is the same on Pro and Alpha. Alpha adds other tools (e.g. Signal, Odds Screen) per plan.</p>

<h2>Key Takeaways</h2>

<ul>
<li>Indicators show <strong>limit</strong> and <strong>fair value</strong> movement on each +EV row, plus <strong>1H / Open %</strong> when expanded.</li>
<li><strong>Positive:</strong> Limit Up, Fair Value Down, Value to the Open.</li>
<li><strong>Caution:</strong> Fair Value Up, Limit Down.</li>
<li><strong>Gold Cards</strong> bundle strong hour + open moves with a Pinnacle limit increase and $3K+ limit (game markets).</li>
<li>Available on <strong>Pro and Alpha</strong> only &mdash; open <strong>Indicator Guide</strong> in the app for the live legend.</li>
</ul>

<p><strong>Plans:</strong> <a href="/#pricing">SharpMoney pricing</a> &middot; <a href="https://whop.com/c/pro-7e/websitepro">Pro on Whop</a> &middot; <a href="https://whop.com/c/alpha-4e/websitealpha">Alpha on Whop</a>. Confirm trial and promo terms at checkout.</p>
`,
  },

  // =========================================================================
  // Casino kiosk +EV experiment — YouTube companion (2026)
  // =========================================================================
  {
    slug: "casino-kiosk-plus-ev-betting-experiment",
    title:
      "Casino Kiosk +EV Betting: A Real-World Experiment With SharpMoney",
    headline:
      "I Bet $3,400+ Through a Sportsbook Kiosk Using SharpMoney — Here’s What Happened",
    description:
      "Written companion to our kiosk experiment video: using the SharpMoney Plus EV app at a Massachusetts BetRivers kiosk, limits on props vs mainlines, EV vs actual results, and whether casino runs are worth the drive.",
    metaTitle:
      "Casino Kiosk +EV Betting Experiment | SharpMoney Kiosk Guide (2026)",
    metaDescription:
      "Can you profit betting through casino sportsbook kiosks? Full recap: $3,425 down, 8–20 record, +EV math vs results, kiosk limits, and lessons on variance and trip economics.",
    keywords: [
      "casino sportsbook kiosk betting",
      "kiosk plus ev betting",
      "betrivers kiosk",
      "sharpmoney plus ev app",
      "advantage betting kiosk",
      "limited sportsbook bettor",
      "sports betting kiosk limits",
      "plus ev casino experiment",
      "massachusetts sports betting kiosk",
    ],
    publishedAt: "2026-05-19",
    updatedAt: "2026-05-19",
    readTime: "12 min read",
    category: "strategy",
    categoryLabel: "Field Report",
    relatedTools: [
      { name: "EV Calculator", slug: "ev-calculator" },
      { name: "Kelly Calculator", slug: "kelly-calculator" },
      { name: "Bankroll Simulator", slug: "bankroll-simulator" },
    ],
    content: `
<p>If you are limited online but still have access to a retail kiosk (or a book without a strong online presence in your state), this experiment is for you. Using the <strong>SharpMoney Plus EV</strong> app, we placed bets through a <strong>casino sportsbook kiosk</strong> to see how much action you can get down, what the limits look like, and whether the trip is worth it when you track <strong>expected value (EV)</strong> against <strong>actual results</strong>.</p>

<h2>Watch the Full Video</h2>

<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;margin-bottom:1rem;">
<iframe style="position:absolute;top:0;left:0;width:100%;height:100%;" src="https://www.youtube.com/embed/n6R3I6TC3GQ" title="Casino Kiosk +EV Betting Experiment — SharpMoney" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

<p><a href="https://www.youtube.com/watch?v=n6R3I6TC3GQ" target="_blank" rel="noopener noreferrer">Open on YouTube &rarr;</a> &middot; Links in the description for <a href="/#pricing">SharpMoney plans</a> and community.</p>

<h2>Why Kiosk Betting Comes Up for +EV Bettors</h2>

<p>Many sharp bettors eventually get <strong>limited or restricted</strong> on major apps. A physical kiosk can feel like a fresh outlet: cash tickets, different limits, and sometimes a retail book you do not use online. The open question is whether the <strong>time, drive, and friction</strong> beat staying home and firing phone apps.</p>

<p>In this run, the kiosk was a <strong>BetRivers</strong> terminal at a small casino in <strong>Plainville, Massachusetts</strong>. Massachusetts has plenty of online books, but this property did not offer the same retail brand online locally &mdash; so the kiosk became an extra &quot;out&quot; on Kambi-style lines while still using DraftKings, FanDuel, Novig, ProphetX, and others on the phone.</p>

<h2>The Experiment Setup</h2>

<ul>
<li><strong>Bankroll on hand:</strong> roughly <strong>$3,200+</strong> in cash plus old tickets to cash in (ATM capped withdrawals at about <strong>$1,000</strong>, which was tighter than planned).</li>
<li><strong>Tooling:</strong> SharpMoney Plus EV on mobile, with a <strong>custom devig</strong> using <strong>FanDuel + Pinnacle</strong> as references for WNBA and other props.</li>
<li><strong>Scope:</strong> track <strong>all</strong> bets that day &mdash; kiosk slips plus retail plays and a small PrizePicks slip &mdash; not only kiosk action.</li>
<li><strong>Time on site:</strong> about <strong>3&ndash;4 hours</strong> of betting window (first hour was very slow until Pinnacle dropped more player props).</li>
</ul>

<h2>What It Was Like at the Kiosk</h2>

<h3>Getting money down</h3>

<p>Overall, limits were <strong>better than expected</strong> for a short session:</p>
<ul>
<li><strong>MLB spreads and totals:</strong> could push <strong>a few hundred dollars</strong> per play without much pushback.</li>
<li><strong>WNBA player props:</strong> roughly <strong>$100&ndash;$125</strong> max on many lines.</li>
<li><strong>MLB hitter props:</strong> often capped around <strong>$50</strong>.</li>
<li><strong>Some tennis and pitching props</strong> mixed in.</li>
</ul>

<p>By the end of the session, about <strong>$3,425.50</strong> was on kiosk tickets (28 graded plays in the recap).</p>

<h3>Overs vs unders at the machine</h3>

<p>One pattern stood out: the kiosk often allowed <strong>more on overs than unders</strong> on pitching props (e.g. ~<strong>$200</strong> on an over vs ~<strong>$125</strong> on the under). That is classic retail behavior &mdash; recreational money leans over, and books are comfortable taking more on that side. For +EV bettors, <strong>finding edges on overs</strong> can mean more volume when the price is right.</p>

<h3>Operational tips from the trip</h3>

<ul>
<li><strong>Do not cash everything at once</strong> &mdash; scan and add to tickets strategically so you are not walking up with thousands in cashed tickets at once.</li>
<li><strong>First hour can be dead</strong> until sharp books release props; Pinnacle dropping lines created the best openers and early moves.</li>
<li><strong>Stay off -EV casino games</strong> if the point is profit &mdash; a small craps side bet doubled once, then gave it back; that is variance, not edge.</li>
</ul>

<h2>Phone Books vs Kiosk: Same Day, Different Board</h2>

<p>After exhausting a lot of BetRivers kiosk value, the board on other retail apps was <strong>dry</strong>. Without the kiosk outlet, there would have been far less total handle. Still, only <strong>seven</strong> additional plays hit other retail accounts that day, plus a <strong>PrizePicks</strong> slip that went <strong>3&ndash;4</strong> for about <strong>+$155</strong>.</p>

<p>Lesson: kiosk runs are often <strong>book-specific</strong>. Your edge map in SharpMoney might look great on one retail feed and empty everywhere else.</p>

<h2>Results: EV vs Reality</h2>

<p>This is where +EV education matters. The plays were chosen with positive expected value in the app, but <strong>short samples punish you</strong>.</p>

<table style="width:100%;border-collapse:collapse;margin:1rem 0 1.5rem;font-size:0.9rem;">
<thead>
<tr style="border-bottom:1px solid rgba(255,255,255,0.15);">
<th style="text-align:left;padding:0.5rem 0.75rem;color:#fff;">Metric</th>
<th style="text-align:left;padding:0.5rem 0.75rem;color:#fff;">Kiosk session</th>
</tr>
</thead>
<tbody>
<tr style="border-bottom:1px solid rgba(255,255,255,0.08);">
<td style="padding:0.5rem 0.75rem;">Record</td>
<td style="padding:0.5rem 0.75rem;"><strong>8&ndash;20</strong></td>
</tr>
<tr style="border-bottom:1px solid rgba(255,255,255,0.08);">
<td style="padding:0.5rem 0.75rem;">Profit / loss (kiosk)</td>
<td style="padding:0.5rem 0.75rem;"><strong>&minus;$952.94</strong></td>
</tr>
<tr style="border-bottom:1px solid rgba(255,255,255,0.08);">
<td style="padding:0.5rem 0.75rem;">ROI (kiosk)</td>
<td style="padding:0.5rem 0.75rem;"><strong>&minus;23.4%</strong></td>
</tr>
<tr style="border-bottom:1px solid rgba(255,255,255,0.08);">
<td style="padding:0.5rem 0.75rem;">Estimated EV on handle</td>
<td style="padding:0.5rem 0.75rem;">~<strong>3%+</strong> historically &rarr; about <strong>$120</strong> expected on this bundle</td>
</tr>
<tr>
<td style="padding:0.5rem 0.75rem;">Actual vs expected gap</td>
<td style="padding:0.5rem 0.75rem;">Roughly <strong>$900</strong> below expectation on this day</td>
</tr>
</tbody>
</table>

<p><strong>All-in day</strong> (kiosk + other books + PrizePicks): about <strong>&minus;$796.96</strong>. Bankroll after the trip landed around <strong>$2,653</strong> from roughly <strong>$3,425</strong> starting (tickets still open aside from graded plays).</p>

<p>Notable streaks from the video:</p>
<ul>
<li>Early <strong>player props</strong> went cold (0&ndash;3, then slow climb).</li>
<li>Many <strong>game unders</strong> looked like strong +EV reads; games went over in a cluster &mdash; classic same-day correlation.</li>
<li><strong>$200 mainline</strong> tickets mostly lost; a few bigger wins (e.g. Dodgers run line) kept the damage from being worse.</li>
<li>One <strong>Casper Ruud</strong> tennis play the next morning cashed (+$131.79) after the main kiosk recap.</li>
</ul>

<h2>Is the Drive Worth It? Trip Economics</h2>

<p>Rough math from the video:</p>
<ul>
<li>About <strong>3% edge</strong> on <strong>$3,400</strong> is only ~<strong>$100</strong> expected value.</li>
<li>Add <strong>gas, time (~1 hr 15 min each way), lunch</strong>, and opportunity cost.</li>
<li>To justify recurring monthly trips, the speaker estimated you likely need on the order of <strong>~$10,000 handle</strong> per visit for roughly <strong>$300&ndash;$400 EV</strong> &mdash; or scale bankroll so you can max more lines.</li>
</ul>

<p>This was labeled an <strong>experiment</strong>, not proof that kiosks fail. With ~<strong>28&ndash;35</strong> plays, you are at the mercy of variance. Long-term trackers with <strong>tens of thousands of bets</strong> matter; a single casino afternoon does not.</p>

<h2>How SharpMoney Fit the Workflow</h2>

<ol>
<li><strong>Scan +EV</strong> on the feed before and during the session (phone).</li>
<li>Use <strong>custom devig</strong> (FanDuel + Pinnacle) to match how you think about WNBA and prop openers.</li>
<li>Hit the kiosk when the <strong>retail book and limits</strong> align; use apps for books you still have full access to.</li>
<li>Compare <strong>expected edge</strong> to <strong>graded results</strong> afterward &mdash; the gap on this day was huge, which is a lesson in sample size, not necessarily bad process.</li>
</ol>

<p>For filter and devig setup, see <a href="/guides/sharpmoney-filter-settings-guide">SharpMoney filter settings</a> and <a href="/guides/what-is-ev-betting">what is +EV betting</a>. For timing plays after openers, see <a href="/guides/sharpmoney-plus-ev-indicators-guide">Plus EV indicators</a> (Pro and Alpha).</p>

<h2>Key Takeaways</h2>

<ul>
<li><strong>Kiosks can take real volume</strong> on spreads, totals, and props &mdash; but limits vary by market and side (overs often higher than unders).</li>
<li><strong>One retail outlet</strong> may carry your whole day; do not assume other books will have the same board.</li>
<li><strong>+EV process can lose</strong> over 28 bets; track EV anyway and judge trips over larger samples.</li>
<li><strong>Trip economics</strong> need enough handle and edge to cover drive, time, and cash friction.</li>
<li><strong>SharpMoney</strong> is the research layer; the kiosk is just another execution channel.</li>
</ul>

<p><strong>Plans:</strong> <a href="/#pricing">SharpMoney pricing</a> &middot; <a href="https://whop.com/c/pro-7e/websitepro">Pro on Whop</a> &middot; <a href="https://whop.com/c/alpha-4e/websitealpha">Alpha on Whop</a>. Check the YouTube description for promo codes when offered. <strong>3-day free trial</strong> on Whop when available.</p>
`,
  },

  // =========================================================================
  // Tier ranking sports betting strategies — YouTube (2026)
  // =========================================================================
  {
    slug: "tier-ranking-sports-betting-strategies",
    title: "20 Sports Betting Strategies Ranked (S to F Tier)",
    headline:
      "Every Sports Betting Strategy Ranked by Profitability and Scalability",
    description:
      "SharpMoney tier list of 20 sports betting strategies — from +EV and promos (S tier) to narratives and TV picks (F tier). Written companion to our YouTube ranking video.",
    metaTitle:
      "Sports Betting Strategies Tier List | S to F Rankings (2026) | SharpMoney",
    metaDescription:
      "Which sports betting strategies actually scale? Full tier ranking: +EV, promos, steam chasing, arb, DFS, kiosk betting, parlays, narratives, and more — with profitability notes.",
    keywords: [
      "sports betting strategies tier list",
      "plus ev betting strategy",
      "steam chasing sports betting",
      "arbitrage sports betting",
      "profitable sports betting strategies",
      "sports betting parlays",
      "dfs pick em strategy",
      "kiosk sports betting",
      "promo boost betting",
      "live betting strategy",
    ],
    publishedAt: "2026-05-19",
    updatedAt: "2026-12-21",
    readTime: "14 min read",
    category: "strategy",
    categoryLabel: "Strategy",
    relatedTools: [
      { name: "EV Calculator", slug: "ev-calculator" },
      { name: "Parlay Calculator", slug: "parlay-calculator" },
      { name: "Odds Converter", slug: "odds-converter" },
    ],
    content: `
<p>Not every way to bet is worth your time. In this tier list we rank <strong>20 sports betting strategies</strong> by two things: <strong>profitability</strong> and <strong>ability to scale</strong> without hitting a ceiling immediately. Tiers are subjective &mdash; disagree in the YouTube comments &mdash; but the framework is consistent: edge first, then how long you can keep betting it.</p>

<h2>Watch the Full Video</h2>

<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;margin-bottom:1rem;">
<iframe style="position:absolute;top:0;left:0;width:100%;height:100%;" src="https://www.youtube.com/embed/bt8fpnunNZY" title="Tier Ranking Sports Betting Strategies — SharpMoney" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>

<p><a href="https://www.youtube.com/watch?v=bt8fpnunNZY" target="_blank" rel="noopener noreferrer">Open on YouTube &rarr;</a> &middot; <a href="/#pricing">SharpMoney plans</a> &middot; <a href="https://www.youtube.com/@BetSharpMoneyYT" target="_blank" rel="noopener noreferrer">@BetSharpMoneyYT</a></p>

<h2>How to Read the Tiers</h2>

<ul>
<li><strong>S tier</strong> &mdash; Best long-term edge and/or scale if executed well.</li>
<li><strong>A tier</strong> &mdash; Strong fundamentals; underrated or high-upside process.</li>
<li><strong>B tier</strong> &mdash; Works, but limits, friction, or misreads cap upside.</li>
<li><strong>C tier</strong> &mdash; Situational or ethically gray; narrow window before limits.</li>
<li><strong>D tier</strong> &mdash; Mostly utility plays, not a primary profit engine.</li>
<li><strong>F tier</strong> &mdash; Avoid for real money; marketing bait or noise.</li>
</ul>

<h2>Full Tier List (All 20 Strategies)</h2>

<table style="width:100%;border-collapse:collapse;margin:1rem 0 1.5rem;font-size:0.88rem;">
<thead>
<tr style="border-bottom:1px solid rgba(255,255,255,0.15);">
<th style="text-align:left;padding:0.5rem 0.6rem;color:#fff;">Tier</th>
<th style="text-align:left;padding:0.5rem 0.6rem;color:#fff;">Strategy</th>
<th style="text-align:left;padding:0.5rem 0.6rem;color:#fff;">Why</th>
</tr>
</thead>
<tbody>
<tr style="border-bottom:1px solid rgba(255,255,255,0.08);"><td style="padding:0.5rem 0.6rem;color:#4ade80;"><strong>S</strong></td><td style="padding:0.5rem 0.6rem;"><strong>Generating your own numbers</strong></td><td style="padding:0.5rem 0.6rem;">Build a model, set fair value, hunt misprices only you see. Hard to learn; massive edge if you nail it.</td></tr>
<tr style="border-bottom:1px solid rgba(255,255,255,0.08);"><td style="padding:0.5rem 0.6rem;color:#4ade80;"><strong>S</strong></td><td style="padding:0.5rem 0.6rem;"><strong>Plus EV betting</strong></td><td style="padding:0.5rem 0.6rem;">Any bet with true positive expected value &mdash; including top-down origination. The core long-term framework. See <a href="/guides/what-is-ev-betting">+EV guide</a>.</td></tr>
<tr style="border-bottom:1px solid rgba(255,255,255,0.08);"><td style="padding:0.5rem 0.6rem;color:#4ade80;"><strong>S</strong></td><td style="padding:0.5rem 0.6rem;"><strong>Promos &amp; profit boosts</strong></td><td style="padding:0.5rem 0.6rem;">Deposit matches, boosts, and promos are often +EV. Check the price and the terms. See our <a href="/guides/sharpmoney-promo-optimizer">Promo Optimizer guide</a> and <a href="/promotions">promotions page</a>.</td></tr>
<tr style="border-bottom:1px solid rgba(255,255,255,0.08);"><td style="padding:0.5rem 0.6rem;color:#4ade80;"><strong>S</strong></td><td style="padding:0.5rem 0.6rem;"><strong>Market making &amp; RFQs</strong></td><td style="padding:0.5rem 0.6rem;">Automate profitable posting on exchanges and prediction markets. Lowest effort per dollar if you can execute.</td></tr>
<tr style="border-bottom:1px solid rgba(255,255,255,0.08);"><td style="padding:0.5rem 0.6rem;color:#00e5ff;"><strong>A</strong></td><td style="padding:0.5rem 0.6rem;"><strong>Straight bets</strong></td><td style="padding:0.5rem 0.6rem;">Underrated. ~99% of sharp volume is singles &mdash; lower variance than parlays when you have edge.</td></tr>
<tr style="border-bottom:1px solid rgba(255,255,255,0.08);"><td style="padding:0.5rem 0.6rem;color:#00e5ff;"><strong>A</strong></td><td style="padding:0.5rem 0.6rem;"><strong>Live betting</strong></td><td style="padding:0.5rem 0.6rem;">Big edges possible, but prices move in seconds. Good profitability and scale.</td></tr>
<tr style="border-bottom:1px solid rgba(255,255,255,0.08);"><td style="padding:0.5rem 0.6rem;color:#fbbf24;"><strong>B</strong></td><td style="padding:0.5rem 0.6rem;"><strong>Steam chasing</strong></td><td style="padding:0.5rem 0.6rem;">Follow sharp line moves (injury news, limits up, etc.). Good value; learn charts in our <a href="/guides/line-movement-charts-ev-betting-strategy">line movement guide</a>.</td></tr>
<tr style="border-bottom:1px solid rgba(255,255,255,0.08);"><td style="padding:0.5rem 0.6rem;color:#fbbf24;"><strong>B</strong></td><td style="padding:0.5rem 0.6rem;"><strong>Arbitrage betting</strong></td><td style="padding:0.5rem 0.6rem;">Bet both sides at prices that should leave a small gain. Prices can move and bets can be voided; limits hit fast.</td></tr>
<tr style="border-bottom:1px solid rgba(255,255,255,0.08);"><td style="padding:0.5rem 0.6rem;color:#fbbf24;"><strong>B</strong></td><td style="padding:0.5rem 0.6rem;"><strong>Tailing whale bets</strong></td><td style="padding:0.5rem 0.6rem;">Props can be strong; main lines often arb or hedge &mdash; not always what it looks like on the order book.</td></tr>
<tr style="border-bottom:1px solid rgba(255,255,255,0.08);"><td style="padding:0.5rem 0.6rem;color:#a78bfa;"><strong>C</strong></td><td style="padding:0.5rem 0.6rem;"><strong>Penny jumping</strong> (exchanges)</td><td style="padding:0.5rem 0.6rem;">Post 1&cent; better on Novig/ProphetX etc. Can work on props; frowned on by market makers.</td></tr>
<tr style="border-bottom:1px solid rgba(255,255,255,0.08);"><td style="padding:0.5rem 0.6rem;color:#a78bfa;"><strong>C</strong></td><td style="padding:0.5rem 0.6rem;"><strong>FanDuel sharp for props</strong></td><td style="padding:0.5rem 0.6rem;">FD moves fast on props vs soft books (MGM, Caesars). Works short term; not a forever scale play.</td></tr>
<tr style="border-bottom:1px solid rgba(255,255,255,0.08);"><td style="padding:0.5rem 0.6rem;color:#a78bfa;"><strong>C</strong></td><td style="padding:0.5rem 0.6rem;"><strong>Kiosk betting</strong></td><td style="padding:0.5rem 0.6rem;">Another legal place to compare prices in person. Takes travel, cash and time. See our <a href="/guides/casino-kiosk-plus-ev-betting-experiment">kiosk field report</a>.</td></tr>
<tr style="border-bottom:1px solid rgba(255,255,255,0.08);"><td style="padding:0.5rem 0.6rem;color:#a78bfa;"><strong>C</strong></td><td style="padding:0.5rem 0.6rem;"><strong>DFS pick &rsquo;em</strong> (PrizePicks, Underdog)</td><td style="padding:0.5rem 0.6rem;">Real edges; limits crush fast. See <a href="/guides/dfs-prize-picks-underdog-payout-strategy">DFS payout guide</a>.</td></tr>
<tr style="border-bottom:1px solid rgba(255,255,255,0.08);"><td style="padding:0.5rem 0.6rem;color:#888;"><strong>D</strong></td><td style="padding:0.5rem 0.6rem;"><strong>Fading the public</strong></td><td style="padding:0.5rem 0.6rem;">Public splits alone are not edge. Better than random, not a strategy.</td></tr>
<tr style="border-bottom:1px solid rgba(255,255,255,0.08);"><td style="padding:0.5rem 0.6rem;color:#888;"><strong>D</strong></td><td style="padding:0.5rem 0.6rem;"><strong>Low-hold betting</strong></td><td style="padding:0.5rem 0.6rem;">Move money between books for rewards; not profit. Sometimes you pay to unlock promos.</td></tr>
<tr style="border-bottom:1px solid rgba(255,255,255,0.08);"><td style="padding:0.5rem 0.6rem;color:#888;"><strong>D</strong></td><td style="padding:0.5rem 0.6rem;"><strong>Parlays</strong> (default)</td><td style="padding:0.5rem 0.6rem;">+EV legs or boosts can work; for most people parlays are volatile -EV entertainment.</td></tr>
<tr style="border-bottom:1px solid rgba(255,255,255,0.08);"><td style="padding:0.5rem 0.6rem;color:#f87171;"><strong>F</strong></td><td style="padding:0.5rem 0.6rem;"><strong>Following narratives</strong></td><td style="padding:0.5rem 0.6rem;">Back-to-back fatigue, &quot;SNF curse&quot; stories, etc. &mdash; rarely priced wrong for long.</td></tr>
<tr style="border-bottom:1px solid rgba(255,255,255,0.08);"><td style="padding:0.5rem 0.6rem;color:#f87171;"><strong>F</strong></td><td style="padding:0.5rem 0.6rem;"><strong>Trend betting</strong></td><td style="padding:0.5rem 0.6rem;">Cherry-picked records (e.g. 2&ndash;15 in cold weather). Odds and movement matter more.</td></tr>
<tr style="border-bottom:1px solid rgba(255,255,255,0.08);"><td style="padding:0.5rem 0.6rem;color:#f87171;"><strong>F</strong></td><td style="padding:0.5rem 0.6rem;"><strong>Tailing pre-made influencer parlays</strong></td><td style="padding:0.5rem 0.6rem;">DraftKings/FanDuel celebrity slips are book marketing, not curation.</td></tr>
<tr><td style="padding:0.5rem 0.6rem;color:#f87171;"><strong>F</strong></td><td style="padding:0.5rem 0.6rem;"><strong>Tailing TV analysis</strong></td><td style="padding:0.5rem 0.6rem;">Pregame picks sell entertainment; breakdown skill &ne; +EV pricing.</td></tr>
</tbody>
</table>

<h2>S Tier — Build Around These</h2>

<h3>Generating your own numbers</h3>
<p>The gold standard: model the sport, output fair lines, bet when retail is wrong. You will lose money learning; long term it is one of the highest-ceiling paths.</p>

<h3>Plus EV betting</h3>
<p>Everything with a real edge rolls up here &mdash; whether you originate numbers or use sharp books + tools. That is the SharpMoney stack: find mispriced lines before they move. Start with <a href="/guides/beginners-guide-to-sharpmoney">Beginner&apos;s Guide to SharpMoney</a> and <a href="/guides/sharpmoney-plus-ev-indicators-guide">Plus EV indicators</a> (Pro/Alpha).</p>

<h3>Promos &amp; boosts</h3>
<p>Books push daily offers. A 50% profit boost or deposit match is often +EV if the price is right. Read the terms before you use one.</p>

<h3>Market making &amp; RFQs</h3>
<p>On exchanges and prediction markets, automated quoting and RFQ workflows can scale with less manual grind &mdash; if your models and risk controls are solid.</p>

<h2>A Tier — Process Wins</h2>

<p><strong>Straight bets:</strong> Stop defaulting to parlays. Singles with edge beat correlated multi-leg variance for most bettors.</p>

<p><strong>Live betting:</strong> In-play misprices can be large, but they close fast. You need to act quickly and skip the bet when the price is gone.</p>

<h2>B Tier — Good, With Caveats</h2>

<p><strong>Steam chasing</strong> rewards reading <a href="/guides/line-movement-charts-ev-betting-strategy">Pinnacle limits and line history</a>, not blindly tailing every tick.</p>

<p><strong>Arbitrage</strong> is excellent training wheels; account longevity is the bottleneck.</p>

<p><strong>Whale tailing</strong> on props can surface liquidity; on main lines the big print may be hedging or arb elsewhere.</p>

<h2>C Tier — Niche or High Friction</h2>

<p><strong>Penny jumping</strong>, <strong>FanDuel-as-sharp for props</strong>, <strong>kiosk runs</strong>, and <strong>DFS</strong> all have real edge moments but limits, ethics, or travel cap how far you can push them.</p>

<h2>D &amp; F Tier — Skip or Use as a Tool Only</h2>

<p><strong>D tier</strong> strategies (public fading, low hold, default parlays) are either utility moves or traps for recreational bettors.</p>

<p><strong>F tier</strong> is narratives, trends, influencer parlays, and TV picks &mdash; content and marketing, not a bankroll plan.</p>

<h2>Where SharpMoney Fits</h2>

<ul>
<li><strong>+EV feed &amp; indicators</strong> for finding and timing edge (Pro/Alpha).</li>
<li><strong>Line movement charts</strong> for steam and limit reads.</li>
<li><strong>Promo Optimizer</strong> for S-tier boost math.</li>
<li><strong>DFS tool</strong> for C-tier pick &rsquo;em structure when you still have limits.</li>
</ul>

<h2>Key Takeaways</h2>

<ul>
<li>Rank by <strong>edge + scale</strong>, not hype.</li>
<li><strong>S tier:</strong> own numbers, +EV, promos, automated markets.</li>
<li><strong>A tier:</strong> straight bets, live betting.</li>
<li><strong>F tier:</strong> narratives, trends, influencer parlays, TV analysis.</li>
<li>Disagree with a rank? Watch the video and comment &mdash; tiers are meant to spark debate.</li>
</ul>

<p><strong>Plans:</strong> <a href="/#pricing">SharpMoney pricing</a>. YouTube description may include <strong>YouTube10</strong> for <strong>10% off</strong> your first month where applicable. <strong>3-day free trial</strong> on Whop when offered.</p>
`,
  },

  // =========================================================================
  // How to Find +EV Bets for Free
  // =========================================================================
  {
    slug: "find-positive-ev-bets-for-free",
    title: "How to Find +EV Bets for Free",
    headline:
      "How to Find +EV Bets for Free, Step by Step",
    description:
      "A five-step way to find +EV bets by hand, with a worked example, the free tools that help, and what to do when the price is gone.",
    metaTitle:
      "How to Find +EV Bets for Free (Step by Step)",
    metaDescription:
      "Find +EV bets for free in five steps: pick a market, remove the book's cut, compare sportsbooks and log the bet. Includes a worked example.",
    keywords: [
      "how to find positive ev bets for free",
      "how to find ev bets",
      "how to find +ev bets",
      "free ev betting",
      "positive ev betting for beginners",
    ],
    publishedAt: "2026-12-22",
    updatedAt: "2026-12-22",
    readTime: "4 min read",
    category: "beginner",
    categoryLabel: "Beginner Guide",
    relatedTools: [
      { name: "No-Vig Calculator", slug: "no-vig-calculator" },
      { name: "EV Calculator", slug: "ev-calculator" },
      { name: "Odds Converter", slug: "odds-converter" },
    ],
    content: `
<p><strong>You can find +EV bets for free.</strong> Pick one market, work out a fair price, compare the sportsbooks you can legally use, and bet only when one pays more than fair. It is slow by hand, and prices can move before you bet. But it costs nothing, and it teaches you how the whole thing works.</p>

<p>As we say in our videos: "You don't need to pay for picks. You don't need to spend money on a course."</p>

<h2>What makes a bet +EV?</h2>

<p>A bet is +EV when the price pays you more than the true chance says it should. EV means expected value, the average result if you could make the same bet many times. New to this? Read <a href="/guides/what-is-ev-betting">what +EV betting is</a> first.</p>

<p>You are not guessing who wins. You are shopping for a price that is too good.</p>

<h2>How do you find +EV bets by hand?</h2>

<ol>
<li><strong>Pick one market.</strong> Start with a full-game moneyline, spread or total in a big league. Many books post these, so there are more prices to compare.</li>
<li><strong>Find both sides at a strong book.</strong> You need the price on each team, not just the one you like. Use a book known for accurate prices, or the average of several books.</li>
<li><strong>Remove the book's cut.</strong> Put both prices in our free <a href="/tools/no-vig-calculator">no-vig calculator</a>. It gives you an estimate of the fair price.</li>
<li><strong>Compare your sportsbooks.</strong> Look for one that pays more than the fair price on the same bet.</li>
<li><strong>Check the edge, then log the bet.</strong> Our free <a href="/tools/ev-calculator">EV calculator</a> shows the edge as a percent. Write down the date, the book, the price and your stake.</li>
</ol>

<h2>What does a real example look like?</h2>

<p>These prices are made up to show the steps. A strong book lists a game like this:</p>

<ul>
<li>Favorite: <strong>-120</strong></li>
<li>Underdog: <strong>+100</strong></li>
</ul>

<p>Remove the book's cut, and the underdog's fair chance is about <strong>47.8%</strong>. That makes the fair price about <strong>+109</strong>. Now check the underdog at your books:</p>

<table>
<thead>
<tr><th>Underdog price</th><th>Your edge</th><th>What to do</th></tr>
</thead>
<tbody>
<tr><td>+105</td><td>-2.0%</td><td>Pass</td></tr>
<tr><td>+110</td><td>+0.4%</td><td>Pass. The edge is too thin to trust.</td></tr>
<tr><td>+115</td><td>+2.8%</td><td>Worth a look. Check that the price is still there.</td></tr>
</tbody>
</table>

<p>Same team, same game, three different answers. The price is the whole decision.</p>

<h2>What if the price is gone when you get there?</h2>

<p>Skip it. A bet that was good at +115 can be bad at +105. This happens a lot. In one research test on soccer, about <strong>30% of the odds had already changed</strong> by the time the team checked them (<a href="https://www.technologyreview.com/2017/10/19/67760/the-secret-betting-strategy-that-beats-online-bookmakers/" target="_blank" rel="noopener noreferrer">MIT Technology Review</a>). They threw those bets out. You should too.</p>

<h2>Why is a huge edge often a mistake?</h2>

<p>If you see a 15% edge on a big game, slow down. It is usually one of these:</p>

<ul>
<li>One price is old and has not updated yet.</li>
<li>The two books are not offering the same bet. Check the number, the period and the rules.</li>
<li>News broke, like an injury, and only one book has moved.</li>
</ul>

<p>Small, boring edges on busy markets are easier to trust.</p>

<h2>Which free tools help?</h2>

<ul>
<li><strong>Our calculators.</strong> The <a href="/tools/no-vig-calculator">no-vig calculator</a>, <a href="/tools/ev-calculator">EV calculator</a> and <a href="/tools/odds-converter">odds converter</a> are free with no account.</li>
<li><strong>SharpMoney Core.</strong> This is our own free plan. It has a +EV tool for the main markets and an odds screen that compares prices across sportsbooks. You join with your email and no credit card. <a href="/guides/how-to-find-ev-player-props">Player props</a>, line movement and Pinnacle limits are in our paid plans.</li>
<li><strong>A simple spreadsheet.</strong> It is all you need to track your bets at the start.</li>
</ul>

<h2>How should a beginner start?</h2>

<ol>
<li>Have accounts at more than one legal sportsbook, so you can compare prices.</li>
<li>Do the five steps by hand for a week, even if you place no bets.</li>
<li>Keep every bet small. Our <a href="/tools/unit-size-calculator">unit size calculator</a> can help you pick an amount.</li>
<li>Track everything. As we say in our video, if you are going to take this seriously, "you need to be tracking your profit and loss."</li>
</ol>

<h2>Is it free money?</h2>

<p>No. A +EV bet can lose, and so can a hundred of them. The edge only shows up over a lot of bets, and only if your fair price was right. Bet money you can afford to lose.</p>

<p><strong>Want the slow part done for you?</strong> <a href="/#join">Join SharpMoney Core free</a> with just your email.</p>
`,
  },
  // =========================================================================
  // Why Sportsbooks Limit Winners
  // =========================================================================
  {
    slug: "why-sportsbooks-limit-winners",
    title: "Why Sportsbooks Limit Winners",
    headline:
      "Why Sportsbooks Limit Winners: What the Real Numbers Show",
    description:
      "How many bettors get limited, how hard the cuts are, what the sportsbooks say, and what you can do about it.",
    metaTitle:
      "Why Sportsbooks Limit Winners: The Real Numbers",
    metaDescription:
      "Why sportsbooks limit winning bettors, with real Massachusetts data on how many accounts are limited, how hard, and what your legal options are.",
    keywords: [
      "why do sportsbooks limit winners",
      "why do sportsbooks limit you",
      "does draftkings limit winners",
      "does fanduel limit winners",
      "sportsbook limits",
    ],
    publishedAt: "2026-12-22",
    updatedAt: "2026-12-22",
    readTime: "4 min read",
    category: "strategy",
    categoryLabel: "Strategy Guide",
    relatedTools: [
      { name: "EV Calculator", slug: "ev-calculator" },
      { name: "No-Vig Calculator", slug: "no-vig-calculator" },
      { name: "Unit Size Calculator", slug: "unit-size-calculator" },
    ],
    content: `
<p><strong>Sportsbooks limit accounts they expect to cost them money.</strong> That often means beating the closing line, hitting slow prices or living on promos. It is rare overall. But Massachusetts found that players who keep beating the closing line are more likely to be limited than players who do not.</p>

<p>Getting limited means the book cuts how much you can bet. You can still log in, but a $100 bet may become a $5 bet.</p>

<h2>How many bettors get limited?</h2>

<p>Massachusetts asked its sportsbooks for real numbers. As of December 10, 2024, <strong>0.64% of accounts</strong> in the state were limited. That is about 6 in every 1,000. Here is how hard those accounts were cut (<a href="https://www.sportsbettingdime.com/news/industry/analysis-massachusetts-sports-betting-player-limitation-numbers-are-low-but-consistent-winners-more-likely-to-be-limited/" target="_blank" rel="noopener noreferrer">SportsBettingDime</a>):</p>

<table>
<thead>
<tr><th>What they could still bet, compared with a normal account</th><th>Share of limited accounts</th></tr>
</thead>
<tbody>
<tr><td>Less than 1%</td><td>12.7%</td></tr>
<tr><td>1% to 24%</td><td>57.6%</td></tr>
<tr><td>25% to 49%</td><td>11.9%</td></tr>
<tr><td>50% to 74%</td><td>14.3%</td></tr>
<tr><td>75% to 99%</td><td>3.4%</td></tr>
</tbody>
</table>

<p>So it is rare, but it is usually a big cut. About 7 in 10 limited accounts could bet less than a quarter of the normal amount. This is one state at one point in time, so other states may look different.</p>

<p>That number also counts every account, and most belong to casual bettors. If you keep beating the closing line, your odds of being limited are higher.</p>

<h2>Why would a sportsbook limit you?</h2>

<p>A sportsbook is a business. As we put it in one of our videos: "Losers are great customers. The industry filters out the winners." These habits tend to get noticed:</p>

<ul>
<li><strong>Beating the closing line.</strong> You keep getting a better price than the last one before the game.</li>
<li><strong>Hitting slow prices.</strong> You bet right after other books move, before this one does.</li>
<li><strong>Only using promos.</strong> You bet the boosts and bonus bets and little else.</li>
<li><strong>Betting small markets.</strong> Player props and small leagues have lower limits to begin with.</li>
</ul>

<h2>What do the sportsbooks say?</h2>

<p>They tell it differently. DraftKings told CBS News it limits <strong>less than 0.15% of accounts</strong>. It said this is usually about bets that target errors or gaps in the odds, and that it applies "irrespective of whether a customer is winning or losing" (<a href="https://www.cbsnews.com/news/online-betting-apps-losers-perks-limiting-winners/" target="_blank" rel="noopener noreferrer">CBS News, October 2026</a>).</p>

<p>The same CBS story says Massachusetts found a different pattern: limits went down for winning bettors and up for losing ones. The habits books watch for are often the same ones that help people win.</p>

<h2>Am I limited, or is it something else?</h2>

<table>
<thead>
<tr><th>What you see</th><th>What it may be</th></tr>
</thead>
<tbody>
<tr><td>The max bet is low on one small market only</td><td>The normal maximum for that market</td></tr>
<tr><td>The max bet is tiny on big games too</td><td>Your account is probably limited</td></tr>
<tr><td>You can't place any bet</td><td>A location, ID or payment check</td></tr>
<tr><td>You can bet, but promos are gone</td><td>You may be cut off from promos only</td></tr>
<tr><td>You can't log in</td><td>The account may be locked or closed. Contact support.</td></tr>
</tbody>
</table>

<h2>Does the book have to tell you?</h2>

<p>In most places, we know of no rule that makes them. Massachusetts is the exception. Since <strong>June 1, 2026</strong>, sportsbooks there must tell you within 48 hours when they limit you, and give you a specific reason (<a href="https://www.sportsbettingdime.com/news/betting/starting-today-massachusetts-sports-betting-operators-must-send-out-limitation-notices-to-users/" target="_blank" rel="noopener noreferrer">SportsBettingDime</a>).</p>

<p>Anywhere else, you can still ask support for a reason. You may not get one.</p>

<h2>Does getting limited mean you're good?</h2>

<p>Not always. A person who only bets boosts can get limited without being a strong bettor. The better test is your own record. Track your bets, and check whether your prices keep beating <a href="/guides/closing-line-value">the closing line</a>.</p>

<h2>What can you do about it?</h2>

<ul>
<li><strong>Use other legal sportsbooks.</strong> Each book sets its own limits, and shopping for the best price helps you anyway.</li>
<li><strong>Look at betting exchanges, where they are legal.</strong> On an exchange you bet against another person, not the house. Someone still has to take your bet, so you may not get the full amount you want. As we say in our video, beating other bettors "is not that easy."</li>
<li><strong>Keep your stakes sensible.</strong> A good price on a small bet is still a good price.</li>
</ul>

<p><strong>Don't use someone else's account or make a second one.</strong> It breaks the sportsbook's rules, and you could lose the money in it.</p>

<h2>The short version</h2>

<p>Limits are rare across all accounts, more likely if you win, and often steep when they happen. Plan for them. Keep good records, compare prices at several legal books, and don't build a budget around one account staying open.</p>
`,
  },
  // =========================================================================
  // Is +EV Betting Worth It?
  // =========================================================================
  {
    slug: "is-ev-betting-worth-it",
    title: "Is +EV Betting Worth It?",
    headline:
      "Is +EV Betting Worth It? The Honest Math on Money, Time and Losing Streaks",
    description:
      "Who +EV betting suits, who should skip it, and the real chance of still losing after 100, 1,000 or 5,000 good bets.",
    metaTitle:
      "Is +EV Betting Worth It? The Honest Math",
    metaDescription:
      "Is +EV betting worth it? See the chance of still losing after 1,000 good bets, what tools really cost, and who should skip it.",
    keywords: [
      "is ev betting worth it",
      "is ev betting profitable",
      "does positive ev betting work",
      "is ev betting legal",
      "ev betting losing streak",
    ],
    publishedAt: "2026-12-22",
    updatedAt: "2026-12-22",
    readTime: "4 min read",
    category: "beginner",
    categoryLabel: "Beginner Guide",
    relatedTools: [
      { name: "Bankroll Simulator", slug: "bankroll-simulator" },
      { name: "EV Calculator", slug: "ev-calculator" },
      { name: "Unit Size Calculator", slug: "unit-size-calculator" },
    ],
    content: `
<p><strong>It can be, for patient people</strong> who have money they can afford to lose, several legal sportsbooks and some time each week. It is not worth it if you need steady income. Even with a real edge, you can lose for months.</p>

<p>We make +EV betting tools, so we have a reason to say yes. Here is the honest math instead.</p>

<h2>Can you lose money with +EV bets?</h2>

<p>Yes. This table shows the chance you are <strong>still behind</strong> after a number of bets, even though your edge is real. It is our own math, for same-size bets at -110 that don't affect each other.</p>

<table>
<thead>
<tr><th>Your true edge</th><th>After 100 bets</th><th>After 1,000 bets</th><th>After 5,000 bets</th></tr>
</thead>
<tbody>
<tr><td>1%</td><td>47%</td><td>36%</td><td>23%</td></tr>
<tr><td>2%</td><td>43%</td><td>25%</td><td>7%</td></tr>
<tr><td>3%</td><td>38%</td><td>15%</td><td>1%</td></tr>
<tr><td>5%</td><td>31%</td><td>5%</td><td>Under 1%</td></tr>
</tbody>
</table>

<p>Look at the 2% row. After 1,000 good bets, one person in four is still losing. Longer odds swing even more. You can try your own numbers in our free <a href="/tools/bankroll-simulator">bankroll simulator</a>.</p>

<h2>What does a losing streak feel like?</h2>

<p>Worse than the table looks. From our video on this topic: "I've lost 14 days straight before. I've lost back-to-back months." And: "it can drive you crazy when you're waking up, you know, two hours early every morning to place bets and you are just losing money."</p>

<p>That is the real test. The same video says to give it at least six months, or you could lose money "and never know if your strategy worked or not."</p>

<h2>What does it cost?</h2>

<ul>
<li><strong>Money for tools.</strong> You can <a href="/guides/find-positive-ev-bets-for-free">start for free</a>. If you pay for a tool, your edge has to cover it. Our Pro plan is $79.99 a month. With a true 2% edge, you need about <strong>$4,000 in total bets a month</strong> just to pay for it.</li>
<li><strong>Time.</strong> Good prices don't wait. You need to check in often and place bets quickly.</li>
<li><strong>Taxes.</strong> In the US, gambling winnings are taxable. You can deduct losses only if you itemize and keep records (<a href="https://www.irs.gov/taxtopics/tc419" target="_blank" rel="noopener noreferrer">IRS</a>). Starting with 2026, you can deduct only <strong>90% of your losses</strong>, and never more than you won (<a href="https://www.irs.gov/irb/2026-19_IRB" target="_blank" rel="noopener noreferrer">IRS bulletin</a>). So you could owe tax even in a year you break even. Ask a tax professional how this works for you.</li>
<li><strong>Limits.</strong> Sportsbooks can cut how much you are allowed to bet. See <a href="/guides/why-sportsbooks-limit-winners">why sportsbooks limit winners</a>.</li>
</ul>

<h2>Is the edge you see the edge you get?</h2>

<p>Often it is smaller. Three things shrink it:</p>

<ul>
<li>The price moved before you placed the bet.</li>
<li>The fair price was a little wrong.</li>
<li>You skipped some good bets and added a few bad ones.</li>
</ul>

<p>That last one hurts more than people think. Say you make 50 bets of $10 with a 2% edge. You expect to gain about $10. One $10 long-shot parlay for fun can wipe that out.</p>

<h2>Is there any real evidence it works?</h2>

<p>Some. A research team bet real money on soccer for five months by comparing each price with the market average. They made <strong>$957.50 on 265 bets of $50</strong>. Then bookmakers limited their accounts, and they had to stop (<a href="https://www.technologyreview.com/2017/10/19/67760/the-secret-betting-strategy-that-beats-online-bookmakers/" target="_blank" rel="noopener noreferrer">MIT Technology Review</a>).</p>

<p>Read that both ways. The idea worked, and it did not last. It was also a small test on one sport, years ago.</p>

<h2>Who is it worth it for?</h2>

<table>
<thead>
<tr><th>It may suit you if</th><th>Skip it if</th></tr>
</thead>
<tbody>
<tr><td>You already bet and want better prices</td><td>You need the money for bills</td></tr>
<tr><td>You can follow a plan while losing</td><td>You chase losses</td></tr>
<tr><td>You can use several legal sportsbooks</td><td>You have one book and won't add another</td></tr>
<tr><td>You will track every bet</td><td>You want quick results</td></tr>
</tbody>
</table>

<h2>Common questions</h2>

<h3>Is +EV betting legal?</h3>
<p>Comparing prices is legal. You still have to follow your state's betting laws and use legal sportsbooks.</p>

<h3>Is +EV betting a scam?</h3>
<p>The math is real. Promises are the warning sign. Be careful with anyone who says you will win.</p>

<h3>Can you make a living from it?</h3>
<p>A few people do. Most should not plan on it. Limits, taxes and long losing stretches make it a poor way to pay rent.</p>

<h2>Our take</h2>

<p>If you enjoy the process and can handle the swings, try it for free before you pay for anything, including our tools. Track your bets for a few months, then decide.</p>

<p>If betting stops being fun, take a break. In the US, free help is available any time at <strong>1-800-GAMBLER</strong>.</p>
`,
  },
  // =========================================================================
  // What Is Closing Line Value (CLV)?
  // =========================================================================
  {
    slug: "closing-line-value",
    title: "What Is Closing Line Value (CLV)?",
    headline:
      "Closing Line Value Explained: What CLV Tells You and What It Doesn't",
    description:
      "What closing line value means, how to work it out with the book's cut removed, how much is enough, and when it can fool you.",
    metaTitle:
      "What Is Closing Line Value (CLV)? With Examples",
    metaDescription:
      "Closing line value explained with a worked example: how to calculate CLV, how much is enough, and why beating the close does not promise profit.",
    keywords: [
      "closing line value",
      "what is closing line value",
      "what is a good clv percentage",
      "clv betting",
      "how to calculate closing line value",
    ],
    publishedAt: "2026-12-22",
    updatedAt: "2026-12-22",
    readTime: "4 min read",
    category: "strategy",
    categoryLabel: "Strategy Guide",
    relatedTools: [
      { name: "No-Vig Calculator", slug: "no-vig-calculator" },
      { name: "EV Calculator", slug: "ev-calculator" },
      { name: "Odds Converter", slug: "odds-converter" },
    ],
    content: `
<p><strong>Closing line value, or CLV, compares the price you took with the last price before the game.</strong> For a fair test, compare it with the closing price after the book's cut is removed. Beating it often is a good sign. It is not a promise of profit.</p>

<h2>What is the closing line?</h2>

<p>It is the final price before a game starts. By then, most news is out and most big bets are in. That makes it the best guess the market has.</p>

<p>If you bet a team at +120 and it closes at +105, the market moved your way. You hold a better price than people who waited.</p>

<h2>How do you calculate closing line value?</h2>

<p>These prices are made up to show the steps. You bet an underdog at <strong>+120</strong>. The game closes at:</p>

<ul>
<li>Underdog: <strong>+105</strong></li>
<li>Favorite: <strong>-125</strong></li>
</ul>

<ol>
<li><strong>Turn both closing prices into chances.</strong> +105 is 48.8%. -125 is 55.6%. Together they make 104.3%. The extra 4.3% is the book's cut.</li>
<li><strong>Remove the cut.</strong> 48.8 divided by 104.3 is about 46.8%. That is the underdog's fair chance, or about <strong>+114</strong>. Our free <a href="/tools/no-vig-calculator">no-vig calculator</a> does this for you.</li>
<li><strong>Compare your price.</strong> You have +120 and fair is about +114. Your CLV is about <strong>+2.9%</strong>.</li>
</ol>

<h2>How much CLV is enough?</h2>

<p>This is where many guides stop too early. Beating the <em>posted</em> close is not the same as beating the <em>fair</em> close. Here is the same game with different prices:</p>

<table>
<thead>
<tr><th>Your price</th><th>Against the posted close (+105)</th><th>Against the fair close (about +114)</th></tr>
</thead>
<tbody>
<tr><td>+120</td><td>7.3% better</td><td><strong>+2.9%</strong></td></tr>
<tr><td>+115</td><td>4.9% better</td><td><strong>+0.5%</strong></td></tr>
<tr><td>+110</td><td>2.4% better</td><td><strong>-1.8%</strong></td></tr>
</tbody>
</table>

<p>At +110 you beat the posted close and still had a losing price. So the rule is simple: <strong>beat the close by more than the book's cut.</strong></p>

<h2>Does beating the closing line mean you will win?</h2>

<p>No. Economist Karl Whelan tested this on moneylines from <strong>3,670 NBA games</strong>, from the 2022/23 season to 2024/25. He sorted the prices into ten groups, from worst CLV to best. Five groups had positive CLV. <strong>Three of those five still did not make a profit</strong> (<a href="https://www.karlwhelan.com/?p=2595" target="_blank" rel="noopener noreferrer">Karl Whelan, 2026</a>).</p>

<ul>
<li>The best group beat the close by the most and returned 11.4% on average.</li>
<li>The second-best group had CLV of about 5% and made only 0.2%.</li>
</ul>

<p>His close was the middle price across several sportsbooks, not a price with the book's cut removed. That fits the table above. A small win over the posted close is often not enough.</p>

<h2>When can CLV fool you?</h2>

<ul>
<li><strong>Small markets.</strong> A player prop at one or two books may close at a poor price. Beating it says little.</li>
<li><strong>Grading a book against itself.</strong> If a slow book closes at a bad number, beating that number is easy. Use a strong book's close or an average of several.</li>
<li><strong>Different lines.</strong> Over 24.5 and over 25.5 are different bets. Compare the same number.</li>
<li><strong>Too few bets.</strong> Ten bets can't tell you much. Look at a hundred or more.</li>
</ul>

<h2>Why track it at all?</h2>

<p>Because profit is noisy. As we say in one of our videos, you might win 10 bets in a row "and you think that you figured everything out." You might also lose nine in a row with good prices. CLV gives you a calmer second opinion on whether your prices are any good.</p>

<h2>How do you track closing line value?</h2>

<p>A simple sheet works. Copy this row for each bet:</p>

<table>
<thead>
<tr><th>Date</th><th>Bet</th><th>Your price</th><th>Close, your side</th><th>Close, other side</th><th>Fair close</th><th>CLV</th></tr>
</thead>
<tbody>
<tr><td>Jan 5</td><td>Underdog moneyline</td><td>+120</td><td>+105</td><td>-125</td><td>+114</td><td>+2.9%</td></tr>
</tbody>
</table>

<p>Write down both sides of the close just before the game starts. Without the other side, you can't remove the book's cut.</p>

<h2>Common questions</h2>

<h3>What is a good CLV percentage?</h3>
<p>Against the fair close, anything above zero over a lot of bets is good. Against the posted close, you need to beat it by more than the book's cut.</p>

<h3>Can you have good CLV and still lose?</h3>
<p>Yes, for weeks or months. You can also have bad CLV and win for a while.</p>

<h3>Is CLV the same as EV?</h3>
<p>They are close. EV is your edge when you place the bet. CLV checks that edge later, using the final price.</p>

<p><strong>Next step:</strong> learn how the price gets there in our guide to <a href="/guides/line-movement-charts-ev-betting-strategy">reading line movement</a>.</p>
`,
  },
  // =========================================================================
  // How to Find +EV Player Props
  // =========================================================================
  {
    slug: "how-to-find-ev-player-props",
    title: "How to Find +EV Player Props",
    headline:
      "How to Find +EV Player Props: Match the Number, Then Shop the Price",
    description:
      "How to compare player props across sportsbooks, work out a fair price, and avoid the mistakes that make props expensive.",
    metaTitle:
      "How to Find +EV Player Props (Step by Step)",
    metaDescription:
      "How to find +EV player props: match the number, remove the book's cut, shop the price and check the news. Includes a worked example.",
    keywords: [
      "how to find ev player props",
      "how to find value in player props",
      "player prop betting strategy",
      "nba player prop strategy",
      "ev player props",
    ],
    publishedAt: "2026-12-22",
    updatedAt: "2026-12-22",
    readTime: "4 min read",
    category: "strategy",
    categoryLabel: "Strategy Guide",
    relatedTools: [
      { name: "No-Vig Calculator", slug: "no-vig-calculator" },
      { name: "EV Calculator", slug: "ev-calculator" },
      { name: "Unit Size Calculator", slug: "unit-size-calculator" },
    ],
    content: `
<p><strong>To find a +EV player prop, compare the same prop at several sportsbooks, work out the fair price, and bet only when one book pays more than fair.</strong> Props get less attention than big game lines, so price gaps can show up. But the book's cut is bigger too, so a random prop is a worse bet than a random spread. New to this? Start with <a href="/guides/find-positive-ev-bets-for-free">how to find +EV bets for free</a>.</p>

<h2>Are player props easier to beat?</h2>

<p>They can be, but you start further behind. "Hold" is the share a sportsbook expects to keep. One study of nine US sportsbooks, using games from October 25 to December 14, 2026, found a typical hold of <strong>4.5% on spreads</strong> and <strong>6.5% on player props</strong> (<a href="https://www.oddsshopper.com/research/sportsbook-hold" target="_blank" rel="noopener noreferrer">OddsShopper</a>).</p>

<p>Shopping around closes much of that gap. In the same study, taking the best price on each side cut the hold on NBA points props from 6.4% to 3.5%. So comparing prices matters even more with props.</p>

<h2>How do you find a +EV prop?</h2>

<ol>
<li><strong>Pick one type of prop.</strong> Start with a common one, like NBA points or NFL receiving yards. More books post them.</li>
<li><strong>Match the number.</strong> Over 24.5 points is not the same bet as over 25.5. Compare the same number at every book.</li>
<li><strong>Get both sides.</strong> You need the over and the under from a book you trust, or the average of several.</li>
<li><strong>Remove the book's cut.</strong> Our free <a href="/tools/no-vig-calculator">no-vig calculator</a> estimates the fair price.</li>
<li><strong>Look for a better price.</strong> Check your other books. Our free <a href="/tools/ev-calculator">EV calculator</a> shows the edge.</li>
<li><strong>Check the news.</strong> Make sure the player is active and nothing changed in the last hour.</li>
</ol>

<h2>What does an example look like?</h2>

<p>These prices are made up to show the steps. A book you trust lists a player's points like this:</p>

<ul>
<li>Over 24.5: <strong>-130</strong></li>
<li>Under 24.5: <strong>+100</strong></li>
</ul>

<p>Remove the cut, and the over has about a <strong>53.1%</strong> chance. The fair price is about <strong>-113</strong>. Now shop the over at the same number:</p>

<table>
<thead>
<tr><th>Price on over 24.5</th><th>Your edge</th><th>What to do</th></tr>
</thead>
<tbody>
<tr><td>-120</td><td>-2.7%</td><td>Pass</td></tr>
<tr><td>-115</td><td>-0.8%</td><td>Pass</td></tr>
<tr><td>-110</td><td>+1.3%</td><td>Thin. One small error in the fair price wipes it out.</td></tr>
<tr><td>-105</td><td>+3.6%</td><td>Worth a look. Check the news and the price again.</td></tr>
</tbody>
</table>

<h2>What if the books have different numbers?</h2>

<p>One book may list 24.5 while another lists 25.5. That can be a chance, but you can't compare the prices directly. One extra point changes the odds, and how much depends on the player and the stat. If you are new, skip these and stick to matching numbers.</p>

<h2>Which sportsbook has the right price?</h2>

<p>No single book is best at every prop. A book can be strong on NFL yards and slow on NHL shots. Two habits help:</p>

<ul>
<li>Use the average of several books instead of one.</li>
<li>If one book is far away from all the others, ask why before you bet. It may be slow, or it may know something.</li>
</ul>

<h2>What goes wrong with props?</h2>

<ul>
<li><strong>Late news.</strong> A teammate sits out and every number moves. The old price you see may be gone, or it may be a trap.</li>
<li><strong>A player who doesn't play.</strong> Many books refund the bet, but rules differ. Read your book's prop rules first.</li>
<li><strong>Lower limits.</strong> Books often take smaller bets on props than on game lines.</li>
<li><strong>Bets that move together.</strong> A quarterback's passing yards and his receiver's yards tend to rise and fall together. Three props from one game can act like one big bet.</li>
<li><strong>Overs for fun.</strong> People like to cheer for overs. Check the under's price too.</li>
</ul>

<h2>How much should you bet?</h2>

<p>Less than you would on a game line with the same edge. Prop prices are harder to be sure about. Keep each bet small, and count all your props from one game as one risk. Our <a href="/tools/unit-size-calculator">unit size calculator</a> can help.</p>

<h2>Can you do this for free?</h2>

<p>Yes, by hand. You can look up props at each legal sportsbook and use our free calculators. It is slow, because there are hundreds of props a night.</p>

<p>Our free plan, SharpMoney Core, covers the main game markets but <strong>not player props</strong>. Props are in our paid plans. You can <a href="/#pricing">compare the plans here</a>, and Pro and Alpha start with a 3-day free trial.</p>

<h2>The short version</h2>

<p>Match the number, get both sides, find the fair price, then shop. Pass when the edge is thin. No prop is a sure thing, so only bet what you can afford to lose.</p>
`,
  },
];

// Helper to get an article by slug
export function getArticleBySlug(slug: string): GuideArticle | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
