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

## Multi swap (bêta)

- Onglet `#multiswap` : guide de route entre les chaînes Antelope compatibles Anchor (WAX, EOS, Telos, UX).
- Aucune transaction n'est signée par wax.tools pour le transfert entre chaînes : l'onglet renvoie vers des interfaces de bridge Antelope IBC existantes. Aucun bridge maison : un bridge détient des fonds et demande des contrats audités.
- Chaque lien externe a un voyant de disponibilité (requête sans lecture de réponse) : ● le site répond, ✕ il ne répond pas. La dernière route choisie est mémorisée dans le navigateur.
- Interfaces listées (`MS_BRIDGES` dans `app.js`), issues de guides publics et dont la disponibilité actuelle n'est pas vérifiée : Alcor IBC Bridge (WAX ↔ EOS, https://alcor.exchange/bridge) et UtilityX Bridge (EOS ↔ Telos, https://www.utilityx.io/bridge). WAX ↔ Telos passe par EOS (deux transferts).
- UX Network : aucune interface connue. L'ancienne interface de référence ibc.uxnetwork.io ne résout plus (DNS introuvable, constaté le 16/12/2026).
- Le format de mémo et les contrats IBC ne sont pas confirmés ici : intégrer l'exécution directe dans l'app demande de les vérifier sur la chaîne, comme pour Defibox.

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
npm run build                    # écrit ../wallet.js, à committer
```

Risques restants :
- Alcor et Defibox restent des tiers : la route Defibox est en bêta (mémo non confirmé directement sur la chaîne).
- `ALLOWED_ORIGIN` vaut `*` tant que le secret n'est pas défini : à fixer sur ton domaine.

## Exchange multi-projets WAX

- Bouton « Exchange multi-projets WAX » dans la barre d'onglets : ouvre `/exchange/` (marchés) et `/exchange/visualisation.html` (vue d'ensemble).
- Prix réels, lecture seule : `exchange/market.js` lit les relevés wax.tools (Edge Function `ticks`, pools Alcor, un relevé toutes les 5 min) ; pour les tokens absents du top 60, il lit les pools Alcor sur la chaîne (au plus toutes les 10 min). Un token sans pool Alcor d'au moins 50 WAX **pour ce contrat** n'a pas de prix (affiché « — »), rien n'est inventé.
- Variation, haut et bas 24 h et graphiques : calculés à partir des relevés (moyennes par tranche de 30 min sur 7 jours, donc approximatifs). Pas de volume ni de carnet d'ordres : les pools Alcor sont des AMM, il n'y a pas de carnet.
- Aucun échange sur cette page, aucune clé, aucune signature. Le bouton « Échanger ce token » ouvre Swap WAX pré-rempli (`/?in=...&out=...#swap`, clés validées).
- Registre : `exchange/data/projects.json` (26 projets, 32 tokens). **Les contrats sont à vérifier un par un** (certains ressemblent à des valeurs provisoires, ex. `dovtokenxxxx`, `kumatokenxxx`). Si un contrat est faux, le token apparaît sans prix ; ne le corrige que depuis le site officiel du projet ou un explorateur.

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
- Les liens de bridge de l'onglet Multi swap viennent de guides publics : le test de disponibilité détecte un domaine mort, pas une page cassée.
