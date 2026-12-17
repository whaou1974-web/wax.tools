# wax.tools : contexte du projet

Ce fichier est lu par Claude Code (`CLAUDE.md`) et par Gemini CLI (réglage `.gemini/settings.json`, `context.fileName`). Il n'existe donc qu'un seul fichier de contexte : ne crée pas de `GEMINI.md` en double, Gemini chargerait deux fois le même contenu.

## Ce que c'est

Site statique (https://waxtools.vercel.app/) d'outils pour la blockchain WAX, hébergé sur Vercel, sans étape de build.

- `index.html` : toute l'application (HTML, CSS, un seul `<script type="module">`). Interface en français.
- `vercel.json` : en-têtes de sécurité (CSP, HSTS, anti-iframe).
- `supabase/functions/swaps` et `supabase/functions/ticks` : Edge Functions (journal des swaps, historique des prix). `supabase/migrations/` : tables.
- `README.md` : déploiement, audit de sécurité, notes par fonctionnalité.

## Onglets (routage par `#hash`)

- `#swap` « Swap WAX » : agrégateur Alcor, Defibox et Taco, routes en 1 à 3 étapes, signature dans Anchor ou Cloud Wallet (WharfKit).
- `#multiswap` « Multi swap » : guide de route entre chaînes Antelope (WAX, EOS, Telos, UX) qui renvoie vers des interfaces de bridge IBC existantes. Il ne signe rien. Un diagnostic en lecture seule repère les contrats IBC sur chaque chaîne.

Pour ajouter un onglet : un lien dans `<nav id="tabs">` et une `<section data-view="nom">`.

## Règles à respecter

- **Jamais de clé privée** dans l'app, dans Supabase ou dans ce dépôt. La signature se fait dans le wallet de l'utilisateur.
- **Pas de bridge maison** : un bridge détient des fonds et demande des contrats audités. On renvoie vers des bridges existants. Une exécution IBC directe dans l'app n'est envisageable qu'après vérification des contrats sur la chaîne, un test sur testnet puis un test à 1 WAX.
- **Rien de non vérifié ne s'exécute.** Tout contrat, mémo ou URL tiers doit être confirmé (chaîne ou source officielle) avant d'être utilisé pour une transaction. Les liens de bridge listés dans `MS_BRIDGES` viennent de guides publics et peuvent disparaître : ne jamais les présenter comme garantis.
- **Pas d'`innerHTML` avec des données externes** : utiliser `textContent` ou `esc()`. Les données d'Alcor ou de la chaîne ne sont pas dignes de confiance.
- Les adresses de nœuds ou de bridges citées de mémoire ne sont pas des faits : les marquer « à confirmer ».

## Conventions

- Chaque changement visible par l'utilisateur ajoute une ligne **en tête** de `CHANGELOG` dans `index.html` (heure de Paris, texte court, sans détail technique sensible).
- Avant de pousser : extraire le `<script type="module">` et le passer à `node --check`, puis ouvrir la page dans Chromium (Playwright) pour vérifier l'absence d'erreur de console.
- Messages de commit en français, courts, à la forme « Domaine : changement ».
- Le dépôt reçoit aussi des commits d'autres outils : faire `git fetch` et se mettre à jour avant de modifier.
