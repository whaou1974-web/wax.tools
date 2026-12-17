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

Puis dans `index.html`, renseigne :

```js
const SUPABASE = {url: "https://<ref>.supabase.co", anonKey: "<clé anon>"};
```

Hébergement du front : GitHub Pages, Netlify ou `npx serve` en local.

## Defibox (bêta)

- Contrat `swap.box`, mémo `swap,<min_units_entiers>,<pairId>`, frais lus dans la table `config` du contrat.
- Source du contrat et du mémo : constante de la lib `sx.defibox` et un dépôt tiers. Je n'ai pas pu les confirmer directement sur la chaîne.
- Garde-fous : slippage refusé au-delà de 3 %, jamais de min_out à 0.
- Avant tout usage sérieux : un swap test d'environ 1 WAX, puis compare avec l'explorateur.

## Déployer sur Vercel

1. Crée un dépôt GitHub et mets-y le contenu du dossier (`index.html` à la racine).
2. Sur vercel.com : Add New > Project > importe le dépôt. Framework : Other. Aucune commande de build, dossier de sortie vide (racine). Deploy.
3. Dans `index.html`, renseigne `SUPABASE` (URL du projet + clé anon), commit, Vercel redéploie tout seul.
4. Dans Supabase : `supabase secrets set ALLOWED_ORIGIN=https://ton-projet.vercel.app`.

Sans GitHub : `npm i -g vercel` puis `vercel --prod` dans le dossier.

## Multi swap (bêta)

- Onglet `#multiswap` : guide de route entre les chaînes Antelope compatibles Anchor (WAX, EOS, Telos, UX).
- Aucune transaction n'est signée par wax.tools pour le transfert entre chaînes : l'onglet renvoie vers des interfaces de bridge Antelope IBC existantes. Aucun bridge maison : un bridge détient des fonds et demande des contrats audités.
- Interfaces listées (`MS_BRIDGES` dans `index.html`), issues de guides publics et dont la disponibilité actuelle n'est pas vérifiée : Alcor IBC Bridge (WAX ↔ EOS, https://alcor.exchange/bridge) et UtilityX Bridge (EOS ↔ Telos, https://www.utilityx.io/bridge). WAX ↔ Telos passe par EOS (deux transferts).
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

Risques restants :
- Les bibliothèques wallet sont chargées depuis esm.sh (versions fixées, dépendances indirectes non figées). Pour plus de sécurité : les empaqueter dans le projet.
- Alcor et Defibox restent des tiers : la route Defibox est en bêta (mémo non confirmé directement sur la chaîne).
- `ALLOWED_ORIGIN` vaut `*` tant que le secret n'est pas défini : à fixer sur ton domaine.
- Aucune CSP complète sur les scripts (elle casserait les wallets sans tests réels).

## Exchange multi-projets WAX (démo)

- Bouton « Exchange multi-projets WAX » dans la barre d'onglets : ouvre `/exchange/`.
- Dossier `exchange/` : liste des projets WAX et de leurs tokens (`data/projects.json`), échange token ↔ WAXP, graphique, carnet, trades, page `visualisation.html`.
- Démo uniquement : `mock-api.js` simule le marché (prix, carnet, soldes) dans le navigateur, sans backend, donc compatible Vercel. Aucun transfert on-chain, aucune clé, aucune signature.
- Pour ajouter un projet : ajoute-le dans `exchange/data/projects.json` (même format).
- Un exchange réel demande un smart contract Antelope audité, des prix/liquidités réels et une signature via Anchor.
