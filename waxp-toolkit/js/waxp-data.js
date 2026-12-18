/* WAXP Toolkit — couche de données publiques.
   Sources : Alcor (tokens/prix), CoinGecko (variation WAX 24h),
   Hyperion EOSphere (actions WAX), AtomicAssets (NFT), RPC WAX (comptes).
   Aucune valeur n'est inventée : en cas d'échec, les modules affichent « — ». */

window.WAXP_LIVE = (() => {
  const ENDPOINTS = {
    alcorTokens: 'https://api.alcor.exchange/v2/tokens?chain=wax',
    coingeckoWax: 'https://api.coingecko.com/api/v3/simple/price?ids=wax&vs_currencies=usd&include_24hr_change=true',
    hyperion: 'https://wax.eosphere.io/v2/history',
    atomic: 'https://wax.api.atomicassets.io/atomicassets/v1',
    rpc: 'https://wax.greymass.com'
  };

  let tokensCache = null;
  let tokensPromise = null;
  let tokensAt = 0;
  let quoteCache = null;
  let quotePromise = null;
  let quoteAt = 0;

  function normalizeSym(s) {
    const v = String(s || '').toUpperCase();
    return v === 'WAX' ? 'WAXP' : v;
  }

  async function getJSON(url, options = {}) {
    const controller = new AbortController();
    const timeout = options.timeout || 9000;
    const timer = setTimeout(() => controller.abort(), timeout);
    const method = options.method || 'GET';
    try {
      const res = await fetch(url, {
        method,
        headers: options.body ? { 'Content-Type': 'application/json' } : undefined,
        body: options.body ? JSON.stringify(options.body) : undefined,
        signal: controller.signal
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  function mapToken(t) {
    return {
      id: t.id || '',
      symbol: normalizeSym(t.symbol),
      raw_symbol: t.symbol,
      contract: t.contract,
      decimals: t.decimals,
      usd_price: Number(t.usd_price) || 0,
      score: Number(t.score) || 0,
      trusted: !!(t.is_trusted || t.trusted),
      scam: !!(t.is_scam || t.scam),
      cmc_id: t.cmc_id || null
    };
  }

  /* Charge les prix Alcor en direct et met à jour le référentiel déjà chargé
     par wax-tokens.js (les objets sont modifiés sur place pour conserver les index). */
  async function loadTokens(force = false) {
    if (tokensCache && !force && Date.now() - tokensAt < 60000) return tokensCache;
    if (tokensPromise) return tokensPromise;
    tokensPromise = getJSON(ENDPOINTS.alcorTokens).then(arr => {
      if (!Array.isArray(arr)) throw new Error('Réponse Alcor invalide');
      tokensCache = arr.map(mapToken);
      tokensAt = Date.now();
      const byKey = new Map();
      tokensCache.forEach(t => byKey.set(t.raw_symbol + '@' + t.contract, t));
      (window.WAX_TOKENS || []).forEach(t => {
        const live = byKey.get(t.symbol + '@' + t.contract);
        if (live) {
          t.usd_price = live.usd_price;
          t.score = live.score;
          t.trusted = live.trusted;
          t.scam = live.scam;
        }
      });
      return tokensCache;
    }).finally(() => { tokensPromise = null; });
    return tokensPromise;
  }

  async function loadWaxQuote(force = false) {
    if (quoteCache && !force && Date.now() - quoteAt < 60000) return quoteCache;
    if (quotePromise) return quotePromise;
    quotePromise = getJSON(ENDPOINTS.coingeckoWax).then(data => {
      const wax = data && data.wax;
      if (!wax || !Number.isFinite(Number(wax.usd))) throw new Error('Réponse CoinGecko invalide');
      quoteCache = {
        usd: Number(wax.usd),
        usd_24h_change: Number.isFinite(Number(wax.usd_24h_change)) ? Number(wax.usd_24h_change) : null
      };
      quoteAt = Date.now();
      return quoteCache;
    }).catch(() => {
      quoteCache = null;
      return null;
    }).finally(() => { quotePromise = null; });
    return quotePromise;
  }

  function allTokens() {
    return tokensCache || window.WAX_TOKENS || [];
  }

  function findToken(symbol, contract) {
    const sym = normalizeSym(symbol);
    const list = allTokens();
    const found = list.find(t => t.contract === contract && normalizeSym(t.symbol) === sym)
      || list.find(t => normalizeSym(t.symbol) === sym && t.usd_price > 0 && t.trusted && !t.scam)
      || list.find(t => normalizeSym(t.symbol) === sym && t.usd_price > 0)
      || list.find(t => normalizeSym(t.symbol) === sym);
    if (!found && sym === 'WAXP') return list.find(t => t.symbol === 'WAX' && t.contract === 'eosio.token') || null;
    return found || null;
  }

  function tokenPrice(symbol, contract) {
    const t = findToken(symbol, contract);
    if (!t) return null;
    const p = Number(t.usd_price);
    return Number.isFinite(p) && p > 0 ? p : null;
  }

  function parseQuantity(quantity) {
    const m = String(quantity || '').trim().match(/^(-?\d+(?:\.\d+)?)\s+([A-Z]+)$/);
    if (!m) return null;
    return { amount: Number(m[1]), symbol: normalizeSym(m[2]) };
  }

  function makeUrl(base, params) {
    const q = new URLSearchParams();
    Object.keys(params || {}).forEach(k => {
      const v = params[k];
      if (v !== undefined && v !== null && v !== '') q.set(k, String(v));
    });
    return base + '?' + q.toString();
  }

  function hyperionActions(params) {
    return getJSON(makeUrl(ENDPOINTS.hyperion + '/get_actions', params));
  }

  function atomicAssets(params) {
    return getJSON(makeUrl(ENDPOINTS.atomic + '/assets', params));
  }

  async function verifyWaxAccount(name) {
    try {
      const r = await getJSON(ENDPOINTS.rpc + '/v1/chain/get_account', {
        method: 'POST',
        body: { account_name: name }
      });
      return { ok: !!(r && r.account_name), data: r, error: null };
    } catch (e) {
      return { ok: false, data: null, error: e.message };
    }
  }

  return {
    ENDPOINTS,
    getJSON,
    loadTokens,
    loadWaxQuote,
    findToken,
    tokenPrice,
    parseQuantity,
    hyperionActions,
    atomicAssets,
    verifyWaxAccount,
    normalizeSym,
    lastTokenUpdate: () => tokensAt,
    lastQuoteUpdate: () => quoteAt
  };
})();
