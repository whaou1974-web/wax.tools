// Taux USD → EUR et prix des jetons EVM (mise en cache mémoire).

import { FX_FALLBACK_RATE, LIFI_BASE } from './config.js';
import { fetchJson, formatFxRate } from './format.js';

const FX_KEY = 'fiats.fx.v2';
const FX_TTL_MS = 12 * 60 * 60 * 1000;
const PRICE_TTL_MS = 3 * 60 * 1000;

let fx = { rate: FX_FALLBACK_RATE, source: 'repli', date: null };
const fxListeners = new Set();
const evmPriceCache = new Map(); // `${chainId}:${address}` → { usd, at, promise }

function storageGet(key) {
  try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch { return null; }
}

function storageSet(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* stockage indisponible */ }
}

export function getFx() {
  return { ...fx };
}

export function onFxChange(fn) {
  fxListeners.add(fn);
  return () => fxListeners.delete(fn);
}

function setFx(rate, source, date = null) {
  const value = Number(rate);
  if (!Number.isFinite(value) || value <= 0) return;
  fx = { rate: value, source, date };
  fxListeners.forEach((fn) => {
    try { fn(fx); } catch { /* listener isolé */ }
  });
}

/** Charge le taux BCE via Frankfurter (repli : open.er-api.com, puis cache/repli). */
export async function initFx() {
  const cached = storageGet(FX_KEY);
  const cachedFresh = cached && Number.isFinite(Number(cached.rate))
    && cached.rate > 0 && Date.now() - (cached.ts || 0) < FX_TTL_MS;
  if (cachedFresh) {
    setFx(cached.rate, 'BCE / Frankfurter (cache)', cached.date);
    return;
  }

  try {
    const data = await fetchJson('https://api.frankfurter.dev/v2/rates?base=USD&quotes=EUR', { timeout: 9000 });
    const row = Array.isArray(data)
      ? data.find((item) => item?.base === 'USD' && item?.quote === 'EUR')
      : null;
    const rate = Number(row?.rate);
    if (!Number.isFinite(rate) || rate <= 0) throw new Error('Taux EUR invalide');
    setFx(rate, 'BCE / Frankfurter', row?.date || null);
    storageSet(FX_KEY, { rate, date: row?.date || null, ts: Date.now() });
    return;
  } catch { /* essai du service de repli */ }

  try {
    const data = await fetchJson('https://open.er-api.com/v6/latest/USD', { timeout: 9000 });
    const rate = Number(data?.rates?.EUR);
    if (!Number.isFinite(rate) || rate <= 0) throw new Error('Taux EUR invalide');
    setFx(rate, 'ExchangeRate-API', data?.time_last_update_utc || null);
    storageSet(FX_KEY, { rate, date: data?.time_last_update_utc || null, ts: Date.now() });
    return;
  } catch { /* conservation du cache, même périmé */ }

  if (cached && Number.isFinite(Number(cached.rate)) && cached.rate > 0) {
    setFx(cached.rate, 'cache local', cached.date);
  }
}

export function fxSummary() {
  return `1 USD = ${formatFxRate(fx.rate)} EUR · ${fx.source}`;
}

export function getCachedEvmPrice(chainId, address) {
  const entry = evmPriceCache.get(`${chainId}:${String(address || '').toLowerCase()}`);
  return entry?.usd !== null && entry?.usd !== undefined ? entry.usd : null;
}

/** Prix USD d'un jeton via l'endpoint Li.Fi /token (déduplication des appels). */
export async function fetchEvmPrice(chainId, address) {
  const key = `${chainId}:${String(address || '').toLowerCase()}`;
  const cached = evmPriceCache.get(key);
  if (cached?.promise) return cached.promise;
  if (cached && cached.usd !== null && cached.usd !== undefined && Date.now() - cached.at < PRICE_TTL_MS) {
    return cached.usd;
  }

  const promise = (async () => {
    try {
      const info = await fetchJson(
        `${LIFI_BASE}/token?chain=${encodeURIComponent(chainId)}&token=${encodeURIComponent(address)}`,
        { timeout: 12000 },
      );
      const usd = Number(info?.priceUSD);
      const value = Number.isFinite(usd) && usd > 0 ? usd : null;
      evmPriceCache.set(key, {
        usd: value,
        at: Date.now(),
        logo: info?.logoURI || null,
        name: info?.name || null,
        symbol: info?.symbol || null,
      });
      return value;
    } catch {
      evmPriceCache.set(key, { usd: null, at: Date.now() });
      return null;
    }
  })();

  evmPriceCache.set(key, { ...(cached || {}), promise });
  return promise;
}
