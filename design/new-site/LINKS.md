# Links that are out in the world, and where each one goes on the new site

Gathered Dec 30 2026 from YouTube descriptions, emails, the app, notes and the live sitemap. Check: `node check-links.cjs`.

## Must work on day one
| Address people already have | New site | Today |
|---|---|---|
| `/#pricing` (71 mentions) | Front page, "Keep the Gold" plans | Works |
| `/#pricing?utm_source=...` | Same spot, and the tags move in front of the `#` so they count | Does not scroll, tags are lost |
| `/#join` | Join free pop-up | Works |
| `/#product` | "One switch" section | Works |
| `/#survivor` | Front page | Works |
| `/results` `/promotions` `/guides` `/tools` `/course`, 18 guides, 11 tools | Same addresses | Work |
| `/logo.jpg` `/survivor-banner.png` `/images/plus-ev/indicator-guide-modal.png` | Keep the files. Emails and the app show them | Work |
| `betsharpmoney.com` without www | Goes to www | Works |

## Broken today, fixed on the new site
| Address | Goes to |
|---|---|
| `/pricing` | `/plans` |
| `/plans?get=pro`, `/plans?get=alpha` (add `&yr=1` for yearly) | That plan's pop-up. New, good for videos and emails |
| `/join` `/signup` | Join free pop-up (`?plan=pro` or `alpha` opens that plan) |
| `/reviews` | `/results` |
| `/learn` | `/course` |
| `/product` | `/features` |
| `/blog` | `/guides` |
| `/faq` `/contact` | `/help` |
| `/free` | `/` |
| `/login` | App log-in |
| `/app` `/home` `/ev` `/odds` `/dfs` `/picks` `/signal` `/bet-tracking` `/promo-optimizer` | The same page in the app |
| `/survivor` `/survivor/official-rules` (an email used this one) | The app's Survivor page |
| `/discord` | discord.gg/sharpmoney |
| `/privacy` | The live Privacy Policy PDF |
| `/terms` `/about` `/help` `/features` | New pages |

All of these keep the tracking tags. On the real site use permanent redirects.

## Whop links (not on our site, all open today, leave them alone)
`whop.com/c/pro-7e/websitepro`, `/c/alpha-4e/websitealpha` go straight to checkout. `/c/core-ae/core`, `/c/pro-7e/pro`, `/c/alpha-4e/alpha`, `emailpro`, `emailalpha`, `emailcore` and `whop.com/sharpmoney` open Whop pages.

## Whop box in the pop-ups (for the build)
- Join free: Core plan. Name, price block and email label turned off, as tested Dec 30.
- Pro `plan_RT5EMQ1gJLpQA`, yearly `plan_m336b8BxMZmno` ($922.95 with the fee). Alpha `plan_bIvSIMMW0Nk7x`, yearly `plan_6o23CzZnbExU8` ($2,199.00). Keep Whop's own price line: promo codes and tax show there.
- The bright blue behind the price is our Whop checkout color (`#76dff9`). Styles from our page cannot change it (tested). Whop's checkout configurations take `checkout_styling` (`background_color`, `button_color`), so the website needs its own configurations with dark colors. NOT TESTED. Creating them needs the owner's yes.
- Keep the affiliate codes `websitepro`, `websitealpha`, `websitecore` so sales still count as website sales.
- Load the box quietly before the tap so the pop-up opens at once.
- The website cannot tell who is a member. "Already a member? Log in to change your plan" must go to the app's upgrade page, or people could end up with two plans.
- The code that moves tags in front of the `#` must run before the visitor counter loads.
