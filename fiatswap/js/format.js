// Formatage et petites utilitaires partagés par toute l'application.

const nf = (options) => new Intl.NumberFormat('fr-FR', options);

/** Accepte la virgule décimale française et limite le nombre de décimales. */
export function sanitizeAmount(raw, decimals = 18) {
  let s = String(raw ?? '')
    .replace(/,/g, '.')
    .replace(/[^\d.]/g, '');
  const dot = s.indexOf('.');
  if (dot !== -1) s = s.slice(0, dot + 1) + s.slice(dot + 1).replace(/\./g, '');
  s = s.replace(/^0+(?=\d)/, '');
  if (s.startsWith('.')) s = `0${s}`;
  if (s.includes('.')) {
    const [integer, fraction = ''] = s.split('.');
    s = `${integer || '0'}.${fraction.slice(0, decimals)}`;
  }
  return s.slice(0, 48);
}

/** "1.25" + 6 décimales → "1250000" (BigInt). */
export function parseUnits(amount, decimals = 18) {
  const s = String(amount ?? '').trim();
  if (!/^(?:\d+\.?\d*|\.\d+)$/.test(s)) throw new Error('Montant invalide');
  const normalized = s.startsWith('.') ? `0${s}` : s;
  const [integer = '0', fraction = ''] = normalized.split('.');
  if (fraction.length > decimals) throw new Error('Trop de décimales');
  const digits = `${integer || '0'}${fraction.padEnd(decimals, '0')}`;
  return BigInt(digits);
}

/** "1250000" + 6 décimales → "1.25" (sans arrondi flottant). */
export function formatUnits(units, decimals = 18) {
  const value = BigInt(units ?? 0);
  const sign = value < 0n ? '-' : '';
  const raw = (value < 0n ? -value : value).toString();
  if (!decimals) return `${sign}${raw}`;
  const padded = raw.padStart(decimals + 1, '0');
  const integer = padded.slice(0, -decimals);
  const fraction = padded.slice(-decimals).replace(/0+$/, '');
  return `${sign}${integer}${fraction ? `.${fraction}` : ''}`;
}

export function amountToNumber(value) {
  const n = Number(String(value ?? '').replace(/,/g, '.'));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

/** Montant de jeton, lisible sans perdre les petites valeurs. */
export function formatToken(value, maxFractionDigits) {
  if (value === null || value === undefined || value === '') return '—';
  const n = Number(String(value).replace(/,/g, '.'));
  if (!Number.isFinite(n)) return '—';
  if (n === 0) return '0';
  const abs = Math.abs(n);
  let digits = maxFractionDigits;
  if (digits === undefined) {
    if (abs >= 1000) digits = 2;
    else if (abs >= 1) digits = 4;
    else if (abs >= 0.01) digits = 5;
    else digits = 8;
  }
  return nf({ maximumFractionDigits: digits }).format(n);
}

/** Taux de change entre deux jetons (6 chiffres significatifs). */
export function formatRate(value) {
  if (value === null || value === undefined || !Number.isFinite(Number(value))) return '—';
  const n = Number(value);
  if (n === 0) return '0';
  if (Math.abs(n) < 0.000001) return nf({ maximumFractionDigits: 10 }).format(n);
  return nf({ maximumSignificantDigits: 6 }).format(n);
}

/** Montant USD → devise d'affichage (EUR via le taux live). */
export function formatFiat(usd, fiat = 'USD', fxRate = 1) {
  if (usd === null || usd === undefined || usd === '' || !Number.isFinite(Number(usd))) return '—';
  const value = Number(usd) * (fiat === 'EUR' ? Number(fxRate) || 1 : 1);
  const abs = Math.abs(value);
  const digits = abs > 0 && abs < 0.01 ? 4 : 2;
  const formatted = nf({ minimumFractionDigits: digits, maximumFractionDigits: digits }).format(value);
  return `${formatted} ${fiat === 'EUR' ? '€' : '$'}`;
}

export function formatFxRate(rate) {
  if (!Number.isFinite(Number(rate))) return '—';
  return nf({ minimumFractionDigits: 4, maximumFractionDigits: 5 }).format(Number(rate));
}

export function formatPercent(value) {
  if (value === null || value === undefined || !Number.isFinite(Number(value))) return '—';
  const n = Number(value);
  const digits = Math.abs(n) < 1 ? 2 : 1;
  return `${nf({ minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n)} %`;
}

export function shortAddress(address, head = 6, tail = 4) {
  const s = String(address || '');
  if (s.length <= head + tail + 1) return s;
  return `${s.slice(0, head)}…${s.slice(-tail)}`;
}

export function shortId(id, head = 12, tail = 6) {
  const s = String(id || '');
  return s.length > head + tail + 1 ? `${s.slice(0, head)}…${s.slice(-tail)}` : s;
}

export function formatDate(ts) {
  if (!ts) return '';
  try {
    return nfDateTime.format(new Date(ts));
  } catch {
    return '';
  }
}
const nfDateTime = new Intl.DateTimeFormat('fr-FR', {
  day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit',
});

export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function classNames(...parts) {
  return parts.filter(Boolean).join(' ');
}

export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[c]);
}

/** fetch JSON avec timeout et Annulation possible (AbortSignal externe). */
export async function fetchJson(url, options = {}) {
  const { timeout = 15000, signal, ...init } = options;
  const controller = new AbortController();
  const onAbort = () => controller.abort();
  if (signal) {
    if (signal.aborted) controller.abort();
    else signal.addEventListener('abort', onAbort, { once: true });
  }
  const timer = setTimeout(() => {
    try { controller.abort(new Error('timeout')); } catch { controller.abort(); }
  }, timeout);

  try {
    const response = await fetch(url, { ...init, signal: controller.signal, cache: 'no-store' });
    let body = null;
    try { body = await response.json(); } catch { /* réponse vide ou non JSON */ }
    if (!response.ok) {
      const error = new Error(String(body?.message || body?.error || body?.detail || `HTTP ${response.status}`));
      error.status = response.status;
      error.body = body;
      throw error;
    }
    return body;
  } catch (error) {
    if (error?.name === 'AbortError' && !signal?.aborted) {
      const timeoutError = new Error('Le service met trop de temps à répondre.');
      timeoutError.isTimeout = true;
      throw timeoutError;
    }
    throw error;
  } finally {
    clearTimeout(timer);
    if (signal) signal.removeEventListener('abort', onAbort);
  }
}
