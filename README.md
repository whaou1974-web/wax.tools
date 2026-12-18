# WAX Swap Aggregator

Agrégateur de swap WAX (Alcor + Defibox) avec journal d'historique sur Supabase.

## Sécurité : ce qui est (et n'est pas) stocké

- Les clés privées ne passent jamais par l'application ni par Supabase : la signature se fait dans Anchor ou Cloud Wallet.
- Supabase chiffre les données au repos et en transit (TLS). La table `swaps` ne contient que des infos déjà publiques sur la chaîne.
- RLS activée, aucun accès direct pour la clé `anon` : tout passe par l'Edge Function `swaps` (clé service_role côté serveur, validation des champs, limite de 10 entrées/min/compte).
- Le navigateur n'envoie que `{account, tx_id}` : la fonction relit la transaction sur la chaîne (Hyperion) et ne garde que le transfert vérifié du compte vers `swap.alcor` ou `swap.box`. Une transaction introuvable n'est pas enregistrée.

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

Risques restants :
- Alcor et Defibox restent des tiers : la route Defibox est en bêta (mémo non confirmé directement sur la chaîne).
- `ALLOWED_ORIGIN` vaut `*` tant que le secret n'est pas défini : à fixer sur ton domaine.

## WAXP Toolkit

- Bouton « WAXP Toolkit » dans la barre d'onglets : ouvre `/waxp-toolkit/` (page séparée, CSS et scripts propres).
- Explore **791 projets/émetteurs WAX** et les **2 286 tokens** du référentiel public Alcor (`wax-tokens.json`, figé dans le dépôt) : recherche par nom, catégorie, token ou contrat, filtres des tokens (vérifiés, non vérifiés, scam, avec prix) et bouton « Utiliser » pour charger un token dans tous les modules.
- Un projet peut avoir plusieurs tokens : le sélecteur « Token à analyser » choisit le token actif qui contextualise les 8 modules (Oracle, Indexeur, Lending, Analytics, Bridge, Dev & Sécurité, Tokens WAX, Vue d'ensemble).
- Les données de marché, positions et scans sont **simulées** (démo) : aucune clé, aucune signature, aucune transaction. Seul le référentiel de tokens provient d'une API publique.
- Intégration Supabase facultative : URL + clé anon saisis dans la page, tables `wax_projects`, `wax_tokens`, `wax_oracle_snapshots`, etc. (`waxp-toolkit/sql/supabase_schema.sql`). Aucune `service_role` dans le navigateur. Le bouton d'onglet « Intégration Claude + Supabase » a été retiré volontairement ; le contenu reste dans la page pour génération du SQL et du prompt Claude.
- CSP : aucun script en ligne dans cette page, seulement `js/wax-tokens.js` et `js/waxp-toolkit.js` servis depuis le même site (`script-src 'self'`). Les `style=` inline sont autorisés par la CSP du site (`style-src 'self' 'unsafe-inline'`).
- Les `innerHTML` de cette page ne reçoivent que des données figées dans le dépôt (projets, tokens Alcor) ou des valeurs simulées ; aucune réponse Supabase n'est injectée en HTML. À revoir si une API externe est ajoutée un jour.

## Exchange multi-projets WAX

- Bouton « Exchange multi-projets WAX » dans la barre d'onglets : ouvre `/exchange/` (marchés) et `/exchange/visualisation.html` (vue d'ensemble).
- Prix réels, lecture seule : `exchange/market.js` lit les relevés wax.tools (Edge Function `ticks`, pools Alcor, un relevé toutes les 5 min) ; pour les tokens absents du top 60, il lit les pools Alcor sur la chaîne (au plus toutes les 10 min). Un token sans pool Alcor d'au moins 10 WAX **pour ce contrat** n'a pas de prix (affiché « — »), rien n'est inventé. Le seuil est de 10 WAX (au lieu de 50) pour pouvoir afficher les tokens DOV, dont les pools contiennent environ 20 WAX ; la liquidité restante est affichée et ces prix sont peu profonds.
- Variation, haut et bas 24 h et graphiques : calculés à partir des relevés (moyennes par tranche de 30 min sur 7 jours, donc approximatifs). Pas de volume ni de carnet d'ordres : les pools Alcor sont des AMM, il n'y a pas de carnet.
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
- `ticks` n'a pas de limite de requêtes par IP en lecture (contrairement à `swaps`) : envisager une limite ou un en-tête `Cache-Control` sur les GET, puis `supabase functions deploy ticks`.
- Le bundle wallet fige les versions mais pas leur sécurité : à reconstruire quand WharfKit publie un correctif.
- `connect-src` autorise tout `https:` et `wss:` (les nœuds RPC et les wallets en ont besoin) : la CSP bloque l'exécution de scripts non prévus, pas les requêtes sortantes.
- Fiat swap : les contrats de swap Alcor ne sont confirmés que pour WAX (`swap.alcor`) ; sur EOS, Telos et XPR, le garde-fou contrôle l'émetteur mais pas la destination.
