# WAXP Toolkit

Prototype local / prêt à intégrer pour visualiser et combler les outils manquants sur WAX (WAXP) : Oracle, Indexeur, Lending, Analytics, Bridge, Dev & Sécurité.

La page permet aussi de :
- rechercher et sélectionner parmi **791 projets/émetteurs WAX** (76 projets connus + émetteurs de tokens) ;
- explorer les **2 286 tokens WAX** du référentiel Alcor, avec filtres (vérifiés, non vérifiés, scam, avec prix) ;
- rattacher **plusieurs tokens à un même projet** et choisir le token actif qui contextualise tous les modules ;
- brancher Supabase (URL + anon key) et sauvegarder les snapshots/positions/requêtes ;
- générer un prompt Claude prêt à l'emploi et copier le contexte projet.

## Arborescence

```text
waxp-toolkit/
├── index.html                       # Application principale
├── wax-projects.json                # 791 projets/émetteurs WAX (référence)
├── wax-tokens.json                  # 2 286 tokens WAX (source API Alcor)
├── css/
│   └── waxp-toolkit.css             # Styles de l'application
├── js/
│   ├── wax-tokens.js                # Référentiel tokens chargé avant l'app
│   └── waxp-toolkit.js              # Logique applicative (onglets, projets, intégrations)
└── sql/
    └── supabase_schema.sql          # Schéma Supabase (tables, RLS démo, seeds projets + tokens)
```

## Démarrage

Ouvrez directement `index.html` dans un navigateur (Chrome/Edge/Firefox).

Recommandé si vous utilisez Supabase : servez le dossier via un petit serveur HTTP local, par exemple avec Python :

```powershell
cd "D:\open code\waxp-toolkit"
python -m http.server 8000
```

Puis ouvrez `http://localhost:8000`.

## Intégration Supabase (résumé)

1. Créez un projet sur https://supabase.com .
2. Dans le SQL Editor, exécutez `sql/supabase_schema.sql`.
3. Récupérez :
   - `Project URL`
   - `anon public key`
4. Dans l'application, ouvrez l'onglet **Intégration Claude + Supabase**.
5. Renseignez URL + clé anon, enregistrez, puis cliquez sur **Tester connexion**.
6. Utilisez les boutons **Sauver...** dans les modules.

> Ne mettez jamais la clé `service_role` dans le navigateur. Les policies SQL livrées sont en mode démo (anon read/write) et doivent être restreintes en production.

## Intégration Claude (résumé)

1. Sélectionnez un projet WAX dans la barre de recherche.
2. Onglet **Intégration Claude + Supabase** → bouton **Générer le prompt** puis **Copier le prompt**.
3. Collez dans Claude (ou Claude Desktop avec connecteur MCP Supabase) pour :
   - analyser le projet ;
   - proposer l'architecture Oracle/Indexeur/DeFi/Analytics ;
   - générer les tables Supabase et les tâches de développement.

## Fonctionnalités

- 9 onglets (8 modules + intégration Claude/Supabase) avec navigation.
- Recherche/filtrage de 791 projets/émetteurs WAX et synchronisation du contexte.
- Onglet **Tokens WAX** : 2 286 tokens, recherche par symbole/contrat/projet, filtres, bouton **Utiliser** pour charger un token dans tous les modules.
- Sélecteur de token actif quand un projet possède plusieurs tokens (ex. Taco Swap, Alcor, WaxDAO).
- Données simulées mais structurées pour brancher de vraies API.
- Oracle : feeds adaptés au token, refresh manuel/auto, snapshot Supabase.
- Indexeur : requêtes contextualisées (transferts, NFT, comptes, swaps), sauvegarde.
- Lending : marchés, simulateur supply/borrow, health factor, sauvegarde.
- Analytics : KPI, graphiques, top entités, flux d'alertes, sauvegarde.
- Bridge : simulation cross-chain, état des routes, sauvegarde.
- Dev & sécurité : checklist, score, console diagnostic, sauvegarde.

## Avertissement

Toutes les valeurs affichées sont simulées. Aucune transaction blockchain réelle n'est envoyée. L'outil sert à cadrer le produit/technique et à préparer l'intégration avec Supabase et Claude.
