// ─────────────────────────────────────────────────────────────────────────────
// FiatSwap — configuration statique
// Réseaux EVM (MetaMask / Li.Fi) et Antelope (Anchor Wallet / Alcor Exchange)
// ─────────────────────────────────────────────────────────────────────────────

import { EVM_TOKENS } from './tokens.evm.js';

export const ZERO_ADDRESS = '0x0000000000000000000000000000000000000000';

export const SLIPPAGE_OPTIONS = [0.1, 0.5, 1.0];
export const DEFAULT_SLIPPAGE = 0.5;
export const DEFAULT_CHAIN = 'ethereum';
export const DEFAULT_AMOUNT = '1';

// Taux de repli : 1 USD → EUR (utilisé uniquement si l’API BCE est injoignable et sans cache)
export const FX_FALLBACK_RATE = 0.92;

export const LIFI_BASE = 'https://li.quest/v1';
export const ALCOR_API = 'https://api.alcor.exchange';

// ── Chaînes EVM ──────────────────────────────────────────────────────────────
// `tokens` est généré à partir de la liste officielle Li.Fi (adresses vérifiées).

export const EVM_CHAINS = {
  ethereum: {
    key: 'ethereum',
    family: 'evm',
    lifiId: 1,
    hexChainId: '0x1',
    name: 'Ethereum',
    badge: 'ETH',
    color: '#627eea',
    color2: '#8a9bff',
    nativeSymbol: 'ETH',
    explorerTx: 'https://etherscan.io/tx/',
    rpc: ['https://eth.llamarpc.com'],
    addChain: {
      chainName: 'Ethereum Mainnet',
      nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
    },
    defaultOutSymbol: 'USDC',
    tokens: [],
  },
  bsc: {
    key: 'bsc',
    family: 'evm',
    lifiId: 56,
    hexChainId: '0x38',
    name: 'BNB Smart Chain',
    badge: 'BNB',
    color: '#f3ba2f',
    color2: '#f8d33a',
    nativeSymbol: 'BNB',
    explorerTx: 'https://bscscan.com/tx/',
    rpc: ['https://bsc-dataseed.binance.org'],
    addChain: {
      chainName: 'BNB Smart Chain',
      nativeCurrency: { name: 'BNB', symbol: 'BNB', decimals: 18 },
    },
    defaultOutSymbol: 'USDT',
    tokens: [],
  },
  polygon: {
    key: 'polygon',
    family: 'evm',
    lifiId: 137,
    hexChainId: '0x89',
    name: 'Polygon',
    badge: 'POL',
    color: '#8247e5',
    color2: '#a06bff',
    nativeSymbol: 'POL',
    explorerTx: 'https://polygonscan.com/tx/',
    rpc: ['https://polygon-rpc.com'],
    addChain: {
      chainName: 'Polygon Mainnet',
      nativeCurrency: { name: 'POL', symbol: 'POL', decimals: 18 },
    },
    defaultOutSymbol: 'USDC',
    tokens: [],
  },
  arbitrum: {
    key: 'arbitrum',
    family: 'evm',
    lifiId: 42161,
    hexChainId: '0xa4b1',
    name: 'Arbitrum One',
    badge: 'ARB',
    color: '#12aaff',
    color2: '#4cc3ff',
    nativeSymbol: 'ETH',
    explorerTx: 'https://arbiscan.io/tx/',
    rpc: ['https://arb1.arbitrum.io/rpc'],
    addChain: {
      chainName: 'Arbitrum One',
      nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
    },
    defaultOutSymbol: 'USDC',
    tokens: [],
  },
  optimism: {
    key: 'optimism',
    family: 'evm',
    lifiId: 10,
    hexChainId: '0xa',
    name: 'Optimism',
    badge: 'OP',
    color: '#ff0420',
    color2: '#ff5a6b',
    nativeSymbol: 'ETH',
    explorerTx: 'https://optimistic.etherscan.io/tx/',
    rpc: ['https://mainnet.optimism.io'],
    addChain: {
      chainName: 'Optimism',
      nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
    },
    defaultOutSymbol: 'USDC',
    tokens: [],
  },
  base: {
    key: 'base',
    family: 'evm',
    lifiId: 8453,
    hexChainId: '0x2105',
    name: 'Base',
    badge: 'BASE',
    color: '#0052ff',
    color2: '#4d82ff',
    nativeSymbol: 'ETH',
    explorerTx: 'https://basescan.org/tx/',
    rpc: ['https://mainnet.base.org'],
    addChain: {
      chainName: 'Base',
      nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
    },
    defaultOutSymbol: 'USDC',
    tokens: [],
  },
  avalanche: {
    key: 'avalanche',
    family: 'evm',
    lifiId: 43114,
    hexChainId: '0xa86a',
    name: 'Avalanche C-Chain',
    badge: 'AVAX',
    color: '#e84142',
    color2: '#ff6b6b',
    nativeSymbol: 'AVAX',
    explorerTx: 'https://snowtrace.io/tx/',
    rpc: ['https://api.avax.network/ext/bc/C/rpc'],
    addChain: {
      chainName: 'Avalanche C-Chain',
      nativeCurrency: { name: 'Avalanche', symbol: 'AVAX', decimals: 18 },
    },
    defaultOutSymbol: 'USDC',
    tokens: [],
  },
};

// ── Chaînes Antelope (Anchor Wallet) ─────────────────────────────────────────
// `routeBase` : service de routage Alcor v3 ; `chainId` : identifiant WharfKit.

export const ANTELOPE_CHAINS = {
  wax: {
    key: 'wax',
    family: 'antelope',
    alcor: 'wax',
    routeBase: 'https://wax.alcor.exchange',
    chainId: '1064487b3cd1a897ce03ae5b6a865651747e2e152090f99c1d19d44e01aea5a4',
    name: 'WAX',
    badge: 'WAX',
    color: '#f5a623',
    color2: '#ffd166',
    nativeSymbol: 'WAX',
    explorerTx: 'https://wax.bloks.io/transaction/',
    defaultIn: 'wax-eosio.token',
    defaultOut: 'usdt-wrap.alcor',
    pinned: ['wax-eosio.token', 'usdt-wrap.alcor', 'usdc-wrap.alcor', 'tlm-alien.worlds', 'lsw-lsw.alcor'],
  },
  eos: {
    key: 'eos',
    family: 'antelope',
    alcor: 'eos',
    routeBase: 'https://eos.alcor.exchange',
    chainId: 'aca376f206b8fc25a6ed44dbdc66547c36c6c33e3a119ffbeaef943642f0e906',
    name: 'Vaulta (EOS)',
    badge: 'EOS',
    color: '#0ea5a4',
    color2: '#2dd4bf',
    nativeSymbol: 'EOS',
    explorerTx: 'https://bloks.io/transaction/',
    defaultIn: 'eos-eosio.token',
    defaultOut: 'usdt-tethertether',
    pinned: ['eos-eosio.token', 'usdt-tethertether', 'a-core.vaulta', 'iq-everipediaiq', 'pbtc-btc.ptokens', 'usdc-wrap.alcor'],
  },
  telos: {
    key: 'telos',
    family: 'antelope',
    alcor: 'telos',
    routeBase: 'https://telos.alcor.exchange',
    chainId: '4667b205c6838ef70ff7988f6e8257e8be0e1284a2f59699054a018f743b1d11',
    name: 'Telos',
    badge: 'TLOS',
    color: '#8b5cf6',
    color2: '#c084fc',
    nativeSymbol: 'TLOS',
    explorerTx: 'https://telos.bloks.io/transaction/',
    defaultIn: 'tlos-eosio.token',
    defaultOut: 'usdt-wrap.alcor',
    pinned: ['tlos-eosio.token', 'usdt-wrap.alcor', 'usdc-wrap.alcor', 'seeds-token.seeds'],
  },
  xpr: {
    key: 'xpr',
    family: 'antelope',
    alcor: 'xpr',
    routeBase: 'https://proton.alcor.exchange',
    chainId: '384da888112027f0321850a169f737c33e53b388aad48b5adace4bab97f437e0',
    name: 'XPR Network',
    badge: 'XPR',
    color: '#7c3aed',
    color2: '#a78bfa',
    nativeSymbol: 'XPR',
    explorerTx: 'https://explorer.xprnetwork.org/transaction/',
    defaultIn: 'xpr-eosio.token',
    defaultOut: 'xusdc-xtokens',
    pinned: [
      'xpr-eosio.token', 'xusdc-xtokens', 'xusdt-xtokens', 'xbtc-xtokens', 'xeth-xtokens',
      'xxrp-xtokens', 'xsol-xtokens', 'xmt-xtokens', 'metal-xtokens',
    ],
  },
};

export const ALL_CHAINS = { ...EVM_CHAINS, ...ANTELOPE_CHAINS };

export const EVM_CHAIN_LIST = Object.values(EVM_CHAINS);
export const ANTELOPE_CHAIN_LIST = Object.values(ANTELOPE_CHAINS);

// ── Jetons EVM (adresses, décimales et logos vérifiés via l’API Li.Fi) ──────
for (const chain of Object.values(EVM_CHAINS)) {
  chain.tokens = EVM_TOKENS[chain.lifiId] || [];
}

// Jeton de départ/reçois affichés immédiatement, avant le chargement de la
// liste Alcor (qui remplace ces entrées par des données de prix en direct).
export const ANTELOPE_SEEDS = {
  wax: [
    { id: 'wax-eosio.token', symbol: 'WAX', name: 'WAX', decimals: 8, contract: 'eosio.token', priceUSD: null, logo: 'https://api.alcor.exchange/wax/tokens/wax-eosio.token/logo' },
    { id: 'usdt-wrap.alcor', symbol: 'USDT', name: 'Tether USD', decimals: 6, contract: 'wrap.alcor', priceUSD: 1, logo: 'https://api.alcor.exchange/wax/tokens/usdt-wrap.alcor/logo' },
  ],
  eos: [
    { id: 'eos-eosio.token', symbol: 'EOS', name: 'EOS', decimals: 4, contract: 'eosio.token', priceUSD: null, logo: 'https://api.alcor.exchange/eos/tokens/eos-eosio.token/logo' },
    { id: 'usdt-tethertether', symbol: 'USDT', name: 'Tether USD', decimals: 4, contract: 'tethertether', priceUSD: 1, logo: 'https://api.alcor.exchange/eos/tokens/usdt-tethertether/logo' },
  ],
  telos: [
    { id: 'tlos-eosio.token', symbol: 'TLOS', name: 'Telos', decimals: 4, contract: 'eosio.token', priceUSD: null, logo: 'https://api.alcor.exchange/telos/tokens/tlos-eosio.token/logo' },
    { id: 'usdt-wrap.alcor', symbol: 'USDT', name: 'Tether USD', decimals: 6, contract: 'wrap.alcor', priceUSD: 1, logo: 'https://api.alcor.exchange/telos/tokens/usdt-wrap.alcor/logo' },
  ],
  xpr: [
    { id: 'xpr-eosio.token', symbol: 'XPR', name: 'XPR Network', decimals: 4, contract: 'eosio.token', priceUSD: null, logo: 'https://api.alcor.exchange/xpr/tokens/xpr-eosio.token/logo' },
    { id: 'xusdc-xtokens', symbol: 'XUSDC', name: 'USD Coin', decimals: 6, contract: 'xtokens', priceUSD: 1, logo: 'https://api.alcor.exchange/xpr/tokens/xusdc-xtokens/logo' },
  ],
};

export function getChain(key) {
  return ALL_CHAINS[key] || null;
}

export function evmChainByHex(hexChainId) {
  if (!hexChainId) return null;
  const n = Number.parseInt(String(hexChainId), 16);
  return EVM_CHAIN_LIST.find((c) => Number.parseInt(c.hexChainId, 16) === n) || null;
}
