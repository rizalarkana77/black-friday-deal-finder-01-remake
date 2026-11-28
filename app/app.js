// DropWatch — app logic.
// Renders the deal grid from deals.js and wires up search, filters, the
// Deal Score and the basket. No network requests: everything below runs
// from the static files in app/.

import { DEALS } from './deals.js';

const $ = (id) => document.getElementById(id);

const money = (n) =>
  '$' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });

const discountOf = (d) => Math.round(((d.usualPrice - d.salePrice) / d.usualPrice) * 100);
const savingOf = (d) => Math.round((d.usualPrice - d.salePrice) * 100) / 100;

// The Deal Score: is this really a deal? Computed only from the depth of
// the cut and the size of the saving (capped, so a huge ticket cannot
// outscore a deep cut on its own).
export function scoreOf(d) {
  const pct = discountOf(d);
  const saving = savingOf(d);
  return Math.min(99, Math.round(pct * 1.25 + Math.min(saving, 500) / 20));
}

export function tierOf(score) {
  if (score >= 85) return { key: 'exceptional', label: 'Exceptional drop', cls: 't-exceptional' };
  if (score >= 70) return { key: 'strong', label: 'Strong drop', cls: 't-strong' };
  if (score >= 55) return { key: 'solid', label: 'Solid drop', cls: 't-solid' };
  if (score >= 40) return { key: 'fair', label: 'Fair drop', cls: 't-fair' };
  return { key: 'modest', label: 'Modest drop', cls: 't-modest' };
}

const fmtChecked = (iso) => {
  const d = new Date(iso);
  const opts = { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false };
  const wib = new Intl.DateTimeFormat('en-GB', { ...opts, timeZone: 'Asia/Jakarta' }).format(d);
  const utc = new Intl.DateTimeFormat('en-GB', { ...opts, timeZone: 'UTC' }).format(d);
  return `Checked ${wib} WIB (${utc} UTC)`;
};

function fillSelect(select, values, allLabel) {
  select.innerHTML = '';
  const all = document.createElement('option');
  all.value = '';
  all.textContent = allLabel;
  select.appendChild(all);
  for (const v of values) {
    const o = document.createElement('option');
    o.value = v;
    o.textContent = v;
    select.appendChild(o);
  }
}

// Basket state: product names of the deals the shopper picked.
const basket = new Set();

function renderBasket() {
  $('basket-count').textContent = String(basket.size);
  const list = $('basket-list');
  list.innerHTML = '';
  let pay = 0;
  let usual = 0;
  for (const d of DEALS) {
    if (!basket.has(d.product)) continue;
    pay += d.salePrice;
    usual += d.usualPrice;
    const li = document.createElement('li');
    const name = document.createElement('span');
    name.textContent = d.product;
    const price = document.createElement('span');
    price.className = 'b-price';
    price.textContent = money(d.salePrice);
    li.append(name, price);
    list.appendChild(li);
  }
  $('basket-empty').hidden = basket.size !== 0;
  $('basket-totals').hidden = basket.size === 0;
  $('basket-pay').textContent = money(Math.round(pay * 100) / 100);
  $('basket-usual').textContent = money(Math.round(usual * 100) / 100);
  $('basket-save').textContent = money(Math.round((usual - pay) * 100) / 100);
}

function card(d) {
  const score = scoreOf(d);
  const tier = tierOf(score);
  const pct = discountOf(d);
  const fillClass = score >= 70 ? '' : score >= 55 ? ' mid' : ' low';
  const el = document.createElement('article');
  el.className = 'card';
  el.innerHTML = `
    <div class="card-top">
      <span class="cat"></span>
      <span class="discount">−${pct}%</span>
    </div>
    <h3></h3>
    <p class="store-line">at <strong></strong></p>
    <div class="prices">
      <span class="sale">${money(d.salePrice)}</span>
      <span class="usual">${money(d.usualPrice)}</span>
      <span class="saving">save ${money(savingOf(d))}</span>
    </div>
    <div>
      <div class="pricebar" role="img" aria-label="Sale price ${money(d.salePrice)} against usual price ${money(d.usualPrice)}">
        <div class="pricebar-fill" style="width:${Math.max(4, Math.round((d.salePrice / d.usualPrice) * 100))}%"></div>
      </div>
      <div class="pricebar-labels"><span>sale</span><span>usual</span></div>
    </div>
    <div class="score-row">
      <span class="score-num" aria-label="Deal Score ${score} of 100">${score}</span>
      <div class="score-track"><div class="score-fill${fillClass}" style="width:${score}%"></div></div>
    </div>
    <div><span class="tier ${tier.cls}">${tier.label} · ${score}/100</span></div>
    ${d.note ? '<p class="note"></p>' : ''}
    <p class="meta"><time datetime="${d.checkedAt}"></time><br>via <span class="src"></span></p>
    <div class="spacer"></div>
    <div class="card-actions">
      <a class="deal-link" target="_blank" rel="noopener noreferrer">View deal at <span class="store-name"></span></a>
      <button type="button" class="add-btn" aria-pressed="false">Add to basket</button>
    </div>`;
  el.querySelector('.cat').textContent = d.category;
  el.querySelector('h3').textContent = d.product;
  el.querySelector('.store-line strong').textContent = d.store;
  if (d.note) el.querySelector('.note').textContent = d.note;
  el.querySelector('time').textContent = fmtChecked(d.checkedAt);
  el.querySelector('.src').textContent = d.source;
  el.querySelector('.store-name').textContent = d.store;
  const a = el.querySelector('.deal-link');
  a.href = d.link;
  a.setAttribute('aria-label', `View ${d.product} at ${d.store} (opens in a new tab)`);
  const btn = el.querySelector('.add-btn');
  const syncBtn = () => {
    const inBasket = basket.has(d.product);
    btn.setAttribute('aria-pressed', String(inBasket));
    btn.textContent = inBasket ? 'In basket ✓' : 'Add to basket';
  };
  syncBtn();
  btn.addEventListener('click', () => {
    if (basket.has(d.product)) basket.delete(d.product);
    else basket.add(d.product);
    syncBtn();
    renderBasket();
  });
  return el;
}

function currentFilters() {
  return {
    q: $('q').value.trim().toLowerCase(),
    cat: $('cat').value,
    store: $('store').value,
    min: Number($('min').value || 0),
    budget: Number($('budget').value || 0),
    minscore: Number($('minscore').value || 0),
    sort: $('sort').value,
  };
}

function apply() {
  const f = currentFilters();
  let list = DEALS.filter((d) => {
    if (f.cat && d.category !== f.cat) return false;
    if (f.store && d.store !== f.store) return false;
    if (discountOf(d) < f.min) return false;
    if (f.budget && d.salePrice >= f.budget) return false;
    if (scoreOf(d) < f.minscore) return false;
    if (f.q) {
      const hay = `${d.product} ${d.store} ${d.category}`.toLowerCase();
      if (!hay.includes(f.q)) return false;
    }
    return true;
  });

  const by = {
    score: (a, b) => scoreOf(b) - scoreOf(a),
    discount: (a, b) => discountOf(b) - discountOf(a),
    saving: (a, b) => savingOf(b) - savingOf(a),
    'price-asc': (a, b) => a.salePrice - b.salePrice,
    'price-desc': (a, b) => b.salePrice - a.salePrice,
    name: (a, b) => a.product.localeCompare(b.product),
  };
  list = list.sort(by[f.sort] ?? by.score);

  const grid = $('grid');
  grid.innerHTML = '';
  for (const d of list) grid.appendChild(card(d));
  $('empty').hidden = list.length !== 0;
  $('result-count').textContent =
    `Showing ${list.length} of ${DEALS.length} checked deals` +
    (f.min ? ` at ${f.min}% off or more` : '') +
    (f.budget ? ` under $${f.budget}` : '') +
    (f.minscore ? ` scoring ${f.minscore}+` : '') + '.';
}

function renderStats() {
  const stores = new Set(DEALS.map((d) => d.store)).size;
  const avg = Math.round(DEALS.reduce((s, d) => s + discountOf(d), 0) / DEALS.length);
  const totalSaving = DEALS.reduce((s, d) => s + savingOf(d), 0);
  const exceptional = DEALS.filter((d) => scoreOf(d) >= 85).length;
  const best = Math.max(...DEALS.map((d) => scoreOf(d)));
  $('stats').innerHTML = `
    <div><dt>Deals checked</dt><dd>${DEALS.length}</dd></div>
    <div><dt>Stores</dt><dd>${stores}</dd></div>
    <div><dt>Average cut</dt><dd>${avg}%</dd></div>
    <div><dt>Exceptional drops</dt><dd>${exceptional}</dd></div>
    <div><dt>Top Deal Score</dt><dd>${best}/100</dd></div>
    <div><dt>Total savings listed</dt><dd>${money(Math.round(totalSaving))}</dd></div>`;
}

// Initial state can come from the URL (?q=oled&cat=Monitors&store=Amazon&
// min=45&budget=100&minscore=70&sort=score) — handy for sharing a view.
function applyUrlParams() {
  const p = new URLSearchParams(location.search);
  if (p.get('q')) $('q').value = p.get('q');
  if (p.get('cat')) $('cat').value = p.get('cat');
  if (p.get('store')) $('store').value = p.get('store');
  if (p.get('min')) $('min').value = p.get('min');
  if (p.get('budget')) $('budget').value = p.get('budget');
  if (p.get('minscore')) $('minscore').value = p.get('minscore');
  if (p.get('sort')) $('sort').value = p.get('sort');
}

fillSelect($('cat'), [...new Set(DEALS.map((d) => d.category))].sort(), 'All categories');
fillSelect($('store'), [...new Set(DEALS.map((d) => d.store))].sort(), 'All stores');
applyUrlParams();
renderStats();
renderBasket();
apply();

for (const id of ['q', 'cat', 'store', 'min', 'budget', 'minscore', 'sort']) {
  $(id).addEventListener('input', apply);
  $(id).addEventListener('change', apply);
}

$('basket-btn').addEventListener('click', () => {
  const panel = $('basket-panel');
  const open = panel.hidden;
  panel.hidden = !open;
  $('basket-btn').setAttribute('aria-expanded', String(open));
});
$('basket-clear').addEventListener('click', () => {
  basket.clear();
  renderBasket();
  apply();
});
