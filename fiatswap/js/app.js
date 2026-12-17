// FiatSwap — orchestration de l'interface.

import {
  ANTELOPE_CHAIN_LIST, ANTELOPE_CHAINS, ANTELOPE_SEEDS, DEFAULT_AMOUNT,
  DEFAULT_CHAIN, DEFAULT_SLIPPAGE, EVM_CHAIN_LIST, ZERO_ADDRESS,
  evmChainByHex, getChain,
} from './config.js';
import {
  amountToNumber, fetchJson, formatDate, formatFiat, formatPercent, formatRate,
  formatToken, formatUnits, parseUnits, sanitizeAmount, shortAddress, shortId,
} from './format.js';
import {
  fetchEvmPrice, fxSummary, getCachedEvmPrice, getFx, initFx, onFxChange,
} from './prices.js';
import {
  cachedAlcorTokens, fetchAlcorRoute, fetchAlcorTokens, fetchEvmQuote, friendlyQuoteError,
} from './providers.js';
import * as metamask from './metamask.js';
import * as anchor from './anchor.js';

const LS_FIAT = 'fiats.fiat';
const LS_SLIPPAGE = 'fiats.slippage';
const LS_RECENT = 'fiats.recent';
const PLACEHOLDER_FROM = '0x0000000000000000000000000000000000000001';
const NATIVE_RESERVE = {
  ethereum: '0.002', bsc: '0.002', polygon: '0.1',
  arbitrum: '0.0005', optimism: '0.0003', base: '0.0002', avalanche: '0.01',
};

const el = {
  fiatButtons: [...document.querySelectorAll('[data-fiat]')],
  slipButtons: [...document.querySelectorAll('[data-slip]')],
  mmPill: document.getElementById('mm-pill'),
  mmMain: document.getElementById('mm-main'),
  mmDisconnect: document.getElementById('mm-disconnect'),
  mmText: document.getElementById('mm-text'),
  mmSub: document.getElementById('mm-sub'),
  anchorPill: document.getElementById('anchor-pill'),
  anchorMain: document.getElementById('anchor-main'),
  anchorDisconnect: document.getElementById('anchor-disconnect'),
  anchorText: document.getElementById('anchor-text'),
  anchorSub: document.getElementById('anchor-sub'),
  swapCard: document.getElementById('swap-card'),
  chainSelect: document.getElementById('chain-select'),
  chainMenu: document.getElementById('chain-menu'),
  chainName: document.getElementById('chain-name'),
  chainFamily: document.getElementById('chain-family'),
  chainDot: document.getElementById('chain-dot'),
  refreshBtn: document.getElementById('btn-refresh-quote'),
  payBalance: document.getElementById('pay-balance'),
  payAmount: document.getElementById('pay-amount'),
  payFiat: document.getElementById('pay-fiat'),
  recvBalance: document.getElementById('recv-balance'),
  recvAmount: document.getElementById('recv-amount'),
  recvFiat: document.getElementById('recv-fiat'),
  maxBtn: document.getElementById('btn-max'),
  fromTokenBtn: document.getElementById('from-token-btn'),
  fromTokenLogo: document.getElementById('from-token-logo'),
  fromTokenSymbol: document.getElementById('from-token-symbol'),
  toTokenBtn: document.getElementById('to-token-btn'),
  toTokenLogo: document.getElementById('to-token-logo'),
  toTokenSymbol: document.getElementById('to-token-symbol'),
  switchBtn: document.getElementById('btn-switch-tokens'),
  quoteBox: document.getElementById('quote-box'),
  quoteSource: document.getElementById('quote-source'),
  quoteMessage: document.getElementById('quote-message'),
  qRate: document.getElementById('q-rate'),
  qMin: document.getElementById('q-min'),
  qImpact: document.getElementById('q-impact'),
  qFee: document.getElementById('q-fee'),
  qRoute: document.getElementById('q-route'),
  primaryBtn: document.getElementById('btn-primary'),
  txStatus: document.getElementById('tx-status'),
  txStatusText: document.getElementById('tx-status-text'),
  successPanel: document.getElementById('success-panel'),
  recentSection: document.getElementById('recent-section'),
  recentList: document.getElementById('recent-list'),
  recentClear: document.getElementById('recent-clear'),
  fxNote: document.getElementById('fx-note'),
  tokenModal: document.getElementById('token-modal'),
  tokenModalTitle: document.getElementById('token-modal-title'),
  tokenModalSub: document.getElementById('token-modal-sub'),
  tokenModalClose: document.getElementById('token-modal-close'),
  tokenSearch: document.getElementById('token-search'),
  tokenList: document.getElementById('token-list'),
  toasts: document.getElementById('toasts'),
};

function storageGet(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function storageSet(key, value) {
  try { localStorage.setItem(key, String(value)); } catch { /* stockage indisponible */ }
}
function storageJson(key, fallback) {
  try { return JSON.parse(storageGet(key) || '') ?? fallback; } catch { return fallback; }
}

function validSlippage(value) {
  const n = Number(value);
  return [0.1, 0.5, 1].includes(n) ? n : DEFAULT_SLIPPAGE;
}

function loadRecents() {
  const data = storageJson(LS_RECENT, []);
  return Array.isArray(data) ? data.filter((item) => item && item.ts).slice(0, 6) : [];
}

const state = {
  chainKey: DEFAULT_CHAIN,
  lastEvmChainKey: EVM_CHAIN_LIST.some((c) => c.key === DEFAULT_CHAIN) ? DEFAULT_CHAIN : 'ethereum',
  lastAntelopeChainKey: 'wax',
  fiat: storageGet(LS_FIAT) === 'EUR' ? 'EUR' : 'USD',
  slippage: validSlippage(storageGet(LS_SLIPPAGE)),
  amount: DEFAULT_AMOUNT,
  fromToken: null,
  toToken: null,
  quote: null,
  quoteStatus: 'idle',
  quoteError: null,
  quoteRequestId: 0,
  quoteTimer: null,
  quoteAbort: null,
  alcorLoading: false,
  alcorError: null,
  evmPrices: {},
  balances: {},
  antelopeBalances: {},
  mm: metamask.getState(),
  anchor: anchor.getState(),
  connecting: null,
  busy: false,
  txStatus: null,
  lastSuccess: null,
  recents: loadRecents(),
  tokenModal: { open: false, side: 'from' },
};

// ── Utilitaires ──────────────────────────────────────────────────────────────

function currentChain() {
  return getChain(state.chainKey) || getChain(DEFAULT_CHAIN);
}
function isEvm(chain = currentChain()) {
  return chain?.family === 'evm';
}
function tokenId(token) {
  if (!token) return '';
  return isEvm() ? String(token.address || '').toLowerCase() : String(token.id || '');
}
function sameToken(a, b) {
  if (!a || !b) return false;
  return tokenId(a) === tokenId(b);
}
function balanceKey(token, owner) {
  if (!token) return '';
  const chain = currentChain();
  if (isEvm(chain)) return `${chain.key}:${String(owner || '').toLowerCase()}:${token.address.toLowerCase()}`;
  return `${chain.key}:${owner || ''}:${token.id}`;
}
function toBigInt(value) {
  try {
    const s = String(value ?? '').trim();
    return /^\d+$/.test(s) ? BigInt(s) : null;
  } catch { return null; }
}
function safeUnits(amount, decimals) {
  try { return parseUnits(amount, decimals); } catch { return null; }
}
function signature() {
  if (!state.fromToken || !state.toToken) return '';
  return [
    state.chainKey, tokenId(state.fromToken), tokenId(state.toToken),
    state.amount, state.slippage,
  ].join('|');
}
function quoteIsCurrent() {
  return !!state.quote && state.quote.signature === signature();
}
function validAmount() {
  return amountToNumber(state.amount) > 0 && safeUnits(state.amount, state.fromToken?.decimals ?? 18) !== null;
}
function isNative(token) {
  return isEvm() && (!token?.address || token.address.toLowerCase() === ZERO_ADDRESS);
}
function evmPrice(token, chain = currentChain()) {
  if (!isEvm(chain) || !token) return null;
  const key = token.address.toLowerCase();
  const local = state.evmPrices[chain.lifiId]?.[key];
  if (local !== undefined) return local;
  return getCachedEvmPrice(chain.lifiId, token.address);
}
function tokenPrice(token) {
  if (!token) return null;
  return isEvm() ? evmPrice(token) : (token.priceUSD ?? null);
}
function svgIcon(id) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  use.setAttribute('href', `#${id}`);
  svg.append(use);
  return svg;
}
function humanHolders(count) {
  const n = Number(count) || 0;
  if (n >= 1e6) return `${formatToken(n / 1e6, 1)} M`;
  if (n >= 1e3) return `${formatToken(n / 1e3, 1)} k`;
  return String(n);
}
function safeEvmTxUrl(chain, hash) {
  return /^0x[0-9a-f]{64}$/i.test(String(hash || '')) ? `${chain.explorerTx}${hash}` : null;
}
function safeAntelopeTxUrl(chain, id) {
  return /^[0-9a-f]{64}$/i.test(String(id || '')) ? `${chain.explorerTx}${id}` : null;
}

function showToast(message, type = 'info', duration = 5000) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.dataset.type = type;
  toast.textContent = String(message || 'Erreur inattendue.');
  el.toasts.append(toast);
  while (el.toasts.children.length > 4) el.toasts.firstElementChild.remove();
  setTimeout(() => {
    toast.style.transition = 'opacity .25s, transform .25s';
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-6px)';
    setTimeout(() => toast.remove(), 260);
  }, duration);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      return ok;
    } catch { return false; }
  }
}

function humanError(error) {
  const code = error?.code ?? error?.data?.originalError?.code;
  const message = String(error?.message || error || 'Erreur inattendue.');
  if (code === 'ANCHOR_CANCELLED') return message;
  if (code === 4001 || /user rejected|user denied|rejected the request/i.test(message)) {
    return 'Demande refusée dans le portefeuille.';
  }
  if (code === -32002) return 'Une demande est déjà en attente dans MetaMask. Ouvrez l’extension.';
  if (code === 'METAMASK_MISSING') return "MetaMask n'est pas installé sur ce navigateur.";
  if (code === 'WRONG_CHAIN') return message;
  if (/insufficient funds|insufficient balance|exceeds the balance/i.test(message)) {
    return 'Solde insuffisant pour couvrir le montant et les frais de réseau.';
  }
  if (/nonce|replacement|underpriced/i.test(message)) {
    return 'Transaction remplacée ou frais trop bas. Réessayez.';
  }
  if (/revert|failed|échouée/i.test(message)) return 'La transaction a échoué sur le réseau (revert).';
  if (/cancel|abort/i.test(message)) return 'Opération annulée.';
  return friendlyQuoteError(error);
}

// ── Jetons par défaut ────────────────────────────────────────────────────────

function alcorTokens(chain = currentChain()) {
  return cachedAlcorTokens(chain.alcor) || [];
}
function findAntelopeToken(chain, id) {
  const sources = [alcorTokens(chain), ANTELOPE_SEEDS[chain.key] || []];
  for (const list of sources) {
    const found = list.find((token) => token.id === id);
    if (found) return found;
  }
  return null;
}
function setDefaultTokens(chain) {
  if (isEvm(chain)) {
    state.fromToken = chain.tokens.find((token) => token.address === ZERO_ADDRESS) || chain.tokens[0] || null;
    const wanted = String(chain.defaultOutSymbol || 'USDC').toUpperCase();
    state.toToken = chain.tokens.find((token) => token.symbol.toUpperCase() === wanted)
      || chain.tokens.find((token) => token !== state.fromToken)
      || state.fromToken;
  } else {
    state.fromToken = findAntelopeToken(chain, chain.defaultIn) || (ANTELOPE_SEEDS[chain.key] || [])[0] || null;
    state.toToken = findAntelopeToken(chain, chain.defaultOut) || (ANTELOPE_SEEDS[chain.key] || [])[1] || null;
  }
}

async function ensurePrices(chain = currentChain()) {
  if (!isEvm(chain)) return;
  const seen = new Set();
  for (const token of [state.fromToken, state.toToken]) {
    if (!token || seen.has(token.address.toLowerCase())) continue;
    seen.add(token.address.toLowerCase());
    const bucket = (state.evmPrices[chain.lifiId] ||= {});
    const key = token.address.toLowerCase();
    if (bucket[key] !== undefined) continue;
    const usd = await fetchEvmPrice(chain.lifiId, token.address);
    if (bucket[key] === undefined) {
      bucket[key] = usd;
      renderAmounts();
      renderTokenListIfOpen();
    }
  }
}

async function ensureAlcorList(chain = currentChain()) {
  if (isEvm(chain) || cachedAlcorTokens(chain.alcor) || state.alcorLoading) return;
  state.alcorLoading = true;
  state.alcorError = null;
  renderQuote();
  renderTokenListIfOpen();
  try {
    const tokens = await fetchAlcorTokens(chain.alcor);
    if (state.chainKey !== chain.key) return;
    state.fromToken = tokens.find((token) => token.id === state.fromToken?.id) || state.fromToken;
    state.toToken = tokens.find((token) => token.id === state.toToken?.id) || state.toToken;
    state.alcorLoading = false;
    renderAll();
    scheduleQuote(120);
  } catch (error) {
    if (state.chainKey !== chain.key) return;
    state.alcorLoading = false;
    state.alcorError = error?.message || 'Liste de jetons indisponible.';
    renderQuote();
    renderTokenListIfOpen();
  }
}

// ── Rendu ────────────────────────────────────────────────────────────────────

function buildChainMenu() {
  el.chainMenu.replaceChildren();
  const addLabel = (title, subtitle) => {
    const label = document.createElement('div');
    label.className = 'menu-label';
    const a = document.createElement('span'); a.textContent = title;
    const b = document.createElement('span'); b.textContent = subtitle;
    label.append(a, b);
    el.chainMenu.append(label);
  };
  const addItem = (chain) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'menu-item';
    button.dataset.chain = chain.key;
    button.setAttribute('role', 'option');
    const badge = document.createElement('span');
    badge.className = 'menu-badge';
    badge.style.background = `linear-gradient(135deg, ${chain.color}, ${chain.color2 || chain.color})`;
    badge.textContent = chain.badge.slice(0, 4);
    const text = document.createElement('span');
    text.className = 'menu-text';
    const strong = document.createElement('strong'); strong.textContent = chain.name;
    const small = document.createElement('small');
    small.textContent = isEvm(chain) ? 'MetaMask · Li.Fi' : 'Anchor · Alcor';
    text.append(strong, small);
    const check = svgIcon('i-check');
    check.classList.add('menu-check');
    button.append(badge, text, check);
    button.addEventListener('click', () => {
      closeChainMenu();
      selectChain(chain.key);
    });
    el.chainMenu.append(button);
  };
  addLabel('Réseaux EVM', 'MetaMask');
  EVM_CHAIN_LIST.forEach(addItem);
  addLabel('Chaînes Antelope', 'Anchor');
  ANTELOPE_CHAIN_LIST.forEach(addItem);
}

function openChainMenu() {
  renderChainMenu();
  el.chainMenu.hidden = false;
  el.chainSelect.setAttribute('aria-expanded', 'true');
}
function closeChainMenu() {
  el.chainMenu.hidden = true;
  el.chainSelect.setAttribute('aria-expanded', 'false');
}
function renderChainMenu() {
  for (const item of el.chainMenu.querySelectorAll('.menu-item')) {
    item.classList.toggle('is-active', item.dataset.chain === state.chainKey);
    const check = item.querySelector('.menu-check');
    if (check) check.style.visibility = item.dataset.chain === state.chainKey ? 'visible' : 'hidden';
  }
}

function renderChain() {
  const chain = currentChain();
  el.chainName.textContent = chain.name;
  el.chainFamily.textContent = isEvm(chain) ? 'EVM' : 'ANTELOPE';
  el.chainDot.style.background = `radial-gradient(circle at 32% 28%, rgba(255,255,255,.65), transparent 45%), ${chain.color}`;
  el.swapCard.style.setProperty('--chain-color', chain.color);
  el.quoteSource.textContent = isEvm(chain) ? 'Li.Fi' : 'Alcor';
  renderChainMenu();
}

function renderFiatToggle() {
  for (const button of el.fiatButtons) {
    const active = button.dataset.fiat === state.fiat;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  }
  el.fxNote.textContent = `Taux de change : ${fxSummary()}`;
}

function renderWallets() {
  const chain = currentChain();
  const mm = state.mm;
  el.mmPill.dataset.state = mm.connected ? 'on' : (mm.available ? 'off' : 'off');
  el.mmText.textContent = mm.connected ? shortAddress(mm.account) : 'MetaMask';
  if (mm.connected) {
    const sameChain = mm.chainHex === chain.hexChainId;
    el.mmSub.textContent = sameChain ? chain.name : 'Autre réseau';
  } else {
    el.mmSub.textContent = mm.available ? 'Non connecté' : 'Introuvable';
  }
  el.mmDisconnect.hidden = !mm.connected;
  el.mmMain.title = mm.connected ? 'Copier l’adresse MetaMask' : 'Connecter MetaMask';

  const ac = state.anchor;
  el.anchorPill.dataset.state = ac.connected ? 'on' : (state.connecting === 'anchor' ? 'loading' : 'off');
  el.anchorText.textContent = ac.connected ? (ac.actor || 'Anchor') : 'Anchor';
  if (ac.connected) {
    const chainKey = ac.chainKey || state.lastAntelopeChainKey;
    el.anchorSub.textContent = `@${chainKey} · ${getChain(chainKey)?.name || ''}`;
  } else if (state.connecting === 'anchor') {
    el.anchorSub.textContent = 'Connexion…';
  } else if (!ac.ready) {
    el.anchorSub.textContent = ac.loadError ? 'Indisponible' : 'Chargement…';
  } else {
    el.anchorSub.textContent = 'Non connecté';
  }
  el.anchorDisconnect.hidden = !ac.connected;
  el.anchorMain.title = ac.connected ? 'Copier le compte Anchor' : 'Connecter Anchor Wallet';
}

function renderLogo(container, token) {
  container.replaceChildren();
  if (!token) {
    container.textContent = '?';
    return;
  }
  const label = String(token.symbol || '?').slice(0, 3).toUpperCase();
  const hue = [...label].reduce((sum, char) => sum + char.charCodeAt(0), 0) % 360;
  container.style.background = `linear-gradient(135deg, hsl(${hue} 70% 52%), hsl(${(hue + 45) % 360} 70% 40%))`;
  if (!token.logo) {
    container.textContent = label;
    return;
  }
  const img = document.createElement('img');
  img.src = token.logo;
  img.alt = '';
  img.loading = 'lazy';
  img.addEventListener('error', () => {
    img.remove();
    if (!container.childElementCount) container.textContent = label;
  }, { once: true });
  container.append(img);
}

function renderTokenButtons() {
  renderLogo(el.fromTokenLogo, state.fromToken);
  renderLogo(el.toTokenLogo, state.toToken);
  el.fromTokenSymbol.textContent = state.fromToken?.symbol || '—';
  el.toTokenSymbol.textContent = state.toToken?.symbol || '—';
}

function ownerForBalances() {
  return isEvm() ? state.mm.account : state.anchor.actor;
}
function balanceEntry(token) {
  return state.balances[balanceKey(token, ownerForBalances())] || null;
}
function balanceUnits(token) {
  if (!token) return null;
  if (!isEvm()) {
    if (!state.anchor.connected || state.anchor.chainKey !== state.chainKey) return null;
    const map = state.antelopeBalances[state.chainKey]?.map || {};
    return toBigInt(map[token.id] ?? null);
  }
  if (!state.mm.connected || state.mm.chainHex !== currentChain().hexChainId) return null;
  const entry = balanceEntry(token);
  return entry?.status === 'ready' ? toBigInt(entry.units) : null;
}

function balanceText(token) {
  const units = balanceUnits(token);
  if (units !== null) {
    return `Solde : ${formatToken(formatUnits(units, token.decimals))} ${token.symbol}`;
  }
  if (isEvm()) {
    if (!state.mm.connected) return 'Solde : —';
    if (state.mm.chainHex !== currentChain().hexChainId) return 'Solde : autre réseau';
    if (balanceEntry(token)?.status === 'loading') return 'Solde : …';
  } else if (state.anchor.connected && state.anchor.chainKey === state.chainKey) {
    if (state.antelopeBalances[state.chainKey]?.status === 'loading') return 'Solde : …';
  }
  return 'Solde : —';
}

function renderBalances() {
  el.payBalance.textContent = balanceText(state.fromToken);
  el.recvBalance.textContent = balanceText(state.toToken);
  const units = balanceUnits(state.fromToken);
  el.maxBtn.disabled = units === null || units <= 0n || state.busy;
}

function insufficientBalance() {
  const units = safeUnits(state.amount, state.fromToken?.decimals ?? 18);
  const balance = balanceUnits(state.fromToken);
  return units !== null && balance !== null && units > balance;
}

function renderAmounts() {
  const quote = quoteIsCurrent() ? state.quote : null;
  const payUsd = quote?.fromAmountUSD ?? (tokenPrice(state.fromToken) !== null
    ? amountToNumber(state.amount) * tokenPrice(state.fromToken) : null);
  const toUsd = quote?.toAmountUSD ?? (quote && quote.toPriceUSD !== null
    ? Number(quote.toAmountHuman) * quote.toPriceUSD : null);

  el.payFiat.textContent = payUsd === null || !Number.isFinite(payUsd)
    ? '—' : `≈ ${formatFiat(payUsd, state.fiat, getFx().rate)}`;
  el.recvFiat.textContent = toUsd === null || !Number.isFinite(toUsd)
    ? '—' : `≈ ${formatFiat(toUsd, state.fiat, getFx().rate)}`;

  if (state.quoteStatus === 'loading' || state.alcorLoading) {
    el.recvAmount.textContent = '…';
    el.recvAmount.classList.add('is-loading');
    el.recvAmount.classList.remove('is-empty');
  } else if (quote) {
    el.recvAmount.textContent = formatToken(quote.toAmountHuman);
    el.recvAmount.classList.remove('is-loading', 'is-empty');
  } else {
    el.recvAmount.textContent = '—';
    el.recvAmount.classList.remove('is-loading');
    el.recvAmount.classList.add('is-empty');
  }
}

function impactLevel(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '';
  if (n <= 0.5) return 'good';
  if (n <= 2) return 'warn';
  return 'bad';
}

function renderQuote() {
  const chain = currentChain();
  const quote = quoteIsCurrent() ? state.quote : null;
  el.quoteBox.dataset.state = state.quoteStatus;
  el.qRate.textContent = quote?.rate != null ? `1 ${state.fromToken?.symbol} ≈ ${formatRate(quote.rate)} ${state.toToken?.symbol}` : '—';
  el.qMin.textContent = quote?.toAmountMinHuman != null
    ? `${formatToken(quote.toAmountMinHuman)} ${state.toToken?.symbol}` : '—';
  el.qImpact.textContent = quote?.priceImpact != null ? formatPercent(quote.priceImpact) : '—';
  el.qImpact.dataset.level = quote?.priceImpact != null ? impactLevel(quote.priceImpact) : '';
  el.qFee.textContent = quote?.gasUSD != null ? formatFiat(quote.gasUSD, state.fiat, getFx().rate) : '—';
  el.qRoute.textContent = quote?.routeLabel || '—';

  let message;
  if (state.alcorLoading) message = `Chargement des jetons ${chain.name}…`;
  else if (state.quoteStatus === 'loading') message = 'Recherche du meilleur itinéraire…';
  else if (state.quoteStatus === 'error') message = state.quoteError || 'Devis indisponible.';
  else if (state.quoteStatus === 'success' && quote) {
    if (!isEvm(chain)) message = 'Transaction signée et diffusée via Anchor Wallet.';
    else if (!isNative(state.fromToken)) message = 'Une approbation ERC-20 sera demandée avant l’échange.';
    else message = 'Devis en direct — les frais sont estimés dans le montant reçu.';
  } else if (validAmount()) message = 'Devis en attente…';
  else message = 'Saisissez un montant pour obtenir un devis.';
  el.quoteMessage.textContent = message;
}

function renderPrimaryButton() {
  const chain = currentChain();
  let label = 'Échanger';
  let disabled = false;
  if (state.busy) {
    label = state.txStatus?.message || 'Traitement en cours…';
    disabled = true;
  } else if (isEvm(chain) && state.connecting === 'metamask') {
    label = 'Connexion en cours…';
    disabled = true;
  } else if (!isEvm(chain) && state.connecting === 'anchor') {
    label = 'Connexion en cours…';
    disabled = true;
  } else if (isEvm(chain) && !state.mm.available) {
    label = 'Installer MetaMask';
  } else if (isEvm(chain) && !state.mm.connected) {
    label = 'Connecter MetaMask';
  } else if (isEvm(chain) && state.mm.chainHex !== chain.hexChainId) {
    label = `Passer sur ${chain.name}`;
  } else if (!isEvm(chain) && !state.anchor.ready) {
    label = state.anchor.loadError ? 'Réessayer le chargement d’Anchor' : 'Chargement d’Anchor…';
    disabled = !state.anchor.loadError;
  } else if (!isEvm(chain) && (!state.anchor.connected || state.anchor.chainKey !== chain.key)) {
    label = `Connecter Anchor (${chain.badge})`;
  } else if (!validAmount()) {
    label = 'Saisissez un montant';
    disabled = true;
  } else if (insufficientBalance()) {
    label = 'Solde insuffisant';
    disabled = true;
  } else if (state.quoteStatus === 'loading' || !quoteIsCurrent()) {
    label = 'Chargement du devis…';
    disabled = true;
  } else if (state.quoteStatus === 'error' || !state.quote) {
    label = 'Devis indisponible';
    disabled = true;
  }
  el.primaryBtn.textContent = label;
  el.primaryBtn.disabled = disabled;
}

function renderTxStatus() {
  if (!state.txStatus) {
    el.txStatus.hidden = true;
    return;
  }
  el.txStatus.hidden = false;
  el.txStatusText.textContent = state.txStatus.message;
}

function renderSuccess() {
  const success = state.lastSuccess;
  el.successPanel.hidden = !success;
  if (!success) return;
  const body = document.createElement('div');
  body.className = 'success-body';
  const title = document.createElement('strong');
  title.textContent = 'Échange effectué !';
  const detail = document.createElement('p');
  detail.textContent = `${formatToken(success.fromAmount)} ${success.fromSymbol} → ${formatToken(success.toAmount)} ${success.toSymbol} · ${success.chainName}`;
  body.append(title, detail);
  if (success.url) {
    const link = document.createElement('a');
    link.href = success.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = success.txId ? `Voir la transaction ${shortId(success.txId, 10, 6)}` : 'Voir sur l’explorateur';
    link.append(svgIcon('i-external'));
    body.append(link);
  }
  const dismiss = document.createElement('button');
  dismiss.type = 'button';
  dismiss.className = 'icon-btn';
  dismiss.setAttribute('aria-label', 'Masquer le message de succès');
  dismiss.append(svgIcon('i-close'));
  dismiss.addEventListener('click', () => {
    state.lastSuccess = null;
    renderSuccess();
  });
  el.successPanel.replaceChildren();
  const icon = document.createElement('span');
  icon.className = 'success-icon';
  icon.append(svgIcon('i-check'));
  el.successPanel.append(icon, body, dismiss);
}

function renderRecents() {
  el.recentSection.hidden = !state.recents.length;
  if (!state.recents.length) return;
  el.recentList.replaceChildren();
  for (const item of state.recents.slice(0, 5)) {
    const row = document.createElement('div');
    row.className = 'recent-item';
    const dot = document.createElement('span');
    dot.className = 'recent-dot';
    dot.style.background = getChain(item.chainKey)?.color || 'var(--accent)';
    const main = document.createElement('span');
    main.className = 'recent-main';
    main.textContent = `${formatToken(item.fromAmount)} ${item.fromSymbol} → ${formatToken(item.toAmount)} ${item.toSymbol}`;
    main.title = main.textContent;
    const time = document.createElement('span');
    time.className = 'recent-time';
    time.textContent = formatDate(item.ts);
    row.append(dot, main, time);
    if (item.url) {
      const link = document.createElement('a');
      link.href = item.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.title = 'Voir la transaction';
      link.append(svgIcon('i-external'));
      row.append(link);
    }
    el.recentList.append(row);
  }
}

function renderAll() {
  renderChain();
  renderFiatToggle();
  renderWallets();
  renderTokenButtons();
  renderBalances();
  renderAmounts();
  renderQuote();
  renderPrimaryButton();
  renderTxStatus();
  renderSuccess();
  renderRecents();
  renderTokenListIfOpen();
}
function setTxStatus(message, extra = {}) {
  state.txStatus = { message, ...extra };
  renderTxStatus();
  renderPrimaryButton();
}

function rememberSuccess({ chain, quote, hash, url }) {
  const success = {
    chainKey: chain.key,
    chainName: chain.name,
    fromSymbol: state.fromToken?.symbol || '',
    toSymbol: state.toToken?.symbol || '',
    fromAmount: quote.fromAmountHuman,
    toAmount: quote.toAmountHuman,
    txId: hash || null,
    url: url || null,
    ts: Date.now(),
  };
  state.lastSuccess = success;
  state.recents = [success, ...state.recents.filter((item) => item.ts !== success.ts)].slice(0, 6);
  storageSet(LS_RECENT, JSON.stringify(state.recents));
  renderSuccess();
  renderRecents();
  showToast('Échange confirmé !', 'success');
  state.amount = '';
  el.payAmount.value = '';
  state.quote = null;
  state.quoteStatus = 'idle';
  state.quoteError = null;
  renderAmounts();
  renderQuote();
  renderPrimaryButton();
}

// ── Devis ────────────────────────────────────────────────────────────────────

function cancelPendingQuote() {
  if (state.quoteTimer) {
    clearTimeout(state.quoteTimer);
    state.quoteTimer = null;
  }
  if (state.quoteAbort) {
    state.quoteAbort.abort();
    state.quoteAbort = null;
  }
  state.quoteRequestId += 1;
}

function scheduleQuote(delay = 450) {
  cancelPendingQuote();
  if (!validAmount()) {
    state.quote = null;
    state.quoteStatus = 'idle';
    state.quoteError = null;
    renderAmounts();
    renderQuote();
    renderPrimaryButton();
    return;
  }
  state.quote = null;
  state.quoteStatus = 'loading';
  state.quoteError = null;
  renderAmounts();
  renderQuote();
  renderPrimaryButton();
  state.quoteTimer = setTimeout(() => {
    state.quoteTimer = null;
    fetchAndApplyQuote().catch(() => {});
  }, delay);
}

function quoteParams() {
  const chain = currentChain();
  const connected = isEvm(chain) && state.mm.connected && state.mm.chainHex === chain.hexChainId;
  return {
    chain,
    from: state.fromToken,
    to: state.toToken,
    amount: state.amount,
    slippage: state.slippage,
    fromAddress: connected ? state.mm.account : PLACEHOLDER_FROM,
    toAddress: connected ? state.mm.account : null,
  };
}

async function fetchAndApplyQuote({ silent = false, throwOnError = false } = {}) {
  if (state.quoteTimer) {
    clearTimeout(state.quoteTimer);
    state.quoteTimer = null;
  }
  if (state.quoteAbort) state.quoteAbort.abort();
  const controller = new AbortController();
  state.quoteAbort = controller;
  const requestId = ++state.quoteRequestId;
  const sig = signature();
  if (!sig || !validAmount()) {
    if (throwOnError) throw new Error('Saisissez un montant valide.');
    return null;
  }
  if (!silent) {
    state.quote = null;
    state.quoteStatus = 'loading';
    state.quoteError = null;
    renderAmounts();
    renderQuote();
    renderPrimaryButton();
  }

  try {
    const params = quoteParams();
    const quote = isEvm(params.chain)
      ? await fetchEvmQuote({ ...params, signal: controller.signal })
      : await fetchAlcorRoute({ ...params, signal: controller.signal });
    if (requestId !== state.quoteRequestId) return null;
    quote.signature = sig;
    state.quote = quote;
    state.quoteStatus = 'success';
    state.quoteError = null;
    renderAmounts();
    renderQuote();
    renderPrimaryButton();
    return quote;
  } catch (error) {
    if (requestId !== state.quoteRequestId || controller.signal.aborted) {
      if (throwOnError) throw error;
      return null;
    }
    state.quote = null;
    state.quoteStatus = 'error';
    state.quoteError = friendlyQuoteError(error);
    renderAmounts();
    renderQuote();
    renderPrimaryButton();
    if (throwOnError) throw error;
    return null;
  }
}

// ── Soldes ───────────────────────────────────────────────────────────────────

async function refreshBalances() {
  const chain = currentChain();
  if (!isEvm(chain)) {
    if (!state.anchor.connected || state.anchor.chainKey !== chain.key || !state.anchor.actor) {
      renderBalances();
      renderPrimaryButton();
      return;
    }
    const account = state.anchor.actor;
    state.antelopeBalances[chain.key] ||= { status: 'loading', account, map: {} };
    state.antelopeBalances[chain.key] = { status: 'loading', account, map: state.antelopeBalances[chain.key].map || {} };
    renderBalances();
    try {
      const map = await anchor.fetchBalances(chain.key, account);
      if (state.chainKey !== chain.key || state.anchor.actor !== account) return;
      state.antelopeBalances[chain.key] = { status: 'ready', account, map };
    } catch {
      if (state.chainKey !== chain.key) return;
      state.antelopeBalances[chain.key] = { status: 'error', account, map: {} };
    }
    renderBalances();
    renderPrimaryButton();
    return;
  }

  if (!state.mm.connected || state.mm.chainHex !== chain.hexChainId) {
    renderBalances();
    renderPrimaryButton();
    return;
  }
  const owner = state.mm.account;
  const tokens = [state.fromToken, state.toToken].filter(Boolean)
    .filter((token, index, array) => array.findIndex((item) => tokenId(item) === tokenId(token)) === index);
  if (!tokens.length) return;
  const keys = tokens.map((token) => balanceKey(token, owner));
  keys.forEach((key) => { state.balances[key] = { status: 'loading', units: null }; });
  renderBalances();
  const results = await Promise.allSettled(tokens.map((token) => metamask.getBalance(chain, token, owner)));
  results.forEach((result, index) => {
    const key = keys[index];
    state.balances[key] = result.status === 'fulfilled'
      ? { status: 'ready', units: result.value.toString() }
      : { status: 'error', units: null };
  });
  if (state.mm.account === owner) {
    renderBalances();
    renderPrimaryButton();
  }
}

// ── Navigation et sélections ─────────────────────────────────────────────────

function selectChain(key) {
  const chain = getChain(key);
  if (!chain) return;
  closeChainMenu();
  if (key === state.chainKey) return;
  cancelPendingQuote();
  state.chainKey = key;
  if (isEvm(chain)) state.lastEvmChainKey = key;
  else state.lastAntelopeChainKey = key;
  state.lastSuccess = null;
  setDefaultTokens(chain);
  state.quote = null;
  state.quoteStatus = 'idle';
  state.quoteError = null;
  renderAll();
  ensurePrices(chain);
  if (!isEvm(chain)) ensureAlcorList(chain);
  refreshBalances();
  if (isEvm(chain) && state.mm.connected && state.mm.chainHex !== chain.hexChainId) {
    metamask.ensureChain(chain)
      .then(() => {
        state.mm = metamask.getState();
        renderAll();
        refreshBalances();
        scheduleQuote(120);
      })
      .catch((error) => {
        const code = error?.code ?? error?.data?.originalError?.code;
        if (code !== 4001) showToast(humanError(error), 'error');
      });
  }
  scheduleQuote(300);
}

function switchTokens() {
  if (state.busy) return;
  const previous = state.fromToken;
  state.fromToken = state.toToken;
  state.toToken = previous;
  state.lastSuccess = null;
  state.quote = null;
  state.quoteStatus = 'idle';
  state.quoteError = null;
  renderAll();
  ensurePrices();
  refreshBalances();
  scheduleQuote(120);
}

function selectToken(side, token) {
  const other = side === 'from' ? state.toToken : state.fromToken;
  const previous = side === 'from' ? state.fromToken : state.toToken;
  if (sameToken(token, other) && previous && !sameToken(previous, token)) {
    if (side === 'from') state.toToken = previous;
    else state.fromToken = previous;
  }
  if (side === 'from') state.fromToken = token;
  else state.toToken = token;
  state.lastSuccess = null;
  closeTokenModal();
  state.quote = null;
  state.quoteStatus = 'idle';
  state.quoteError = null;
  renderAll();
  ensurePrices();
  refreshBalances();
  scheduleQuote(120);
}

// ── Sélecteur de jeton ───────────────────────────────────────────────────────

function openTokenModal(side) {
  state.tokenModal.open = true;
  state.tokenModal.side = side;
  el.tokenModal.hidden = false;
  el.tokenModalTitle.textContent = side === 'from' ? 'Choisir le jeton à payer' : 'Choisir le jeton à recevoir';
  el.tokenSearch.value = '';
  renderTokenList();
  document.body.style.overflow = 'hidden';
  setTimeout(() => el.tokenSearch.focus(), 30);
}
function closeTokenModal() {
  state.tokenModal.open = false;
  el.tokenModal.hidden = true;
  document.body.style.overflow = '';
}
function renderTokenListIfOpen() {
  if (state.tokenModal.open) renderTokenList();
}

function renderTokenList() {
  const chain = currentChain();
  const query = el.tokenSearch.value.trim().toLowerCase();
  const tokens = isEvm(chain) ? [...chain.tokens] : (alcorTokens(chain) || ANTELOPE_SEEDS[chain.key] || []);
  if (!isEvm(chain) && !cachedAlcorTokens(chain.alcor)) ensureAlcorList(chain);
  const side = state.tokenModal.side;
  const chosen = side === 'from' ? state.fromToken : state.toToken;
  const other = side === 'from' ? state.toToken : state.fromToken;
  const fragment = document.createDocumentFragment();
  let rendered = 0;

  const group = (label, items) => {
    if (!items.length) return;
    const heading = document.createElement('div');
    heading.className = 'token-group';
    heading.textContent = `${label} · ${items.length}`;
    fragment.append(heading);
    for (const token of items) {
      const price = tokenPrice(token);
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'token-row';
      if (sameToken(token, chosen)) row.classList.add('is-selected');
      if (sameToken(token, other)) row.disabled = true;
      const logo = document.createElement('span');
      logo.className = 'token-logo';
      renderLogo(logo, token);
      const info = document.createElement('span');
      info.className = 'token-info';
      const symbol = document.createElement('strong');
      symbol.textContent = token.symbol;
      const subtitle = document.createElement('small');
      subtitle.textContent = isEvm(chain)
        ? token.name
        : `${token.id} · ${humanHolders(token.holders)} détenteurs`;
      info.append(symbol, subtitle);
      const right = document.createElement('span');
      right.className = 'token-right';
      const priceText = document.createElement('strong');
      priceText.textContent = price == null ? '—' : formatFiat(price, state.fiat, getFx().rate);
      const priceLabel = document.createElement('small');
      priceLabel.textContent = 'prix indicatif';
      right.append(priceText, priceLabel);
      row.append(logo, info, right);
      row.addEventListener('click', () => selectToken(side, token));
      fragment.append(row);
      rendered += 1;
    }
  };

  if (query) {
    const results = tokens.filter((token) => [token.symbol, token.name, token.id, token.address, token.contract]
      .some((value) => String(value || '').toLowerCase().includes(query))).slice(0, 80);
    group('Résultats', results);
  } else if (!isEvm(chain)) {
    const pinnedIds = chain.pinned || [];
    const pinned = pinnedIds.map((id) => tokens.find((token) => token.id === id)).filter(Boolean);
    const others = tokens
      .filter((token) => !pinnedIds.includes(token.id))
      .sort((a, b) => (Number(!!b.trusted) - Number(!!a.trusted)) || ((b.holders || 0) - (a.holders || 0)))
      .slice(0, 50);
    group('Jetons principaux', pinned);
    group('Autres jetons (top détenteurs)', others);
  } else {
    group('Jetons disponibles', tokens);
  }

  if (!rendered) {
    const empty = document.createElement('div');
    empty.className = 'token-empty';
    empty.textContent = query ? 'Aucun jeton ne correspond à cette recherche.' : 'Liste de jetons indisponible.';
    fragment.append(empty);
  }
  el.tokenList.replaceChildren(fragment);
  el.tokenModalSub.textContent = `Réseau ${chain.name}${state.alcorLoading && !isEvm(chain) ? ' · chargement des jetons…' : ''}`;
}

// ── Connexion des portefeuilles ──────────────────────────────────────────────

async function connectMetaMask(chain = currentChain()) {
  state.connecting = 'metamask';
  renderWallets();
  renderPrimaryButton();
  try {
    await metamask.requestAccounts();
    state.mm = metamask.getState();
    renderWallets();
    const target = isEvm(chain) ? chain : getChain(state.lastEvmChainKey);
    if (target) {
      await metamask.ensureChain(target);
      state.mm = metamask.getState();
    }
    renderAll();
    refreshBalances();
    scheduleQuote(120);
    showToast('MetaMask connecté.', 'success');
  } catch (error) {
    showToast(humanError(error), 'error');
  } finally {
    state.connecting = null;
    renderWallets();
    renderPrimaryButton();
  }
}

async function connectAnchor(chainKey = state.chainKey) {
  state.connecting = 'anchor';
  renderWallets();
  renderPrimaryButton();
  try {
    const result = await anchor.login(chainKey);
    state.lastAntelopeChainKey = result.chainKey || chainKey;
    state.anchor = anchor.getState();
    renderAll();
    refreshBalances();
    scheduleQuote(120);
    showToast(`Anchor connecté (@${result.actor}).`, 'success');
  } catch (error) {
    showToast(humanError(error), 'error');
  } finally {
    state.connecting = null;
    renderWallets();
    renderPrimaryButton();
  }
}

// ── Exécution des échanges ───────────────────────────────────────────────────

async function confirmApproval(hash, label) {
  setTxStatus(`${label} — confirmation en cours…`, { hash });
  const { ok } = await metamask.waitForReceipt(hash);
  if (!ok) throw new Error('Approbation refusée par le réseau (revert).');
}

async function executeEvmSwap(chain) {
  state.busy = true;
  try {
    const quote = await fetchAndApplyQuote({ silent: true, throwOnError: true });
    if (!quote) throw new Error('Devis indisponible.');
    const owner = state.mm.account;
    await metamask.ensureChain(chain);
    state.mm = metamask.getState();
    renderWallets();

    const from = state.fromToken;
    if (!isNative(from) && quote.approvalAddress) {
      const needed = BigInt(quote.fromAmountUnits);
      const allowance = await metamask.getAllowance(chain, from, owner, quote.approvalAddress);
      if (allowance < needed) {
        // Certains ERC-20 (USDT, etc.) imposent une remise à zéro avant toute
        // nouvelle approbation partielle : on le fait systématiquement.
        if (allowance > 0n) {
          setTxStatus('Réinitialisation de l’approbation ERC-20…');
          const resetHash = await metamask.approve(from, quote.approvalAddress, owner, 0n);
          await confirmApproval(resetHash, 'Réinitialisation');
        }
        setTxStatus(`Approbation de ${from.symbol} (1/2)…`);
        const approvalHash = await metamask.approve(from, quote.approvalAddress, owner, needed);
        await confirmApproval(approvalHash, 'Approbation');
      }
    }

    setTxStatus('Signature de l’échange dans MetaMask…');
    const hash = await metamask.sendTransaction(quote.transactionRequest);
    setTxStatus('Transaction envoyée — confirmation en cours…', { hash });
    const { ok } = await metamask.waitForReceipt(hash);
    if (!ok) throw new Error('La transaction a échoué sur le réseau (revert).');
    rememberSuccess({ chain, quote, hash, url: safeEvmTxUrl(chain, hash) });
  } catch (error) {
    showToast(humanError(error), 'error');
  } finally {
    state.busy = false;
    state.txStatus = null;
    renderTxStatus();
    renderAll();
    refreshBalances();
  }
}

async function executeAntelopeSwap(chain) {
  state.busy = true;
  try {
    if (!state.anchor.connected || state.anchor.chainKey !== chain.key) {
      await connectAnchor(chain.key);
      return;
    }
    setTxStatus('Préparation de l’itinéraire Alcor…');
    const account = state.anchor.actor;
    const raw = await fetchAlcorRoute({
      chain,
      from: state.fromToken,
      to: state.toToken,
      amount: state.amount,
      slippage: state.slippage,
      account,
      permission: 'active',
    });
    const quote = { ...raw, signature: signature() };
    state.quote = quote;
    state.quoteStatus = 'success';
    renderAmounts();
    renderQuote();
    setTxStatus('Signature de la transaction dans Anchor…');
    const { txId } = await anchor.transact(chain.key, quote.actions);
    setTxStatus('Transaction diffusée — confirmation en cours…', { hash: txId });
    rememberSuccess({
      chain,
      quote,
      hash: txId,
      url: safeAntelopeTxUrl(chain, txId),
    });
  } catch (error) {
    showToast(humanError(error), 'error');
  } finally {
    state.busy = false;
    state.txStatus = null;
    renderTxStatus();
    renderAll();
    refreshBalances();
  }
}

async function handlePrimaryAction() {
  if (state.busy) return;
  const chain = currentChain();
  if (isEvm(chain)) {
    if (!state.mm.available) {
      window.open('https://metamask.io/download/', '_blank', 'noopener,noreferrer');
      return;
    }
    if (!state.mm.connected) { await connectMetaMask(chain); return; }
    if (state.mm.chainHex !== chain.hexChainId) {
      try {
        await metamask.ensureChain(chain);
        state.mm = metamask.getState();
        renderAll();
        refreshBalances();
        scheduleQuote(120);
        showToast(`MetaMask est maintenant sur ${chain.name}.`, 'success');
      } catch (error) {
        showToast(humanError(error), 'error');
      }
      return;
    }
    if (!validAmount()) { showToast('Saisissez un montant à échanger.', 'error'); return; }
    if (insufficientBalance()) { showToast('Solde insuffisant pour cet échange.', 'error'); return; }
    if (state.quoteStatus !== 'success' || !quoteIsCurrent()) {
      showToast('Le devis n’est pas prêt. Réessayez dans un instant.', 'error');
      return;
    }
    await executeEvmSwap(chain);
    return;
  }

  if (!state.anchor.ready) { await anchor.init(); renderAll(); return; }
  if (!state.anchor.connected || state.anchor.chainKey !== chain.key) {
    await connectAnchor(chain.key);
    return;
  }
  if (!validAmount()) { showToast('Saisissez un montant à échanger.', 'error'); return; }
  if (insufficientBalance()) { showToast('Solde insuffisant pour cet échange.', 'error'); return; }
  if (state.quoteStatus !== 'success' || !quoteIsCurrent()) {
    showToast('Le devis n’est pas prêt. Réessayez dans un instant.', 'error');
    return;
  }
  await executeAntelopeSwap(chain);
}

// ── Événements ───────────────────────────────────────────────────────────────

function bindEvents() {
  for (const button of el.fiatButtons) {
    button.addEventListener('click', () => {
      state.fiat = button.dataset.fiat === 'EUR' ? 'EUR' : 'USD';
      storageSet(LS_FIAT, state.fiat);
      renderAll();
    });
  }
  for (const button of el.slipButtons) {
    button.addEventListener('click', () => {
      state.slippage = validSlippage(button.dataset.slip);
      storageSet(LS_SLIPPAGE, state.slippage);
      for (const item of el.slipButtons) {
        item.classList.toggle('is-active', Number(item.dataset.slip) === state.slippage);
      }
      scheduleQuote(120);
    });
  }
  for (const button of el.slipButtons) {
    button.classList.toggle('is-active', Number(button.dataset.slip) === state.slippage);
  }

  el.payAmount.addEventListener('input', () => {
    const cleaned = sanitizeAmount(el.payAmount.value, state.fromToken?.decimals ?? 18);
    if (cleaned !== el.payAmount.value) el.payAmount.value = cleaned;
    state.amount = cleaned;
    state.lastSuccess = null;
    renderSuccess();
    scheduleQuote();
  });

  el.maxBtn.addEventListener('click', () => {
    const token = state.fromToken;
    const balance = balanceUnits(token);
    if (!token || balance === null || balance <= 0n) return;
    let max = balance;
    if (isNative(token)) {
      const reserve = safeUnits(NATIVE_RESERVE[state.chainKey] || '0', token.decimals) || 0n;
      if (max > reserve) max -= reserve;
    }
    state.amount = formatUnits(max, token.decimals);
    el.payAmount.value = state.amount;
    state.lastSuccess = null;
    renderSuccess();
    scheduleQuote(80);
  });

  el.switchBtn.addEventListener('click', switchTokens);
  el.chainSelect.addEventListener('click', () => {
    if (el.chainMenu.hidden) openChainMenu(); else closeChainMenu();
  });
  document.addEventListener('click', (event) => {
    if (!el.chainMenu.hidden && !event.target.closest('.chain-wrap')) closeChainMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (state.tokenModal.open) closeTokenModal();
    else if (!el.chainMenu.hidden) closeChainMenu();
  });

  el.refreshBtn.addEventListener('click', async () => {
    if (state.busy) return;
    el.refreshBtn.classList.add('is-spinning');
    await fetchAndApplyQuote();
    setTimeout(() => el.refreshBtn.classList.remove('is-spinning'), 450);
  });
  el.primaryBtn.addEventListener('click', handlePrimaryAction);

  el.fromTokenBtn.addEventListener('click', () => openTokenModal('from'));
  el.toTokenBtn.addEventListener('click', () => openTokenModal('to'));
  el.tokenModalClose.addEventListener('click', closeTokenModal);
  el.tokenModal.addEventListener('click', (event) => {
    if (event.target === el.tokenModal) closeTokenModal();
  });
  el.tokenSearch.addEventListener('input', renderTokenList);

  el.mmMain.addEventListener('click', async () => {
    if (!state.mm.available) {
      showToast("MetaMask n'est pas installé. Ouvrez metamask.io/download pour l'ajouter.", 'error');
      window.open('https://metamask.io/download/', '_blank', 'noopener,noreferrer');
      return;
    }
    if (state.mm.connected) {
      const ok = await copyText(state.mm.account);
      showToast(ok ? 'Adresse MetaMask copiée.' : state.mm.account, ok ? 'success' : 'info');
      return;
    }
    const chain = isEvm() ? currentChain() : getChain(state.lastEvmChainKey);
    await connectMetaMask(chain);
  });
  el.mmDisconnect.addEventListener('click', () => {
    metamask.disconnectLocal();
    state.balances = {};
    renderAll();
    scheduleQuote(120);
    showToast('MetaMask déconnecté de l’interface.', 'info');
  });

  el.anchorMain.addEventListener('click', async () => {
    if (state.anchor.connected) {
      const ok = await copyText(state.anchor.actor || '');
      showToast(ok ? 'Compte Anchor copié.' : state.anchor.actor, ok ? 'success' : 'info');
      return;
    }
    await connectAnchor(isEvm() ? state.lastAntelopeChainKey : state.chainKey);
  });
  el.anchorDisconnect.addEventListener('click', async () => {
    await anchor.logout();
    state.anchor = anchor.getState();
    state.antelopeBalances = {};
    renderAll();
    showToast('Anchor déconnecté.', 'info');
  });

  el.recentClear.addEventListener('click', () => {
    state.recents = [];
    storageSet(LS_RECENT, '[]');
    renderRecents();
  });

  metamask.onChange((next) => {
    const previous = state.mm;
    state.mm = next;
    if (next.chainHex && previous.chainHex !== next.chainHex) {
      const walletChain = evmChainByHex(next.chainHex);
      if (walletChain && isEvm() && walletChain.key !== state.chainKey) {
        selectChain(walletChain.key);
        return;
      }
      state.balances = {};
      renderAll();
      refreshBalances();
      scheduleQuote(120);
      return;
    }
    if (previous.account !== next.account) {
      state.balances = {};
      refreshBalances();
      scheduleQuote(120);
    }
    renderWallets();
    renderBalances();
    renderPrimaryButton();
  });

  anchor.onChange((next) => {
    state.anchor = next;
    renderWallets();
    renderBalances();
    renderPrimaryButton();
  });

  onFxChange(() => {
    renderFiatToggle();
    renderAmounts();
    renderQuote();
    renderTokenListIfOpen();
  });
}

// ── Démarrage ────────────────────────────────────────────────────────────────

async function bootstrap() {
  buildChainMenu();
  const params = new URLSearchParams(location.search);
  const requestedChain = params.get('chain');
  if (requestedChain && getChain(requestedChain)) {
    state.chainKey = requestedChain;
    if (isEvm()) state.lastEvmChainKey = requestedChain;
    else state.lastAntelopeChainKey = requestedChain;
  }
  const requestedFiat = String(params.get('fiat') || '').toUpperCase();
  if (requestedFiat === 'USD' || requestedFiat === 'EUR') {
    state.fiat = requestedFiat;
    storageSet(LS_FIAT, state.fiat);
  }
  setDefaultTokens(currentChain());
  renderAll();
  bindEvents();

  initFx().catch(() => {});

  try {
    await metamask.init();
    state.mm = metamask.getState();
    if (state.mm.connected) {
      const walletChain = evmChainByHex(state.mm.chainHex);
      if (walletChain && isEvm()) {
        state.chainKey = walletChain.key;
        state.lastEvmChainKey = walletChain.key;
        setDefaultTokens(walletChain);
      }
    }
  } catch { /* aucun provider EVM */ }

  anchor.init().then(() => {
    state.anchor = anchor.getState();
    if (state.anchor.connected && state.anchor.chainKey) {
      state.lastAntelopeChainKey = state.anchor.chainKey;
    }
    renderAll();
  }).catch(() => {});

  const chain = currentChain();
  state.mm = metamask.getState();
  state.anchor = anchor.getState();
  renderAll();
  if (!isEvm(chain)) ensureAlcorList(chain);
  ensurePrices(currentChain());
  refreshBalances();
  scheduleQuote(250);
}

bootstrap();

// Export limité pour les tests headless éventuels.
window.FiatSwap = {
  getState: () => JSON.parse(JSON.stringify({
    chainKey: state.chainKey,
    fiat: state.fiat,
    quoteStatus: state.quoteStatus,
    quote: state.quote && { tool: state.quote.tool, toAmountHuman: state.quote.toAmountHuman },
    mm: state.mm,
    anchor: { connected: state.anchor.connected, ready: state.anchor.ready },
  })),
};
