// Deal finder routing and filtering. Hash routes:
//
//   #/                         the deal list (filters live in the controls)
//   #/?discount=lows           the list with the all-time-lows filter on
//   #/?discount=half           the list with the 50%+ off filter on
//   #/deal/<id>                one deal, with its verdict and evidence
//
// Filtering, sorting and search all run on the local deal data, with no
// network request. window.__shotReady flips true once a page is on screen,
// so a screenshot script knows when to capture.

import { deals } from './data.js';
import { listPage, dealPage, missingPage, cards } from './views.js';

const app = document.getElementById('app');
const VERDICT_RANK = { 'all-time low': 0, 'strong deal': 1, 'good deal': 2, 'modest discount': 3 };

const state = { query: '', category: '', store: '', discount: 'all', sort: 'discount' };

function discountOf(d) {
  return Math.round((1 - d.price / d.was) * 100);
}

function applyFilters() {
  const q = state.query.trim().toLowerCase();
  let shown = deals.filter((d) => {
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (state.category && d.category !== state.category) return false;
    if (state.store && d.store !== state.store) return false;
    if (state.discount === 'half' && discountOf(d) < 50) return false;
    if (state.discount === 'lows' && d.verdict !== 'all-time low') return false;
    return true;
  });
  if (state.sort === 'price') shown = [...shown].sort((a, b) => a.price - b.price);
  else if (state.sort === 'verdict') {
    shown = [...shown].sort(
      (a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || discountOf(b) - discountOf(a),
    );
  } else shown = [...shown].sort((a, b) => discountOf(b) - discountOf(a));
  return shown;
}

function counts(shown) {
  return {
    total: deals.length,
    shown: shown.length,
    lows: deals.filter((d) => d.verdict === 'all-time low').length,
    shownDeals: shown,
  };
}

function renderList() {
  const shown = applyFilters();
  app.innerHTML = listPage(deals, state, counts(shown));
  const results = document.getElementById('results');
  const countLine = document.getElementById('result-count');
  const refresh = () => {
    const next = applyFilters();
    results.innerHTML = cards(next);
    countLine.textContent = `Showing ${next.length} of ${deals.length} deals`;
  };
  document.getElementById('search').addEventListener('input', (e) => {
    state.query = e.target.value;
    refresh();
  });
  document.getElementById('category').addEventListener('change', (e) => {
    state.category = e.target.value;
    refresh();
  });
  document.getElementById('store').addEventListener('change', (e) => {
    state.store = e.target.value;
    refresh();
  });
  document.getElementById('sort').addEventListener('change', (e) => {
    state.sort = e.target.value;
    refresh();
  });
  app.querySelectorAll('[data-discount]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.discount = btn.dataset.discount;
      app.querySelectorAll('[data-discount]').forEach((b) =>
        b.classList.toggle('active', b === btn),
      );
      refresh();
    });
  });
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const [path, queryString] = hash.slice(1).split('?');
  if (queryString) {
    const params = new URLSearchParams(queryString);
    const discount = params.get('discount');
    if (discount === 'lows' || discount === 'half' || discount === 'all') state.discount = discount;
    const sort = params.get('sort');
    if (sort === 'discount' || sort === 'price' || sort === 'verdict') state.sort = sort;
  }
  const match = path.match(/^\/deal\/([^/]+)$/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Deal not found'} | Bargain Board`;
    app.innerHTML = found ? dealPage(found) : missingPage();
  } else {
    document.title = 'Bargain Board — Black Friday Deal Finder';
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
