// Card and detail HTML for the deal finder. Every value is escaped before it
// goes into the page, and every discount is computed from the two prices.

const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) =>
  `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);
const saved = (d) => d.was - d.price;
const checkedAt = (iso) =>
  new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';

const VERDICT_CLASS = {
  'all-time low': 'verdict-low',
  'strong deal': 'verdict-strong',
  'good deal': 'verdict-good',
  'modest discount': 'verdict-modest',
};

export function verdictChip(d) {
  return `<span class="chip ${VERDICT_CLASS[d.verdict] || 'verdict-modest'}">${escape(d.verdict)}</span>`;
}

export function card(d) {
  return `<article class="card">
  <h2><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h2>
  <p class="meta">${escape(d.store)} · ${escape(d.category)}</p>
  <p class="prices"><span class="price">${usd(d.price)}</span> <s class="was">${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="verdict-row">${verdictChip(d)} <span class="save">Save ${usd(saved(d))}</span></p>
  <p class="checked">Checked ${checkedAt(d.checked)}</p>
  <p class="actions"><a class="store-link" href="${escape(d.url)}" rel="noopener">Find it at ${escape(d.store)} ↗</a> <a class="details-link" href="#/deal/${encodeURIComponent(d.id)}">Details</a></p>
</article>`;
}

export function cards(deals) {
  if (deals.length === 0) {
    return '<p class="empty">No deals match those filters. Try clearing the search or choosing “All”.</p>';
  }
  return `<div class="grid">${deals.map(card).join('')}</div>`;
}

export function listPage(deals, state, counts) {
  const cats = [...new Set(deals.map((d) => d.category))].sort();
  const stores = [...new Set(deals.map((d) => d.store))].sort();
  const catOptions = cats.map((c) => `<option value="${escape(c)}"${state.category === c ? ' selected' : ''}>${escape(c)}</option>`).join('');
  const storeOptions = stores.map((s) => `<option value="${escape(s)}"${state.store === s ? ' selected' : ''}>${escape(s)}</option>`).join('');
  const discountBtn = (key, label) =>
    `<button type="button" class="pill${state.discount === key ? ' active' : ''}" data-discount="${key}">${label}</button>`;
  return `<section class="intro">
  <h1>Black Friday deals, checked</h1>
  <p class="lede">${counts.total} deals · <strong>${counts.lows} all-time lows</strong> · prices checked 28 Nov 2026. Every deal carries its store, its usual price and an honest verdict — a real low, a strong price, or a routine cut.</p>
</section>
<section class="controls" aria-label="Search and filter deals">
  <label class="search-label">Search <input id="search" type="search" placeholder="Search products, stores…" value="${escape(state.query)}"></label>
  <label>Category <select id="category"><option value="">All categories</option>${catOptions}</select></label>
  <label>Store <select id="store"><option value="">All stores</option>${storeOptions}</select></label>
  <label>Sort <select id="sort">
    <option value="discount"${state.sort === 'discount' ? ' selected' : ''}>Biggest discount</option>
    <option value="price"${state.sort === 'price' ? ' selected' : ''}>Lowest price</option>
    <option value="verdict"${state.sort === 'verdict' ? ' selected' : ''}>Best verdict</option>
  </select></label>
  <div class="discount-row" role="group" aria-label="Discount filter">
    ${discountBtn('all', 'All deals')}
    ${discountBtn('half', '50%+ off')}
    ${discountBtn('lows', 'All-time lows')}
  </div>
</section>
<p class="result-count" id="result-count">Showing ${counts.shown} of ${counts.total} deals</p>
<div id="results">${cards(counts.shownDeals)}</div>`;
}

export function dealPage(d) {
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <p class="meta">${escape(d.store)} · ${escape(d.category)}</p>
  <h1>${escape(d.title)}</h1>
  <p class="prices big"><span class="price">${usd(d.price)}</span> <s class="was">${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save-line">You save ${usd(saved(d))} off the usual ${usd(d.was)}.</p>
  <p class="verdict-row">${verdictChip(d)}</p>
  <h2>Is it really a deal?</h2>
  <p class="evidence">${escape(d.verdictEvidence)}</p>
  <dl class="facts">
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Sale price</dt><dd>${usd(d.price)}</dd>
    <dt>Usual price</dt><dd>${usd(d.was)}</dd>
    <dt>Discount</dt><dd>${percentOff(d)}% off</dd>
    <dt>Price checked</dt><dd>${checkedAt(d.checked)}</dd>
    <dt>Price read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p><a class="store-link big-link" href="${escape(d.url)}" rel="noopener">Find it at ${escape(d.store)} ↗</a></p>
  <p class="note">Prices can change or sell out after the check time. The store page is the final word on the price.</p>
</article>`;
}

export function missingPage() {
  return `<h1>Deal not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
