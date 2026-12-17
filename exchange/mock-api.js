/* mock-api.js — remplace le backend server.ps1 par une API simulée 100 % navigateur.
   Permet d'héberger l'exchange sur Vercel (site statique) sans PowerShell.
   Intercepte uniquement les appels fetch('/api/...') ; tout le reste passe normalement.
   Pour le désactiver : window.WAX_MOCK_API = false avant de charger ce script. */
(function () {
  if (window.WAX_MOCK_API === false) return;

  const realFetch = window.fetch.bind(window);
  const scriptSrc = document.currentScript ? document.currentScript.src : location.href;
  const DATA_URL = new URL('data/projects.json', scriptSrc).href;

  const PALETTE = ['#7c5cff', '#2ecc71', '#ff6b4a', '#3fa9ff', '#f5b942', '#e34f35', '#00d4aa', '#ff7ac6', '#8bd450', '#4dd0e1', '#ffb74d', '#ba68c8'];
  const colorOf = (sym) => { let h = 0; for (const c of sym) h = (h * 31 + c.charCodeAt(0)) % 997; return PALETTE[h % PALETTE.length]; };
  const basePrice = (sym) => { let h = 0; for (const c of sym) h = (h * 131 + c.charCodeAt(0)) % 1000003; return round(0.15 + (h % 5000) / 18, 6); };
  const rnd = (a, b) => a + Math.random() * (b - a);
  const round = (v, d = 6) => { const m = 10 ** d; return Math.round(v * m) / m; };
  const now = () => Math.floor(Date.now() / 1000);

  let projects = [];
  const tokenMeta = { WAXP: { name: 'WAX', color: '#e34f35', precision: 4, project: 'WAX', contract: 'eosio.token' } };
  const S = {};          // état par paire
  const trades = {};     // derniers trades par paire
  const candles = {};    // bougies par paire
  const myTrades = [];
  const balances = { WAXP: 5000 };

  function newBook(mid) {
    const spread = mid * 0.0011;
    const bids = [], asks = [];
    for (let i = 0; i < 12; i++) {
      const step = mid * 0.0014 * (i + 1);
      bids.push({ price: round(mid - spread - step, 8), size: round(rnd(10, 1200), 4), total: 0 });
      asks.push({ price: round(mid + spread + step, 8), size: round(rnd(10, 1200), 4), total: 0 });
    }
    let bt = 0; bids.forEach((b) => { bt += b.size; b.total = round(bt, 4); });
    let at = 0; asks.forEach((a) => { at += a.size; a.total = round(at, 4); });
    return { bids, asks };
  }

  function newCandles(mid, count) {
    const list = [];
    let t = now() - count * 3600;
    let p = mid * 0.985;
    for (let i = 0; i < count; i++) {
      const o = p, c = o * (1 + rnd(-0.03, 0.032));
      const h = Math.max(o, c) * (1 + rnd(0, 0.01)), l = Math.min(o, c) * (1 - rnd(0, 0.01));
      list.push({ t, o: round(o, 8), h: round(h, 8), l: round(l, 8), c: round(c, 8), v: round(rnd(100, 8000), 2) });
      p = c; t += 3600;
    }
    return list;
  }

  function init(list) {
    projects = list;
    for (const p of projects) {
      for (const t of p.tokens) {
        tokenMeta[t.symbol] = {
          name: t.name, color: colorOf(t.symbol), precision: t.precision,
          project: p.name, projectId: p.id, category: p.category, contract: t.contract, website: p.website
        };
        const pair = 'WAXP/' + t.symbol;
        const mid = basePrice(t.symbol);
        S[pair] = { pair, last: mid, prev: mid, high: mid * 1.04, low: mid * 0.96, volume: rnd(5000, 250000), updated: now(), book: newBook(mid) };
        trades[pair] = [];
        candles[pair] = newCandles(mid, 72);
        balances[t.symbol] = round(rnd(10, 5000), 4);
      }
    }
    setInterval(step, 1000);
  }

  function step() {
    for (const pair in S) {
      const s = S[pair];
      s.prev = s.last;
      const drift = rnd(-0.005, 0.0052);
      s.last = round(s.last * (1 + drift), 8);
      s.high = Math.max(s.high, s.last);
      s.low = Math.min(s.low, s.last);
      s.volume += rnd(5, 600);
      s.updated = now();
      s.book = newBook(s.last);
      trades[pair].unshift({ id: Math.floor(Math.random() * 999999999), time: s.updated, price: s.last, size: round(rnd(1, 300), 4), side: drift >= 0 ? 'buy' : 'sell' });
      if (trades[pair].length > 60) trades[pair].pop();
      const c = candles[pair], i = c.length - 1;
      c[i] = { t: c[i].t, o: c[i].o, h: round(Math.max(c[i].h, s.last), 8), l: round(Math.min(c[i].l, s.last), 8), c: s.last, v: c[i].v };
    }
  }

  const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json; charset=utf-8' } });
  const fail = (msg, status = 400) => json({ ok: false, error: msg }, status);

  function swap(doc) {
    const pair = String(doc.pair || '');
    if (!S[pair]) return fail('paire inconnue');
    const side = String(doc.side || '').toLowerCase();
    const amount = Number(doc.amount);
    if (!(amount > 0)) return fail('montant invalide');
    const s = S[pair];
    const [base, quote] = pair.split('/');
    const price = side === 'buy' ? s.last * 1.0022 : s.last * 0.9978;
    const total = price * amount;
    balances[base] ??= 0; balances[quote] ??= 0;
    if (side === 'buy') {
      if (balances[quote] < total) return fail('solde WAXP insuffisant');
      balances[quote] -= total; balances[base] += amount;
    } else {
      if (balances[base] < amount) return fail('solde ' + base + ' insuffisant');
      balances[base] -= amount; balances[quote] += total;
    }
    const entry = { id: Math.floor(Math.random() * 999999999), time: now(), pair, side, amount: round(amount, 6), price: round(price, 8), total: round(total, 6), tx: 'demo-' + Math.random().toString(16).slice(2, 14) };
    myTrades.unshift(entry);
    if (myTrades.length > 200) myTrades.pop();
    return json({ ok: true, trade: entry, balances });
  }

  const ready = realFetch(DATA_URL)
    .then((r) => r.text())
    .then((txt) => init(JSON.parse(txt.replace(/^\uFEFF/, ''))));

  window.fetch = async function (input, init) {
    const url = typeof input === 'string' ? input : input.url;
    const u = new URL(url, location.href);
    if (!u.pathname.startsWith('/api/')) return realFetch(input, init);
    await ready;
    const method = ((init && init.method) || 'GET').toUpperCase();
    const path = decodeURIComponent(u.pathname);

    if (method === 'POST' && path === '/api/swap') {
      let doc = null;
      try { doc = JSON.parse(init.body); } catch (_) { return fail('Corps JSON invalide'); }
      return swap(doc);
    }
    if (path === '/api/state') {
      const tickers = Object.keys(S).map((p) => {
        const s = S[p];
        const chg = s.prev ? (s.last - s.prev) / s.prev * 100 : 0;
        return { pair: p, last: s.last, change: round(chg, 2), high: s.high, low: s.low, volume: round(s.volume, 2) };
      });
      return json({ chain: 'WAX', dex: 'WAX Project Exchange', projects, tokens: tokenMeta, tickers, balances, myTrades, serverTime: now() });
    }
    const m = path.match(/^\/api\/(book|candles|trades|history)\/(.+)$/);
    if (m && S[m[2]]) {
      const pair = m[2];
      if (m[1] === 'book') return json({ pair, book: S[pair].book, last: S[pair].last, updated: S[pair].updated });
      if (m[1] === 'candles') return json({ pair, candles: candles[pair] });
      if (m[1] === 'trades') return json({ pair, trades: trades[pair] });
      return json({ pair, trades: myTrades.filter((t) => t.pair === pair) });
    }
    return new Response('404 - API introuvable', { status: 404 });
  };
})();
