# WAX Swap Aggregator

Agrégateur de swap WAX (Alcor + Defibox) avec journal d'historique sur Supabase.

## Sécurité : ce qui est (et n'est pas) stocké

- Les clés privées ne passent jamais par l'application ni par Supabase : la signature se fait dans Anchor ou Cloud Wallet.
- Supabase chiffre les données au repos et en transit (TLS). La table `swaps` ne contient que des infos déjà publiques sur la chaîne.
- RLS activée, aucun accès direct pour la clé `anon` : tout passe par l'Edge Function `swaps` (clé service_role côté serveur, validation des champs, limites de débit partagées en base : 20 écritures/min/compte, 120/min globales).
- Le navigateur n'envoie que `{account, tx_id}` : la fonction relit la transaction sur la chaîne (Hyperion) et ne garde que le transfert vérifié du compte vers `swap.alcor` ou `swap.box`. Une transaction introuvable n'est pas enregistrée.

## Anti-bot / anti-IA (18/12/2026)

Protection appliquée côté Vercel (aucune modification du code nécessaire) :

- `vercel firewall managed-rulesets update ai-bots --group ai-crawlers --action deny`
- `vercel firewall managed-rulesets update ai-bots --group ai-assistants --action deny`
- `vercel firewall managed-rulesets update bot-protection --action challenge`
- `vercel firewall publish` (après relecture de `vercel firewall diff`)

`robots.txt` refuse aussi les principaux crawlers d'IA et l'en-tête `X-Robots-Tag: noai, noimageai` est envoyé sur toutes les pages. Les clients non-navigateur (curl, scripts) reçoivent une page de vérification : c'est le comportement attendu de Bot Protection.

## Déploiement

```bash
npm i -g supabase
supabase login
supabase link --project-ref <ton-project-ref>
supabase db push                          # crée la table swaps
supabase functions deploy swaps
supabase secrets set ALLOWED_ORIGIN=https://ton-domaine.tld   # recommandé
```

Puis dans `app.js`, renseigne :

```js
const SUPABASE = {url: "https://<ref>.supabase.co", anonKey: "<clé anon>"};
```

Hébergement du front : GitHub Pages, Netlify ou `npx serve` en local. Sur GitHub Pages ou Netlify, reporte les en-têtes de `vercel.json` (notamment la CSP) dans la configuration de l'hébergeur.

## Defibox (bêta)

- Contrat `swap.box`, mémo `swap,<min_units_entiers>,<pairId>`, frais lus dans la table `config` du contrat.
- Source du contrat et du mémo : constante de la lib `sx.defibox` et un dépôt tiers. Je n'ai pas pu les confirmer directement sur la chaîne.
- Garde-fous : slippage refusé au-delà de 3 %, jamais de min_out à 0.
- Avant tout usage sérieux : un swap test d'environ 1 WAX, puis compare avec l'explorateur.

## Déployer sur Vercel

1. Crée un dépôt GitHub et mets-y le contenu du dossier (`index.html` à la racine).
2. Sur vercel.com : Add New > Project > importe le dépôt. Framework : Other. Aucune commande de build, dossier de sortie vide (racine). Deploy.
3. Dans `app.js`, renseigne `SUPABASE` (URL du projet + clé anon), commit, Vercel redéploie tout seul.
4. Dans Supabase : `supabase secrets set ALLOWED_ORIGIN=https://ton-projet.vercel.app`.

Sans GitHub : `npm i -g vercel` puis `vercel --prod` dans le dossier.

## Fiat swap

- Bouton « Fiat swap » dans la barre d'onglets : ouvre `/fiatswap/` (dossier `fiatswap/`, documentation dans `fiatswap/README.md`). Il remplace l'ancien onglet « Multi swap » (guide de bridges IBC), toujours consultable dans l'historique git.
- Échanges sur un même réseau : EVM (Ethereum, BNB, Polygon, Arbitrum, Optimism, Base, Avalanche) via MetaMask et Li.Fi, et Antelope (WAX, EOS, Telos, XPR) via Anchor et Alcor, avec montants en USD ou en EUR.
- Pas de passage d'une blockchain à l'autre : aucun bridge n'est construit ni exécuté par le site.
- Avant de signer sur Antelope, les actions renvoyées par Alcor sont contrôlées (voir `fiatswap/README.md`).
- Les bibliothèques wallet de cette page sont dans `fiatswap/js/vendor/wharfkit.js`, généré par `vendor/` (même procédure que `wallet.js`).

## Audit de sécurité (16/12/2026)

Corrigé :
- Injection HTML (XSS) : les données venant d'Alcor ou de la chaîne sont échappées, la liste des tokens est construite sans HTML et les symboles/comptes sont validés.
- API Alcor non fiable : le mémo est contrôlé (format, token de sortie, minimum reçu, destinataire = compte connecté) avant signature ; la destination est limitée à `swap.alcor` et `swap.box`.
- Devis périmé (> 25 s) refusé avec nouveau calcul, slippage borné à 0,05–5 %, impact de prix > 5 % refusé, double clic bloqué.
- Journal : plus aucune donnée déclarée par le navigateur (faux historique impossible), limite de 20 requêtes/min/IP.
- En-têtes de sécurité Vercel (anti-iframe, nosniff, HSTS…).
- Chargement du wallet non bloquant.

Mise à jour du 17/12/2026 :
- Les bibliothèques wallet (WharfKit, mêmes versions qu'avant) sont empaquetées dans `wallet.js` : le site ne charge plus de code depuis esm.sh. Le script de l'app est dans `app.js`.
- CSP complète dans `vercel.json` : `script-src 'self'` (plus aucun script en ligne ni venant d'un CDN). Testé dans Chromium : aucune violation, la fenêtre de connexion wallet s'ouvre. Une vraie connexion Anchor reste à essayer sur le site publié.
- `ALLOWED_ORIGIN` : voir la section Déploiement ; doit être défini sur le domaine du site.

Reconstruire `wallet.js` (seulement pour changer de version WharfKit) :

```bash
cd vendor
npm install --legacy-peer-deps   # le renderer 0.3.7 déclare une dépendance ^0.3.2 sur la session, la version 4.0.2 est utilisée comme avant
npm run build                    # écrit ../wallet.js et ../fiatswap/js/vendor/wharfkit.js, à committer
```

### Audit de sécurité du backend (18/12/2026)

Vérifié sur le site publié et le projet Supabase `lycgvwhmempudmgwayyr` :

- **Origines non restreintes** : `swaps` et `ticks` répondaient `Access-Control-Allow-Origin: *` à n'importe quel site. Corrigé : secret `ALLOWED_ORIGIN=https://waxtools.vercel.app` et refus serveur (403) de toute origine non autorisée, avec `Vary: Origin`.
- **Limite de débit inefficace** : la limite de la fonction `swaps` vivait dans la mémoire de chaque isolat et lisait `x-forwarded-for` (falsifiable) ; 25 requêtes avec la même IP n'avaient jamais déclenché de 429. Corrigé : table `rate_limits` + fonction `rate_limit_check` atomique (migration `0003_hardening.sql`), limites globales, par compte et par empreinte réseau, appliquées aussi aux lectures.
- **`ticks` POST ouvert à tous** : n'importe qui pouvait déclencher la collecte. Corrigé : limite globale d'un relevé par fenêtre de 4 min, partagée avec `pg_cron`.
- **Boucle possible sur la pagination d'Alcor** : `more: true` sans `next_key` valide faisait tourner la fonction jusqu'au timeout. Corrigé : garde-fou (clé suivante connue, 100 pages maximum).
- **Mémo de la chaîne stocké tel quel** dans `swaps.min_out` : caractères de contrôle retirés avant écriture.
- **Réponses sans cache** : `Cache-Control: no-store` sur le journal, cache court (60 s / 300 s) sur les cours publics.
- **Défense en profondeur SQL** : `revoke ... from public` sur les tables, bornes vérifiées dans `price_series`, contraintes de valeurs finies sur `price_ticks`, nettoyage quotidien des compteurs.

Vérifié sans anomalie : accès direct `anon` refusé sur `swaps`, `price_ticks` et `price_series` (401/42501 en production), aucune clé `service_role` dans le dépôt ni dans le navigateur, CSP `script-src 'self'` sur le site publié, `innerHTML` alimenté uniquement avec des données échappées ou figées.

Risques restants :
- Alcor et Defibox restent des tiers : la route Defibox est en bêta (mémo non confirmé directement sur la chaîne).
- `ALLOWED_ORIGIN` est maintenant défini sur `https://waxtools.vercel.app`. Un appelant hors navigateur (curl) n'envoie pas d'origine : il reste soumis aux limites de débit, mais pas au filtrage d'origine.

## WAXP Toolkit

- Bouton « WAXP Toolkit » dans la barre d'onglets : ouvre `/waxp-toolkit/` (page séparée, CSS et scripts propres).
- Explore **791 projets/émetteurs WAX** et les **2 286 tokens** du référentiel public Alcor (`wax-tokens.json` en repli, mis à jour en direct via l'API Alcor) : recherche par nom, catégorie, token ou contrat, filtres des tokens (vérifiés, non vérifiés, scam, avec prix) et bouton « Utiliser » pour charger un token dans tous les modules.
- Un projet peut avoir plusieurs tokens : le sélecteur « Token à analyser » choisit le token actif qui contextualise les 8 modules (Oracle, Indexeur, Lending, Analytics, Bridge, Dev & Sécurité, Tokens WAX, Vue d'ensemble).
- Les valeurs non disponibles (marchés de prêt, frais/latence des routes, soldes hors chaîne) restent vides ou « non disponible » : aucune clé, aucune signature, aucune transaction. Le référentiel de tokens et les données analytiques proviennent d'APIs publiques.
- Intégration Supabase facultative : URL + clé anon saisis dans la page, tables `wax_projects`, `wax_tokens`, `wax_oracle_snapshots`, etc. (`waxp-toolkit/sql/supabase_schema.sql`). Aucune `service_role` dans le navigateur. Le bouton d'onglet « Intégration Claude + Supabase » a été retiré volontairement ; le contenu reste dans la page pour génération du SQL et du prompt Claude.
- CSP : aucun script en ligne dans cette page, seulement `js/wax-tokens.js`, `js/waxp-data.js` et `js/waxp-toolkit.js` servis depuis le même site (`script-src 'self'`). Les `style=` inline sont autorisés par la CSP du site (`style-src 'self' 'unsafe-inline'`).
- Les `innerHTML` de cette page ne reçoivent que des données figées dans le dépôt (projets, tokens Alcor), des données échappées issues de sources publiques, ou des valeurs vides pour les sources absentes ; aucune réponse Supabase n'est injectée en HTML.

## Exchange multi-projets WAX

- Bouton « Exchange multi-projets WAX » dans la barre d'onglets : ouvre `/exchange/` (marchés) et `/exchange/visualisation.html` (vue d'ensemble).
- Prix réels, lecture seule : `exchange/market.js` lit les relevés wax.tools (Edge Function `ticks`, pools Alcor, un relevé toutes les 5 min) ; pour les tokens absents du top 60, il lit les pools Alcor sur la chaîne (au plus toutes les 10 min). Un token sans pool Alcor d'au moins 10 WAX **pour ce contrat** n'a pas de prix (affiché « — »), rien n'est inventé. Le seuil est de 10 WAX (au lieu de 50) pour pouvoir afficher les tokens DOV, dont les pools contiennent environ 20 WAX ; la liquidité restante est affichée et ces prix sont peu profonds.
- Variation, haut et bas 24 h et graphiques : calculés à partir des relevés (moyennes par tranche de 30 min sur 7 jours, donc approximatifs). La visualisation propose 3 vues basées uniquement sur ces vraies bougies (sparkline, chandeliers, sparkline + volume) ; un token sans historique n'affiche aucun graphique plutôt qu'un graphique inventé.
- Carnet : les pools Alcor sont des AMM, il n'existe donc pas de carnet d'ordres à limites classique. La page reconstruit la **profondeur réelle** depuis les positions de la chaîne : 40 niveaux de chaque côté (regroupements de 5 ticks), chacun avec les **vrais wallets Alcor** qui fournissent la liquidité (table `positions`, scope = id du pool, via `GET /api/lp/<paire>`). Exemple : le pool TLM contient plus de 1 250 wallets actifs sur la plupart des paliers. Le survol d'une ligne affiche un aperçu des wallets ; le bouton **▼** ouvre un menu déroulant avec la **liste complète** du palier (filtre par wallet, affichage par lots de 200, plage de ticks de chaque position). Les montants indiqués sont ceux du palier, pas le total du wallet : les positions à pleine plage (`-443580 → 443580`) sont actives à tous les prix, ce qui explique que les mêmes wallets reviennent sur chaque ligne (sur DOVX, il n'existe que 3 wallets ; sur TLM, plus de 1 090 positions sont à pleine plage). Le tick courant du pool est relu chaque seconde (cache 1 s) pour un carnet en temps quasi réel ; les positions sont relues toutes les 10 s pour éviter le rate-limit du RPC WAX (HTTP 420). Un seul pool est interrogé à la fois.
- Aucun échange sur cette page, aucune clé, aucune signature. Le bouton « Échanger ce token » ouvre Swap WAX pré-rempli (`/?in=...&out=...#swap`, clés validées).
- Registre : `exchange/data/projects.json` (26 projets, 33 tokens, dont **DeFi Mining : DMT + DME**). Contrats vérifiés : DOV = `dovvaultfort`, STAR = `starcadiatok`, NOVO = `tokens.novo`, SHELL = `token.gr`, GCOIN = `galaxycoins1`, MSOURCE = `msourcetoken`, APH = `e.rplanet`, SKATE = `skatecoinwax`, DMT/DME = `defiminingtf`. `KUMA`, `MCW`, `OCEAN` et `BTLM` n’ont pas de contrat WAX vérifié : ils sont marqués `verified: false` avec un contrat vide, donc sans prix plutôt qu’avec un faux prix. Si un contrat est faux, le token apparaît sans prix ; ne le corrige que depuis le site officiel du projet ou un explorateur.

### Audit de sécurité de l'Exchange (17/12/2026)

Contrôlé, sans anomalie :
- Aucun `innerHTML`, `eval` ni `document.write` dans `exchange/` : tout est construit avec `textContent` / `createElement`.
- Liens externes en `https` uniquement (vérifiés avant affichage) et `rel="noopener noreferrer"`.
- Aucun secret dans le code. La clé Supabase « anon » est publique par conception (lecture des relevés de prix, RLS activée, accès direct refusé).
- Aucune écriture, aucune transaction, aucun portefeuille dans l'Exchange.
- Le lien vers Swap WAX n'accepte que des clés `symbole-contrat` valides ET déjà présentes dans la liste des tokens chargée.

Corrigé :
- CSP stricte sur `/exchange/*` (`vercel.json`) : scripts uniquement du site (le script inline de la page de visualisation a été déplacé), connexions limitées à Supabase et à l'API WAX, pas d'iframe.
- Charge : historiques mis en cache 5 min, lecture complète des pools limitée à 10 min, pas de rafraîchissement quand l'onglet est masqué.
- Risque de faux token (même symbole, autre contrat) : les prix sont rattachés au contrat exact, le contrat est affiché avec un lien explorateur, et un avertissement apparaît si un autre token du même nom existe sur Alcor.

À faire de ton côté (non vérifiable ici) :
- Vérifier les contrats de `projects.json` (voir plus haut).
- Définir `supabase secrets set ALLOWED_ORIGIN=https://waxtools.vercel.app` : sans cela, `ticks` et `swaps` répondent à toutes les origines (`*`).
- `ticks` : limites de lecture et `Cache-Control` ajoutées lors de l'audit du 18/12/2026 (voir section dédiée).
- Le bundle wallet fige les versions mais pas leur sécurité : à reconstruire quand WharfKit publie un correctif.
- `connect-src` autorise tout `https:` et `wss:` (les nœuds RPC et les wallets en ont besoin) : la CSP bloque l'exécution de scripts non prévus, pas les requêtes sortantes.
- Fiat swap : les contrats de swap Alcor ne sont confirmés que pour WAX (`swap.alcor`) ; sur EOS, Telos et XPR, le garde-fou contrôle l'émetteur mais pas la destination.
