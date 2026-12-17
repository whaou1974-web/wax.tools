// Connexion EVM via le provider EIP-1193 injecté (MetaMask).
// Aucune bibliothèque externe : eth_requestAccounts / eth_call / eth_sendTransaction.

import { ZERO_ADDRESS } from './config.js';
import { sleep } from './format.js';

let provider = null;
let account = null;
let chainHex = null;
let listening = false;
const listeners = new Set();

function notify() {
  const state = getState();
  listeners.forEach((fn) => {
    try { fn(state); } catch { /* listener isolé */ }
  });
}

function normalizeHex(value) {
  if (!value) return null;
  try {
    const n = Number.parseInt(String(value), 16);
    return Number.isFinite(n) ? `0x${n.toString(16)}` : null;
  } catch {
    return null;
  }
}

export function getProvider() {
  if (provider?.request) return provider;
  if (typeof window === 'undefined' || !window.ethereum) return null;
  const candidates = Array.isArray(window.ethereum.providers) ? window.ethereum.providers : [window.ethereum];
  provider = candidates.find((p) => p?.isMetaMask && typeof p.request === 'function')
    || candidates.find((p) => typeof p?.request === 'function')
    || null;
  return provider;
}

export function isAvailable() {
  return !!getProvider();
}

export function getState() {
  return { account, chainHex, connected: !!account, available: isAvailable() };
}

export function onChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

async function request(method, params = []) {
  const active = getProvider();
  if (!active) {
    throw Object.assign(new Error("MetaMask n'est pas installé."), { code: 'METAMASK_MISSING' });
  }
  return active.request({ method, params });
}

/** Lit l'état sans demander d'autorisation (au chargement de la page). */
export async function init() {
  if (!isAvailable()) {
    notify();
    return getState();
  }
  if (!listening) {
    listening = true;
    const active = getProvider();
    active.on?.('accountsChanged', (accounts) => {
      account = Array.isArray(accounts) && accounts[0] ? accounts[0] : null;
      notify();
    });
    active.on?.('chainChanged', (hex) => {
      chainHex = normalizeHex(hex);
      notify();
    });
    active.on?.('disconnect', () => {
      account = null;
      notify();
    });
  }
  try {
    const accounts = await request('eth_accounts');
    account = Array.isArray(accounts) && accounts[0] ? accounts[0] : null;
  } catch { /* compte non autorisé */ }
  try {
    chainHex = normalizeHex(await request('eth_chainId'));
  } catch { /* réseau inconnu */ }
  notify();
  return getState();
}

/** Déclenche l'autorisation MetaMask (doit être appelé depuis un clic). */
export async function requestAccounts() {
  const accounts = await request('eth_requestAccounts');
  account = Array.isArray(accounts) && accounts[0] ? accounts[0] : null;
  try { chainHex = normalizeHex(await request('eth_chainId')); } catch { /* ignoré */ }
  notify();
  return account;
}

export function isNative(token) {
  return !token?.address || token.address.toLowerCase() === ZERO_ADDRESS;
}

/** Bascule (ou ajoute) le réseau EVM souhaité dans MetaMask. */
export async function ensureChain(chain) {
  if (!isAvailable()) throw Object.assign(new Error("MetaMask n'est pas installé."), { code: 'METAMASK_MISSING' });
  if (chainHex === chain.hexChainId) return;

  try {
    await request('wallet_switchEthereumChain', [{ chainId: chain.hexChainId }]);
  } catch (error) {
    const code = error?.code ?? error?.data?.originalError?.code ?? error?.error?.code;
    if (code === 4902 || /unrecognized chain|unknown chain/i.test(String(error?.message))) {
      try {
        await request('wallet_addEthereumChain', [{
          chainId: chain.hexChainId,
          chainName: chain.addChain.chainName,
          nativeCurrency: chain.addChain.nativeCurrency,
          rpcUrls: chain.rpc,
          blockExplorerUrls: [chain.explorerTx.replace(/\/tx\/?$/, '')],
        }]);
      } catch (addError) {
        const addCode = addError?.code ?? addError?.data?.originalError?.code;
        if (addCode !== 4001) throw addError;
      }
      try {
        await request('wallet_switchEthereumChain', [{ chainId: chain.hexChainId }]);
      } catch { /* MetaMask bascule souvent automatiquement après l'ajout */ }
    } else {
      throw error;
    }
  }

  try { chainHex = normalizeHex(await request('eth_chainId')); } catch { /* ignoré */ }
  notify();
  if (chainHex !== chain.hexChainId) {
    throw Object.assign(new Error(`MetaMask n'est pas sur ${chain.name}.`), { code: 'WRONG_CHAIN' });
  }
}

/** Solde natif (eth_getBalance) ou ERC-20 (balanceOf). Retourne un BigInt d'unités. */
export async function getBalance(chain, token, owner) {
  if (isNative(token)) {
    const raw = await request('eth_getBalance', [owner, 'latest']);
    return BigInt(raw || '0x0');
  }
  const data = `0x70a08231${String(token.address).replace(/^0x/i, '').toLowerCase().padStart(64, '0')}`;
  const raw = await request('eth_call', [{ to: token.address, data, from: owner }, 'latest']);
  return raw && raw !== '0x' ? BigInt(raw) : 0n;
}

/** allowance(owner, spender). */
export async function getAllowance(chain, token, owner, spender) {
  if (isNative(token)) return 2n ** 256n;
  const data = '0xdd62ed3e'
    + String(owner).replace(/^0x/i, '').toLowerCase().padStart(64, '0')
    + String(spender).replace(/^0x/i, '').toLowerCase().padStart(64, '0');
  const raw = await request('eth_call', [{ to: token.address, data, from: owner }, 'latest']);
  return raw && raw !== '0x' ? BigInt(raw) : 0n;
}

function toUint32Hex(value) {
  return BigInt(value).toString(16).padStart(64, '0');
}

/** Approbation ERC-20. Le montant est en plus petite unité (chaîne ou BigInt). */
export async function approve(token, spender, owner, amountUnits) {
  const data = '0x095ea7b3'
    + String(spender).replace(/^0x/i, '').toLowerCase().padStart(64, '0')
    + toUint32Hex(amountUnits);
  return sendTransaction({ from: owner, to: token.address, data, value: '0x0' });
}

/** Envoie la transaction de swap construite par Li.Fi. */
export async function sendTransaction(txRequest) {
  const tx = {
    from: txRequest.from,
    to: txRequest.to,
    data: txRequest.data,
    value: txRequest.value || '0x0',
  };
  // EIP-1193 attend `gas`, pas `gasLimit` (renvoyé par Li.Fi).
  if (txRequest.gas) tx.gas = txRequest.gas;
  if (txRequest.gasPrice) tx.gasPrice = txRequest.gasPrice;
  const hash = await request('eth_sendTransaction', [tx]);
  if (!hash || typeof hash !== 'string') {
    throw new Error("Le portefeuille n'a pas renvoyé de hash de transaction.");
  }
  return hash;
}

/** Attend le reçu et renvoie { ok, receipt }. */
export async function waitForReceipt(hash, { timeoutMs = 300000, onPoll } = {}) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const receipt = await request('eth_getTransactionReceipt', [hash]);
    if (receipt) {
      const status = receipt.status;
      const ok = status == null || status === true || status === '0x1' || status === 1;
      return { ok, receipt };
    }
    onPoll?.();
    await sleep(1800);
  }
  throw new Error('Transaction non confirmée dans le délai imparti. Vérifiez l’explorateur.');
}

/** Déconnexion côté interface (le portefeuille reste autorisé dans MetaMask). */
export function disconnectLocal() {
  account = null;
  notify();
}
