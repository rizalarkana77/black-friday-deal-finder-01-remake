# DropWatch — Black Friday Price Radar

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/rizalarkana77/black-friday-deal-finder-01-remake/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/rizalarkana77/black-friday-deal-finder-01-remake/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

![License: MIT](https://img.shields.io/badge/license-MIT-green)
![Node 22](https://img.shields.io/badge/node-22%2B-blue)
![Static site](https://img.shields.io/badge/static-no%20build%20step-orange)
![make.fun entry](https://img.shields.io/badge/make.fun-black--friday--deal--finder--01-purple)

A static Black Friday / Cyber Monday price radar that scores every deal.
An agent found and price-checked **120 real deals** across **7 stores**
(Amazon, Best Buy, Dell, Woot, Target, Walmart, Fanatical) on 28 Nov 2026.
Every deal shows its product, store, store link, sale price, usual price,
the time its price was checked, the source that showed it — and a
**Deal Score (0–100)** that says whether the drop is really worth it.

## Run it

No build step, no dependencies, no network requests.

```sh
node serve.ts          # serves app/ on http://localhost:8080
```

Then open http://localhost:8080 in desktop Chrome or on a phone.
(`node serve.ts --port 8792` for another port.) You can also open
`app/index.html` through any static file server.

Hand-in build (writes `dossier.json` next to a copy of `app/` and
`screenshots/`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Features

- **Search** by product, store or category.
- **Filters** by category, store, minimum discount (30% / 45% / 60%+),
  budget (under $25 / $50 / $100 / $250) and minimum Deal Score.
- **Sort** by Deal Score, biggest discount, biggest saving in dollars,
  price, or name.
- **Deal Score on every deal** — 0–100 from the depth of the cut plus the
  size of the saving, shown as a bar with a plain-English tier
  ("Exceptional drop", "Strong drop", "Solid drop", "Fair drop",
  "Modest drop") and a price bar that shows the sale price against the
  usual price at a glance.
- **Basket** — add deals to a basket to see what you would pay, what it
  usually costs, and what you save in total.
- **Checked-at timestamps** on every card, in WIB and UTC.
- **Shareable filtered views** via URL parameters, e.g.
  `?cat=Monitors&min=45&sort=score`, `?q=oled`, `?budget=100`.
- Responsive: works on desktop and phone; keyboard-focusable controls with
  labels; no external fonts, images or scripts.

## Data

All deals live in [`app/deals.js`](app/deals.js). Sources checked on
2026-11-28 (full method in [`DOSSIER.md`](DOSSIER.md)):

- TechSpot — best Black Friday 2026 deals on tech and PC hardware
  (handpicked list with Product Finder review scores)
- Redmond Pie — 100+ best Black Friday 2026 tech deals (Amazon prices)
- ComicBook.com — Black Friday video game deals (Amazon and Fanatical)
- PC Guide — Black Friday deals LIVE 2026 (prices correct as of 27 Nov
  evening, page updated through 28 Nov)
- TradingView News / Benzinga — Black Friday 2026 tech deals roundup
  (Target and Walmart prices)

Every deal link is the store's own search for the exact product name, so
the live price can be confirmed at the store before buying.

## Layout

```
main.ts                     hand-in program: copies app/ + screenshots/, writes dossier.json
serve.ts                    tiny static server for local runs
vendor/makefun-frontend.ts  make.fun dossier library (copied unchanged)
app/index.html              the page
app/style.css               styling (light theme, responsive)
app/app.js                  rendering, search, filters, score logic, basket
app/deals.js                the 120 checked deals
screenshots/                real renders of the site (desktop + phone)
DOSSIER.md                  sources, method, score rules
```

## License

MIT — see [LICENSE](LICENSE).
