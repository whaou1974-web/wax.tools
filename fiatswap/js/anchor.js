// Connexion Antelope via Anchor Wallet.
// WharfKit 4.0.2 est empaqueté dans js/vendor/wharfkit.js (voir vendor/ à la racine du dépôt) :
// plus aucun code n'est chargé depuis un CDN, ce que la CSP (script-src 'self') interdit de toute façon.

import { ALCOR_API, ANTELOPE_CHAINS } from './config.js';
import { fetchJson } from './format.js';

const WHARF_CHAIN_NAMES = { wax: 'WAX', eos: 'EOS', telos: 'Telos', xpr: 'XPR' };

let kit = null;
let renderer = null;
let wharfChains = null;
let session = null;
let sessionChainKey = null;
let connecting = false;
let loadError = null;
let initPromise = null;
const listeners = new Set();

function notify() {
  const state = getState();
  listeners.forEach((fn) => {
    try { fn(state); } catch { /* listener isolé */ }
  });
}

export function onChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function getState() {
  return {
    ready: !!kit,
    connecting,
    loadError,
    session,
    actor: session ? String(session.actor?.toString?.() || '') : null,
    chainKey: sessionChainKey,
    connected: !!session,
  };
}

async function load() {
  const { SessionKit, Chains, WebRenderer, WalletPluginAnchor } = await import('./vendor/wharfkit.js');
  if (!SessionKit || !Chains || !WebRenderer || !WalletPluginAnchor) {
    throw new Error('Modules WharfKit incomplets.');
  }
  wharfChains = Chains;
  renderer = new WebRenderer();
  try { renderer.appendDialogElement?.(); } catch { /* déjà monté */ }
  kit = new SessionKit({
    appName: 'FiatSwap',
    chains: [Chains.WAX, Chains.EOS, Chains.Telos, Chains.XPR],
    ui: renderer,
    walletPlugins: [new WalletPluginAnchor()],
  });
  loadError = null;
  notify();
}

/** Initialise WharfKit en arrière-plan et restaure une session existante. */
export async function init() {
  if (kit) return getState();
  if (initPromise) return initPromise;
  initPromise = (async () => {
    try {
      await load();
      try {
        const sessions = await kit.restore();
        if (Array.isArray(sessions) && sessions.length) {
          session = sessions[0];
          sessionChainKey = chainKeyOf(session);
        }
      } catch { /* aucune session restaurée */ }
    } catch (error) {
      loadError = error?.message || 'Chargement de WharfKit impossible.';
    } finally {
      initPromise = null;
      notify();
    }
    return getState();
  })();
  return initPromise;
}

function chainKeyOf(active) {
  const id = String(active?.chain?.id?.toString?.() || '').toLowerCase();
  const found = Object.values(ANTELOPE_CHAINS).find((chain) => chain.chainId === id);
  return found?.key || null;
}

function wharfChain(chainKey) {
  const name = WHARF_CHAIN_NAMES[chainKey];
  const chain = name ? wharfChains?.[name] : null;
  if (!chain) throw new Error(`Chaîne Anchor indisponible pour ${chainKey}.`);
  return chain;
}

function isCancelled(error) {
  return /cancel|abort|clos(e|ed)|reject|refus/i.test(String(error?.message || error));
}

/** Ouvre la dialogue Anchor (appel obligatoirement depuis un clic utilisateur). */
export async function login(chainKey) {
  await init();
  if (!kit) throw new Error(loadError || 'WharfKit est indisponible pour le moment.');
  if (connecting) throw new Error('Une connexion Anchor est déjà en cours.');
  connecting = true;
  notify();
  try {
    const result = await kit.login({ chain: wharfChain(chainKey) });
    session = result?.session || null;
    if (!session) throw new Error('La session Anchor est invalide.');
    sessionChainKey = chainKeyOf(session) || chainKey;
    return getState();
  } catch (error) {
    if (isCancelled(error)) throw Object.assign(new Error('Connexion Anchor annulée.'), { code: 'ANCHOR_CANCELLED' });
    throw error;
  } finally {
    connecting = false;
    notify();
  }
}

export async function logout() {
  if (!kit || !session) return;
  const current = session;
  session = null;
  sessionChainKey = null;
  notify();
  try { await kit.logout(current); } catch { /* déconnexion locale effectuée */ }
}

function extractTxId(result) {
  const candidates = [
    result?.response?.transaction_id,
    result?.resolved?.transaction?.id,
    result?.resolved?.resolvedTransaction?.id,
    result?.transaction?.id,
    result?.request?.id,
  ];
  for (const candidate of candidates) {
    const value = typeof candidate?.toString === 'function' ? candidate.toString() : String(candidate || '');
    if (/^[0-9a-f]{64}$/i.test(value)) return value;
  }
  return null;
}

// Garde-fou (ajout d'intégration) : les actions viennent d'une API tierce, on ne signe pas n'importe quoi.
// Les noms de contrat de swap ne sont confirmés ici que pour WAX ; pour les autres chaînes, seuls l'émetteur
// et la forme des actions sont contrôlés, et Anchor affiche la transaction avant signature.
const ACCOUNT_NAME = /^[a-z1-5.]{1,12}$/;
const SWAP_CONTRACTS = { wax: ['swap.alcor'] };

function assertSafeActions(chainKey, actions, actor) {
  if (actions.length > 6) throw new Error('Itinéraire Alcor refusé : trop d’actions.');
  const allowed = SWAP_CONTRACTS[chainKey];
  for (const act of actions) {
    if (!ACCOUNT_NAME.test(String(act?.account || '')) || !ACCOUNT_NAME.test(String(act?.name || ''))) {
      throw new Error('Itinéraire Alcor refusé : action invalide.');
    }
    const auths = Array.isArray(act.authorization) ? act.authorization : [];
    if (!auths.length || auths.some((p) => String(p?.actor) !== actor)) {
      throw new Error('Itinéraire Alcor refusé : une action n’est pas signée par votre compte.');
    }
    if (act.name === 'transfer') {
      const data = act.data;
      if (!data || typeof data !== 'object' || String(data.from) !== actor) {
        throw new Error('Itinéraire Alcor refusé : transfert qui ne part pas de votre compte.');
      }
      if (allowed && !allowed.includes(String(data.to))) {
        throw new Error('Itinéraire Alcor refusé : destination du transfert inconnue.');
      }
    }
  }
}

/** Signe et diffuse les actions de l'itinéraire Alcor via Anchor. */
export async function transact(chainKey, actions) {
  if (!session || sessionChainKey !== chainKey) {
    throw new Error(`Connectez Anchor sur ${ANTELOPE_CHAINS[chainKey]?.name || 'cette chaîne'}.`);
  }
  if (!Array.isArray(actions) || !actions.length) {
    throw new Error('L’itinéraire Alcor ne contient aucune action signable.');
  }
  assertSafeActions(chainKey, actions, String(session.actor));
  const result = await session.transact({ actions });
  return { txId: extractTxId(result), result };
}

/** Soldes Alcor d'un compte Antelope (token_id → unités brutes). */
export async function fetchBalances(chainKey, actor) {
  if (!actor) return {};
  const alcor = ANTELOPE_CHAINS[chainKey]?.alcor || chainKey;
  const data = await fetchJson(
    `${ALCOR_API}/${alcor}/accounts/${encodeURIComponent(actor)}/balances`,
    { timeout: 15000 },
  );
  const map = {};
  for (const balance of Array.isArray(data?.balances) ? data.balances : []) {
    if (balance?.token_id && balance.balance_raw !== null && balance.balance_raw !== undefined) {
      map[balance.token_id] = String(balance.balance_raw);
    }
  }
  return map;
}
