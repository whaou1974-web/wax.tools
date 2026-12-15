# WAX Swap Aggregator

Agrégateur de swap WAX (Alcor + Defibox) avec journal d'historique sur Supabase.

## Sécurité : ce qui est (et n'est pas) stocké

- Les clés privées ne passent jamais par l'application ni par Supabase : la signature se fait dans Anchor ou Cloud Wallet.
- Supabase chiffre les données au repos et en transit (TLS). La table `swaps` ne contient que des infos déjà publiques sur la chaîne.
- RLS activée, aucun accès direct pour la clé `anon` : tout passe par l'Edge Function `swaps` (clé service_role côté serveur, validation des champs, limite de 10 entrées/min/compte).
- Les lignes sont déclarées par le client, pas vérifiées on-chain : c'est un journal, pas une preuve.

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
