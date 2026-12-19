// Exchange multi-projets WAX — interface de marché (données réelles, lecture seule).
// Aucune clé, aucune signature : pour échanger, le bouton renvoie vers l'onglet Swap WAX de wax.tools.
// CHANGELOG
// 19/12/2026 09:03 — Carnet Alcor avec wallets réels au survol, graphiques en données réelles et rafraîchissement chaque seconde.
// 19/12/2026 09:30 — Carnet complet : 40 niveaux par côté, centaines de wallets par position, prix du pool relu chaque seconde.
// 19/12/2026 09:36 — Menu déroulant sur chaque position : liste complète des wallets, avec filtre et plage de ticks.
// 19/12/2026 09:39 — Carnet Alcor Market (ordres réels) appliqué à tous les tokens ayant un marché ; journal des mises à jour complété.
let state = null;
let pair = '';
let interval = '1h';
let candleData = [];
let search = '';

const $ = (id) => document.getElementById(id);
const fmt = (v, d = 4) => Number(v || 0).toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d });
// Assez de chiffres significatifs pour les très petits prix (même règle que l'onglet Swap WAX)
const fmtPx = (v) => {
  if (!Number.isFinite(v) || v <= 0) return '—';
  const d = v >= 1000 ? 2 : v >= 1 ? 4 : Math.min(12, Math.max(4, 3 - Math.floor(Math.log10(v))));
  return v.toLocaleString('fr-FR', { maximumFractionDigits: d });
};
const token = (sym) => (state && state.tokens && state.tokens[sym]) || { name: sym, color: '#7c5cff' };
const timeOf = (t) => new Date(t * 1000).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
const symOf = (p) => (p || '').split('/')[1];
const tickerOf = (p) => state.tickers.find((x) => x.pair === p);
// Un lien n'est affiché que s'il est en https (le registre est un fichier statique, mais on ne fait pas confiance aveuglément)
const safeUrl = (u) => { try { const x = new URL(u); return x.protocol === 'https:' ? x.href : null; } catch (_) { return null; } };
const CONTRACT = /^[a-z1-5.]{1,12}$/;

function el(tag, props = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === 'class') n.className = v; else if (k === 'style') n.style.cssText = v; else if (k === 'text') n.textContent = v; else n.setAttribute(k, v);
  }
  for (const c of kids) if (c != null) n.append(c);
  return n;
}
function logo(sym, cls = '') {
  const s = el('span', { class: 'logo ' + cls, title: token(sym).name }); s.textContent = (sym || '?').slice(0, 2).toUpperCase(); s.style.background = token(sym).color; return s;
}
async function api(path) {
  const res = await fetch(path, { cache: 'no-store' });
  if (!res.ok) throw new Error('http ' + res.status);
  return res.json();
}

function renderProjects() {
  const q = search.trim().toLowerCase();
  const list = $('project-list');
  const projects = state.projects.filter((p) => !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    || p.tokens.some((t) => t.symbol.toLowerCase().includes(q) || t.name.toLowerCase().includes(q)));
  $('project-total').textContent = projects.length + ' / ' + state.projects.length;
  list.replaceChildren();
  if (!projects.length) list.append(el('div', { class: 'empty', text: 'Aucun projet trouvé' }));
  for (const p of projects) {
    const active = token(symOf(pair)).projectId === p.id;
    const btn = el('button', { type: 'button', class: 'project-btn' + (active ? ' active' : '') },
      logo(p.tokens[0].symbol),
      el('span', {}, el('span', { class: 'pname', text: p.name }), el('span', { class: 'psub', text: p.category })),
      el('span', { class: 'ptokens', text: String(p.tokens.length) }));
    btn.onclick = () => select('WAXP/' + p.tokens[0].symbol);
    const sub = el('div', { class: 'token-sublist' + (active ? ' open' : '') });
    for (const tk of p.tokens) {
      const pk = 'WAXP/' + tk.symbol, t = tickerOf(pk);
      const b = el('button', { type: 'button', class: 'token-subbtn' + (pair === pk ? ' active' : '') },
        el('span', { class: 'dot', style: 'background:' + token(tk.symbol).color }), el('span', { text: tk.symbol }),
        el('span', { style: 'margin-left:auto;color:var(--dim)', text: t && t.last ? fmtPx(t.last) + ' WAX' : tk.name }));
      b.onclick = () => select(pk);
      sub.append(b);
    }
    list.append(el('div', { class: 'project-group' }, btn, sub));
  }
}

function setClass(node, base, up) { node.className = base + (up == null ? '' : up ? ' up' : ' down'); }

function renderHead() {
  const t = tickerOf(pair); if (!t) return;
  const sym = symOf(pair), meta = token(sym);
  $('pair-name').textContent = sym + ' / WAXP';
  $('pair-project').textContent = meta.project + ' · ' + (meta.category || '');
  $('pair-logos').replaceChildren(logo(sym), logo('WAXP'));
  $('last-price').textContent = t.last ? fmtPx(t.last) + ' WAX' : 'Pas de prix';
  $('last-price').className = 'price-main';
  $('usd-price').textContent = t.usd ? '≈ $' + fmtPx(t.usd) : '';
  const ch = $('change-24h');
  if (t.change == null) { ch.textContent = '24h : —'; setClass(ch, 'chg', null); }
  else { ch.textContent = (t.change >= 0 ? '+' : '') + fmt(t.change, 2) + '%'; setClass(ch, 'chg', t.change >= 0); }
  $('high-24h').textContent = t.high ? fmtPx(t.high) : '—';
  $('low-24h').textContent = t.low ? fmtPx(t.low) : '—';
  $('liq').textContent = t.liq ? fmt(t.liq, 0) + ' WAX' : '—';

  const pm = $('project-meta'); pm.replaceChildren();
  pm.append(el('span', {}, 'Projet : ', el('strong', { style: 'color:var(--text)', text: meta.project })));
  pm.append(el('span', {}, 'Token : ', el('strong', { style: 'color:var(--text)', text: sym }), ' (' + meta.name + ')'));
  if (CONTRACT.test(meta.contract || '')) {
    pm.append(el('span', {}, 'Contrat : ', el('code', { text: meta.contract }), ' ',
      el('a', { href: 'https://waxblock.io/account/' + meta.contract, target: '_blank', rel: 'noopener noreferrer', text: 'vérifier ↗' })));
  }
  const site = safeUrl(meta.website);
  if (site) pm.append(el('span', {}, el('a', { href: site, target: '_blank', rel: 'noopener noreferrer', text: 'Site du projet ↗' })));

  // Alertes de sécurité : pas de prix, ou autre token du même nom
  const warn = $('warn'); warn.replaceChildren();
  if (!t.last) warn.append(el('div', { class: 'note', text: 'Aucun prix réel pour ce token : pas de pool Alcor avec au moins 10 WAX de liquidité pour CE contrat. Le contrat du registre est peut-être à corriger ou le token n\'est pas listé sur Alcor.' }));
  if (t.dupes && t.dupes.length) warn.append(el('div', { class: 'note', text: 'Attention : d\'autres tokens portent aussi le symbole ' + sym + ' sur Alcor (contrats : ' + t.dupes.join(', ') + '). Vérifie toujours le contrat avant d\'échanger.' }));

  const go = $('swap-link');
  if (t.last && t.key && /^[a-z]{1,7}-[a-z1-5.]{1,12}$/.test(t.key)) { go.href = '/?in=wax-eosio.token&out=' + encodeURIComponent(t.key) + '#swap'; go.hidden = false; }
  else go.hidden = true;
  $('src-note').textContent = t.last
    ? (t.source === 'releves' ? 'Prix issu des relevés wax.tools (pools Alcor, un relevé toutes les 5 min).' : 'Prix lu directement sur les pools Alcor (pas encore de relevés pour ce token : variation et graphique indisponibles).')
    : '';
}

// --- Vrai carnet Alcor : 40 niveaux par côté, wallets par position ----------
let obRows = [];
let bookPair = '';
let walletMenu = null;
let currentOb = null;
let levelLimit = 200;
let extraLevels = { ask: [], bid: [] };

function fmtCompact(v) {
  const n = Number(v) || 0;
  if (n >= 1e9) return (n / 1e9).toFixed(2) + 'B';
  if (n >= 1e6) return (n / 1e6).toFixed(2) + 'M';
  if (n >= 1e3) return (n / 1e3).toFixed(1) + 'K';
  return fmt(n, 2);
}
function closeWalletMenu() { walletMenu?.remove(); walletMenu = null; }
function hideObTooltip() { document.querySelector('.ob-tooltip')?.remove(); }
function showObTooltip(idx) {
  const r = obRows[idx]; if (!r || walletMenu) return;
  hideObTooltip();
  let txt = (r.side === 'ask' ? 'Vente' : 'Achat') + ' · ' + r.price + ' WAX par token\n';
  txt += 'Cumul : ' + fmtCompact(r.total) + ' WAX' + (r.tokens ? ' · ' + fmtCompact(r.tokens) + ' tokens' : '') + '\n';
  txt += 'Ordres à ce prix : ' + r.count + '\n';
  const wallets = r.wallets || [];
  if (wallets.length) {
    txt += '\n';
    for (const w of wallets) txt += '  • ' + w.owner + ' — ' + fmtCompact(w.wax) + ' WAX (' + w.share + '%)\n';
    if (r.count > wallets.length) txt += '  … et ' + (r.count - wallets.length) + ' autres\n';
    txt += '\nCliquez sur ▼ pour voir la liste complète.';
  } else txt += '\nAucun wallet de liquidité sur ce palier.\n';
  if (r.poolId) txt += '\n' + (r.source === 'alcormarket' ? 'Marché Alcor Market #' : 'Pool Alcor #') + r.poolId;
  const tip = el('div', { class: 'ob-tooltip' });
  tip.textContent = txt;              // textContent : aucune donnée externe n'est interprétée comme HTML
  document.body.append(tip);
}

// Menu déroulant : tous les wallets d'un palier, avec filtre et chargement progressif.
async function openWalletMenu(idx, anchor) {
  const r = obRows[idx]; if (!r) return;
  hideObTooltip(); closeWalletMenu();
  const menu = el('div', { class: 'wallet-menu' });
  walletMenu = menu;
  const head = el('div', { class: 'wm-head' });
  const title = el('strong', { text: (r.side === 'ask' ? 'Vente' : 'Achat') + ' · ' + r.price + ' WAX' });
  const count = el('span', { text: Number(r.count).toLocaleString('fr-FR') + ' wallets' });
  const close = el('button', { class: 'wm-close', type: 'button', text: '✕', title: 'Fermer' });
  close.addEventListener('click', closeWalletMenu);
  head.append(title, count, close);
  const note = el('div', { class: 'wm-note', text: r.source === 'alcormarket'
    ? 'Tous les ordres du carnet Alcor Market à ce prix, avec le montant et la date de chaque wallet.'
    : 'Montants de ce palier uniquement. Les positions à pleine plage couvrent tous les prix : les mêmes wallets peuvent donc apparaître sur chaque ligne.' });
  const search = el('input', { class: 'wm-search', type: 'search', placeholder: 'Filtrer un wallet…', autocomplete: 'off' });
  const list = el('div', { class: 'wm-list' });
  list.append(el('div', { class: 'wm-loading', text: 'Chargement des wallets…' }));
  menu.append(head, note, search, list);
  document.body.append(menu);
  const box = anchor.getBoundingClientRect();
  menu.style.top = Math.max(8, Math.min(window.innerHeight - 420, box.top)) + 'px';
  menu.style.left = Math.max(8, Math.min(window.innerWidth - 430, box.left - 180)) + 'px';

  let wallets = [], shown = 200;
  const fillList = () => {
    list.replaceChildren();
    const q = (search.value || '').trim().toLowerCase();
    const rows = wallets.filter((w) => !q || String(w.owner).toLowerCase().includes(q));
    if (!rows.length) {
      list.append(el('div', { class: 'wm-loading', text: wallets.length ? 'Aucun wallet ne correspond au filtre.' : 'Aucun wallet sur ce palier.' }));
      return;
    }
    const frag = document.createDocumentFragment();
    for (const w of rows.slice(0, shown)) {
      const row = el('div', { class: 'wm-row' });
      const detail = w.ts
        ? (w.tok ? fmtCompact(w.tok) + ' tokens · ' : '') + new Date(w.ts * 1000).toLocaleDateString('fr-FR')
        : 'ticks ' + (w.range || '—');
      row.append(el('span', { class: 'wm-owner', text: w.owner }),
        el('span', { class: 'wm-amount', text: fmtCompact(w.wax) + ' WAX' }),
        el('span', { class: 'wm-share', text: (w.share || 0) + '%' }),
        el('span', { class: 'wm-range', text: detail }));
      frag.append(row);
    }
    if (rows.length > shown) {
      const more = el('button', { class: 'wm-more', type: 'button', text: 'Afficher la suite (' + (rows.length - shown) + ')' });
      more.addEventListener('click', (ev) => { ev.stopPropagation(); shown += 200; fillList(); });
      frag.append(more);
    }
    list.append(frag);
  };
  search.addEventListener('input', () => { shown = 200; fillList(); });
  try {
    const data = await api('/api/lp/' + encodeURIComponent(pair) + '?side=' + r.side + '&level=' + r.level);
    if (walletMenu !== menu) return;   // menu fermé ou autre paire entre-temps
    wallets = Array.isArray(data.wallets) ? data.wallets : [];
    fillList();
  } catch (_) {
    if (walletMenu === menu) list.replaceChildren(el('div', { class: 'wm-loading', text: 'Impossible de charger la liste des wallets.' }));
  }
}
document.addEventListener('click', (e) => { if (walletMenu && !walletMenu.contains(e.target)) closeWalletMenu(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeWalletMenu(); });

function renderBook(ob, p) {
  if (bookPair !== p) {
    hideObTooltip(); closeWalletMenu(); obRows = []; bookPair = p;
    levelLimit = 200; extraLevels = { ask: [], bid: [] };
  }
  if (ob) currentOb = ob;
  const baseAsks = (ob && ob.asks) || [], baseBids = (ob && ob.bids) || [];
  const bids = baseBids.concat(extraLevels.bid || []), asks = baseAsks.concat(extraLevels.ask || []);
  const max = Math.max(1, ...bids.map((x) => x.total), ...asks.map((x) => x.total));
  obRows = [];
  const fill = (tbody, list, side) => {
    tbody.replaceChildren();
    if (!list.length) { tbody.append(el('tr', {}, el('td', { colspan: '5', class: 'empty', text: 'Carnet indisponible pour ce token' }))); return; }
    const visible = list.slice(0, levelLimit);
    visible.forEach((x, level) => {
      const idx = obRows.length;
      const amount = side === 'ask' ? x.amount : x.wax;
      obRows.push({
        side, level, price: fmtPx(x.price), total: x.total, tokens: x.totalTokens,
        count: x.walletCount || 0, wallets: x.wallets || [], poolId: ob?.poolId, source: ob?.source
      });
      const tr = el('tr', { class: side === 'ask' ? 'ask' : 'bid' });
      tr.addEventListener('mouseenter', () => showObTooltip(idx));
      tr.addEventListener('mouseleave', hideObTooltip);
      const bar = el('div', { class: 'depth ' + (side === 'ask' ? 'a' : 'b') });
      bar.style.width = Math.min(100, (Number(x.total) || 0) / max * 100) + '%';
      const btn = el('button', { class: 'wm-open', type: 'button', text: '▼', title: 'Voir tous les wallets de cette position' });
      btn.addEventListener('click', (ev) => { ev.stopPropagation(); openWalletMenu(idx, btn); });
      tr.append(el('td', { class: 'price', text: fmtPx(x.price) }),
        el('td', { text: fmtCompact(amount) }),
        el('td', {}, document.createTextNode(fmtCompact(x.total)), bar),
        el('td', { class: 'wallets', text: String(x.walletCount || 0) }),
        el('td', {}, btn));
      if (side === 'ask') tbody.prepend(tr); else tbody.append(tr);
    });
    const total = ob?.[side === 'ask' ? 'askLevels' : 'bidLevels'] || list.length;
    if (levelLimit < total) {
      const tr = el('tr', { class: 'more-levels' });
      const td = el('td', { colspan: '5' });
      const more = el('button', {
        class: 'wm-more-levels', type: 'button',
        text: 'Afficher 200 niveaux de plus (' + (total - levelLimit) + ' restants)'
      });
      more.addEventListener('click', async () => {
        more.disabled = true; more.textContent = 'Chargement…';
        try {
          const j = await api('/api/lp/' + encodeURIComponent(pair) + '?side=' + side + '&offset=' + levelLimit);
          const rows = Array.isArray(j.levels) ? j.levels : [];
          extraLevels[side] = extraLevels[side].concat(rows);
          levelLimit += rows.length || 200;
          renderBook(currentOb, bookPair);
        } catch (_) { more.disabled = false; more.textContent = 'Réessayer'; }
      });
      td.append(more); tr.append(td); tbody.append(tr);
    }
  };
  fill($('asks-body'), asks, 'ask');
  fill($('bids-body'), bids, 'bid');
  if (bids.length && asks.length) {
    const mid = (bids[0].price + asks[0].price) / 2;
    $('spread-label').textContent = 'Spread ' + fmt((asks[0].price - bids[0].price) / mid * 100, 3) + '%';
    $('mid-price').textContent = fmtPx(mid);
  } else {
    $('spread-label').textContent = 'Spread —';
    $('mid-price').textContent = ob?.livePrice ? fmtPx(ob.livePrice) : '—';
  }
  const at = ob?.at ? new Date(ob.at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '—';
  const src = ob?.source === 'alcormarket' ? 'Alcor Market' : 'Alcor AMM';
  $('book-info').textContent = src + ' · ' + (ob?.levels || 0) + ' niveaux/côté · ' + Number(ob?.walletCount || 0).toLocaleString('fr-FR') + ' ordres · ' + at;
}
async function refreshBook() {
  if (!pair) return;
  const p = pair;
  try {
    const lp = await api('/api/lp/' + encodeURIComponent(p));
    if (p !== pair) return;            // l'utilisateur a changé de paire pendant la requête
    renderBook(lp.ob, p);
  } catch (_) { $('book-info').textContent = 'Carnet indisponible'; }
}

// --- Graphique ------------------------------------------------------------
function resizeChart() {
  const c = $('chart'); const r = c.getBoundingClientRect(); const dpr = window.devicePixelRatio || 1;
  c.width = Math.max(1, Math.floor(r.width * dpr)); c.height = Math.max(1, Math.floor(r.height * dpr));
  const ctx = c.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); return { ctx, w: r.width, h: r.height };
}
function aggregate(data) {
  if (interval === '1h') return data;
  const n = interval === '4h' ? 4 : 24; const out = [];
  for (let i = 0; i < data.length; i += n) {
    const g = data.slice(i, i + n); if (!g.length) continue; const last = g[g.length - 1];
    out.push({ t: g[0].t, o: g[0].o, h: Math.max(...g.map((x) => x.h)), l: Math.min(...g.map((x) => x.l)), c: last.c, v: 0 });
  }
  return out;
}
function drawChart(data) {
  const { ctx, w, h } = resizeChart(); ctx.clearRect(0, 0, w, h);
  const series = aggregate(data);
  const legend = $('chart-legend');
  if (series.length < 2) { legend.textContent = 'Pas encore assez de relevés pour tracer le graphique (l\'historique se construit au fil du temps).'; return; }
  const pad = { l: 8, r: 78, t: 18, b: 24 }; const cw = w - pad.l - pad.r, ch = h - pad.t - pad.b;
  const hi = Math.max(...series.map((x) => x.h)), lo = Math.min(...series.map((x) => x.l)); const span = hi - lo || hi * 0.01 || 1;
  const y = (v) => pad.t + (hi - v) / span * ch; const step = cw / series.length; const bw = Math.max(2, Math.min(9, step * 0.6));
  ctx.strokeStyle = 'rgba(132,146,173,.10)'; ctx.lineWidth = 1; ctx.font = '10px Inter, sans-serif'; ctx.fillStyle = '#5d6b85'; ctx.textAlign = 'left';
  for (let i = 0; i <= 4; i++) { const yy = pad.t + ch / 4 * i; ctx.beginPath(); ctx.moveTo(pad.l, yy); ctx.lineTo(pad.l + cw, yy); ctx.stroke(); ctx.fillText(fmtPx(hi - span / 4 * i), pad.l + cw + 7, yy + 3); }
  series.forEach((c, i) => {
    const x = pad.l + step * i + step / 2; const up = c.c >= c.o;
    ctx.strokeStyle = ctx.fillStyle = up ? '#20c997' : '#ef4a5a';
    ctx.beginPath(); ctx.moveTo(x, y(c.h)); ctx.lineTo(x, y(c.l)); ctx.stroke();
    const top = y(Math.max(c.o, c.c)), bot = y(Math.min(c.o, c.c)); ctx.fillRect(x - bw / 2, top, bw, Math.max(1, bot - top));
  });
  ctx.fillStyle = '#5d6b85'; ctx.textAlign = 'center';
  for (let i = 0; i < series.length; i += Math.max(1, Math.floor(series.length / 6))) {
    const d = new Date(series[i].t * 1000);
    ctx.fillText(interval === '1d' ? d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' }) : timeOf(series[i].t), pad.l + step * i + step / 2, h - 6);
  }
  const first = series[0], last = series[series.length - 1];
  legend.textContent = 'O ' + fmtPx(first.o) + '  H ' + fmtPx(hi) + '  B ' + fmtPx(lo) + '  C ' + fmtPx(last.c) + '  · ' + interval + ' · prix en WAX';
}

async function refreshChart() {
  if (!pair) return;
  try { const c = await api('/api/candles/' + encodeURIComponent(pair)); candleData = c.candles || []; }
  catch (_) { candleData = []; }
  drawChart(candleData);
}
async function refreshAll() {
  renderHead(); renderProjects();
  renderBook(tickerOf(pair)?.ob, pair);   // affichage immédiat, puis remplacé par le vrai carnet
  await Promise.all([refreshChart(), refreshBook()]);
}
function select(p) { pair = p; refreshAll(); }

function renderStatus() {
  const label = $('live-label');
  const when = state.updatedAt ? new Date(state.updatedAt * 1000).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) : '';
  label.textContent = state.status === 'ok' ? 'Prix réels · ' + when : state.status === 'partial' ? 'Prix réels (partiel) · ' + when : state.status === 'error' ? 'Prix indisponibles' : 'Chargement…';
  const priced = state.tickers.filter((t) => t.last).length;
  $('project-count').textContent = state.projects.length + ' projets';
  $('token-count').textContent = priced + ' / ' + state.tickers.length + ' tokens avec prix';
  $('wax-usd').textContent = state.waxUsd ? '1 WAX ≈ $' + fmtPx(state.waxUsd) : '';
}

function bind() {
  $('project-search').addEventListener('input', (e) => { search = e.target.value; renderProjects(); });
  $('interval-group').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-int]'); if (!b) return; interval = b.dataset.int;
    [...e.currentTarget.children].forEach((x) => x.classList.toggle('active', x === b)); drawChart(candleData);
  });
  window.addEventListener('resize', () => drawChart(candleData));
}

async function boot() {
  bind();
  try {
    state = await api('/api/state');
    renderStatus();
    pair = 'WAXP/' + state.projects[0].tokens[0].symbol;
    await refreshAll();
    // Rafraîchissement chaque seconde : wallets/positions et graphique réel.
    setInterval(async () => {
      if (document.hidden) return;
      try {
        state = await api('/api/state'); renderStatus(); renderHead(); renderProjects();
        await Promise.all([refreshChart(), refreshBook()]);
      } catch (_) { $('live-label').textContent = 'Reconnexion…'; }
    }, 1000);
  } catch (e) {
    $('live-label').textContent = 'Hors ligne';
    $('project-list').replaceChildren(el('div', { class: 'empty', text: 'Impossible de charger les projets.' }));
  }
}
boot();
