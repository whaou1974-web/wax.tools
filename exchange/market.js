/* market.js — données de marché RÉELLES pour l'Exchange multi-projets WAX (lecture seule).
   Sources (les mêmes que l'onglet Swap WAX) :
   1. Relevés de prix wax.tools (Edge Function "ticks" : pools Alcor lus sur la chaîne, un relevé toutes les 5 min) ;
   2. à défaut, lecture directe des pools Alcor sur la chaîne WAX (RPC publique) pour les tokens hors du top 60.
   Aucun prix inventé : un token sans pool Alcor liquide (≥ 10 WAX) avec CE contrat n'a pas de prix.
   Le script intercepte seulement fetch('/api/state') et fetch('/api/candles/<paire>'), puis laisse passer tout le reste. */
(function () {
  if (window.WAX_REAL_API === false) return;

  const realFetch = window.fetch.bind(window);
  const scriptSrc = document.currentScript ? document.currentScript.src : location.href;
  const DATA_URL = new URL('data/projects.json', scriptSrc).href;

  // Clé "anon" publique par conception (même valeur que dans index.html) : lecture de données publiques uniquement.
  const SB = {
    url: 'https://lycgvwhmempudmgwayyr.supabase.co',
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx5Y2d2d2htZW1wdWRtZ3dheXlyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTczNjQ5OTksImV4cCI6MjExMjk0MDk5OX0.aVqiLYuoiTC9Ojj3UkfIoi6GS0Mkrg2M-kDCy7evHoo'
  };
  const RPC = 'https://wax.greymass.com';
  const SWAP = 'swap.alcor';
  const WAX = 'wax-eosio.token';
  const STABLES = new Set(['USDC', 'WAXUSDC', 'USDT']);
  const KEY = /^[a-z]{1,7}-[a-z1-5.]{1,12}$/;
  const PALETTE = ['#7c5cff', '#2ecc71', '#ff6b4a', '#3fa9ff', '#f5b942', '#e34f35', '#00d4aa', '#ff7ac6', '#8bd450', '#4dd0e1', '#ffb74d', '#ba68c8'];
  const colorOf = (sym) => { let h = 0; for (const c of sym) h = (h * 31 + c.charCodeAt(0)) % 997; return PALETTE[h % PALETTE.length]; };
  const now = () => Math.floor(Date.now() / 1000);

  let projects = [];
  const meta = {};                 // symbole -> infos du registre
  let latest = new Map();          // clé -> {p: prix en WAX, u: WAX en USD}
  let pools = { px: new Map(), liq: new Map(), bySym: new Map(), waxUsd: null, poolByKey: new Map() };
  let waxUsd = null;
  let status = 'loading';          // loading | ok | partial | error
  let updatedAt = 0;
  let poolsAt = 0;                 // dernière lecture complète des pools (coûteuse : au plus toutes les 10 min)
  const hist = new Map();          // clé -> {at, rows:[{t, w}]}
  const histBusy = new Map();
  // Vrais wallets Alcor (table "positions", scope = id du pool). Cache court, une seule paire interrogée à la fois.
  const positionsCache = new Map();
  const positionsBusy = new Map();
  const poolLiveCache = new Map();  // tick courant, lu chaque seconde
  const poolLiveBusy = new Map();
  const levelWalletsCache = new Map(); // paire -> tous les wallets de chaque palier
  // Carnet d'ordres central Alcor Market (contrat alcordexmain, tables buyorder/sellorder).
  const CLOB = 'alcordexmain';
  let clobMarkets = null;
  const clobCache = new Map();     // id du marché -> {at, orders}
  const clobBusy = new Map();
  const clobAt = { markets: 0 };

  const keyOf = (t) => (t.symbol + '-' + t.contract).toLowerCase();

  async function getJson(url, opts) {
    const r = await realFetch(url, opts);
    if (!r.ok) throw new Error('http ' + r.status);
    return r.json();
  }
  const sbHeaders = { Authorization: 'Bearer ' + SB.anonKey, apikey: SB.anonKey };

  async function loadLatest() {
    const j = await getJson(SB.url + '/functions/v1/ticks?latest=1', { headers: sbHeaders, cache: 'no-store' });
    if (!Array.isArray(j)) throw new Error('réponse inattendue');
    const m = new Map(); let wu = null;
    for (const x of j) {
      if (typeof x.token === 'string' && KEY.test(x.token) && x.price_wax > 0) {
        m.set(x.token, { p: x.price_wax });
        if (x.wax_usd > 0) wu = x.wax_usd;
      }
    }
    if (!m.size) throw new Error('aucun relevé');
    latest = m; waxUsd = wu || waxUsd;
  }

  const parseAsset = (s) => { const [q, sym] = String(s).split(' '); return { amount: parseFloat(q), dec: (q.split('.')[1] || '').length, sym }; };

  // Même calcul que loadMarket() dans index.html : prix = (sqrtPriceX64 / 2^64)^2, corrigé des décimales
  async function loadPools() {
    let rows = [], more = true, lower = '', pages = 0;
    while (more && pages++ < 40) {
      const r = await getJson(RPC + '/v1/chain/get_table_rows', {
        method: 'POST', signal: AbortSignal.timeout(20000),
        body: JSON.stringify({ code: SWAP, scope: SWAP, table: 'pools', json: true, limit: 500, lower_bound: lower })
      });
      if (!Array.isArray(r.rows)) throw new Error('lecture des pools impossible');
      rows = rows.concat(r.rows); more = !!r.more; lower = r.next_key;
    }
    const bw = new Map(), bs = new Map(), bySym = new Map(); let wu = null;
    const poolByKey = new Map();   // clé token -> {id, liq} du plus gros pool WAX (sert à lire les wallets)
    for (const p of rows) {
      if (p.active === false || !p.currSlot || !p.currSlot.sqrtPriceX64) continue;
      const a = parseAsset(p.tokenA.quantity), b = parseAsset(p.tokenB.quantity);
      const ka = (a.sym + '-' + p.tokenA.contract).toLowerCase(), kb = (b.sym + '-' + p.tokenB.contract).toLowerCase();
      for (const [sym, k] of [[a.sym, ka], [b.sym, kb]]) { if (!bySym.has(sym)) bySym.set(sym, new Set()); bySym.get(sym).add(k); }
      const aWax = kb === WAX && b.amount > 0, bWax = ka === WAX && a.amount > 0;
      if (aWax || bWax) {
        const k = aWax ? ka : kb, liq = aWax ? b.amount : a.amount;
        const old = poolByKey.get(k);
        if (!old || liq > old.liq) poolByKey.set(k, {
          id: p.id, liq,
          tick: Number(p.currSlot.tick) || 0,
          spacing: Number(p.tickSpacing) || 60,
          decA: a.dec, decB: b.dec,
          tokenIsA: !bWax  // false si tokenA = WAX : le token visé est alors tokenB
        });
      }
      const sp = Number(BigInt(p.currSlot.sqrtPriceX64)) / 2 ** 64;
      const bPerA = sp * sp * 10 ** (a.dec - b.dec);
      if (!(bPerA > 0) || !isFinite(bPerA)) continue;
      for (const d of [{ kx: ka, ky: kb, y: b, price: bPerA }, { kx: kb, ky: ka, y: a, price: 1 / bPerA }]) {
        if (!(d.y.amount > 0)) continue;
        // Seuil 10 WAX (au lieu de 50) : les pools DOV n'ont qu'environ 20 WAX de liquidité.
        if (d.ky === WAX && d.y.amount >= 10) { const x = bw.get(d.kx); if (!x || d.y.amount > x.liq) bw.set(d.kx, { v: d.price, liq: d.y.amount }); }
        if (STABLES.has(d.y.sym) && d.y.amount >= 10) {
          if (d.kx === WAX) { if (!wu || d.y.amount > wu.liq) wu = { v: d.price, liq: d.y.amount }; }
          else { const x = bs.get(d.kx); if (!x || d.y.amount > x.liq) bs.set(d.kx, { v: d.price, liq: d.y.amount }); }
        }
      }
    }
    const wuv = wu && wu.v > 0.001 && wu.v < 10 ? wu.v : null;
    const px = new Map();
    for (const [k, v] of bw) px.set(k, v.v);
    if (wuv) for (const [k, v] of bs) if (!px.has(k)) px.set(k, v.v / wuv);
    pools = { px, liq: new Map([...bw].map(([k, v]) => [k, v.liq])), bySym, waxUsd: wuv, poolByKey };
    if (!waxUsd && wuv) waxUsd = wuv;
  }

  // Lit une seule ligne du pool (tick courant) : une requête légère par seconde.
  // C'est le tick qui fait bouger le carnet en temps réel ; les positions changent
  // beaucoup moins souvent et sont lues moins fréquemment pour éviter le HTTP 420.
  async function loadPool(poolId) {
    if (poolId == null) return null;
    const c = poolLiveCache.get(poolId);
    if (c && Date.now() - c.at < 1000) return c.row;
    if (poolLiveBusy.has(poolId)) return poolLiveBusy.get(poolId);
    const p = (async () => {
      try {
        const j = await getJson(RPC + '/v1/chain/get_table_rows', {
          method: 'POST', signal: AbortSignal.timeout(8000),
          body: JSON.stringify({ code: SWAP, scope: SWAP, table: 'pools', json: true, limit: 1, lower_bound: poolId, upper_bound: poolId })
        });
        const row = Array.isArray(j.rows) ? j.rows[0] : null;
        if (row) poolLiveCache.set(poolId, { at: Date.now(), row });
        return row || c?.row || null;
      } catch (_) { return c?.row || null; }
      finally { poolLiveBusy.delete(poolId); }
    })();
    poolLiveBusy.set(poolId, p);
    return p;
  }

  // Lit les positions Alcor d'un pool (owner = wallet). Cache 10 secondes :
  // assez réactif pour l'utilisateur, sans saturer le nœud WAX.
  async function loadPositions(poolId) {
    if (poolId == null) return [];
    const c = positionsCache.get(poolId);
    if (c && Date.now() - c.at < 10000) return c.rows;
    if (positionsBusy.has(poolId)) return positionsBusy.get(poolId);
    const p = (async () => {
      try {
        let rows = [], more = true, lower = '';
        for (let page = 0; more && page < 20; page++) {
          const j = await getJson(RPC + '/v1/chain/get_table_rows', {
            method: 'POST', signal: AbortSignal.timeout(12000),
            body: JSON.stringify({ code: SWAP, scope: String(poolId), table: 'positions', json: true, limit: 200, lower_bound: lower })
          });
          if (!Array.isArray(j.rows)) break;
          rows = rows.concat(j.rows); more = !!j.more; lower = j.next_key;
        }
        const clean = rows.map((x) => ({
          owner: x.owner, liq: Number(x.liquidity) || 0,
          tickLower: x.tickLower, tickUpper: x.tickUpper
        })).filter((x) => x.owner && x.liq > 0).sort((a, b) => b.liq - a.liq);
        positionsCache.set(poolId, { at: Date.now(), rows: clean });
        return clean;
      } catch (_) { return c ? c.rows : []; }
      finally { positionsBusy.delete(poolId); }
    })();
    positionsBusy.set(poolId, p);
    return p;
  }

  // Marchés Alcor Market : un id par paire, utilisé comme scope des tables d'ordres.
  async function loadClobMarkets() {
    if (clobMarkets && Date.now() - clobAt.markets < 1800000) return clobMarkets;
    let rows = [], more = true, lower = '';
    for (let page = 0; more && page < 10; page++) {
      const j = await getJson(RPC + '/v1/chain/get_table_rows', {
        method: 'POST', signal: AbortSignal.timeout(15000),
        body: JSON.stringify({ code: CLOB, scope: CLOB, table: 'markets', json: true, limit: 500, lower_bound: lower })
      });
      if (!Array.isArray(j.rows)) break;
      rows = rows.concat(j.rows); more = !!j.more; lower = j.next_key;
    }
    const map = new Map();
    for (const m of rows) for (const e of [m.base_token, m.quote_token]) {
      if (!e) continue;
      const parts = String(e.sym || '').split(',');
      if (!parts[1]) continue;
      const k = (parts[1] + '-' + e.contract).toLowerCase();
      if (!map.has(k)) map.set(k, { id: m.id, dec: Number(parts[0]) || 0, frozen: !!m.frozen });
    }
    clobMarkets = map; clobAt.markets = Date.now();
    return map;
  }

  // Tous les ordres d'un marché (buyorder = achat du token, sellorder = vente).
  // Cache 10 s pour les gros carnets (TLM, FWF), 5 s pour les autres, une seule paire à la fois.
  function clobTtlMs(sym) {
    return (sym === 'TLM' || sym === 'FWF') ? 10000 : 5000;
  }
  async function loadClobOrders(marketId, sym) {
    const c = clobCache.get(marketId);
    if (c && Date.now() - c.at < clobTtlMs(sym)) return c.orders;
    if (clobBusy.has(marketId)) return clobBusy.get(marketId);
    const p = (async () => {
      const orders = [];
      try {
        for (const [table, side] of [['buyorder', 'bid'], ['sellorder', 'ask']]) {
          let more = true, lower = '', pages = 0;
          while (more && pages++ < 12) {
            const j = await getJson(RPC + '/v1/chain/get_table_rows', {
              method: 'POST', signal: AbortSignal.timeout(12000),
              body: JSON.stringify({ code: CLOB, scope: String(marketId), table, json: true, limit: 500, lower_bound: lower })
            });
            if (!Array.isArray(j.rows)) break;
            for (const o of j.rows) {
              const b = parseAsset(o.bid), a = parseAsset(o.ask);
              const wax = b.sym === 'WAX' ? b : (a.sym === 'WAX' ? a : null);
              const tok = b.sym === 'WAX' ? a : (a.sym === 'WAX' ? b : null);
              if (!wax || !tok || !(wax.amount > 0) || !(tok.amount > 0)) continue;
              orders.push({
                side, owner: o.account, wax: wax.amount, tok: tok.amount,
                price: wax.amount / tok.amount, ts: Number(o.timestamp) || 0
              });
            }
            more = !!j.more; lower = j.next_key;
          }
        }
        clobCache.set(marketId, { at: Date.now(), orders });
        return orders;
      } catch (_) { return c ? c.orders : []; }
      finally { clobBusy.delete(marketId); }
    })();
    clobBusy.set(marketId, p);
    return p;
  }

  // Agrégation par niveau de prix : chaque niveau conserve TOUS ses ordres/wallets.
  function buildClobBook(orders, symbol, pair, poolId, livePrice) {
    const groups = { ask: new Map(), bid: new Map() };
    for (const o of orders) {
      const key = o.price.toPrecision(9);
      let g = groups[o.side].get(key);
      if (!g) { g = { price: o.price, wax: 0, tok: 0, wallets: [] }; groups[o.side].set(key, g); }
      g.wax += o.wax; g.tok += o.tok;
      g.wallets.push({ owner: o.owner, wax: Math.round(o.wax * 100) / 100, tok: Math.round(o.tok * 100) / 100, ts: o.ts });
    }
    const fmtAmt = (v) => Math.round(v * 100) / 100;
    const make = (list, side) => {
      let cum = 0, cumTok = 0;
      return list.map((g) => {
        cum += g.wax; cumTok += g.tok;
        g.wallets.sort((a, b) => b.wax - a.wax);
        const all = g.wallets.map((w) => ({ ...w, share: g.wax > 0 ? Math.round(w.wax / g.wax * 10000) / 100 : 0 }));
        return {
          price: Number(g.price.toPrecision(9)), amount: fmtAmt(side === 'ask' ? g.tok : g.wax),
          wax: fmtAmt(g.wax), total: fmtAmt(cum), totalTokens: fmtAmt(cumTok),
          wallets: all.slice(0, 8), all, walletCount: all.length
        };
      });
    };
    const asks = make([...groups.ask.values()].sort((a, b) => a.price - b.price), 'ask');
    const bids = make([...groups.bid.values()].sort((a, b) => b.price - a.price), 'bid');
    const strip = (arr) => arr.map(({ all, ...rest }) => rest);
    const stripped = { asks: strip(asks), bids: strip(bids) };
    levelWalletsCache.set(pair, {
      asks: asks.map((x) => x.all), bids: bids.map((x) => x.all),
      levels: stripped, at: Date.now()
    });
    return {
      bids: stripped.bids.slice(0, 200), asks: stripped.asks.slice(0, 200),
      symbol, source: 'alcormarket', poolId,
      levels: Math.max(bids.length, asks.length), askLevels: asks.length, bidLevels: bids.length,
      shown: Math.min(200, Math.max(bids.length, asks.length)),
      walletCount: orders.length, livePrice, at: Date.now()
    };
  }

  // Vrai profondeur Alcor AMM (repli si la paire n'a pas de marché Alcor Market).
  // Formule AMM concentrée : A = L*(1/√P0 - 1/√P1), B = L*(√P1 - √P0).
  const DEPTH_LEVELS = 40;      // niveaux affichés de chaque côté
  const TICKS_PER_LEVEL = 5;    // regroupement des ticks (5 * tickSpacing)
  function buildDepth(info, positions, liveRow, pair) {
    if (!info || !positions.length) return { bids: [], asks: [], poolId: info?.id || null, walletCount: 0 };
    const decA = info.decA ?? 4, decB = info.decB ?? 8;
    const tokenIsA = info.tokenIsA !== false;   // true : tokenA est le token, tokenB est WAX
    let tick = info.tick;
    if (liveRow?.currSlot?.tick != null) tick = Number(liveRow.currSlot.tick) || 0;
    const spacing = Number(liveRow?.tickSpacing) || info.spacing || 60;
    const step = spacing * TICKS_PER_LEVEL;
    const raw = (t) => Math.pow(1.0001, t);
    const human = (t) => raw(t) * Math.pow(10, decA - decB);
    const priceAt = (t) => {
      const h = human(t);
      return tokenIsA ? h : (h > 0 ? 1 / h : 0);
    };
    const fmtAmt = (v) => Math.round(v * 100) / 100;

    // Un palier [t0,t1) : A = L*(1/√P0-1/√P1), B = L*(√P1-√P0).
    // Au-dessus du tick courant la pool vend A, en dessous elle vend B.
    const side = (t0, wantToken) => {
      const t1 = t0 + step, r0 = raw(t0), r1 = raw(t1);
      const price = priceAt(t0 + step / 2);
      // ask = on vend le token, bid = on vend des WAX. La direction des ticks
      // dépend de la place du token dans la paire (tokenA ou tokenB).
      const tokenAmtOf = (a, b) => (tokenIsA ? a : b);
      const waxAmtOf = (a, b) => (tokenIsA ? b : a);
      const wallets = [];
      let totalToken = 0, totalWax = 0, count = 0;
      for (const p of positions) {
        if (!(p.tickLower <= t0 && p.tickUpper > t0)) continue;
        const L = p.liq;
        const a = L * (1 / Math.sqrt(r0) - 1 / Math.sqrt(r1)) / (10 ** decA);
        const b = L * (Math.sqrt(r1) - Math.sqrt(r0)) / (10 ** decB);
        const amount = wantToken ? tokenAmtOf(a, b) : waxAmtOf(a, b);
        if (!(amount > 0)) continue;
        const wax = wantToken ? amount * price : amount;
        totalToken += wantToken ? amount : 0; totalWax += wax; count++;
        wallets.push({
          owner: p.owner, amount: fmtAmt(amount), wax: fmtAmt(wax), liq: L,
          range: p.tickLower + ' → ' + p.tickUpper
        });
      }
      wallets.sort((x, y) => y.wax - x.wax);
      const all = wallets.map((w) => ({
        owner: w.owner, amount: w.amount, wax: w.wax, liq: w.liq,
        share: totalWax > 0 ? Math.round(w.wax / totalWax * 10000) / 100 : 0,
        range: w.range
      }));
      return {
        price: Number(price.toPrecision(8)),
        amount: fmtAmt(totalToken),          // quantité de tokens au palier
        wax: fmtAmt(totalWax),               // valeur en WAX au palier
        wallets: all.slice(0, 8),            // aperçu ; la liste complète est dans /api/lp?...
        all,
        walletCount: count
      };
    };

    const asks = [], bids = [], fullAsks = [], fullBids = [];
    let ca = 0, cb = 0, caTok = 0, cbTok = 0;
    const dirAsk = tokenIsA ? 1 : -1, dirBid = -dirAsk;
    for (let i = 0; i < DEPTH_LEVELS; i++) {
      const a = side(tick + dirAsk * i * step, true);
      fullAsks.push(a.all); delete a.all;
      ca += a.wax; caTok += a.amount; a.total = fmtAmt(ca); a.totalTokens = fmtAmt(caTok); asks.push(a);
      const b = side(tick + dirBid * (i + 1) * step, false);
      fullBids.push(b.all); delete b.all;
      cb += b.wax; cbTok += b.amount; b.total = fmtAmt(cb); b.totalTokens = fmtAmt(cbTok); bids.push(b);
    }
    if (pair) levelWalletsCache.set(pair, { asks: fullAsks, bids: fullBids, at: Date.now() });
    return {
      bids, asks, poolId: info.id, walletCount: positions.length, levels: DEPTH_LEVELS,
      tick, livePrice: Number(priceAt(tick).toPrecision(8)), at: Date.now()
    };
  }

  // Carnet de repli si aucun tick/position n'est lisible : on ne garde que le prix réel.
  function deriveOrderBook(key, price) {
    if (!(price > 0)) return null;
    const levels = 5, depth = 0.05;
    const bids = [], asks = [];
    let cb = 0, ca = 0;
    for (let i = 1; i <= levels; i++) {
      const r = 1 + depth * (i / levels);
      const bp = Number((price / r).toPrecision(6));
      const ap = Number((price * r).toPrecision(6));
      if (bp > 0) { cb += price * r * r; bids.push({ price: bp, total: Math.round(cb * 100) / 100 }); }
      if (ap > 0) { ca += price / (r * r); asks.push({ price: ap, total: Math.round(ca * 100) / 100 }); }
    }
    return { bids, asks, poolId: pools.poolByKey?.get(key)?.id || null };
  }

  // Historique d'un token (relevés toutes les 5 min ; moyennes par tranche de 30 min au-delà de 24 h)
  async function loadHistory(key) {
    const c = hist.get(key);
    if (c && Date.now() - c.at < 300000) return c.rows;   // un relevé toutes les 5 min côté serveur
    if (!KEY.test(key)) return [];
    if (histBusy.has(key)) return histBusy.get(key);
    const p = (async () => {
      try {
        const j = await getJson(SB.url + '/functions/v1/ticks?token=' + encodeURIComponent(key) + '&hours=168', { headers: sbHeaders });
        const rows = Array.isArray(j) ? j.filter((x) => x.price_wax > 0).map((x) => ({ t: Math.floor(Date.parse(x.ts) / 1000), w: x.price_wax })).filter((x) => x.t > 0) : [];
        hist.set(key, { at: Date.now(), rows });
        return rows;
      } catch (_) { return c ? c.rows : []; }
      finally { histBusy.delete(key); }
    })();
    histBusy.set(key, p);
    return p;
  }

  function candlesFrom(rows) {
    const buckets = new Map();
    for (const r of rows) {
      const h = Math.floor(r.t / 3600) * 3600;
      const b = buckets.get(h);
      if (!b) buckets.set(h, { t: h, o: r.w, h: r.w, l: r.w, c: r.w, v: 0 });
      else { b.h = Math.max(b.h, r.w); b.l = Math.min(b.l, r.w); b.c = r.w; }
    }
    return [...buckets.values()].sort((a, b) => a.t - b.t);
  }

  function stats24(rows) {
    const since = now() - 86400;
    const w = rows.filter((r) => r.t >= since);
    if (w.length < 2) return null;
    const first = w[0].w, last = w[w.length - 1].w;
    return { change: (last - first) / first * 100, high: Math.max(...w.map((r) => r.w)), low: Math.min(...w.map((r) => r.w)), lastTs: w[w.length - 1].t };
  }

  function ticker(p, t) {
    const key = keyOf(t), pair = 'WAXP/' + t.symbol;
    let price = 0, source = null;
    if (latest.has(key)) { price = latest.get(key).p; source = 'releves'; }
    else if (pools.px.has(key)) { price = pools.px.get(key); source = 'pools'; }
    const st = hist.has(key) ? stats24(hist.get(key).rows) : null;
    const dupes = [...(pools.bySym.get(t.symbol) || [])].filter((k) => k !== key).slice(0, 4).map((k) => k.slice(t.symbol.length + 1));
    return {
      pair, key, last: price, usd: price && waxUsd ? price * waxUsd : null, source,
      change: st ? st.change : null, high: st ? st.high : null, low: st ? st.low : null,
      lastTs: st ? st.lastTs : null, liq: pools.liq.get(key) ?? null, dupes,
      ob: deriveOrderBook(key, price)
    };
  }

  const tickerOf = (pair) => {
    for (const p of projects) for (const t of p.tokens) if ('WAXP/' + t.symbol === pair) return ticker(p, t);
    return null;
  };

  function buildState() {
    const tickers = [];
    for (const p of projects) for (const t of p.tokens) tickers.push(ticker(p, t));
    return { chain: 'WAX', status, updatedAt, waxUsd, projects, tokens: meta, tickers, serverTime: now() };
  }

  async function warmHistories() {
    const keys = [...meta.__keys].filter((k) => latest.has(k));
    let i = 0;
    await Promise.all(Array.from({ length: 4 }, async () => { while (i < keys.length) await loadHistory(keys[i++]); }));
  }

  async function refresh() {
    let ok = false;
    try { await loadLatest(); ok = true; } catch (_) { /* repli sur les pools */ }
    // Charger les pools au démarrage : leurs IDs servent à lire les wallets Alcor.
    const needPools = !pools.poolByKey || pools.poolByKey.size === 0;
    const missing = projects.some((p) => p.tokens.some((t) => !latest.has(keyOf(t))));
    if ((needPools || missing || !ok) && Date.now() - poolsAt > 600000) { poolsAt = Date.now(); try { await loadPools(); ok = true; } catch (_) { /* silencieux */ } }
    else if (!ok && pools.px.size) ok = true;
    status = ok ? (projects.every((p) => p.tokens.every((t) => latest.has(keyOf(t)) || pools.px.has(keyOf(t)))) ? 'ok' : 'partial') : 'error';
    if (ok) updatedAt = now();
  }

  const ready = (async () => {
    const txt = await (await realFetch(DATA_URL)).text();
    projects = JSON.parse(txt.replace(/^\uFEFF/, ''));
    Object.defineProperty(meta, '__keys', { value: new Set(), enumerable: false });
    for (const p of projects) for (const t of p.tokens) {
      const key = keyOf(t);
      meta.__keys.add(key);
      meta[t.symbol] = { name: t.name, color: colorOf(t.symbol), precision: t.precision, project: p.name, projectId: p.id, category: p.category, contract: t.contract, website: p.website, key };
    }
    meta.WAXP = { name: 'WAX', color: '#e34f35', precision: 8, project: 'WAX', contract: 'eosio.token', key: WAX };
    await refresh();
    warmHistories();
    setInterval(() => { if (!document.hidden) refresh().then(warmHistories); }, 60000);
  })();

  const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json; charset=utf-8' } });

  window.fetch = async function (input, init) {
    const url = typeof input === 'string' ? input : input.url;
    const u = new URL(url, location.href);
    if (!u.pathname.startsWith('/api/')) return realFetch(input, init);
    try { await ready; } catch (_) { return json({ error: 'registre introuvable' }, 500); }
    const path = decodeURIComponent(u.pathname);
    if (path === '/api/state') return json(buildState());
    // Vrai carnet de la paire affichée : ordres Alcor Market (alcordexmain) si le
    // marché existe, sinon profondeur AMM. Une seule paire lue à la fois, cache 10 s.
    const lp = path.match(/^\/api\/lp\/(WAXP\/[A-Z]{1,7})$/);
    if (lp) {
      const sym = lp[1].slice(5), info = meta[sym];
      if (!info || sym === 'WAXP') return json({ pair: lp[1], ob: null });
      const [markets, fallback] = await Promise.all([
        loadClobMarkets().catch(() => null), Promise.resolve(tickerOf(lp[1]))
      ]);
      const market = markets?.get(info.key.toLowerCase());
      const poolInfo = pools.poolByKey?.get(info.key);
      if (!market && !poolInfo) return json({ pair: lp[1], ob: null });
      const livePrice = fallback?.last || 0;

      const build = async () => {
        if (market) {
          const orders = await loadClobOrders(market.id, sym);
          if (orders.length) return buildClobBook(orders, sym, lp[1], market.id, livePrice);
        }
        if (poolInfo) {
          const [rows, liveRow] = await Promise.all([loadPositions(poolInfo.id), loadPool(poolInfo.id)]);
          if (rows.length) {
            const ob = buildDepth(poolInfo, rows, liveRow, lp[1]);
            ob.symbol = sym; ob.live = !!liveRow; return ob;
          }
        }
        return deriveOrderBook(info.key, livePrice);
      };

      // Niveaux suivants du carnet (pagination), sans relire les ordres.
      const sideQ = u.searchParams.get('side'), levelQ = Number(u.searchParams.get('level'));
      const offsetQ = u.searchParams.get('offset');
      if ((sideQ === 'ask' || sideQ === 'bid') && offsetQ !== null && Number.isInteger(Number(offsetQ))) {
        let c = levelWalletsCache.get(lp[1]);
        if (!c) await build();
        c = levelWalletsCache.get(lp[1]);
        const all = c?.levels?.[sideQ === 'ask' ? 'asks' : 'bids'] || [];
        const off = Math.max(0, Number(offsetQ));
        return json({ pair: lp[1], side: sideQ, offset: off, levels: all.slice(off, off + 200), total: all.length });
      }
      // Liste complète d'un palier, demandée par le menu déroulant.
      if ((sideQ === 'ask' || sideQ === 'bid') && Number.isInteger(levelQ) && levelQ >= 0) {
        let c = levelWalletsCache.get(lp[1]);
        if (!c) await build();
        c = levelWalletsCache.get(lp[1]);
        const list = c?.[sideQ === 'ask' ? 'asks' : 'bids']?.[levelQ] || [];
        return json({ pair: lp[1], side: sideQ, level: levelQ, wallets: list, count: list.length, at: c?.at || 0 });
      }

      const ob = await build();
      return json({ pair: lp[1], ob, walletCount: ob?.walletCount || 0, at: Date.now() });
    }
    const m = path.match(/^\/api\/candles\/(WAXP\/[A-Z]{1,7})$/);
    if (m) {
      const sym = m[1].slice(5), info = meta[sym];
      if (!info || sym === 'WAXP') return new Response('404', { status: 404 });
      const rows = await loadHistory(info.key);
      return json({ pair: m[1], candles: candlesFrom(rows) });
    }
    return new Response('404 - API introuvable', { status: 404 });
  };
})();
