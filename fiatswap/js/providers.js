// Fournisseurs de devis : Li.Fi (EVM) et Alcor Exchange (Antelope).

import { ALCOR_API, LIFI_BASE } from './config.js';
import { fetchJson, formatUnits, parseUnits } from './format.js';
import { getCachedEvmPrice } from './prices.js';

const alcorTokenCache = new Map(); // clé → { at, tokens, promise }

/** Liste Alcor d'une chaîne Antelope, avec prix, décimales et logos. */
export async function fetchAlcorTokens(alcorKey) {
  const cached = alcorTokenCache.get(alcorKey);
  if (cached?.promise) return cached.promise;
  if (cached?.tokens && Date.now() - cached.at < 5 * 60 * 1000) return cached.tokens;

  const promise = (async () => {
    try {
      const data = await fetchJson(`${ALCOR_API}/${alcorKey}/tokens?hide_scam=true`, { timeout: 25000 });
      const tokens = (Array.isArray(data?.tokens) ? data.tokens : [])
        .filter((token) => token?.token_id && token?.symbol)
        .filter((token) => !token.scam)
        .map((token) => {
          const price = Number(token.price_usd);
          return {
            family: 'antelope',
            id: token.token_id,
            tokenId: token.token_id,
            symbol: String(token.symbol),
            name: String(token.symbol),
            decimals: Number.isInteger(token.decimals) ? token.decimals : 0,
            contract: String(token.contract || ''),
            priceUSD: Number.isFinite(price) && price > 0 ? price : null,
            logo: token.has_logo
              ? `${ALCOR_API}/${alcorKey}/tokens/${encodeURIComponent(token.token_id)}/logo`
              : null,
            holders: Number(token.holders?.count) || 0,
            trusted: !!token.trusted,
            tracked: !!token.tracked,
            score: Number(token.score) || 0,
          };
        });
      if (!tokens.length) throw new Error('Liste de jetons vide');
      alcorTokenCache.set(alcorKey, { tokens, at: Date.now() });
      return tokens;
    } catch (error) {
      alcorTokenCache.set(alcorKey, { tokens: null, at: 0 });
      throw error;
    }
  })();

  alcorTokenCache.set(alcorKey, { ...(cached || {}), promise });
  return promise;
}

export function cachedAlcorTokens(alcorKey) {
  const entry = alcorTokenCache.get(alcorKey);
  return entry?.tokens || null;
}

const TOOL_NAMES = {
  paraswap: 'ParaSwap',
  '1inch': '1inch',
  uniswap: 'Uniswap',
  'uniswap-v3': 'Uniswap v3',
  'pancakeswap': 'PancakeSwap',
  stargate: 'Stargate',
  across: 'Across',
  relay: 'Relay',
  thorchain: 'THORChain',
  lifi: 'Li.Fi',
  cowswap: 'CoW Swap',
  curve: 'Curve',
  balancer: 'Balancer',
  jupiter: 'Jupiter',
};

function prettyTool(tool) {
  const key = String(tool || '').toLowerCase();
  if (TOOL_NAMES[key]) return TOOL_NAMES[key];
  return String(tool || 'Li.Fi')
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function usdValue(raw, human, price) {
  const direct = Number(raw);
  if (Number.isFinite(direct) && direct > 0) return direct;
  const p = Number(price);
  const h = Number(human);
  return Number.isFinite(p) && p > 0 && Number.isFinite(h) ? p * h : null;
}

/** Devis Li.Fi pour un swap EVM sur une seule chaîne. */
export async function fetchEvmQuote({ chain, from, to, amount, slippage, fromAddress, toAddress, signal }) {
  const units = parseUnits(amount, from.decimals);
  if (units <= 0n) throw new Error('Saisissez un montant supérieur à zéro.');

  const url = new URL(`${LIFI_BASE}/quote`);
  url.searchParams.set('fromChain', String(chain.lifiId));
  url.searchParams.set('toChain', String(chain.lifiId));
  url.searchParams.set('fromToken', from.address);
  url.searchParams.set('toToken', to.address);
  url.searchParams.set('fromAmount', units.toString());
  url.searchParams.set('fromAddress', fromAddress);
  if (toAddress) url.searchParams.set('toAddress', toAddress);
  url.searchParams.set('slippage', String(Number(slippage) / 100));

  const data = await fetchJson(url.toString(), { timeout: 25000, signal });
  const estimate = data?.estimate;
  const tx = data?.transactionRequest;
  if (!estimate?.toAmount || !tx?.to || !tx?.data) {
    throw new Error('Aucun itinéraire disponible pour cette paire.');
  }

  const toUnits = BigInt(estimate.toAmount);
  const minUnits = BigInt(estimate.toAmountMin || estimate.toAmount);
  const fromHuman = formatUnits(units, from.decimals);
  const toHuman = formatUnits(toUnits, to.decimals);
  const minHuman = formatUnits(minUnits, to.decimals);

  const action = data.action || {};
  const fromPrice = Number(action.fromToken?.priceUSD)
    || getCachedEvmPrice(chain.lifiId, from.address)
    || from.priceUSD
    || null;
  const toPrice = Number(action.toToken?.priceUSD)
    || getCachedEvmPrice(chain.lifiId, to.address)
    || to.priceUSD
    || null;
  const fromUSD = usdValue(estimate.fromAmountUSD, fromHuman, fromPrice);
  const toUSD = usdValue(estimate.toAmountUSD, toHuman, toPrice);

  // Certaines versions de l'API renvoient priceImpact (fraction ou pourcentage),
  // d'autres pas : on le déduit alors de la différence de valeur USD.
  let priceImpact = null;
  const rawImpact = Number(estimate.priceImpact);
  if (Number.isFinite(rawImpact) && rawImpact >= 0) {
    priceImpact = rawImpact > 1 ? rawImpact : rawImpact * 100;
  } else if (fromUSD && toUSD !== null) {
    priceImpact = Math.max(0, (1 - toUSD / fromUSD) * 100);
  }

  const gasCosts = Array.isArray(estimate.gasCosts) ? estimate.gasCosts : [];
  const gasUSD = gasCosts.reduce((sum, cost) => sum + (Number(cost?.amountUSD) || 0), 0) || null;
  const steps = Array.isArray(data.includedSteps)
    ? data.includedSteps.filter((step) => step?.type === 'swap').map((step) => prettyTool(step.tool))
    : [];
  const routeLabel = steps.length ? steps.join(' → ') : prettyTool(estimate.tool || data.tool);

  const txRequest = {
    from: fromAddress,
    to: tx.to,
    data: tx.data,
    value: tx.value || '0x0',
    gas: tx.gasLimit || tx.gas || undefined,
    gasPrice: tx.gasPrice || undefined,
  };

  return {
    family: 'evm',
    tool: String(data.tool || estimate.tool || 'lifi'),
    routeLabel,
    fromAmountHuman: fromHuman,
    toAmountHuman: toHuman,
    toAmountMinHuman: minHuman,
    fromAmountUnits: units.toString(),
    toAmountUnits: toUnits.toString(),
    fromPriceUSD: fromPrice,
    toPriceUSD: toPrice,
    fromAmountUSD: fromUSD,
    toAmountUSD: toUSD,
    gasUSD,
    priceImpact,
    rate: Number(fromHuman) > 0 ? Number(toHuman) / Number(fromHuman) : null,
    approvalAddress: estimate.approvalAddress || tx.to,
    transactionRequest: txRequest,
    executionDuration: Number(estimate.executionDuration) || null,
    approvalReset: !!estimate.approvalReset,
    raw: data,
    fetchedAt: Date.now(),
  };
}

/** Itinéraire Alcor v3. `account` ajoute les actions prêtes à signer par Anchor. */
export async function fetchAlcorRoute({
  chain, from, to, amount, slippage, account = null, permission = 'active', signal,
}) {
  const url = new URL(`${chain.routeBase}/api/v3/swapRouter/getRoute`);
  url.searchParams.set('tradeType', 'exactIn');
  url.searchParams.set('input', from.id);
  url.searchParams.set('output', to.id);
  url.searchParams.set('amount', String(amount));
  url.searchParams.set('slippage', String(Number(slippage)));
  if (account) {
    url.searchParams.set('account', account);
    url.searchParams.set('permission', permission);
  }

  const data = await fetchJson(url.toString(), { timeout: 25000, signal });
  if (!data?.output?.amount) throw new Error('Aucun itinéraire disponible pour cette paire.');

  const fromHuman = Number(data.input?.amount) || Number(amount) || 0;
  const toHuman = Number(data.output.amount);
  const minHuman = data.minReceived != null ? Number(data.minReceived) : null;
  const fromPrice = from.priceUSD ?? null;
  const toPrice = to.priceUSD ?? null;
  const routes = Array.isArray(data.routes) ? data.routes : [];
  const pools = routes.reduce((sum, route) => sum + (Array.isArray(route?.hops) ? route.hops.length : 0), 0);
  const impact = Number(data.priceImpact);

  return {
    family: 'antelope',
    tool: 'alcor',
    routeLabel: `Alcor DEX · ${pools} pool${pools > 1 ? 's' : ''}`,
    fromAmountHuman: fromHuman,
    toAmountHuman: toHuman,
    toAmountMinHuman: minHuman,
    fromPriceUSD: fromPrice,
    toPriceUSD: toPrice,
    fromAmountUSD: usdValue(null, fromHuman, fromPrice),
    toAmountUSD: usdValue(null, toHuman, toPrice),
    gasUSD: null,
    priceImpact: Number.isFinite(impact) && impact > 0 ? impact : 0,
    rate: fromHuman > 0 ? toHuman / fromHuman : null,
    actions: Array.isArray(data.actions) ? data.actions : [],
    routes,
    raw: data,
    fetchedAt: Date.now(),
  };
}

/** Traduit les erreurs courantes des API de devis. */
export function friendlyQuoteError(error) {
  const message = String(error?.message || error || 'Erreur inconnue');
  if (/no (available )?(quote|route|trade)/i.test(message)) {
    return 'Aucun itinéraire disponible pour cette paire.';
  }
  if (/(amount|trade).*(small|low|minimum)|min.?amount|too low/i.test(message)) {
    return 'Montant trop faible pour cette paire (frais de route non couverts).';
  }
  if (/(amount|trade).*(large|high|maximum)|max.?amount|too high/i.test(message)) {
    return 'Montant trop élevé pour cette paire.';
  }
  if (/slippage/i.test(message)) return 'Glissement insuffisant pour cette route.';
  if (/timeout|trop de temps/i.test(message)) return 'Le service de devis met trop de temps à répondre.';
  if (/network|failed to fetch|fetch/i.test(message)) return 'Service de devis injoignable. Vérifiez votre connexion.';
  return message;
}
