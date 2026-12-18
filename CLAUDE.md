# wax.tools : contexte du projet

Ce fichier est lu par Claude Code (`CLAUDE.md`) et par Gemini CLI (réglage `.gemini/settings.json`, `context.fileName`). Il n'existe donc qu'un seul fichier de contexte : ne crée pas de `GEMINI.md` en double, Gemini chargerait deux fois le même contenu.

## Ce que c'est

Site statique (https://waxtools.vercel.app/) d'outils pour la blockchain WAX, hébergé sur Vercel, sans étape de build.

- `index.html` + `app.js` : page « Swap WAX » (HTML, CSS, script en module externe : la CSP interdit les scripts en ligne). Interface en français.
- `fiatswap/` : page « Fiat swap » (application FiatSwap : EVM via MetaMask/Li.Fi, Antelope via Anchor/Alcor), avec son propre `index.html`, `css/`, `js/` et sa documentation `fiatswap/README.md`.
- `exchange/` : « Exchange multi-projets WAX » (lecture seule, prix réels, rien n'est signé), ajouté par un autre outil.
- `waxp-toolkit/` : « WAXP Toolkit » (791 projets/émetteurs WAX, 2 286 tokens Alcor, 8 modules : Oracle, Indexeur, Lending, Analytics, Bridge, Dev & Sécurité, Tokens WAX et vue d'ensemble). Page séparée avec ses propres CSS/JS, son référentiel de tokens, sa couche de données publiques (Alcor, Hyperion, AtomicAssets, RPC) et son schéma Supabase. Les valeurs indisponibles restent vides ou « non disponible » ; aucune transaction signée.
- `vendor/` + `wallet.js` + `fiatswap/js/vendor/wharfkit.js` : WharfKit empaqueté (`cd vendor && npm install --legacy-peer-deps && npm run build`). Ne jamais recharger du code depuis un CDN : `script-src 'self'`.
- `vercel.json` : en-têtes de sécurité (CSP `script-src 'self'`, HSTS, anti-iframe) ; règle plus stricte sur `/exchange/*`.
- `supabase/functions/swaps` et `supabase/functions/ticks` : Edge Functions (journal des swaps, historique des prix). `supabase/migrations/` : tables.
- `README.md` : déploiement, audit de sécurité, notes par fonctionnalité.

## Onglets et boutons

- `#swap` « Swap WAX » (page d'accueil) : agrégateur Alcor (V2), Defibox, Taco et Alcor Market (carnet d'ordres `alcordexmain`, choix manuel uniquement, double confirmation, carnet relu avant signature), routes en 1 à 3 étapes, signature dans Anchor ou Cloud Wallet.
- « Fiat swap » : lien vers `/fiatswap/` (page séparée, son style est global et entrerait en conflit avec celui de l'accueil).
- « Exchange multi-projets WAX » : lien vers `/exchange/`.
- « WAXP Toolkit » : lien vers `/waxp-toolkit/` (page séparée, son style ne doit pas entrer en conflit avec l'accueil).

Pour ajouter un onglet de l'accueil : un lien dans `<nav id="tabs">` et une `<section data-view="nom">` ; pour une page séparée : un simple lien `<a href="/dossier/">`.

## Règles à respecter

- **Jamais de clé privée** dans l'app, dans Supabase ou dans ce dépôt. La signature se fait dans le wallet de l'utilisateur.
- **Pas de bridge maison** : un bridge détient des fonds et demande des contrats audités. On renvoie vers des bridges existants. Une exécution IBC directe dans l'app n'est envisageable qu'après vérification des contrats sur la chaîne, un test sur testnet puis un test à 1 WAX.
- **Rien de non vérifié ne s'exécute.** Tout contrat, mémo ou URL tiers doit être confirmé (chaîne ou source officielle) avant d'être utilisé pour une transaction. Un lien ou une adresse tiers tiré d'un guide public peut disparaître (l'ancien bridge ibc.uxnetwork.io ne résout plus) : ne jamais le présenter comme garanti.
- **Signer seulement des actions contrôlées** : les actions d'une API tierce (Alcor) passent par le garde-fou de `fiatswap/js/anchor.js` ; ne pas le retirer.
- **Pas d'`innerHTML` avec des données externes** : utiliser `textContent` ou `esc()`. Les données d'Alcor ou de la chaîne ne sont pas dignes de confiance.
- Les adresses de nœuds ou de bridges citées de mémoire ne sont pas des faits : les marquer « à confirmer ».

## Conventions

- Chaque changement visible par l'utilisateur ajoute une ligne **en tête** de `CHANGELOG` dans `app.js` (heure de Paris, texte court, sans détail technique sensible).
- Avant de pousser : passer `app.js` (et `fiatswap/js/*.js`) à `node --check`, puis ouvrir la page dans Chromium (Playwright) pour vérifier l'absence d'erreur de console.
- Messages de commit en français, courts, à la forme « Domaine : changement ».
- Le dépôt reçoit aussi des commits d'autres outils : faire `git fetch` et se mettre à jour avant de modifier.
