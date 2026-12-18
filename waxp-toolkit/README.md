# WAXP Toolkit

Outil de lecture seule pour visualiser et compléter les briques manquantes sur WAX (WAXP) : Oracle, Indexeur, Lending, Analytics, Bridge, Dev & Sécurité.

La page permet aussi de :
- rechercher et sélectionner parmi **791 projets/émetteurs WAX** (projets connus + émetteurs de tokens) ;
- explorer les **2 286 tokens WAX** du référentiel Alcor, avec filtres (vérifiés, non vérifiés, scam, avec prix) ;
- rattacher **plusieurs tokens à un même projet** et choisir le token actif qui contextualise tous les modules ;
- brancher Sauvegarde (URL + anon key) et sauvegarder les instantanés, requêtes, scénarios de calcul et scans ;
- générer un prompt Assistant prêt à l'emploi et copier le contexte projet.

## Sources publiques utilisées

Les modules lisent des API publiques ; aucune valeur n'est inventée :

- **Alcor** : liste des tokens et prix (`https://api.alcor.exchange/v2/tokens?chain=wax`) ;
- **CoinGecko** : prix et variation 24 h du token WAX ;
- **Hyperion (EOSphere)** : actions et transferts récents ;
- **AtomicAssets** : assets NFT détenus par un compte ;
- **RPC WAX** : vérification d'un compte (`get_account`).

Si une source ne répond pas, l'UI affiche « — » ou « non disponible » au lieu d'une valeur inventée. Aucune transaction blockchain n'est envoyée.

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
│   ├── waxp-data.js                 # Couche de données publiques (Alcor, Hyperion, AtomicAssets, RPC)
│   └── waxp-toolkit.js              # Logique applicative (onglets, projets, intégrations)
└── sql/
    └── Sauvegarde_schema.sql          # Schéma Sauvegarde (tables, policies à restreindre, seeds projets + tokens)
```

## Démarrage

Ouvrez directement `index.html` dans un navigateur (Chrome/Edge/Firefox).

Recommandé si vous utilisez Sauvegarde : servez le dossier via un petit serveur HTTP local, par exemple avec Python :

```powershell
cd "D:\open code\waxp-toolkit"
python -m http.server 8000
```

Puis ouvrez `http://localhost:8000`.

## Intégration Sauvegarde (résumé)

1. Créez un projet sur https://Sauvegarde.com .
2. Dans le SQL Editor, exécutez `sql/Sauvegarde_schema.sql`.
3. Récupérez :
   - `Project URL`
   - `anon public key`
4. Dans l'application, ouvrez la section **Intégration Assistant + Sauvegarde**.
5. Renseignez URL + clé anon, enregistrez, puis cliquez sur **Tester connexion**.
6. Utilisez les boutons **Sauver...** dans les modules.

> Ne mettez jamais la clé `service_role` dans le navigateur. Les policies SQL livrées sont minimales et doivent être restreintes en production.

## Intégration Assistant (résumé)

1. Sélectionnez un projet WAX dans la barre de recherche.
2. Section **Intégration Assistant + Sauvegarde** → bouton **Générer le prompt** puis **Copier le prompt**.
3. Collez dans Assistant (ou Assistant Desktop avec connecteur MCP Sauvegarde) pour :
   - analyser le projet ;
   - proposer l'architecture Oracle/Indexeur/DeFi/Analytics ;
   - générer les tables Sauvegarde et les tâches de développement.

## Fonctionnalités

- 8 onglets (Vue d'ensemble, Tokens WAX, Oracle, Indexeur, Lending, Analytics, Bridge, Dev & Sécurité) plus la section Intégration.
- Recherche/filtrage de 791 projets/émetteurs WAX et synchronisation du contexte.
- Onglet **Tokens WAX** : 2 286 tokens, recherche par symbole/contrat/projet, filtres, bouton **Utiliser** pour charger un token dans tous les modules.
- Sélecteur de token actif quand un projet possède plusieurs tokens (ex. Taco Swap, Alcor, WaxDAO).
- Oracle : prix Alcor, variation 24 h WAX via CoinGecko, refresh manuel/auto, snapshot Sauvegarde.
- Indexeur : requêtes contextualisées (transferts, assets NFT, comptes actifs) avec Hyperion/AtomicAssets, sauvegarde.
- Lending : marchés non publiés laissés vides, calculateur basé sur un prix Alcor réel, scénario sauvegardé.
- Analytics : compteurs et volumes calculés à partir d'une échantillon réelle d'actions Hyperion et d'assets AtomicAssets.
- Bridge : vérification de destination sur WAX via RPC; frais et délais non affichés sauf publication.
- Dev & sécurité : checklist non pré-cochée, score d'auto-évaluation, vérification du compte via RPC, sauvegarde.

## Avertissement

Aucune transaction blockchain réelle n'est envoyée. Les données proviennent des sources publiques citées ci-dessus ; les informations indisponibles ne sont jamais remplacées par une valeur inventée.
