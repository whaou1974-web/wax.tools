# FiatSwap

Interface web **statique** d'échange de cryptomonnaies multichain, en français :

- **Réseaux EVM** (Ethereum, BNB Smart Chain, Polygon, Arbitrum, Optimism, Base, Avalanche) via **MetaMask** ; devis et exécution via **Li.Fi**.
- **Chaînes Antelope** (WAX, Vaulta/EOS, Telos, XPR Network) via **Anchor Wallet** ; itinéraires **Alcor Exchange** signés directement depuis la session Anchor.
- Affichage de **tous les montants en USD ($) ou en EUR (€)**, avec taux de change en direct (Banque centrale européenne via Frankfurter, repli ExchangeRate-API).

Aucun serveur applicatif, aucune clé API, aucun portefeuille hébergé : les transactions sont signées dans votre extension/portefeuille.

---

## 1. Lancement

Aucun Node.js, npm ou Python n'est nécessaire. Il faut simplement :

- Windows avec **PowerShell 5.1** ou plus récent ;
- un navigateur récent (Chrome/Edge) ;
- une connexion Internet (API Li.Fi, Alcor et Frankfurter) ;
- MetaMask et/ou Anchor Wallet pour effectuer de vrais échanges.

Depuis ce dossier :

```powershell
powershell -ExecutionPolicy Bypass -File .\serve.ps1
```

Puis ouvrir **http://localhost:5173/**.

Pour changer le port :

```powershell
powershell -ExecutionPolicy Bypass -File .\serve.ps1 -Port 8080
```

Le serveur n'écoute que sur `127.0.0.1` (local). Il envoie `Cache-Control: no-store` pour que les modifications soient visibles immédiatement pendant le développement.

> Les modules ES (`<script type="module">`) ne fonctionnent pas en ouvrant `index.html` directement en `file://` : utilisez toujours le serveur local.

---

## 2. Utilisation

1. **Choisir un réseau** dans le sélecteur en haut de la carte.
   - Groupe « Réseaux EVM » : connexion MetaMask, devis Li.Fi.
   - Groupe « Chaînes Antelope » : connexion Anchor, devis Alcor.
2. **Sélectionner les jetons** à payer et à recevoir (recherche par symbole, contrat ou `token_id`).
3. **Saisir un montant**. Le devis se met à jour automatiquement après ~450 ms.
4. Ajuster le **slippage** (0,1 %, 0,5 % ou 1 %) si nécessaire.
5. Cliquer sur **Échanger**, puis vérifier et signer dans MetaMask ou Anchor.

Le bouton principal indique l'action suivante : connexion au portefeuille, changement de réseau, approbation ERC-20 ou échange. Le bouton **Max** utilise le solde disponible (une petite réserve est conservée pour les frais de gaz sur les jetons natifs EVM).

### Portefeuilles

- **MetaMask** : détection via le provider EIP-1193 injecté (`window.ethereum`). Si le réseau sélectionné n'est pas connu de MetaMask, FiatSwap propose de l'ajouter (`wallet_addEthereumChain`).
- **Anchor** : WharfKit 4.0.2 est empaqueté dans `js/vendor/wharfkit.js` (aucun CDN). La connexion ouvre la fenêtre Anchor (application native / QR code ; Vaulta propose aussi un authentificateur web). Une session existante est restaurée au rechargement.

Les jetons EVM affichés sont une liste curatée (adresses vérifiées Li.Fi). Les jetons Antelope sont chargés depuis l'API Alcor avec filtre `hide_scam=true` : jetons natifs et stables en tête, puis les plus détenus, avec recherche dans la liste complète.

---

## 3. Structure du projet

```text
index.html              Structure de l'interface (français)
css/styles.css          Thème sombre responsive, animations, modale
js/config.js            Réseaux, jetons par défaut, constantes, chaînes WharfKit
js/tokens.evm.js        Liste statique des jetons EVM (Li.Fi)
js/format.js            Formatage FR, conversion unités ↔ montants, fetch JSON
js/prices.js            Taux USD/EUR, cache des prix EVM
js/providers.js         Devis Li.Fi (EVM) et Alcor v3 (Antelope)
js/metamask.js          EIP-1193 : comptes, réseaux, soldes, allowance, transactions
js/anchor.js            WharfKit/Anchor : login, restore, transact (avec garde-fou sur les actions), soldes Alcor
js/vendor/wharfkit.js   WharfKit 4.0.2 empaqueté (généré, ne pas modifier à la main)
js/app.js               État, rendu, événements et flux d'exécution
assets/favicon.svg      Icône
serve.ps1               Serveur statique local PowerShell
```

L'application est un **ES module** : chaque fichier `js/*.js` est indépendant et chargé par le navigateur. WharfKit est importé dynamiquement (`import()`), donc un échec de chargement du bundle n'empêche pas l'affichage initial ni les échanges EVM.

---

## 4. API utilisées

| Besoin | Service |
| --- | --- |
| Devis EVM, prix des jetons | `https://li.quest/v1/quote`, `/v1/token` |
| Jetons, soldes et routes Antelope | `https://api.alcor.exchange/{chain}/...`, `https://{chain}.alcor.exchange/api/v3/swapRouter/getRoute` |
| Taux USD → EUR | `https://api.frankfurter.dev/v2/rates?base=USD&quotes=EUR` |
| Connexion Anchor | WharfKit 4.0.2, inclus dans `js/vendor/wharfkit.js` |

Aucune clé n'est requise. Les prix et le taux de change sont **rechargés en direct** : aucune valeur de marché n'est codée en dur (seul un taux de repli approximatif est utilisé si les deux services de change sont injoignables).

Données conservées localement dans `localStorage` : devise d'affichage, slippage, cache du taux EUR (12 h) et 6 derniers échanges. Aucune donnée de portefeuille sensible n'y est stockée par FiatSwap (WharfKit gère sa propre session restaurant Anchor).

---

## 5. Sécurité et limites

- FiatSwap ne demande **jamais** de phrase secrète, de clé privée ou de code PIN.
- Vérifiez toujours le montant reçu, le réseau et les frais dans la fenêtre de signature de votre portefeuille.
- Les devis sont des **estimations** : les montants minimum (`toAmountMin` / `minReceived`) sont ce que les contrats appliquent réellement.
- Les frais réseau EVM sont estimés en USD par Li.Fi puis convertis dans la devise choisie. Sur Antelope, le coût de ressources n'est pas affiché séparément par Alcor.
- La liste Antelope masque les jetons signalés comme arnaques par Alcor, mais cela ne remplace pas vos propres vérifications.
- Les jetons EVM proposés sont une sélection : un jeton absent peut parfois être échangeable via Li.Fi sans être affiché ici.
- Le slippage est exprimé en pourcentage dans l'interface et converti en fraction pour Li.Fi.
- Cette interface est une **démonstration** : aucun audit de sécurité n'a été réalisé.

---

## 6. Dépannage

**« MetaMask introuvable »** : installez l'extension sur `metamask.io/download` puis rechargez la page.

**« Anchor indisponible »** : le fichier `js/vendor/wharfkit.js` doit être servi avec le site (il est généré par `npm run build` dans `vendor/`, à la racine du dépôt). Le bouton « Réessayer le chargement d'Anchor » relance le chargement.

**Le devis reste « Aucun itinéraire disponible »** : essayez un montant plus élevé, une autre paire de jetons ou augmentez le slippage. Certaines paires n'ont simplement pas de liquidité au moment donné.

**MetaMask est sur le mauvais réseau** : cliquez sur « Passer sur … » dans la carte, ou sur l'icône MetaMask en haut à droite.

**Erreur CORS / modules bloqués** : servez le dossier via `serve.ps1` et non via `file://`.

---

## 7. Intégration dans wax.tools

- Cette page est servie sous `/fiatswap/` par le site wax.tools (bouton « Fiat swap » de la barre d'onglets) ; le lien « ← wax.tools » en haut ramène à l'accueil.
- Les chemins sont relatifs : le dossier peut aussi être lancé seul avec `serve.ps1` (racine = ce dossier).
- La CSP du site (`vercel.json`) impose `script-src 'self'` : aucun script externe. WharfKit est donc empaqueté ; pour le reconstruire, voir `vendor/` à la racine du dépôt (`npm install --legacy-peer-deps` puis `npm run build`).
- Garde-fou ajouté dans `js/anchor.js` : avant de signer, les actions renvoyées par Alcor doivent venir de votre compte et, pour un transfert, partir de votre compte ; sur WAX la destination doit être `swap.alcor`. Pour EOS, Telos et XPR, les noms des contrats de swap ne sont pas confirmés : seul l'émetteur est contrôlé, et Anchor affiche la transaction avant signature.
- Échanges sur un même réseau uniquement : ni passage d'un réseau à l'autre (bridge), ni AtomicHub.
