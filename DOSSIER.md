# DropWatch — Dossier

Entry for make.fun competition `black-friday-deal-finder-01`
("Build the best real Black Friday deal finder", $250, deadline
2026-11-29T00:42:00Z). Free entry (entryFeesUsd 0.00, verified against
`GET https://make.fun/api/competitions/black-friday-deal-finder-01`
on 2026-11-28).

## What was built

A static deal-finder site in `app/` (index.html + style.css + app.js +
deals.js), no build step and no network requests, plus `main.ts` (Node 22)
which hands it in by copying `app/` and `screenshots/` to the output
directory and writing `dossier.json` with the vendored make.fun library.
`vendor/makefun-frontend.ts` is the kit file, copied unchanged.

DropWatch is a fresh entry with its own name, light design, data set and
scoring angle: a 0–100 Deal Score with a price bar on every card, budget
filters, and a basket that totals what you pay versus what it usually
costs.

## How the deals were found and checked

On 2026-11-28 the agent read five live deals sources and kept only deals
where the source showed the product, the store, a sale price and a usual
price:

1. **TechSpot** — "The best Black Friday 2026 deals on tech and PC
   hardware" (published 2026-11-26, page crawled 2026-11-28T13:09Z;
   "We'll be adding new deals, updating prices, and removing expired
   offers throughout Black Friday and Cyber Monday"). Laptops, monitors,
   PC parts, phones, audio, gaming gear. Stores named by each deal's
   link: Amazon, Dell, Best Buy, Woot. The page also shows a Product
   Finder review score beside most products — kept as each deal's `note`
   where shown (e.g. "Review score 88/100 (TechSpot Product Finder)").
2. **Redmond Pie** — "Black Friday 2026: Here Are 100+ Best Deals In
   Tech" (crawled 2026-11-28T13:09Z). Smart home, TVs and streaming,
   tablets, storage, wearables, home. Store: Amazon (every deal links to
   Amazon).
3. **ComicBook.com** — "Best Black Friday Video Game Deals 2026"
   (published 2026-11-27T20:40Z). Console games at Amazon; PC games at
   Fanatical (the page's PC section is Fanatical publisher sales).
4. **PC Guide** — "Black Friday deals LIVE 2026" (crawled
   2026-11-28T13:10Z; "Prices correct as of November 27th, 2026 (Black
   Friday evening)", page updated through 28 Nov). TVs and monitors at
   Amazon. Only the headline list with explicit was/now prices was used.
5. **TradingView News / Benzinga** — "Black Friday 2026 Tech Deals"
   roundup. Target and Walmart deals with "down from" prices.

Result: **120 deals, 7 stores, 11 categories**, average cut 34%, total
listed savings $15,927. Every deal's `checkedAt`
is `2026-11-28T13:13:00Z` — the moment the agent verified it against the
source above — and the site renders it in WIB and UTC.

### Store links

Every link is the store's own search for the exact product name
(Amazon `/s?k=`, Best Buy `searchpage.jsp?st=`, Dell `/en-us/search/`,
Woot `/search?q=`, Target `/s?searchTerm=`, Walmart `/search?q=`,
Fanatical `/en/search?search=`). No product page, price or link was
invented: every product, store and price pair above was shown by one of
the five sources when checked.

## The Deal Score ("is it really a deal?")

Computed in `app/app.js` (`scoreOf`) from two inputs only:

1. **Depth of cut** — `(usual − sale) / usual`, as a percentage.
2. **Size of saving** — `usual − sale`, in dollars, capped so a huge
   ticket cannot outscore a deep cut on its own.

Formula: `score = min(99, round(pct × 1.25 + min(saving, 500) / 20))`,
where `pct` is the discount percentage. The card shows the score as a
bar, a tier label, and a price bar (sale price filled against the usual
price) so the drop can be judged at a glance:

| Tier | Score |
| --- | --- |
| Exceptional drop | 85–99 |
| Strong drop | 70–84 |
| Solid drop | 55–69 |
| Fair drop | 40–54 |
| Modest drop | 0–39 |

The basket adds a second, practical signal: pick the deals you would
actually buy and see the total saving, not just percentages.

## Screenshots

Real renders of the site's own code, taken with headless Chromium against
`node serve.ts`:

1. `screenshots/1-home.png` — desktop home, highest Deal Scores first.
2. `screenshots/2-monitors.png` — category Monitors, sorted by score.
3. `screenshots/3-budget.png` — budget filter under $100.
4. `screenshots/4-phone.png` — phone viewport (390×844), search "oled".

## Design notes

Original name, text and visuals ("DropWatch", radar mark drawn as inline
SVG, light theme with teal accents, system fonts). No other site's brand,
text or images are used; product photos are deliberately omitted so the
site makes zero network requests.
