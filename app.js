/* ====================== CONFIG ====================== */
const RPC = "https://wax.greymass.com";
const CHAIN = "1064487b3cd1a897ce03ae5b6a865651747e2e152090f99c1d19d44e01aea5a4";

/* Chaque DEX est un "adapter". Un adapter n'est EXÉCUTABLE que si
   enabled === true. Les adapters non vérifiés restent en mode
   comparaison (devis affiché, exécution bloquée) tant que
   verified === false. */
/* Backend Supabase (historique des swaps). Laisser vide pour désactiver. */
const SUPABASE = {
  url: "https://lycgvwhmempudmgwayyr.supabase.co",
  // clé "anon" publique par conception (l'accès réel est contrôlé par RLS + l'Edge Function)
  anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx5Y2d2d2htZW1wdWRtZ3dheXlyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTczNjQ5OTksImV4cCI6MjExMjk0MDk5OX0.aVqiLYuoiTC9Ojj3UkfIoi6GS0Mkrg2M-kDCy7evHoo",
};

const ADAPTERS_CONFIG = {
  alcor:   {enabled: true,  verified: true,  contract: "swap.alcor", api: "https://wax.alcor.exchange/api/v2"},
  // Defibox sur WAX : contrat swap.box, mémo "swap,<min_units_entiers>,<pairId>".
  // Sources secondaires (constante sx.defibox + dépôt tiers), non confirmé par moi sur la chaîne : bêta.
  defibox: {enabled: true,  verified: true,  beta: true, contract: "swap.box", maxSlipPct: 3},
  // Taco : devis affichés pour comparaison. Exécution bloquée tant que verified:false (frais et mémo à confirmer par un test).
  taco:    {enabled: true,  verified: true,  beta: true, contract: "swap.taco", feeBps: 30}, // 0,3 % = pire cas, confirmé sur tx réelle d'un compte sans TACO (0,2 % équipe sur l'entrée + 0,1 % pool)
  // Routeur WaxOnEdge / NeftyBlocks : DÉSACTIVÉ (le site WaxOnEdge a fermé, l'API n'est plus garantie ; un domaine
  // abandonné pourrait être repris par un tiers). Réactiver seulement après accord et vérification de l'API.
  // Réponse lue d'après le code du composant : non testée ici -> comparaison seulement (verified:false).
  // Alcor Market (carnet d'ordres, contrat alcordexmain) : COMPARAISON SEULEMENT. Mémo relevé sur la tx 6e79bccc… :
  // "<montant voulu> <SYM>@<contrat>" = ordre à prix limite ; sans contrepartie il reste ouvert dans le carnet (pas de remboursement).
  // Mémo, contrat et tables confirmés par la tx 6e79bccc… et l'ABI. Pas encore observés : remplissage partiel, frais non nuls.
  // Garde-fous : sélection MANUELLE seulement (jamais présélectionnée), carnet relu juste avant de signer, double confirmation.
  alcormarket: {enabled: true, verified: true, manualOnly: true, beta: true, contract: "alcordexmain"},
  woe:     {enabled: false, verified: false, beta: true, api: "https://rates.neftyblocks.com",
            allowed: ["swap.alcor", "swap.box", "swap.taco"]},
};

/* ====================== JOURNAL DES MISES À JOUR (public) ======================
   Le plus récent en premier. Texte simple, sans détail technique sensible. */
const CHANGELOG = [
  {at: "2026-12-19 11:40", text: "Exchange : les gros carnets TLM et FWF sont relus toutes les 10 secondes pour rester stables ; les autres se mettent à jour plus vite."},
  {at: "2026-12-19 09:39", text: "Exchange multi-projets WAX : le carnet affiche désormais les vrais ordres du carnet Alcor Market pour tous les tokens qui possèdent un marché (27 sur 33). Les autres tokens gardent la profondeur reconstituée depuis leurs pools Alcor."},
  {at: "2026-12-19 09:36", text: "Exchange : chaque ligne du carnet ouvre un menu avec tous les wallets du niveau de prix, le montant de chacun et la date de son ordre."},
  {at: "2026-12-19 09:30", text: "Exchange : carnet détaillé en 40 niveaux de chaque côté, rafraîchi chaque seconde ; la visualisation propose trois vues de graphiques issues uniquement des relevés réels."},
  {at: "2026-12-19 09:03", text: "Exchange : les wallets réels des pools Alcor apparaissent au survol de chaque position."},
  {at: "2026-12-19 00:45", text: "Alcor Market (carnet d'ordres) exécutable en choix manuel : jamais présélectionné, carnet relu avant la signature, double confirmation (bêta)."},
  {at: "2026-12-19 00:10", text: "Alcor Market (carnet d'ordres) ajouté en comparaison, y compris dans les chemins à plusieurs étapes. Exécution pas encore activée."},
  {at: "2026-12-18 17:35", text: "WAXP Toolkit : les modules lisent des données publiques (Alcor, Hyperion, AtomicAssets, RPC) ; les sources absentes affichent « — » au lieu d'une valeur inventée."},
  {at: "2026-12-18 16:29", text: "Sécurité : les crawlers d'intelligence artificielle et les bots automatisés sont désormais bloqués ou défiés à l'entrée du site."},
  {at: "2026-12-18 11:35", text: "Nouvel outil WAXP Toolkit : 791 projets WAX, 2 286 tokens et 8 modules (Oracle, Indexeur, Lending, Analytics, Bridge, Dev & Sécurité), avec recherche de projet et token actif. Données lues depuis Alcor, avec des sources publiques Hyperion, AtomicAssets et RPC pour les modules associés."},
  {at: "2026-12-18 10:50", text: "Exchange multi-projets WAX : contrats de plusieurs tokens corrigés (DOV, NOVO, SHELL, STAR, GCOIN, MSOURCE, APH, AETHER, DMT) pour afficher les bons prix."},
  {at: "2026-12-17 22:30", text: "Multi swap devient Fiat swap : nouvelle page d'échange avec montants en dollars ou en euros, réseaux EVM (MetaMask) et Antelope WAX, EOS, Telos, XPR (Anchor). Échanges sur un même réseau, pas de passage d'un réseau à l'autre."},
  {at: "2026-12-17 22:30", text: "Sécurité : les bibliothèques des portefeuilles sont maintenant incluses dans le site (plus de code chargé depuis un service externe) et une politique de sécurité des scripts est active."},
  {at: "2026-12-17 12:10", text: "Nouveau bouton Exchange multi-projets WAX : prix réels (pools Alcor) des tokens de 26 projets WAX, graphiques et lien direct vers Swap WAX. Lecture seule, rien n'est signé."},
  {at: "2026-12-17 07:10", text: "Graphiques de cours : périodes 1 h, 4 h, 1 jour et 1 mois ; affichage immédiat ; chaque graphique est placé en face de son token."},
  {at: "2026-12-16 23:40", text: "Multi swap : lien du bridge corrigé (ancienne adresse hors service). Routes WAX ↔ EOS via Alcor IBC Bridge et EOS ↔ Telos via UtilityX Bridge ; WAX ↔ Telos passe par EOS."},
  {at: "2026-12-16 23:30", text: "Multi swap : diagnostic IBC en lecture seule, qui repère les contrats du bridge sur WAX, EOS, Telos et UX (rien n'est signé)."},
  {at: "2026-12-16 23:30", text: "Nouvel onglet Multi swap : guide de route entre chaînes Antelope compatibles Anchor (WAX, EOS, Telos, UX) via le bridge Antelope IBC, avec le swap sur la chaîne d'arrivée."},
  {at: "2026-12-16 23:05", text: "Slippage réglable par étape dans le détail de la route, et pastilles de couleur pour reconnaître chaque DEX."},
  {at: "2026-12-16 22:40", text: "Détail de la route choisie : schéma du chemin, minimum reçu, taux, impact de prix, frais, et tableau par étape (liquidité, prix, montants)."},
  {at: "2026-12-16 17:40", text: "Nouvelles routes : toutes les combinaisons Alcor, Taco et Defibox, en 1, 2 ou 3 étapes. Seules les routes réellement possibles pour le montant saisi sont affichées, avec le chemin suivi par vos fonds."},
  {at: "2026-12-16 17:05", text: "Taco peut maintenant être exécuté (bêta) : frais vérifiés sur une transaction réelle, environ 0,3 % sans TACO en solde."},
  {at: "2026-12-16 12:50", text: "Les tokens les plus actifs (liquidité la plus élevée) sont maintenant affichés en premier dans les listes et les résultats de recherche."},
  {at: "2026-12-16 12:35", text: "Recherche de token (nom ou contrat) au-dessus de chaque liste, et affichage instantané des cours."},
  {at: "2026-12-16 12:10", text: "Nouveau panneau à droite : cours de chaque token du swap en WAX et en USD, avec graphique sur 24 h (l'historique se construit au fil des relevés, toutes les 5 minutes)."},
  {at: "2026-12-16 06:43", text: "Routeur WaxOnEdge retiré des comparaisons (service fermé)."},
  {at: "2026-12-16 06:30", text: "Ajout du routeur WaxOnEdge en comparaison (prix affiché, exécution pas encore activée)."},
  {at: "2026-12-16 06:09", text: "Taco ajouté en comparaison : son prix s'affiche à côté d'Alcor et Defibox (exécution pas encore activée)."},
  {at: "2026-12-16 00:48", text: "Routes en 2 étapes entre Alcor et Defibox (via WAX ou un stablecoin), avec affichage du chemin suivi par vos fonds."},
  {at: "2026-12-16 00:43", text: "Raccourcis stablecoins (USDC, USDT) pour recevoir directement un stable."},
  {at: "2026-12-16 00:23", text: "Ajout de ce journal des mises à jour."},
  {at: "2026-12-16 00:19", text: "Renforcement de la sécurité et de la fiabilité des swaps."},
  {at: "2026-12-16 00:06", text: "Lancement de wax.tools : onglet Swap WAX, comparaison des routes Alcor et Defibox (bêta)."},
];

/* ====================== OUTILS ====================== */
const $ = id => document.getElementById(id);
const tokenKey = t => `${t.sym}-${t.contract}`.toLowerCase();
const tokens = new Map();
let session = null, quotes = [], selected = null, timer = null, reqId = 0, quoteAt = 0, busy = false, cont = null, stepSlip = {}, armed = null;

const rpc = (path, body) => fetch(RPC + path, {method: "POST", body: JSON.stringify(body)}).then(r => r.json());
const tableRows = async (code, scope, table, extra = {}) => {
  let rows = [], more = true, lower = "";
  while (more) {
    const r = await rpc("/v1/chain/get_table_rows", {code, scope, table, json: true, limit: 500, lower_bound: lower, ...extra});
    if (!r.rows) throw new Error(r.message || "Lecture de table impossible");
    rows = rows.concat(r.rows);
    more = r.more; lower = r.next_key;
  }
  return rows;
};
const parseAsset = s => { const [q, sym] = s.split(" "); return {amount: parseFloat(q), dec: (q.split(".")[1] || "").length, sym}; };
const setMsg = (t, cls = "") => { $("msg").className = cls; $("msg").textContent = t; };
// Échappement HTML : toute donnée venant d'une API ou de la chaîne passe par là avant innerHTML
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
// Formats valides WAX : symbole A-Z (1 à 7 car.), compte 1 à 12 car. [a-z1-5.]
const okToken = t => /^[A-Z]{1,7}$/.test(t.sym) && /^[a-z1-5.]{1,12}$/.test(t.contract) && Number.isInteger(t.dec) && t.dec >= 0 && t.dec <= 18;
const MAX_IMPACT_PCT = 5;     // route refusée au-delà
const QUOTE_MAX_AGE_MS = 25000; // devis périmé : on refait avant de signer

/* ====================== ADAPTERS ====================== */
/* Contrat d'un adapter :
   - loadTokens() -> [{sym, contract, dec}]
   - quote({tin, tout, amount, slipPct, receiver}) -> {out, minOut, detail, memo, to, fromContract}
   Il retourne une erreur (throw) si aucune route. */
const adapters = {
  alcor: {
    label: "Alcor",
    async loadTokens() {
      const rows = await tableRows(ADAPTERS_CONFIG.alcor.contract, ADAPTERS_CONFIG.alcor.contract, "pools");
      this.byId = new Map(rows.map(r => [String(r.id), r]));
      const out = [];
      for (const p of rows) {
        if (p.active === false) continue;
        for (const s of [p.tokenA, p.tokenB]) {
          const a = parseAsset(s.quantity);
          out.push({sym: a.sym, contract: s.contract, dec: a.dec});
        }
      }
      return out;
    },
    async quote({tin, tout, amount, slipPct, receiver}) {
      const c = ADAPTERS_CONFIG.alcor;
      const url = `${c.api}/swap/route?trade_type=EXACT_INPUT&input=${tokenKey(tin)}&output=${tokenKey(tout)}&amount=${amount}&slippage=${slipPct}&receiver=${receiver}`;
      const q = await fetch(url).then(r => r.json());
      if (!q || typeof q.memo !== "string") throw new Error("Aucune route");
      // L'API est un tiers : on ne lui fait pas confiance sur le mémo (destinataire, sortie, format).
      const out = parseFloat(q.output);
      if (!Number.isFinite(out) || out <= 0) throw new Error("Réponse invalide");
      const m = q.memo.match(/^swapexactin#([0-9]+(?:,[0-9]+)*)#([a-z1-5.]{1,12})#([0-9]+(?:\.[0-9]+)?) ([A-Z]{1,7})@([a-z1-5.]{1,12})#0$/);
      if (!m) throw new Error("Mémo inattendu : route ignorée");
      const [, pools, memoReceiver, memoMin, memoSym, memoContract] = m;
      if (memoSym !== tout.sym || memoContract !== tout.contract) throw new Error("Token de sortie incohérent : route ignorée");
      if (parseFloat(memoMin) < out * (1 - (slipPct + 0.5) / 100)) throw new Error("Minimum reçu trop bas : route ignorée");
      const impact = parseFloat(q.priceImpact);
      return {out, minOut: `${memoMin} ${memoSym}`, memo: q.memo, to: c.contract, impact: Number.isFinite(impact) ? impact : null,
              detail: `pools ${pools} · impact ${Number.isFinite(impact) ? impact : "?"}%`,
              info: (() => {
                const list = pools.split(",").map(id => this.byId?.get(id)).filter(Boolean);
                const fee = list.reduce((a, r) => a + (Number(r.fee) || 0) / 10000, 0); // fee en millionièmes : 3000 = 0,30 %
                return {feePct: list.length ? fee : null,
                        pools: pools.split(",").map(id => { const r = this.byId?.get(id);
                          return {liq: r ? `${r.tokenA.quantity} / ${r.tokenB.quantity}` : `pool ${id}`, spot: null}; })};
              })(),
              // contrôlé juste avant la signature : le destinataire du mémo doit être le compte connecté
              check: actor => memoReceiver === actor};
    },
  },

  defibox: {
    label: "Defibox",
    pairs: null, feeBps: null,
    // token0/token1 : {contract, symbol:"8,WAX"} ; reserve0/reserve1 : asset "123.4567 SYM"
    sym(t) { const [d, s] = t.symbol.split(","); return {sym: s, dec: parseInt(d, 10), contract: t.contract}; },
    async loadPairs() {
      const c = ADAPTERS_CONFIG.defibox;
      this.pairs ??= await tableRows(c.contract, c.contract, "pairs");
      return this.pairs;
    },
    async loadTokens() {
      return (await this.loadPairs()).flatMap(p => [this.sym(p.token0), this.sym(p.token1)]);
    },
    async getFeeBps() {
      // frais lus sur la chaîne (trade_fee + protocol_fee, en points de base) ; pas de valeur devinée
      if (this.feeBps != null) return this.feeBps;
      const c = ADAPTERS_CONFIG.defibox;
      const r = await rpc("/v1/chain/get_table_rows", {code: c.contract, scope: c.contract, table: "config", json: true, limit: 1});
      const row = r.rows?.[0];
      if (!row || row.trade_fee == null) throw new Error("Frais illisibles : route ignorée");
      return (this.feeBps = Number(row.trade_fee) + Number(row.protocol_fee || 0));
    },
    async quote({tin, tout, amount, slipPct}) {
      const c = ADAPTERS_CONFIG.defibox;
      if (slipPct > c.maxSlipPct) throw new Error(`Slippage > ${c.maxSlipPct}% refusé`);
      const pairs = await this.loadPairs();
      const p = pairs.find(p => {
        const a = this.sym(p.token0), b = this.sym(p.token1);
        return (a.sym === tin.sym && a.contract === tin.contract && b.sym === tout.sym && b.contract === tout.contract) ||
               (b.sym === tin.sym && b.contract === tin.contract && a.sym === tout.sym && a.contract === tout.contract);
      });
      if (!p) throw new Error("Pas de paire directe");
      const a0 = this.sym(p.token0);
      const r0 = parseAsset(p.reserve0), r1 = parseAsset(p.reserve1);
      const [rin, rout] = (a0.sym === tin.sym && a0.contract === tin.contract) ? [r0, r1] : [r1, r0];
      const feeBps = await this.getFeeBps();
      // formule Uniswap v2 (x*y=k) avec frais
      const inFee = amount * (1 - feeBps / 10000);
      const out = (inFee * rout.amount) / (rin.amount + inFee);
      const minOut = out * (1 - slipPct / 100);
      const minUnits = Math.floor(minOut * Math.pow(10, tout.dec)); // entier brut, jamais 0
      if (!(minUnits >= 1)) throw new Error("Montant trop faible");
      if (!Number.isInteger(p.id) || !Number.isSafeInteger(minUnits)) throw new Error("Paire invalide");
      const impact = (1 - (out / amount) / (rout.amount / rin.amount)) * 100; // écart au prix spot, frais inclus
      return {out, minOut: `${(minUnits / Math.pow(10, tout.dec)).toFixed(tout.dec)} ${tout.sym}`,
              memo: `swap,${minUnits},${p.id}`, to: c.contract, impact,
              detail: `paire ${p.id} · frais ${feeBps / 100}% · impact ${impact.toFixed(2)}%`,
              info: {feePct: feeBps / 100, pools: [{liq: `${rin.amount} ${rin.sym} / ${rout.amount} ${rout.sym}`, spot: rout.amount / rin.amount}]},
              check: () => true};
    },
  },

  // Taco : AMM x*y=k. Swap = transfert vers swap.taco, mémo = "<minimum reçu> <SYM>@<contrat>"
  // (relevé sur de vraies transactions : "0.20110869 WAX@eosio.token", "1.15455002 WAX@eosio.token").
  // Frais mesurés sur un compte sans TACO (tx 197cf86d…) : 0,2 % de l'entrée envoyé à f.taco puis 0,1 % pool, soit ≈ 0,298 % au total.
  // On garde 0,3 % comme pire cas ; avec du TACO en solde les frais sont plus bas, donc le minimum reçu reste atteignable.
  taco: {
    label: "Taco",
    pairs: null, black: null,
    ext(e) { const a = parseAsset(e.quantity); return {sym: a.sym, dec: a.dec, amount: a.amount, contract: e.contract}; },
    async load() {
      const c = ADAPTERS_CONFIG.taco;
      if (!this.pairs) {
        const [pairs, black] = await Promise.all([
          tableRows(c.contract, c.contract, "pairs"),
          tableRows(c.contract, c.contract, "blacklist").catch(() => []),
        ]);
        this.pairs = pairs; this.black = new Set(black.map(b => b.contract));
      }
      return this.pairs;
    },
    async loadTokens() {
      const pairs = await this.load();
      return pairs.flatMap(p => [this.ext(p.pool1), this.ext(p.pool2)])
        .filter(t => !this.black.has(t.contract)).map(t => ({sym: t.sym, contract: t.contract, dec: t.dec}));
    },
    async quote({tin, tout, amount, slipPct}) {
      const c = ADAPTERS_CONFIG.taco;
      const pairs = await this.load();
      if (this.black.has(tin.contract) || this.black.has(tout.contract)) throw new Error("Token en liste noire Taco");
      const same = (e, t) => e.sym === t.sym && e.contract === t.contract;
      const p = pairs.find(p => {
        const a = this.ext(p.pool1), b = this.ext(p.pool2);
        return (same(a, tin) && same(b, tout)) || (same(b, tin) && same(a, tout));
      });
      if (!p) throw new Error("Pas de paire directe");
      const a = this.ext(p.pool1), b = this.ext(p.pool2);
      const [rin, rout] = same(a, tin) ? [a, b] : [b, a];
      // Mesuré sur une vraie transaction (compte avec TACO en staking) : formule x*y=k sans frais sur l'entrée,
      // puis commission de 0,10 % (part du pool) retenue sur la SORTIE ; la part équipe est payée en TACO
      // depuis wallet.taco si le compte en détient, sinon retenue sur la sortie (total 0,3 %, d'après la doc Taco).
      // On garde le pire cas (feeBps) pour que le minimum reçu du mémo reste atteignable.
      const raw = (amount * rout.amount) / (rin.amount + amount);
      const out = raw * (1 - c.feeBps / 10000);
      const minUnits = Math.floor(out * (1 - slipPct / 100) * Math.pow(10, tout.dec));
      if (!(minUnits >= 1) || !Number.isSafeInteger(minUnits)) throw new Error("Montant trop faible");
      const minStr = (minUnits / Math.pow(10, tout.dec)).toFixed(tout.dec);
      const impact = (1 - (out / amount) / (rout.amount / rin.amount)) * 100;
      return {out, minOut: `${minStr} ${tout.sym}`, memo: `${minStr} ${tout.sym}@${tout.contract}`, to: c.contract, impact,
              detail: `paire ${p.id} · frais max ${c.feeBps / 100}% sur la sortie (moins avec du TACO en solde)`,
              info: {feePct: c.feeBps / 100, feeMax: true, pools: [{liq: `${rin.amount} ${rin.sym} / ${rout.amount} ${rout.sym}`, spot: rout.amount / rin.amount}]},
              check: () => true};
    },
  },

  // Alcor Market : carnet d'ordres. Tables lues d'après l'ABI de alcordexmain : markets (scope alcordexmain),
  // buyorder / sellorder (scope = id du marché). Ordre : id, account, bid, ask, unit_price, timestamp.
  alcormarket: {
    label: "Alcor Market",
    markets: null, books: new Map(),
    symOf(e) { const [d, s] = String(e.sym).split(","); return {sym: s, dec: parseInt(d, 10), contract: e.contract}; },
    async load() {
      const c = ADAPTERS_CONFIG.alcormarket;
      this.markets ??= await tableRows(c.contract, c.contract, "markets");
      return this.markets;
    },
    async loadTokens() { return (await this.load()).flatMap(m => [this.symOf(m.base_token), this.symOf(m.quote_token)]); },
    // Lit tout le carnet d'un côté (max 3 000 ordres : au-delà on refuse, le meilleur prix pourrait manquer)
    async book(marketId, table) {
      const key = `${marketId}|${table}`, c = this.books.get(key);
      if (c && Date.now() - c.at < 20000) return c.rows;
      const code = ADAPTERS_CONFIG.alcormarket.contract;
      let rows = [], more = true, lower = "", pages = 0;
      while (more && pages++ < 6) {
        const r = await rpc("/v1/chain/get_table_rows", {code, scope: String(marketId), table, json: true, limit: 500, lower_bound: lower});
        if (!Array.isArray(r.rows)) throw new Error("Carnet illisible");
        rows = rows.concat(r.rows); more = !!r.more; lower = r.next_key;
      }
      if (more) throw new Error("Carnet trop long : non lu en entier, route ignorée");
      this.books.set(key, {at: Date.now(), rows});
      return rows;
    },
    async quote({tin, tout, amount, slipPct}) {
      const c = ADAPTERS_CONFIG.alcormarket;
      const same = (a, b) => a.sym === b.sym && a.contract === b.contract;
      const m = (await this.load()).find(m => {
        const b = this.symOf(m.base_token), q = this.symOf(m.quote_token);
        return (same(b, tin) && same(q, tout)) || (same(q, tin) && same(b, tout));
      });
      if (!m) throw new Error("Pas de marché direct");
      if (m.frozen) throw new Error("Marché gelé");
      if (Number(m.fee) !== 0) throw new Error("Frais de marché non nuls : route ignorée (unité à confirmer)");
      const base = this.symOf(m.base_token), quote = this.symOf(m.quote_token);
      const selling = same(quote, tin);          // on envoie le token « quote » : on vend, face aux ordres d'achat
      const min = parseAsset(selling ? m.min_sell : m.min_buy).amount;
      if (amount < min) throw new Error(`Montant sous le minimum du marché (${min} ${tin.sym})`);
      // chaque ordre : quantité en base et en quote, repérées par leur symbole (pas par le nom de champ)
      const orders = [];
      for (const o of await this.book(m.id, selling ? "buyorder" : "sellorder")) {
        const x = parseAsset(o.bid), y = parseAsset(o.ask);
        const b = x.sym === base.sym ? x : y.sym === base.sym ? y : null, q = x.sym === quote.sym ? x : y.sym === quote.sym ? y : null;
        if (!b || !q || !(b.amount > 0) || !(q.amount > 0)) continue;
        orders.push({b: b.amount, q: q.amount, p: b.amount / q.amount});   // p = base par quote
      }
      if (!orders.length) throw new Error("Carnet vide");
      orders.sort((a, z) => selling ? z.p - a.p : a.p - z.p);               // meilleur prix d'abord
      let rest = amount, out = 0, used = 0;
      for (const o of orders) {
        if (rest <= 1e-12) break;
        if (selling) { const t = Math.min(rest, o.q); out += t * o.p; rest -= t; }
        else { const t = Math.min(rest / o.p, o.q); out += t; rest -= t * o.p; }
        used++;
      }
      if (rest > amount * 1e-9) throw new Error("Carnet insuffisant pour ce montant");
      const factor = Math.pow(10, tout.dec);
      out = Math.floor(out * factor + 1e-9) / factor;
      const minUnits = Math.floor(out * (1 - slipPct / 100) * factor);
      if (!(minUnits >= 1) || !Number.isSafeInteger(minUnits)) throw new Error("Montant trop faible");
      const minStr = (minUnits / factor).toFixed(tout.dec);
      const bestRate = selling ? orders[0].p : 1 / orders[0].p;           // tout par tin au meilleur ordre
      const impact = (1 - (out / amount) / bestRate) * 100;
      return {out, minOut: `${minStr} ${tout.sym}`, memo: `${minStr} ${tout.sym}@${tout.contract}`, to: c.contract, impact,
              detail: `marché ${m.id} · ${used} ordre(s) du carnet · ordre à prix limite`,
              info: {feePct: 0, pools: [{liq: `carnet : ${orders.length} ordres`, spot: bestRate}]}, check: () => true,
              // relecture du carnet juste avant la signature : si le gain a fondu, on annule plutôt que de laisser un ordre ouvert
              recheck: async () => {
                this.books.clear();
                const q2 = await this.quote({tin, tout, amount, slipPct});
                if (!(q2.out >= out * (1 - Math.min(slipPct, 1) / 100))) throw new Error("Le carnet a changé depuis le devis : relancez la recherche.");
              }};
    },
  },

  // WaxOnEdge : l'API renvoie des transferts prêts à signer (parfois plusieurs, routes divisées entre DEX).
  // Tout vient d'un serveur tiers : chaque destination doit être dans la liste autorisée, sinon la route est ignorée.
  woe: {
    label: "WaxOnEdge",
    async loadTokens() { return []; },
    async quote({tin, tout, amount, slipPct, receiver}) {
      const c = ADAPTERS_CONFIG.woe;
      const params = new URLSearchParams({
        token_in: `${tin.sym}_${tin.contract}`, token_out: `${tout.sym}_${tout.contract}`,
        amount_in: String(amount), slippage: String(Math.round(slipPct * 100)), receiver,
        split_max_routes: "4", filter_exchange: "", filter_type: "", chain: "wax",
      });
      const r = await fetch(`${c.api}/api/swap/routes?${params}`).then(r => r.json());
      const route = Array.isArray(r) ? r[0] : null;
      if (!route || !Array.isArray(route.actions) || !route.actions.length) throw new Error("Aucune route");
      const out = parseFloat(route.amount_received), min = parseFloat(route.minimum_received);
      if (!(out > 0) || !(min > 0) || min > out) throw new Error("Réponse invalide");
      let total = 0;
      for (const a of route.actions) {
        if (!c.allowed.includes(a.to)) throw new Error(`Destination ${a.to} non autorisée : route ignorée`);
        const q = parseAsset(String(a.quantity));
        if (q.sym !== tin.sym || !(q.amount > 0)) throw new Error("Quantité inattendue : route ignorée");
        if (typeof a.memo !== "string" || a.memo.length > 256) throw new Error("Mémo inattendu : route ignorée");
        total += q.amount;
      }
      if (total < amount * 0.99 || total > amount * 1.0001) throw new Error("Montants incohérents : route ignorée");
      const fees = (Number(route.fees) || 0) + (Number(route.platform_fees) || 0); // en points de base (÷100 = %)
      return {out, minOut: `${min.toFixed(tout.dec)} ${tout.sym}`, impact: null,
              // plusieurs transferts possibles : l'exécution de ce type de route n'est pas activée
              actions: route.actions.map(a => ({to: a.to, quantity: String(a.quantity), memo: a.memo})),
              memo: route.actions[0].memo, to: route.actions[0].to,
              detail: `${route.actions.length} transfert(s) · frais ${(fees / 100).toFixed(2)}%`, check: () => true};
    },
  },
};

/* ====================== AGRÉGATEUR ====================== */
let allOpts = [];
/* Liquidité : 🟡 le token a un pool avec au moins 10 WAX ; 🟢 il a un pool avec un token DOV (contrat dovvaultfort).
   Lu sur les pools Alcor, Defibox et Taco déjà chargés. */
const DOV = {contract: "dovvaultfort", syms: new Set(["DOVX", "DOVF", "DOVR", "DOVS", "DOVH"])};
const MIN_WAX_LIQ = 10;
const liqFlags = new Map();
function buildLiq() {
  const asExt = (q, contract) => { const a = parseAsset(q); return {sym: a.sym, contract, amount: a.amount}; };
  const edges = [];
  for (const r of adapters.alcor.byId?.values() ?? []) if (r.active !== false) edges.push([asExt(r.tokenA.quantity, r.tokenA.contract), asExt(r.tokenB.quantity, r.tokenB.contract)]);
  for (const p of adapters.defibox.pairs ?? []) {
    const a = adapters.defibox.sym(p.token0), b = adapters.defibox.sym(p.token1);
    edges.push([{...a, amount: parseAsset(p.reserve0).amount}, {...b, amount: parseAsset(p.reserve1).amount}]);
  }
  for (const p of adapters.taco.pairs ?? []) edges.push([adapters.taco.ext(p.pool1), adapters.taco.ext(p.pool2)]);
  liqFlags.clear();
  const mark = (u, v) => {
    const k = tokenKey(u), f = liqFlags.get(k) ?? {wax: false, dov: false};
    if (v.sym === "WAX" && v.contract === "eosio.token" && v.amount >= MIN_WAX_LIQ && k !== tokenKey(v)) f.wax = true;
    if (DOV.syms.has(v.sym) && v.contract === DOV.contract && v.amount > 0 && k !== tokenKey(v)) f.dov = true;
    liqFlags.set(k, f);
  };
  for (const [x, y] of edges) { mark(x, y); mark(y, x); }
}
const flagClass = k => { const f = liqFlags.get(k); return f ? (f.wax && f.dov ? "liqb" : f.wax ? "liqw" : f.dov ? "liqd" : "") : ""; };
function mkOption(o) {
  const c = flagClass(o.k), f = liqFlags.get(o.k);
  const op = new Option(`${f?.wax ? "🟡" : ""}${f?.dov ? "🟢" : ""}${f && (f.wax || f.dov) ? " " : ""}${o.label}`, o.k); // texte, pas de HTML
  if (c) op.className = c;
  return op;
}
const weight = k => market.liq.get(k) ?? (market.px.has(k) ? 1 : 0);
// Tokens actifs d'abord (liquidité en WAX décroissante), puis les autres par ordre alphabétique
function orderOpts() {
  allOpts.sort((a, b) => weight(b.k) - weight(a.k) || a.t.sym.localeCompare(b.t.sym));
  for (const id of ["tin", "tout"]) {
    const sel = $(id), find = $(id === "tin" ? "findIn" : "findOut");
    if (find.value) continue;                       // recherche en cours : on ne touche pas à la liste
    const cur = sel.value;
    sel.replaceChildren(...allOpts.map(mkOption));
    if (cur) sel.value = cur;
  }
}
/* Recherche : filtre la liste (nom ou contrat), meilleurs résultats d'abord ; Entrée choisit le premier. */
function setupFinder(inputId, selId) {
  const inp = $(inputId), sel = $(selId);
  const fill = list => sel.replaceChildren(...list.map(mkOption));
  const rank = (o, q) => {
    const s = o.t.sym.toLowerCase(), c = o.t.contract.toLowerCase();
    return s === q ? 0 : s.startsWith(q) ? 1 : c === q ? 2 : s.includes(q) ? 3 : c.includes(q) ? 4 : 9;
  };
  const reset = () => { const cur = sel.value; sel.size = 1; fill(allOpts); sel.value = cur; inp.value = ""; };
  const pick = k => { reset(); sel.value = k; sel.dispatchEvent(new Event("change")); };
  inp.addEventListener("input", () => {
    const q = inp.value.trim().toLowerCase();
    if (!q) return reset();
    const hits = allOpts.map(o => [rank(o, q), o]).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0] || weight(b[1].k) - weight(a[1].k) || a[1].t.sym.localeCompare(b[1].t.sym)).map(x => x[1]).slice(0, 200);
    fill(hits); sel.size = Math.min(7, Math.max(2, hits.length));
    if (!hits.length) sel.replaceChildren(new Option("Aucun token trouvé", ""));
  });
  inp.addEventListener("keydown", e => { if (e.key === "Enter" && sel.options[0]?.value) { e.preventDefault(); pick(sel.options[0].value); } });
  sel.addEventListener("change", () => { if (inp.value && sel.value) pick(sel.value); });
}
async function loadTokens() {
  await Promise.all(Object.entries(adapters).filter(([name]) => ADAPTERS_CONFIG[name].enabled).map(async ([name, a]) => {
    try { for (const t of await a.loadTokens()) if (okToken(t)) tokens.set(tokenKey(t), t); }
    catch (e) { console.warn(name, e); }
  }));
  const sorted = [...tokens.entries()];
  allOpts = sorted.map(([k, t]) => ({k, t, label: `${t.sym} (${t.contract})`}));
  buildLiq();

  for (const sel of [$("tin"), $("tout")]) sel.replaceChildren(...allOpts.map(mkOption));
  if (tokens.has("wax-eosio.token")) $("tin").value = "wax-eosio.token";
  $("tout").selectedIndex = Math.min(1, $("tout").options.length - 1);
  buildStables();
  setupFinder("findIn", "tin"); setupFinder("findOut", "tout");
  orderOpts();
}

/* Raccourcis stablecoins : seuls les tokens réellement présents dans les pools sont proposés.
   Aucun contrat n'est écrit en dur : le contrat est affiché sur chaque bouton pour que l'utilisateur
   vérifie, et un avertissement apparaît si plusieurs tokens portent le même nom (faux tokens possibles). */
const STABLE_SYMBOLS = new Set(["USDC", "WAXUSDC", "USDT"]);
function buildStables() {
  const list = [...tokens.entries()].filter(([, t]) => STABLE_SYMBOLS.has(t.sym)).sort((a, b) => a[1].sym.localeCompare(b[1].sym));
  const box = $("stables");
  box.replaceChildren(...list.map(([k, t]) => {
    const b = document.createElement("button");
    b.type = "button"; b.dataset.key = k; b.textContent = `${t.sym} · ${t.contract}`;
    b.onclick = () => { $("tout").value = k; syncStables(); refreshQuotes(); renderMarket(); };
    return b;
  }));
  const dup = [...STABLE_SYMBOLS].filter(s => list.filter(([, t]) => t.sym === s).length > 1);
  $("stableWarn").textContent = dup.length
    ? `Attention : plusieurs tokens portent le nom ${dup.join(", ")}. Vérifiez le contrat affiché avant de swapper.` : "";
  syncStables();
}
function syncStables() {
  document.querySelectorAll("#stables button").forEach(b => b.classList.toggle("on", b.dataset.key === $("tout").value));
}

/* ====================== ROUTES EN PLUSIEURS ÉTAPES ======================
   Chemin possible : token A -> pivot (sur un DEX) -> token B (sur un autre DEX, ou le même).
   Chaque étape est une transaction distincte, signée et confirmée par l'utilisateur ; le montant de
   l'étape 2 est celui réellement reçu à l'étape 1. Seuls les DEX vérifiés participent. */
const MULTI_PENALTY = 0.997; // chaque signature supplémentaire doit rapporter plus de 0,3 % pour être préférée
const floorTo = (x, dec) => Math.floor(x * Math.pow(10, dec) + 1e-9) / Math.pow(10, dec);
const score = r => r.out * (r.multi ? Math.pow(MULTI_PENALTY, r.legs.length - 1) : 1);

function pickHubs(tin, tout) {
  const all = [...tokens.values()];
  const bySym = sym => all.filter(t => t.sym === sym);
  const hubs = [];
  const wax = all.find(t => t.sym === "WAX" && t.contract === "eosio.token");
  if (wax) hubs.push(wax);
  for (const sym of STABLE_SYMBOLS) { const l = bySym(sym); if (l.length === 1) hubs.push(l[0]); } // un seul contrat pour ce nom
  return hubs.filter(h => tokenKey(h) !== tokenKey(tin) && tokenKey(h) !== tokenKey(tout)).slice(0, 4);
}

/* Routes possibles = suites de DEX tous différents (Alcor, Taco, Defibox), de 2 ou 3 étapes, avec des pivots
   (WAX, stablecoins) entre chaque étape. Une route n'est proposée que si chaque étape a un devis valide. */
function seqs(arr, n) {
  if (n === 0) return [[]];
  return arr.flatMap(x => seqs(arr.filter(y => y !== x), n - 1).map(rest => [x, ...rest]));
}
async function planMulti({tin, tout, amount, slipPct, receiver}) {
  const names = Object.keys(adapters).filter(n => ADAPTERS_CONFIG[n].enabled);
  const hubs = pickHubs(tin, tout);
  // un même devis n'est demandé qu'une fois (les chaînes partagent leurs premières étapes)
  const cache = new Map();
  const quoteLeg = (D, a, b, amt) => {
    const k = `${D}|${tokenKey(a)}|${tokenKey(b)}|${amt}`;
    if (!cache.has(k)) cache.set(k, adapters[D].quote({tin: a, tout: b, amount: amt, slipPct, receiver})
      .then(r => (r.impact != null && r.impact > MAX_IMPACT_PCT) ? null : r).catch(() => null));
    return cache.get(k);
  };
  const chains = [];
  for (const hub of hubs) for (const d of seqs(names, 2)) chains.push({dexes: d, via: [hub]});
  const h3 = hubs.slice(0, 2);   // 3 étapes : 2 pivots au plus, pour limiter les appels
  for (const h1 of h3) for (const h2 of h3) if (h1 !== h2) for (const d of seqs(names, 3)) chains.push({dexes: d, via: [h1, h2]});

  const jobs = chains.map(async ({dexes, via}) => {
    const toks = [...via, tout];
    const legs = []; let cur = tin, amt = amount, imp = 0;
    for (let i = 0; i < dexes.length; i++) {
      const q = await quoteLeg(dexes[i], cur, toks[i], amt);
      if (!q) return null;
      legs.push({...q, name: dexes[i], label: adapters[dexes[i]].label, toTok: toks[i], from: cur, amtIn: amt});
      imp = Math.max(imp, q.impact ?? 0);
      cur = toks[i];
      if (i < dexes.length - 1) { amt = floorTo(q.out, cur.dec); if (!(amt > 0)) return null; }
    }
    const last = legs[legs.length - 1], n = legs.length;
    return {
      name: dexes.join("+"), label: dexes.map(d => adapters[d].label).join(" → "), multi: true, verified: dexes.every(d => ADAPTERS_CONFIG[d].verified), manual: dexes.some(d => ADAPTERS_CONFIG[d].manualOnly),
      beta: dexes.some(d => ADAPTERS_CONFIG[d].beta),
      out: last.out, minOut: last.minOut, impact: imp,
      detail: `${n} étapes via ${via.map(v => v.sym).join(" puis ")} · ${n} signatures`,
      path: `${tin.sym} ` + legs.map(l => `→ ${l.toTok.sym} (${l.label})`).join(" "),
      legs,
      view: legs.map(l => ({name: l.name, label: l.label, tin: l.from, tout: l.toTok, amtIn: l.amtIn, out: l.out, info: l.info})),
    };
  });
  return (await Promise.all(jobs)).filter(Boolean);
}

async function refreshQuotes() {
  const my = ++reqId;
  stepSlip = {}; armed = null; cont = null; $("go").textContent = "Swap";
  quotes = []; selected = null; $("go").disabled = true; $("out").value = ""; $("detail").innerHTML = "";
  const amount = parseFloat($("amt").value);
  const tin = tokens.get($("tin").value), tout = tokens.get($("tout").value);
  if (!amount || amount <= 0 || !tin || !tout || tin === tout) { $("routes").textContent = "Choisissez deux tokens différents et un montant."; return; }
  $("routes").textContent = "Comparaison des routes…";
  // slippage borné à 0,05–5 % (une saisie absurde ne doit pas vider un swap)
  const slipPct = Math.min(5, Math.max(0.05, parseFloat($("slip").value) || 0.5));
  if (String(slipPct) !== $("slip").value.trim() && document.activeElement !== $("slip")) $("slip").value = slipPct;
  const receiver = session ? String(session.actor) : "alcor";

  const results = await Promise.all(Object.entries(adapters).map(async ([name, a]) => {
    const cfg = ADAPTERS_CONFIG[name];
    if (!cfg.enabled) return {name, label: a.label, off: true, error: "désactivé"};
    try {
      const q = await a.quote({tin, tout, amount, slipPct, receiver});
      if (q.impact != null && q.impact > MAX_IMPACT_PCT) throw new Error(`Impact de prix trop élevé (${q.impact.toFixed(1)} %) : route refusée`);
      return {name, label: a.label, verified: cfg.verified, manual: !!cfg.manualOnly, beta: !!cfg.beta, ...q,
              view: [{name, label: a.label, tin, tout, amtIn: amount, out: q.out, info: q.info}]};
    }
    catch (e) { return {name, label: a.label, error: e.message}; }
  }));
  if (my !== reqId) return; // réponse périmée
  $("routes").textContent = "Recherche des routes (1 à 3 étapes)…";
  const multis = await planMulti({tin, tout, amount, slipPct, receiver}).catch(() => []);
  if (my !== reqId) return;

  quotes = results; quoteAt = Date.now();
  const ok = [...results.filter(r => !r.error), ...multis].sort((a, b) => score(b) - score(a));
  const execOk = ok.filter(r => r.verified);
  const best = execOk.find(r => !r.manual) || null;   // une route « carnet » n'est jamais présélectionnée
  selected = best;
  if (best) $("out").value = best.out.toFixed(tout.dec);
  render(ok, results.filter(r => r.error), best, tout);
  showDetail(best);
  $("go").disabled = !(session && best);
}

function render(ok, bad, best, tout) {
  const el = $("routes"); el.className = ""; el.innerHTML = "";
  const tinTok = tokens.get($("tin").value);
  for (const r of ok) {
    const d = document.createElement("div");
    d.className = "route" + (r === best ? " best sel" : "") + (r.verified ? "" : " off");
    d.innerHTML = `<div><b>${esc(r.label)}</b> ${r.multi ? `<span class="warn">${r.legs.length} étapes</span>` : ""} ${r.beta ? '<span class="warn">bêta</span>' : ""} ${r.manual ? '<span class="warn">carnet d\'ordres : choix manuel</span>' : ""} ${r === best ? '<span class="tag">MEILLEUR</span>' : ""}
      <small>${esc(r.detail)}</small>
      <small class="path">Chemin : ${esc(r.path || `${tinTok.sym} → ${tout.sym} (${r.label})`)}</small>${r.verified ? "" : '<span class="warn">non vérifié : comparaison seulement</span>'}</div>
      <div style="text-align:right"><b>${esc(r.out.toFixed(tout.dec))}</b><small>min ${esc(r.minOut)}</small></div>`;
    if (r.verified) d.onclick = () => { selected = r; $("out").value = r.out.toFixed(tout.dec); showDetail(r);
      el.querySelectorAll(".route").forEach(x => x.classList.remove("sel")); d.classList.add("sel"); };
    el.appendChild(d);
  }
  if (ok.length > 1) el.insertAdjacentHTML("afterbegin", `<div class="mut" style="margin-bottom:6px">${ok.length} routes possibles : touchez celle de votre choix (la meilleure est présélectionnée).</div>`);
  if (!ok.length) el.insertAdjacentHTML("afterbegin", '<div class="err">Aucune route possible pour cette paire et ce montant.</div>');
  if (!session) el.insertAdjacentHTML("beforeend", '<div class="mut">Connectez votre wallet pour swapper.</div>');
}

/* ====================== DÉTAIL DE LA ROUTE CHOISIE ====================== */
const nf = (x, d) => Number.isFinite(x) ? x.toLocaleString("fr-FR", {minimumFractionDigits: 0, maximumFractionDigits: d}) : "—";
const pct = x => x == null ? "—" : `${x.toLocaleString("fr-FR", {maximumFractionDigits: 2, minimumFractionDigits: 2})} %`;
// Pastille simple (initiale du DEX) : ce ne sont pas les logos officiels
const badge = (name, label) => `<span class="bd ${esc(name)}" aria-hidden="true">${esc(label[0])}</span>`;
function showDetail(r) {
  const el = $("detail");
  const tin = tokens.get($("tin").value), tout = tokens.get($("tout").value), amount = parseFloat($("amt").value);
  if (!r || !r.view || !tin || !tout || !(amount > 0)) { el.innerHTML = ""; return; }
  const slip = Math.min(5, Math.max(0.05, parseFloat($("slip").value) || 0.5));
  const fees = r.view.map(v => v.info?.feePct);
  const feeKnown = fees.every(f => f != null), feeSum = fees.reduce((a, f) => a + (f ?? 0), 0);
  const feeMax = r.view.some(v => v.info?.feeMax);
  const rate = r.out / amount;
  const flow = [`<span class="pill">${esc(nf(amount, tin.dec))} ${esc(tin.sym)}</span>`];
  for (const v of r.view) flow.push(`<span class="arrow">→</span><span class="dex">${badge(v.name, v.label)}${esc(v.label)}</span><span class="arrow">→</span><span class="pill">${esc(v === r.view[r.view.length - 1] ? nf(r.out, tout.dec) + " " : "")}${esc(v.tout.sym)}</span>`);
  const rows = r.view.map((v, i) => {
    const px = v.out / v.amtIn;
    const pools = (v.info?.pools || []).map(pl => `<div>${esc(pl.liq)}</div>`).join("") || "—";
    return `<tr><td>${badge(v.name, v.label)}<b>${esc(v.label)}</b></td><td>${pools}</td>
      <td>${esc(nf(px, 8))} ${esc(v.tout.sym)}/${esc(v.tin.sym)}<br><span class="mut">${esc(nf(1 / px, 8))} ${esc(v.tin.sym)}/${esc(v.tout.sym)}</span></td>
      <td>${esc(nf(v.amtIn, v.tin.dec))} ${esc(v.tin.sym)}</td><td>${esc(nf(v.out, v.tout.dec))} ${esc(v.tout.sym)}</td>
      <td><input class="ss" data-i="${i}" value="${esc(slipFor(i))}" inputmode="decimal" aria-label="Slippage étape ${i + 1} en pourcent"> %</td></tr>`;
  }).join("");
  el.innerHTML = `<div class="dt"><h3>Détail de la route choisie : ${esc(r.label)}</h3>
    <div class="flow">${flow.join("")}</div>
    <div class="kv">
      <span>Minimum reçu</span><span>${esc(r.minOut)}</span>
      <span>Taux</span><span>${esc(nf(rate, 8))} ${esc(tout.sym)} par ${esc(tin.sym)}</span>
      <span>Impact de prix</span><span>${r.impact != null ? esc(pct(r.impact)) : "—"}</span>
      <span>Slippage max</span><span>${esc(pct(slip))}</span>
      <span>Frais de swap${feeMax ? " (max)" : ""}</span><span>${feeKnown ? esc(pct(feeSum)) : "non lus"}</span>
      <span class="sub">Frais plateforme wax.tools</span><span>0,00 %</span>
    </div>
    <div class="sc"><table><thead><tr><th>Échange</th><th>Liquidité</th><th>Prix</th><th>Vous envoyez</th><th>Vous recevez</th><th>Slippage</th></tr></thead><tbody>${rows}</tbody></table></div>
    <p class="mut" style="margin:8px 0 0">${r.view.length > 1 ? `${r.view.length} signatures : chaque étape est recotée avec le montant réellement reçu. ` : ""}Les frais Taco affichés sont le maximum (moins avec du TACO en solde).</p></div>`;
}

// Slippage propre à une étape : on redemande le devis de CETTE étape (nouveau minimum reçu dans le mémo)
$("detail").addEventListener("change", async e => {
  const inp = e.target.closest?.("input.ss"); if (!inp || !selected || busy) return;
  const i = parseInt(inp.dataset.i, 10), r = selected, my = reqId;
  const v = r.view[i]; if (!v) return;
  const val = clampSlip(parseFloat(String(inp.value).replace(",", ".")));
  const prev = stepSlip[i];
  stepSlip[i] = val;
  try {
    const q = await adapters[v.name].quote({tin: v.tin, tout: v.tout, amount: v.amtIn, slipPct: val, receiver: session ? String(session.actor) : "alcor"});
    if (my !== reqId || selected !== r) return;
    if (r.legs) { Object.assign(r.legs[i], q, {name: v.name, label: v.label, toTok: v.tout, from: v.tin, amtIn: v.amtIn}); r.minOut = r.legs[r.legs.length - 1].minOut; }
    else Object.assign(r, q);
    v.info = q.info ?? v.info;
    setMsg(`Slippage de l'étape ${i + 1} : ${val} %.`);
  } catch (err) {
    if (prev === undefined) delete stepSlip[i]; else stepSlip[i] = prev;
    setMsg(`Slippage refusé pour l'étape ${i + 1} : ${err.message || err}`, "err");
  }
  showDetail(r);
});

/* ====================== COURS DES TOKENS (panneau de droite) ====================== */
// Prix actuel : calculé dans le navigateur depuis les pools Alcor (lecture de la chaîne).
// Historique : relevés toutes les 5 min par une Edge Function Supabase (données publiques).
const market = {hours: 24, liq: new Map(), px: new Map(), waxUsd: null, unit: "wax", hist: new Map(), at: 0};
const SYM_STABLES = new Set(["USDC", "WAXUSDC", "USDT"]);
const CK = "wax.tools.px.v1";
function saveCache() {
  try { localStorage.setItem(CK, JSON.stringify({at: market.at, waxUsd: market.waxUsd, px: [...market.px]})); } catch {}
}
function loadCache() {
  try {
    const c = JSON.parse(localStorage.getItem(CK) || "null");
    if (c && Array.isArray(c.px) && Date.now() - c.at < 6 * 3600e3) {
      market.px = new Map(c.px.filter(([k, v]) => typeof k === "string" && v > 0)); market.waxUsd = c.waxUsd > 0 ? c.waxUsd : null; market.at = c.at;
      return true;
    }
  } catch {}
  return false;
}
// Dernier relevé du serveur : une seule petite requête, bien plus rapide que lire tous les pools
async function loadLatest() {
  const r = await fetch(`${SUPABASE.url}/functions/v1/ticks?latest=1`, {headers: {Authorization: `Bearer ${SUPABASE.anonKey}`, apikey: SUPABASE.anonKey}});
  const j = await r.json();
  if (!Array.isArray(j) || !j.length) return;
  const px = new Map(); let wu = null;
  for (const x of j) if (typeof x.token === "string" && x.price_wax > 0) { px.set(x.token, x.price_wax); if (x.wax_usd > 0) wu = x.wax_usd; }
  px.set("wax-eosio.token", 1); market.px = px; market.waxUsd = wu; market.at = Date.now();
}
async function loadMarket() {
  const c = ADAPTERS_CONFIG.alcor.contract;
  const pools = await tableRows(c, c, "pools");
  const bw = new Map(), bs = new Map(); let wu = null;
  for (const p of pools) {
    if (p.active === false || !p.currSlot?.sqrtPriceX64) continue;
    const a = parseAsset(p.tokenA.quantity), b = parseAsset(p.tokenB.quantity);
    const ka = `${a.sym}-${p.tokenA.contract}`.toLowerCase(), kb = `${b.sym}-${p.tokenB.contract}`.toLowerCase();
    const sp = Number(BigInt(p.currSlot.sqrtPriceX64)) / 2 ** 64;
    const bPerA = sp * sp * 10 ** (a.dec - b.dec);
    if (!(bPerA > 0) || !isFinite(bPerA)) continue;
    for (const d of [{kx: ka, ky: kb, y: b, price: bPerA}, {kx: kb, ky: ka, y: a, price: 1 / bPerA}]) {
      if (!(d.y.amount > 0)) continue;
      if (d.ky === "wax-eosio.token" && d.y.amount >= 50) { const x = bw.get(d.kx); if (!x || d.y.amount > x.liq) bw.set(d.kx, {v: d.price, liq: d.y.amount}); }
      if (SYM_STABLES.has(d.y.sym) && d.y.amount >= 10) {
        if (d.kx === "wax-eosio.token") { if (!wu || d.y.amount > wu.liq) wu = {v: d.price, liq: d.y.amount}; }
        else { const x = bs.get(d.kx); if (!x || d.y.amount > x.liq) bs.set(d.kx, {v: d.price, liq: d.y.amount}); }
      }
    }
  }
  const waxUsd = wu && wu.v > 0.001 && wu.v < 10 ? wu.v : null;
  const px = new Map([["wax-eosio.token", 1]]);
  for (const [k, v] of bw) px.set(k, v.v);
  if (waxUsd) for (const [k, v] of bs) if (!px.has(k)) px.set(k, v.v / waxUsd);
  market.liq = new Map([...bw].map(([k, v]) => [k, v.liq]));
  market.px = px; market.waxUsd = waxUsd; market.at = Date.now(); saveCache();
}
// 1 234,5 / 0,000123 : assez de chiffres significatifs pour les très petits prix
function fmtPx(v) {
  if (!Number.isFinite(v)) return "—";
  const d = v >= 1000 ? 2 : v >= 1 ? 4 : Math.min(12, Math.max(4, 3 - Math.floor(Math.log10(v))));
  return v.toLocaleString("fr-FR", {maximumFractionDigits: d});
}
const PERIODS = {1: "1 h", 4: "4 h", 24: "24 h", 720: "30 j"};
const HK = "wax.tools.hist.v1:";
const hcache = new Map();          // mémoire : "clé|heures" -> {at, rows}
// Lecture synchrone (mémoire puis stockage du navigateur) pour afficher le graphique tout de suite
function histCached(key, hours) {
  const id = `${key}|${hours}`;
  const m = hcache.get(id); if (m) return m;
  try {
    const c = JSON.parse(localStorage.getItem(HK + id) || "null");
    if (c && Array.isArray(c.rows) && Date.now() - c.at < 3 * 86400e3) { hcache.set(id, c); return c; }
  } catch {}
  return null;
}
async function loadHistory(key, hours) {
  const id = `${key}|${hours}`, c = histCached(key, hours);
  if (c && Date.now() - c.at < 60000) return c.rows;
  try {
    const r = await fetch(`${SUPABASE.url}/functions/v1/ticks?token=${encodeURIComponent(key)}&hours=${hours}`,
      {headers: {Authorization: `Bearer ${SUPABASE.anonKey}`, apikey: SUPABASE.anonKey}});
    const j = await r.json();
    if (Array.isArray(j)) {
      const rows = j.filter(x => Number.isFinite(x.price_wax)).map(x => ({t: Date.parse(x.ts), w: x.price_wax, u: x.wax_usd == null ? null : x.price_wax * x.wax_usd}));
      const e = {at: Date.now(), rows}; hcache.set(id, e);
      try { localStorage.setItem(HK + id, JSON.stringify(e)); } catch {}
      return rows;
    }
  } catch {}
  return c ? c.rows : [];
}
function chartSvg(rows, unit) {
  const pts = rows.map(r => ({t: r.t, v: unit === "usd" ? r.u : r.w})).filter(p => p.v != null && p.v > 0);
  if (pts.length < 2) return `<svg viewBox="0 0 300 96" role="img" aria-label="Graphique en attente de données"><line x1="4" y1="48" x2="296" y2="48" stroke="var(--line)" stroke-width="2" stroke-dasharray="4 4"/></svg>
    <div class="mut">Pas encore assez de relevés sur ${PERIODS[market.hours]} (un point toutes les 5 min, l'historique se construit au fil du temps).</div>`;
  const W = 300, H = 96, L = 4, R = 4, T = 8, B = 8;
  const lo = Math.min(...pts.map(p => p.v)), hi = Math.max(...pts.map(p => p.v));
  const span = hi - lo || hi * 0.01 || 1;
  const t0 = pts[0].t, t1 = pts[pts.length - 1].t || t0 + 1;
  const X = t => L + (W - L - R) * (t - t0) / Math.max(1, t1 - t0);
  const Y = v => H - B - (H - T - B) * (v - lo) / span;
  const line = pts.map(p => `${X(p.t).toFixed(1)},${Y(p.v).toFixed(1)}`).join(" ");
  const last = pts[pts.length - 1], up = last.v >= pts[0].v;
  const col = up ? "var(--ok)" : "var(--err)";
  const chg = (last.v / pts[0].v - 1) * 100;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Prix sur la période">
    <polygon points="${X(t0)},${H - B} ${line} ${X(t1)},${H - B}" fill="${col}" fill-opacity="0.12" stroke="none"/>
    <polyline points="${line}" fill="none" stroke="${col}" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="${X(last.t).toFixed(1)}" cy="${Y(last.v).toFixed(1)}" r="3" fill="${col}"/></svg>
    <div class="mut" style="display:flex;justify-content:space-between"><span>min ${esc(fmtPx(lo))} · max ${esc(fmtPx(hi))}</span><span class="${up ? "up" : "down"}">${chg >= 0 ? "+" : ""}${chg.toFixed(1)} % (${PERIODS[market.hours]})</span></div>`;
}
const chartPlaceholder = () => `<svg viewBox="0 0 300 96" aria-hidden="true"><line x1="4" y1="48" x2="296" y2="48" stroke="var(--line)" stroke-width="2" stroke-dasharray="4 4"/></svg><div class="mut">Chargement…</div>`;
function drawCard(el, tok, role, rows) {
  const key = tokenKey(tok), w = market.px.get(key), u = w != null && market.waxUsd ? w * market.waxUsd : null;
  el.innerHTML = `<div class="top"><b>${esc(tok.sym)}</b><span class="mut">${role} · ${esc(tok.contract)}</span></div>
    <div class="px"><div><span>Cours en WAX</span>${w != null ? esc(fmtPx(w)) + " WAX" : "—"}</div>
    <div><span>Cours en USD</span>${u != null ? "$" + esc(fmtPx(u)) : "—"}</div></div>
    <div class="chart">${rows ? chartSvg(rows, market.unit) : chartPlaceholder()}</div>`;
}
async function renderCard(el, tok, role) {
  if (!tok) { el.innerHTML = `<div class="mut">${role} : choisissez un token.</div>`; return; }
  const key = tokenKey(tok), hours = market.hours;
  const cached = histCached(key, hours);
  drawCard(el, tok, role, cached ? cached.rows : null);     // affichage immédiat (cache), puis mise à jour
  const rows = await loadHistory(key, hours);
  if (el.dataset.key !== key || market.hours !== hours) return;   // token ou période changés entre-temps
  drawCard(el, tok, role, rows);
}
// Paire courante : retenue dans le navigateur pour afficher les graphiques avant même le chargement des listes
const PK = "wax.tools.pair.v1";
const pairKeys = (() => { try { const j = JSON.parse(localStorage.getItem(PK) || "null"); if (j && typeof j.a === "string") return j; } catch {} return {a: "wax-eosio.token", b: ""}; })();
const stub = k => { const i = k.indexOf("-"); return i > 0 ? {sym: k.slice(0, i).toUpperCase(), contract: k.slice(i + 1)} : null; };
const validKey = k => /^[a-z]{1,7}-[a-z1-5.]{1,12}$/.test(k);
function renderMarket() {
  if ($("tin").value) pairKeys.a = $("tin").value;
  if ($("tout").value) pairKeys.b = $("tout").value;
  try { localStorage.setItem(PK, JSON.stringify(pairKeys)); } catch {}
  const pick = k => k && validKey(k) ? (tokens.get(k) ?? stub(k)) : null;
  for (const [id, k, r] of [["mkIn", pairKeys.a, "Vous payez"], ["mkOut", pairKeys.b, "Vous recevez"]]) {
    const el = $(id), t = pick(k); el.dataset.key = t ? tokenKey(t) : ""; renderCard(el, t, r);
  }
}
document.querySelectorAll("#period button").forEach(btn => btn.onclick = () => {
  market.hours = parseInt(btn.dataset.h, 10);
  document.querySelectorAll("#period button").forEach(x => x.classList.toggle("on", x === btn));
  renderMarket();
});
document.querySelectorAll("#unit button").forEach(btn => btn.onclick = () => {
  market.unit = btn.dataset.u;
  document.querySelectorAll("#unit button").forEach(x => x.classList.toggle("on", x === btn));
  renderMarket();
});
// Ordre : cache du navigateur (instantané) -> relevé serveur (≈ 0,3 s) -> pools Alcor (exact, plus lent)
async function refreshMarket(first = false) {
  if (first) { if (loadCache()) renderMarket(); try { await loadLatest(); saveCache(); renderMarket(); } catch {} }
  try { await loadMarket(); if (allOpts.length) orderOpts(); } catch { /* on garde les derniers prix connus */ }
  renderMarket();
}

/* ====================== JOURNAL (Supabase Edge Function) ====================== */
// Le client n'envoie que {account, tx_id} : le serveur relit la transaction sur la chaîne
// et ne garde que ce qu'il y a vérifié (aucune donnée déclarée par le navigateur n'est stockée).
async function logSwap({txId}) {
  if (!SUPABASE.url || !/^[0-9a-f]{64}$/.test(txId)) return;
  try {
    await fetch(`${SUPABASE.url}/functions/v1/swaps`, {
      method: "POST",
      headers: {"Content-Type": "application/json", Authorization: `Bearer ${SUPABASE.anonKey}`, apikey: SUPABASE.anonKey},
      body: JSON.stringify({account: String(session.actor), tx_id: txId}),
    });
  } catch (e) { console.warn("journal swap", e); }
}

/* ====================== EXÉCUTION ====================== */
async function balanceOf(t) {
  const r = await rpc("/v1/chain/get_currency_balance", {code: t.contract, account: String(session.actor), symbol: t.sym});
  return Array.isArray(r) && r[0] ? parseAsset(r[0]).amount : 0;
}

// Envoie UNE étape : contrôles finaux puis transfert vers le contrat de swap
async function sendLeg(leg, tinTok, amount) {
  if (leg.actions) throw new Error("Route multi-transferts non activée : choisissez une autre route.");
  if (!leg.check(String(session.actor))) throw new Error("Mémo incohérent avec votre compte : swap annulé.");
  if (!["swap.alcor", "swap.box", "swap.taco", "alcordexmain"].includes(leg.to)) throw new Error("Destination non autorisée : swap annulé.");
  if (leg.recheck) await leg.recheck();
  const quantity = `${amount.toFixed(tinTok.dec)} ${tinTok.sym}`;
  const res = await session.transact({action: {
    account: tinTok.contract, name: "transfer", authorization: [session.permissionLevel],
    data: {from: session.actor, to: leg.to, quantity, memo: leg.memo},
  }});
  const txId = res.resolved?.transaction.id ? String(res.resolved.transaction.id) : "";
  logSwap({txId});
  return txId;
}

// Prépare l'étape suivante (idx ≥ 1) avec le montant réellement reçu ; l'utilisateur confirme ensuite
const clampSlip = v => Math.min(5, Math.max(0.05, Number.isFinite(v) ? v : 0.5));
const slipFor = idx => clampSlip(stepSlip[idx] ?? parseFloat($("slip").value));
async function prepareStep(route, idx, tokIn, received) {
  const slipPct = slipFor(idx);
  const L = route.legs[idx], n = route.legs.length;
  const amount = floorTo(received, tokIn.dec);
  const q = await adapters[L.name].quote({tin: tokIn, tout: L.toTok, amount, slipPct, receiver: String(session.actor)});
  if (q.impact != null && q.impact > MAX_IMPACT_PCT) throw new Error(`Impact de prix trop élevé à l'étape ${idx + 1} (${q.impact.toFixed(1)} %)`);
  cont = {leg: {...q, label: L.label}, route, idx, tokIn, amount, received, at: Date.now()};
  const tout = route.legs[n - 1].toTok;
  $("go").textContent = `Étape ${idx + 1}/${n} : confirmer`;
  setMsg(`Étape ${idx + 1}/${n} prête : ${amount.toFixed(tokIn.dec)} ${tokIn.sym} → environ ${q.out.toFixed(L.toTok.dec)} ${L.toTok.sym} via ${L.label}${idx < n - 1 ? "" : ` (arrivée : ${tout.sym})`}. Confirmez.`);
}
// Attend que le pivot arrive dans le wallet (jusqu'à ~40 s) et renvoie le montant reçu
async function waitReceived(tok, before) {
  let received = 0;
  for (let i = 0; i < 20 && !(received > 0); i++) {
    await new Promise(r => setTimeout(r, 2000));
    received = (await balanceOf(tok).catch(() => before)) - before;
  }
  return received;
}

// Étape « carnet d'ordres » : double confirmation (un ordre sans contrepartie reste ouvert dans le carnet)
const isBook = n => !!ADAPTERS_CONFIG[n]?.manualOnly;
function needArm(key) {
  if (armed === key) { armed = null; return false; }
  armed = key; $("go").textContent = "Confirmer l'ordre carnet";
  setMsg("Alcor Market : votre transfert crée un ordre à prix limite dans le carnet. Si le carnet n'a plus assez d'ordres au moment de l'exécution, la partie non réalisée reste ouverte (annulable sur alcor.exchange). Le carnet est relu avant la signature. Touchez le bouton de nouveau pour confirmer.");
  return true;
}
async function doSwap() {
  if (busy || !session) return;
  if (!cont && (!selected || !selected.verified)) return;
  busy = true; $("go").disabled = true;
  try {
    // ---- Étape suivante d'une route en plusieurs étapes ----
    if (cont) {
      if (Date.now() - cont.at > QUOTE_MAX_AGE_MS) {
        await prepareStep(cont.route, cont.idx, cont.tokIn, cont.received);
        setMsg(`Devis de l'étape ${cont.idx + 1} mis à jour : vérifiez puis confirmez.`);
        return;
      }
      const {route, idx, tokIn, amount, leg} = cont, n = route.legs.length;
      if (isBook(route.legs[idx].name) && needArm(cont)) return;
      const nextTok = leg.toTok ?? route.legs[idx].toTok;
      const before = idx < n - 1 ? await balanceOf(nextTok) : 0;
      setMsg(`Étape ${idx + 1}/${n} : signature (${leg.label})…`);
      const txId = await sendLeg(leg, tokIn, amount);
      if (idx >= n - 1) {
        setMsg(`Route terminée ✔ (étape ${n}/${n} via ${leg.label}) tx : ${txId}`, "ok");
        cont = null; $("go").textContent = "Swap";
        return;
      }
      cont = null;
      setMsg(`Étape ${idx + 1}/${n} envoyée ✔ (tx ${txId}). Attente des ${nextTok.sym} reçus…`, "ok");
      const received = await waitReceived(nextTok, before);
      if (!(received > 0)) {
        return setMsg(`Étape ${idx + 1} faite mais ${nextTok.sym} pas encore visibles. Vos fonds sont dans votre wallet : relancez depuis ${nextTok.sym} pour finir.`, "err");
      }
      await prepareStep(route, idx + 1, nextTok, received);
      return;
    }
    // ---- Étape 1 (ou swap simple) ----
    if (Date.now() - quoteAt > QUOTE_MAX_AGE_MS) {
      await refreshQuotes();
      setMsg("Devis mis à jour : vérifiez le prix puis relancez le swap.");
      return;
    }
    const t = tokens.get($("tin").value);
    const amount = parseFloat($("amt").value);
    if (!t || !Number.isFinite(amount) || amount <= 0) return setMsg("Montant invalide.", "err");
    const route = selected;
    if (isBook(route.multi ? route.legs[0].name : route.name) && needArm(route)) return;
    $("go").textContent = route.multi ? $("go").textContent : "Swap";

    if (!route.multi) {
      setMsg(`Signature (${route.label})…`);
      const txId = await sendLeg(route, t, amount);
      setMsg(`Swap envoyé via ${route.label} ✔ tx : ${txId}`, "ok");
      return;
    }

    const n = route.legs.length, leg1 = route.legs[0], hub = leg1.toTok;
    const before = await balanceOf(hub);
    setMsg(`Étape 1/${n} : signature (${leg1.label}) ${t.sym} → ${hub.sym}…`);
    const tx1 = await sendLeg(leg1, t, amount);
    setMsg(`Étape 1/${n} envoyée ✔ (tx ${tx1}). Attente des ${hub.sym} reçus…`, "ok");
    const received = await waitReceived(hub, before);
    if (!(received > 0)) {
      return setMsg(`Étape 1 faite mais ${hub.sym} pas encore visibles. Vos fonds sont dans votre wallet : sélectionnez ${hub.sym} → ${route.legs[n - 1].toTok.sym} pour finir.`, "err");
    }
    await prepareStep(route, 1, hub, received);
  } catch (e) { setMsg(`Échec : ${e.message || e}`, "err"); }
  finally { busy = false; $("go").disabled = !(session && (selected || cont)); }
}

/* ====================== WALLET ====================== */
// Les bibliothèques wallet sont empaquetées dans wallet.js (voir vendor/) : plus aucun code chargé depuis un CDN.
// Chargé dynamiquement : si la lib wallet échoue, les devis fonctionnent quand même.
// Non bloquant : l'interface (devis, onglets) démarre sans attendre le téléchargement du bundle wallet.
let kit = null;
const kitReady = (async () => {
  try {
    const {createKit} = await import("./wallet.js");
    kit = createKit({appName: "wax.tools", chains: [{id: CHAIN, url: RPC}]});
  } catch (e) {
    setMsg("Wallet indisponible : " + (e.message || e), "err");
  }
})();
async function connect() {
  await kitReady;
  if (!kit) return setMsg("Wallet indisponible (voir erreur ci-dessus). Rechargez la page.", "err");
  if (session) { await kit.logout(session); session = null; $("wallet").textContent = "Connecter"; return refreshQuotes(); }
  try { session = (await kit.login()).session; $("wallet").textContent = String(session.actor); refreshQuotes(); }
  catch (e) { setMsg(`Connexion impossible : ${e.message || e}`, "err"); }
}

// Affichage du journal (textContent : pas de HTML)
for (const c of CHANGELOG) {
  const li = document.createElement("li"), t = document.createElement("time"), s = document.createElement("span");
  const [d, h] = c.at.split(" ");
  t.textContent = `${d.split("-").reverse().join("/")} ${h}`; t.dateTime = c.at.replace(" ", "T");
  s.textContent = c.text; li.append(t, s); $("log").append(li);
}

// Routage des onglets par #hash (vue par défaut : swap)
function showTab() {
  const names = [...document.querySelectorAll("[data-view]")].map(v => v.dataset.view);
  const cur = names.includes(location.hash.slice(1)) ? location.hash.slice(1) : names[0];
  document.querySelectorAll("[data-view]").forEach(v => { v.hidden = v.dataset.view !== cur; });
  document.querySelectorAll("#tabs a").forEach(a => a.classList.toggle("on", a.dataset.tab === cur));
}
window.addEventListener("hashchange", showTab); showTab();

$("wallet").onclick = connect;
$("go").onclick = doSwap;
$("flip").onclick = () => { const a = $("tin").value; $("tin").value = $("tout").value; $("tout").value = a; syncStables(); refreshQuotes(); renderMarket(); };
const debounce = () => { clearTimeout(timer); timer = setTimeout(refreshQuotes, 400); };
["amt", "slip"].forEach(i => $(i).addEventListener("input", debounce));
["tin", "tout"].forEach(i => $(i).addEventListener("change", () => { syncStables(); refreshQuotes(); renderMarket(); }));

renderMarket();            // graphiques tout de suite (paire mémorisée + cache)
refreshMarket(true);
(async () => {
  try { await loadTokens(); } catch (e) { setMsg("Impossible de charger les tokens : " + e.message, "err"); }
  if (tokens.has(pairKeys.a) && tokens.has(pairKeys.b) && pairKeys.a !== pairKeys.b) { $("tin").value = pairKeys.a; $("tout").value = pairKeys.b; syncStables(); refreshQuotes(); }
  { // Lien profond depuis l'Exchange multi-projets : /?in=<clé>&out=<clé>#swap (seules des clés connues sont acceptées)
    const q = new URLSearchParams(location.search), kv = /^[a-z]{1,7}-[a-z1-5.]{1,12}$/;
    const a = (q.get("in") || "").toLowerCase(), b = (q.get("out") || "").toLowerCase();
    if (kv.test(a) && kv.test(b) && a !== b && tokens.has(a) && tokens.has(b)) { $("tin").value = a; $("tout").value = b; syncStables(); refreshQuotes(); }
  }
  renderMarket();
  setInterval(() => { if (!document.hidden) refreshMarket(); }, 300000);
  await kitReady;
  const restored = kit ? await kit.restore().catch(() => null) : null;
  if (restored) { session = restored; $("wallet").textContent = String(session.actor); }
})();
