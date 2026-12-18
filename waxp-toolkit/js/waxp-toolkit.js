
    // =========================
    // DATA: WAX PROJECTS
    // =========================
    const WAX_PROJECTS = [
      {id:"alien-worlds",name:"Alien Worlds",category:"GameFi",type:"Jeu / Metaverse",token:"TLM",account:"alien.worlds",website:"https://alienworlds.io",status:"Actif",needs:["Analytics","Oracle","Indexeur"]},
      {id:"farmers-world",name:"Farmers World",category:"GameFi",type:"Jeu farming",token:"FWF",account:"farmersworld",website:"https://farmersworld.io",status:"Actif",needs:["Analytics","Indexeur","Dev & Sécurité"]},
      {id:"alcor",name:"Alcor Exchange",category:"DeFi",type:"DEX / Swap / Liquidity",token:"WAXP",account:"swap.alcor",website:"https://alcor.exchange",status:"Actif",needs:["Oracle","Analytics","Lending"]},
      {id:"taco-swap",name:"Taco Swap",category:"DeFi",type:"DEX / Swap / Liquidity",token:"TACO",account:"t.taco",website:"https://swap.tacocrypto.io",status:"Actif",needs:["Oracle","Analytics","Bridge"]},
      {id:"atomichub",name:"AtomicHub",category:"NFT",type:"Marketplace NFT",token:"WAXP",account:"atomicmarket",website:"https://wax.atomichub.io",status:"Actif",needs:["Indexeur","Analytics","Dev & Sécurité"]},
      {id:"neftyblocks",name:"NeftyBlocks",category:"NFT",type:"Marketplace / Création NFT",token:"NEFTY",account:"neftyblocksd",website:"https://neftyblocks.com",status:"Actif",needs:["Indexeur","Analytics","Bridge"]},
      {id:"waxdao",name:"WaxDAO",category:"DAO/DeFi",type:"DAO / Staking / Tokens",token:"WAXDAO",account:"waxdaofarmer",website:"https://waxdao.io",status:"Actif",needs:["Oracle","Dev & Sécurité","Analytics"]},
      {id:"cloud-wallet",name:"WAX Cloud Wallet",category:"Infrastructure",type:"Wallet",token:"WAXP",account:"mycloudwallet",website:"https://www.mycloudwallet.com/",status:"Actif",needs:["Dev & Sécurité","Bridge","Analytics"]},
      {id:"anchor",name:"Anchor Wallet",category:"Infrastructure",type:"Wallet",token:"WAXP",account:"greymass",website:"https://anchorwallet.io",status:"Actif",needs:["Dev & Sécurité"]},
      {id:"brawlers",name:"Brawlers",category:"GameFi",type:"Jeu de cartes / Stratégie",token:"BRWL",account:"bcbrawlers",website:"https://www.bcbrawlers.com",status:"Actif",needs:["Analytics","Indexeur","Oracle"]},
      {id:"rplanet",name:"R-Planet",category:"GameFi",type:"Jeu stratégie / staking NFT",token:"AETHER",account:"rplanet",website:"https://rplanet.io",status:"Actif",needs:["Analytics","Indexeur","Dev & Sécurité"]},
      {id:"nfthive",name:"NFTHive",category:"NFT",type:"Marketplace / Outils NFT",token:"HIVE",account:"nfthivepacks",website:"https://nfthive.io",status:"Actif",needs:["Indexeur","Analytics","Dev & Sécurité"]},
      {id:"kryptokumas",name:"KryptoKumas",category:"GameFi/NFT",type:"Jeu / Collectibles",token:"KUMA",account:"kryptokumas",website:"https://kryptokumas.com",status:"Actif",needs:["Indexeur","Analytics","Bridge"]},
      {id:"novopangea",name:"Novopangea",category:"GameFi",type:"Jeu / Storytelling",token:"NOVO",account:"novopangea",website:"https://novopangea.io",status:"Actif",needs:["Analytics","Indexeur","Bridge"]},
      {id:"wombat",name:"Wombat",category:"Infrastructure/GameFi",type:"Wallet / Gaming platform",token:"WOMBAT",account:"wombatmaster",website:"https://www.wombat.app",status:"Actif",needs:["Bridge","Analytics","Dev & Sécurité"]},
      {id:"waxfusion",name:"WAXFusion",category:"DeFi",type:"Liquid staking",token:"LSWAX",account:"dapp.fusion",website:"https://waxfusion.io",status:"Actif",needs:["Oracle","Dev & Sécurité","Analytics"]},
      {id:"wax-blockchain",name:"WAX Blockchain (écosystème)",category:"Infrastructure",type:"L1 Blockchain",token:"WAXP",account:"wax",website:"https://www.wax.io",status:"Actif",needs:["Oracle","Indexeur","Lending","Analytics","Bridge","Dev & Sécurité"]},
      {id:"a-dex",name:"A-DEX",category:"DeFi",type:"DEX / Exchange Antelope",token:"WAXP",account:"a-dex",website:"https://wax.a-dex.io",status:"Actif",needs:["Oracle","Analytics","Lending"]},
      {id:"defibox",name:"Defibox",category:"DeFi",type:"DEX / Liquidity",token:"BOX",account:"defibox",website:"https://wax.defibox.io",status:"Actif",needs:["Oracle","Analytics","Lending"]},
      {id:"waxonedge",name:"WaxOnEdge",category:"DeFi",type:"DEX aggregator",token:"WAXP",account:"waxonedge",website:"https://waxonedge.app",status:"Actif",needs:["Oracle","Analytics","Bridge"]},
      {id:"wax-fun",name:"WAX.FUN",category:"DeFi",type:"DeFi / Gaming",token:"WAXP",account:"wax.fun",website:"https://wax.fun",status:"Actif",needs:["Oracle","Analytics","Dev & Sécurité"]},
      {id:"music-mogul",name:"Music Mogul",category:"GameFi",type:"Jeu musical",token:"MUSIC",account:"musicmogul",website:"https://musicmogul.io",status:"Actif",needs:["Analytics","Indexeur"]},
      {id:"pantheon",name:"Pantheon",category:"GameFi",type:"Jeu de cartes / Bluff",token:"PANTHEON",account:"pantheon",website:"https://pantheon.gg",status:"Actif",needs:["Analytics","Oracle","Indexeur"]},
      {id:"nft-battle-miners",name:"NFT Battle Miners",category:"GameFi",type:"Jeu minier / Stratégie",token:"NBMC",account:"nftbattleminers",website:"https://nftbattleminers.com",status:"Actif",needs:["Analytics","Indexeur","Oracle"]},
      {id:"acryptia",name:"Acryptia",category:"GameFi",type:"Jeu de cartes / Donjon",token:"TACO",account:"acryptia",website:"https://acryptia.com",status:"Actif",needs:["Analytics","Indexeur"]},
      {id:"atomicads",name:"AtomicAds",category:"Marketing",type:"Réseau publicitaire NFT/Web3",token:"WAXP",account:"atomicads",website:"https://atomicads.io",status:"Actif",needs:["Analytics","Dev & Sécurité"]},
      {id:"bountyblok",name:"bountyblok",category:"Outils",type:"Campagnes / Giveaways / NFT tools",token:"WAXP",account:"bountyblok",website:"https://www.bountyblok.io",status:"Actif",needs:["Dev & Sécurité","Analytics","Indexeur"]},
      {id:"brigade",name:"Brigade",category:"GameFi",type:"Jeu idle / Management",token:"TACO",account:"brigade",website:"https://brigade.gg",status:"Actif",needs:["Analytics","Indexeur"]},
      {id:"chick-and-rich",name:"Chick And Rich",category:"GameFi",type:"Jeu farming",token:"CHICK",account:"chickandrich",website:"https://www.chickandrich.com",status:"Actif",needs:["Analytics","Indexeur"]},
      {id:"combz",name:"Combz",category:"GameFi",type:"Jeu idle / Gestion spatiale",token:"COMBZ",account:"combz",website:"https://combz.io",status:"Actif",needs:["Analytics","Indexeur"]},
      {id:"consumerbreak",name:"ConsumerBreak",category:"NFT",type:"Art / Cartes / Expériences",token:"WAXP",account:"consumerbreak",website:"https://consumerbreak.com",status:"Actif",needs:["Indexeur","Analytics"]},
      {id:"cryptomonkeys",name:"cryptomonKeys",category:"NFT",type:"Collection communautaire",token:"WAXP",account:"cryptomonkeys",website:"https://cryptomonkeys.io",status:"Actif",needs:["Indexeur","Analytics"]},
      {id:"dark-country",name:"Dark Country",category:"GameFi",type:"Jeu de cartes / TCG",token:"WAXP",account:"darkcountry",website:"https://darkcountry.io",status:"Actif",needs:["Analytics","Oracle","Indexeur"]},
      {id:"faded-monsuta",name:"Faded Monsuta",category:"GameFi",type:"Collection / Cartes / Crafting",token:"MONSUTA",account:"fadedmonsuta",website:"https://fadedmonsuta.com",status:"Actif",needs:["Analytics","Indexeur"]},
      {id:"milky-way-miner",name:"Milky Way Miner",category:"GameFi",type:"Jeu minier mobile",token:"TLM",account:"milkywayminer",website:"https://www.doublecoconut.com",status:"Actif",needs:["Analytics","Indexeur"]},
      {id:"outlaw-troopers",name:"Outlaw Troopers",category:"GameFi",type:"Jeu stratégie / RPG",token:"TROOPER",account:"outlawtroopers",website:"https://outlawtroopers.io",status:"Actif",needs:["Analytics","Indexeur","Oracle"]},
      {id:"outlaw-troopers-drone-racing",name:"Outlaw Troopers x Alien Worlds Drone Racing",category:"GameFi",type:"Jeu course / NFT",token:"TLM",account:"outlawtroopers",website:"https://outlawtroopers.io",status:"Actif",needs:["Analytics","Indexeur"]},
      {id:"planetary-defense",name:"Planetary Defense",category:"GameFi",type:"Jeu stratégie / Combat",token:"TLM",account:"planetarydefense",website:"https://beta.planetarydefense.io",status:"Actif",needs:["Analytics","Indexeur"]},
      {id:"prospectors",name:"Prospectors",category:"GameFi",type:"Jeu économie",token:"PGL",account:"prospectors",website:"https://prospectors.io",status:"Actif",needs:["Analytics","Oracle","Indexeur"]},
      {id:"realm-of-aetherion",name:"Realm of Aetherion",category:"GameFi",type:"RPG / Fantasy",token:"AETHERION",account:"aetherion",website:"https://realmofaetherion.io",status:"Actif",needs:["Analytics","Indexeur"]},
      {id:"rustveil",name:"Rustveil",category:"GameFi",type:"RPG / Mining / Crafting",token:"WAXP",account:"rustveil",website:"https://rustveil.io",status:"Actif",needs:["Analytics","Indexeur"]},
      {id:"the-captains-helm",name:"The Captain's Helm",category:"GameFi",type:"Jeu pirates / Stratégie",token:"WAXP",account:"captainshelm",website:"https://captainshelm.io",status:"Actif",needs:["Analytics","Indexeur"]},
      {id:"twitchy-tides",name:"Twitchy Tides",category:"GameFi",type:"Collection / Streaming",token:"WAXP",account:"twitchytides",website:"https://twitchytides.io",status:"Actif",needs:["Analytics","Indexeur"]},
      {id:"virl-marketplace",name:"vIRL Marketplace",category:"NFT",type:"Marketplace / Creator tools",token:"WAXP",account:"virl",website:"https://virl.com",status:"Actif",needs:["Indexeur","Analytics"]},
      {id:"warsaken",name:"Warsaken",category:"GameFi",type:"Jeu de cartes / TCG",token:"LOOT",account:"warsaken",website:"https://warsaken.cards",status:"Actif",needs:["Analytics","Oracle","Indexeur"]},
      {id:"wax-items",name:"WAX Items",category:"Infrastructure",type:"Explorateur / Marketplace NFT",token:"WAXP",account:"waxitems",website:"https://waxitems.com",status:"Actif",needs:["Indexeur","Analytics"]},
      {id:"wax-labs",name:"WAX Labs",category:"Infrastructure",type:"Grants / Support écosystème",token:"WAXP",account:"waxlabs",website:"https://labs.wax.io",status:"Actif",needs:["Dev & Sécurité","Analytics"]},
      {id:"waxmarketcap",name:"WAXMarketCap",category:"Analytics",type:"Analytics NFT / Collections",token:"WAXP",account:"waxmarketcap",website:"https://www.waxmarketcap.com",status:"Actif",needs:["Analytics","Indexeur"]},
      {id:"wharfkit",name:"WharfKit",category:"Outils",type:"SDK Antelope / Wallet sessions",token:"WAXP",account:"wharfkit",website:"https://wharfkit.com",status:"Actif",needs:["Dev & Sécurité"]},
      {id:"wax-block-explorer",name:"WAX Block Explorer",category:"Infrastructure",type:"Explorateur blockchain",token:"WAXP",account:"waxblock",website:"https://explorer.wax.io",status:"Actif",needs:["Indexeur","Analytics"]},
      {id:"waxblock-io",name:"WAXBlock.io",category:"Infrastructure",type:"Explorateur blockchain",token:"WAXP",account:"waxblock",website:"https://waxblock.io",status:"Actif",needs:["Indexeur","Analytics"]},
      {id:"unicove",name:"Unicove",category:"Infrastructure",type:"Wallet / Explorateur",token:"WAXP",account:"unicove",website:"https://wax.unicove.com",status:"Actif",needs:["Dev & Sécurité"]},
      {id:"eos-authority",name:"EOS Authority",category:"Infrastructure",type:"Explorateur / Outils compte",token:"WAXP",account:"eosauthority",website:"https://eosauthority.com/?network=wax",status:"Actif",needs:["Dev & Sécurité"]},
      {id:"eoseyes",name:"Eoseyes",category:"Infrastructure",type:"Explorateur / Monitoring",token:"WAXP",account:"eoseyes",website:"https://wax.eoseyes.com",status:"Actif",needs:["Analytics","Dev & Sécurité"]},
      {id:"bdata-one",name:"bdata.one",category:"Infrastructure",type:"Explorateur multi-chaînes",token:"WAXP",account:"bdata",website:"https://bdata.one",status:"Actif",needs:["Indexeur","Analytics"]},
      {id:"wax-detective",name:"WAX Detective",category:"Analytics",type:"Analyse forensique transferts",token:"WAXP",account:"waxdetective",website:"https://waxdetective.io",status:"Actif",needs:["Analytics","Dev & Sécurité"]},
      {id:"herdcheck",name:"HerdCheck",category:"Infrastructure",type:"Découverte endpoints RPC",token:"WAXP",account:"herdcheck",website:"https://herdcheck.blocdraig.com/wax",status:"Actif",needs:["Dev & Sécurité"]},
      {id:"antelope-tools",name:"Antelope Tools",category:"Outils",type:"Outils endpoints / infra",token:"WAXP",account:"eosphere",website:"https://antelope-wax.eosphere.io",status:"Actif",needs:["Dev & Sécurité"]},
      {id:"delphioracle",name:"DelphiOracle",category:"Oracle",type:"Oracle de prix WAX/USDT/WAX/BTC",token:"WAXP",account:"delphioracle",website:"https://github.com/eostitan/delphioracle",status:"Actif",needs:["Oracle","Dev & Sécurité"]},
      {id:"wax-rng-oracle",name:"WAX RNG Oracle",category:"Oracle",type:"Oracle RNG natif",token:"WAXP",account:"waxorng",website:"https://github.com/worldwide-asset-exchange/wax-orng",status:"Actif",needs:["Oracle","Dev & Sécurité"]},
      {id:"alcor-twap-oracle",name:"Alcor TWAP Oracle",category:"Oracle",type:"Oracle TWAP on-chain",token:"WAXP",account:"swap.alcor",website:"https://github.com/alcorexchange/alcor-oracle-price",status:"Actif",needs:["Oracle","Analytics"]},
      {id:"wax-name-bids",name:"WAX Name Bids",category:"Infrastructure",type:"Service noms premium",token:"WAXP",account:"waxblock",website:"https://waxblock.io/namebids",status:"Actif",needs:["Dev & Sécurité"]},
      {id:"wax-name-service",name:"WAX Name Service",category:"Infrastructure",type:"Service de noms",token:"WAXP",account:"waxnameservice",website:"https://www.waxnameservice.io/",status:"Actif",needs:["Dev & Sécurité"]},
      {id:"waxdao-name-service",name:"WaxDAO Name Service",category:"Infrastructure",type:"Sous-domaines premium",token:"WAXP",account:"names.waxdao",website:"https://names.waxdao.io",status:"Actif",needs:["Dev & Sécurité"]},
      {id:"waxdao-token-tracker",name:"WaxDAO Token Tracker",category:"Analytics",type:"Tracking tokens / prix / volume",token:"WAXP",account:"waxdaofarmer",website:"https://waxdao.io/tokens",status:"Actif",needs:["Oracle","Analytics"]},
      {id:"validationcore",name:"Validationcore",category:"Infrastructure",type:"Monitoring producteurs / stats",token:"WAXP",account:"validationcore",website:"https://wax.validationcore.io",status:"Actif",needs:["Dev & Sécurité","Analytics"]},
      {id:"droppp",name:"Droppp",category:"NFT",type:"Marketplace / Funko collectibles",token:"WAXP",account:"droppp",website:"https://droppp.io",status:"Actif",needs:["Indexeur","Analytics"]},
      {id:"chain-champs",name:"Chain Champs",category:"NFT",type:"Marketplace NFT temps réel",token:"WAXP",account:"chainchamps",website:"https://market.chainchamps.com",status:"Actif",needs:["Indexeur","Analytics"]},
      {id:"pepper-stake",name:"Pepper Stake",category:"DeFi",type:"Staking / Reward tools",token:"WAXP",account:"pepperstake",website:"https://pepperstake.online",status:"Actif",needs:["Oracle","Dev & Sécurité"]},
      {id:"launchbagz",name:"LaunchBagz",category:"DeFi",type:"Launchpad WAX",token:"WAXP",account:"launchbagz",website:"https://wax.launchbagz.com",status:"Actif",needs:["Oracle","Dev & Sécurité","Analytics"]},
      {id:"neftyblocks-me",name:"NeftyBlocks Me",category:"NFT",type:"Création marketplace NFT",token:"WAXP",account:"neftyblocksd",website:"https://neftyblocks.me",status:"Actif",needs:["Indexeur","Analytics"]},
      {id:"cerberus",name:"Cerberus",category:"Outils",type:"Bot Discord / Vérification NFT",token:"WAXP",account:"cerberus",website:"https://cerberus.ledgerwise.io",status:"Actif",needs:["Dev & Sécurité"]},
      {id:"illusive",name:"illusive.gg",category:"Infrastructure",type:"Annuaire jeux blockchain",token:"WAXP",account:"illusive",website:"https://www.illusive.gg",status:"Actif",needs:["Analytics"]},
      {id:"waxdapps",name:"WaxDapps",category:"Infrastructure",type:"Annuaire dApps WAX",token:"WAXP",account:"waxdapps",website:"https://waxdapps.io",status:"Actif",needs:["Analytics"]},
      {id:"waxzilla",name:"Waxzilla",category:"Outils",type:"Outil communauté / gestion",token:"WAXP",account:"waxzilla",website:"https://waxzilla.io",status:"Actif",needs:["Dev & Sécurité"]},
      {id:"wax-collection-verification",name:"WAX Collection Verification Tool",category:"Outils",type:"Vérification collections",token:"WAXP",account:"hivebp",website:"https://verify.hivebp.io",status:"Actif",needs:["Dev & Sécurité","Analytics"]}
    ];

    // =========================
    // TOKENS WAX (source: API Alcor publique, chain=wax)
    // =========================
    const WAX_TOKENS = window.WAX_TOKENS || [];
    const TOKENS_BY_CONTRACT = {};
    const TOKENS_BY_SYMBOL = {};
    WAX_TOKENS.forEach(t => {
      (TOKENS_BY_CONTRACT[t.contract] ||= []).push(t);
      (TOKENS_BY_SYMBOL[t.symbol] ||= []).push(t);
    });

    // Contrats/émetteurs de tokens rattachés aux projets connus (1 projet = 1+ tokens)
    const TOKEN_CONTRACTS = {
      "alien-worlds":["alien.worlds"],
      "farmers-world":["farmerstoken"],
      "alcor":["wrap.alcor","usdt.alcor","eth.token"],
      "taco-swap":["t.taco","swap.taco"],
      "neftyblocks":["token.nefty"],
      "waxdao":["token.waxdao","waxdaofarmer"],
      "brawlers":["bcbrawlers","brawlertoken"],
      "rplanet":["token.aether","e.rplanet"],
      "nfthive":["nfthivepacks"],
      "novopangea":["tokens.novo"],
      "wombat":["wombattokens","wombatmaster"],
      "waxfusion":["token.fusion","dapp.fusion"],
      "wax-blockchain":["eosio.token"],
      "defibox":["token.box"],
      "wax-fun":["alpha.waxfun"],
      "chick-and-rich":["chickentoken"],
      "outlaw-troopers":["outlawtokenp","outlawtroopers"],
      "prospectors":["prospectorsw","prospectors"],
      "the-captains-helm":["captainshelm"],
      "warsaken":["warsaken"],
      "pepper-stake":["pepperstake"],
      "launchbagz":["launchbagz"],
      "waxdao-token-tracker":["token.waxdao","waxdaofarmer"]
    };

    function slugify(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''); }
    function normalizeToken(s) { return s === 'WAX' ? 'WAXP' : s; }
    function tokenScore(t) { return Number(t.score) || 0; }
    function bestToken(list) { return list.slice().sort((a,b) => tokenScore(b) - tokenScore(a))[0]; }

    function projectTokens(p) {
      if (!p) return [];
      const contracts = TOKEN_CONTRACTS[p.id] || (p.account ? [p.account] : []);
      let list = [];
      contracts.forEach(c => { (TOKENS_BY_CONTRACT[c] || []).forEach(t => list.push(t)); });
      if (!list.length) {
        const syms = [p.token, ...(p.tokens || [])].filter(Boolean).map(normalizeToken).map(s => s === 'WAXP' ? 'WAX' : s);
        syms.forEach(s => { (TOKENS_BY_SYMBOL[s] || []).forEach(t => list.push(t)); });
      }
      const seen = new Set();
      return list.filter(t => {
        const k = `${t.symbol}@${t.contract}`;
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      });
    }

    // Enrichit les projets connus avec leurs tokens et ajoute les émetteurs vérifiés
    WAX_PROJECTS.forEach(p => {
      const syms = projectTokens(p).map(t => normalizeToken(t.symbol));
      if (p.token && !syms.includes(p.token)) syms.unshift(p.token);
      p.tokens = [...new Set(syms)];
    });

    function buildTokenProjects() {
      const covered = new Set();
      Object.values(TOKEN_CONTRACTS).forEach(arr => arr.forEach(c => covered.add(c)));
      WAX_PROJECTS.forEach(p => { if (p.account) covered.add(p.account); });
      return Object.keys(TOKENS_BY_CONTRACT).filter(c => !covered.has(c)).map(contract => {
        const toks = TOKENS_BY_CONTRACT[contract].filter(t => !t.scam);
        if (!toks.length) return null;
        const trusted = toks.filter(t => t.trusted);
        const best = bestToken(trusted.length ? trusted : toks);
        const symbols = [...new Set(toks.map(t => normalizeToken(t.symbol)))];
        return {
          p: {
            id: `token-${slugify(contract)}`,
            name: symbols.slice(0,3).join(', ') + ` (${contract})`,
            category: 'Token',
            type: `Token WAX / émetteur ${contract}`,
            token: normalizeToken(best.symbol),
            tokens: symbols,
            account: contract,
            website: `https://waxblock.io/account/${contract}`,
            status: trusted.length ? 'Actif' : 'Non vérifié',
            needs: ['Oracle','Indexeur','Analytics']
          },
          score: tokenScore(best)
        };
      }).filter(Boolean).sort((a,b) => b.score - a.score).map(x => x.p);
    }

    const ALL_PROJECTS = WAX_PROJECTS.concat(buildTokenProjects());
    let selectedProject = null;
    let selectedToken = null;

    // =========================
    // UTIL
    // =========================
    const $ = (id) => document.getElementById(id);
    const LIVE = window.WAXP_LIVE || {};
    function nowTime() { return new Date().toLocaleTimeString('fr-FR'); }
    function esc(v) {
      return String(v === null || v === undefined ? '' : v).replace(/[&<>"']/g, c => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
      })[c]);
    }
    function shortTime(iso) {
      const d = new Date(iso);
      return Number.isNaN(d.getTime()) ? '—' : d.toLocaleString('fr-FR');
    }
    function logIntegration(msg) {
      const el = $('integrationLog');
      const line = `[${nowTime()}] ${msg}`;
      el.textContent = line + "\n" + el.textContent;
    }
    function setStatus(elId, msg, ok=null) {
      const el = $(elId);
      el.textContent = msg;
      el.className = 'status-line' + (ok === true ? ' ok' : ok === false ? ' warn' : '');
    }
    function copyText(text, okMsg) {
      navigator.clipboard.writeText(text).then(() => {
        logIntegration(okMsg || 'Copié dans le presse-papiers.');
      }).catch(() => {
        // fallback
        const ta = document.createElement('textarea');
        ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
        logIntegration(okMsg || 'Copié (fallback).');
      });
    }
    function projectToken() {
      const t = selectedToken || selectedProject?.token || 'WAXP';
      return normalizeToken(t).toUpperCase();
    }
    function projectName() { return selectedProject?.name || 'WAX (générique)'; }
    function projectAccount() { return selectedProject?.account || 'eosio.token'; }
    function selectedProjectTokens() { return projectTokens(selectedProject); }
    function renderTokenPicker() {
      const picker = $('tokenPicker');
      if (!picker) return;
      const toks = selectedProjectTokens();
      if (!selectedProject || !toks.length) { picker.style.display = 'none'; return; }
      picker.style.display = 'flex';
      const active = projectToken();
      $('projectTokenSelect').innerHTML = toks.map(t => {
        const sym = normalizeToken(t.symbol);
        return `<option value="${t.symbol}" ${sym === active ? 'selected' : ''}>${sym} — ${t.contract}${t.trusted && !t.scam ? ' ✓' : ''}</option>`;
      }).join('');
    }

    // =========================
    // TABS
    // =========================
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        $(btn.dataset.tab).classList.add('active');
      });
    });

    // =========================
    // PROJECT SEARCH / SELECTION
    // =========================
    function renderProjectResults() {
      const q = $('projectSearch').value.trim().toLowerCase();
      const cat = $('projectCategory').value;
      const list = ALL_PROJECTS.filter(p => {
        const matchCat = cat === 'all' || p.category === cat;
        const hay = `${p.name} ${p.category} ${p.type} ${p.token} ${(p.tokens||[]).join(' ')} ${p.account}`.toLowerCase();
        const matchQ = !q || hay.includes(q);
        return matchCat && matchQ;
      });
      $('projectResults').innerHTML = list.map(p => `
        <div class="project-item" data-id="${p.id}">
          <div>
            <div class="name">${p.name}</div>
            <div class="sub">${p.category} • ${p.type} • Tokens: ${(p.tokens||[p.token]).slice(0,5).join(', ')}${(p.tokens||[]).length > 5 ? ' (+' + ((p.tokens||[]).length - 5) + ')' : ''}</div>
          </div>
          <span class="pill gray">${p.status}</span>
        </div>
      `).join('') || `<div class="project-item"><div class="sub">Aucun projet trouvé.</div></div>`;

      $('projectResults').querySelectorAll('.project-item[data-id]').forEach(el => {
        el.addEventListener('click', () => selectProject(el.dataset.id));
      });
    }

    function selectProject(id) {
      selectedProject = ALL_PROJECTS.find(p => p.id === id) || null;
      const toks = selectedProjectTokens();
      const primaryRaw = selectedProject?.token === 'WAXP' ? 'WAX' : (selectedProject?.token || '');
      selectedToken = (toks.find(t => t.symbol === primaryRaw) || toks[0])?.symbol || null;
      applyProjectContext();
      logIntegration(`Projet sélectionné: ${projectName()} (${(selectedProject?.tokens||[]).length} token(s))`);
    }

    function clearProject() {
      selectedProject = null;
      selectedToken = null;
      $('projectSearch').value = '';
      $('projectCategory').value = 'all';
      applyProjectContext();
      renderProjectResults();
    }

    function applyProjectContext() {
      const p = selectedProject;
      $('selectedProjectName').textContent = p ? p.name : 'Aucun (mode générique WAX)';
      $('selectedProjectInfo').textContent = p ? `— ${p.category} • ${p.type} • ${(p.tokens||[p.token]).length} token(s): ${(p.tokens||[p.token]).slice(0,6).join(', ')} • ${p.website}` : '';
      $('ovProject').textContent = p ? p.name : 'Générique WAX';
      $('ovCategory').textContent = p ? p.category : 'Toutes catégories';
      $('ovNeeds').textContent = p ? p.needs.join(', ') : 'Oracle, Indexeur';
      $('oracleProject').textContent = p ? p.name : 'Générique';
      $('oracleToken').textContent = `Token: ${projectToken()}`;
      $('indexerProjectLabel').textContent = `(${projectName()})`;
      $('bridgeProjectName').textContent = projectName();
      $('walletProjectLabel').textContent = `Wallet ${projectToken()}`;

      renderTokenPicker();
      renderProjectMeta();
      renderProjectPlan();
      refreshOracleForProject();
      loadQueryTemplate();
      runQuery();
      renderLendingMarkets();
      renderAnalyticsForProject();
      renderBridgeRoutes();
      renderChecklist();
      updateScanScore();
      renderRecommendations();
      refreshClaudePrompt();
    }

    function renderProjectMeta() {
      const p = selectedProject;
      if (!p) { $('projectMeta').innerHTML = '<span class="meta-chip">Astuce: sélectionnez un projet pour contextualiser tous les modules.</span>'; return; }
      $('projectMeta').innerHTML = `
        <span class="meta-chip"><strong>Nom:</strong>${p.name}</span>
        <span class="meta-chip"><strong>Catégorie:</strong>${p.category}</span>
        <span class="meta-chip"><strong>Type:</strong>${p.type}</span>
        <span class="meta-chip"><strong>Tokens (${(p.tokens||[p.token]).length}):</strong> ${(p.tokens||[p.token]).map(s => `<span class="token-chip ${projectToken() === s ? 'selected' : ''}">${s}</span>`).join('')}</span>
        <span class="meta-chip"><strong>Compte:</strong>${p.account}</span>
        <span class="meta-chip"><strong>Site:</strong><a href="${p.website}" target="_blank" style="color:#9ec1ff;text-decoration:none;">${p.website}</a></span>
      `;
    }

    function renderProjectPlan() {
      const p = selectedProject;
      const needs = p ? p.needs : ["Oracle","Indexeur","Lending","Analytics","Bridge","Dev & Sécurité"];
      const map = {
        "Oracle": ["Ajouter un feed prix fiable (oracle) pour le token/projet.", "Critique"],
        "Indexeur": ["Indexer transferts/actions/NFT du projet pour requêtes rapides.", "Critique"],
        "Lending": ["Évaluer un marché de prêt/emprunt pour débloquer la liquidité.", "Élevé"],
        "Analytics": ["Créer dashboard activité/volumes/wallets pour pilotage.", "Élevé"],
        "Bridge": ["Ajouter routes cross-chain et suivi des transferts.", "Moyen"],
        "Dev & Sécurité": ["Mettre en place monitoring, tests, audit et plan incident.", "Élevé"]
      };
      $('projectPlan').innerHTML = needs.map((n, i) => {
        const [desc, prio] = map[n] || ["Action recommandée.", "Moyen"];
        const cls = prio === 'Critique' ? 'red' : prio === 'Élevé' ? 'orange' : 'green';
        return `<li><div><strong>${i+1}. ${n}</strong><div class="muted">${desc}</div></div><span class="pill ${cls}">${prio}</span></li>`;
      }).join('');
    }

    $('projectSearch').addEventListener('input', renderProjectResults);
    $('projectCategory').addEventListener('change', renderProjectResults);
    $('clearProject').addEventListener('click', clearProject);
    $('projectTokenSelect').addEventListener('change', (e) => {
      selectedToken = e.target.value;
      applyProjectContext();
      logIntegration(`Token actif: ${projectToken()} (${projectName()})`);
    });
    $('exportProjectContext').addEventListener('click', () => {
      copyText(buildProjectContext(), 'Contexte projet copié pour Claude.');
      setStatus('sbStatus', 'Contexte projet copié. Collez-le dans Claude.', true);
    });

    // =========================
    // ORACLE
    // =========================
    let oracleData = [];
    let oracleAuto = null;
    let oracleLoading = false;
    let oracleFetchedAt = null;
    function fmtPrice(p) {
      if (!Number.isFinite(p) || p <= 0) return '—';
      if (p >= 1000) return '$' + p.toLocaleString('en-US', {minimumFractionDigits:2, maximumFractionDigits:2});
      if (p >= 1) return '$' + p.toFixed(4);
      if (p >= 0.001) return '$' + p.toFixed(6);
      return '$' + p.toFixed(8);
    }
    function fmtChange(c) {
      if (!Number.isFinite(c)) return '—';
      return (c >= 0 ? '+' : '') + c.toFixed(2) + '%';
    }
    function livePrice(...symbols) {
      for (const s of symbols) {
        const p = LIVE.tokenPrice ? LIVE.tokenPrice(s) : null;
        if (Number.isFinite(p) && p > 0) return p;
      }
      return null;
    }
    async function refreshOracleForProject() {
      const t = projectToken();
      try { if (LIVE.loadTokens) await LIVE.loadTokens(); } catch (e) {}
      let waxPrice = livePrice('WAXP');
      let waxChange = null;
      try {
        const q = LIVE.loadWaxQuote ? await LIVE.loadWaxQuote(true) : null;
        if (q) {
          if (Number.isFinite(q.usd)) waxPrice = q.usd;
          if (Number.isFinite(q.usd_24h_change)) waxChange = q.usd_24h_change;
        }
      } catch (e) {}
      const tokenPriceVal = t === 'WAXP' ? waxPrice : livePrice(t);
      const ts = nowTime();
      oracleFetchedAt = ts;
      oracleData = [
        { pair: `${t} / USD`, price: tokenPriceVal, change: t === 'WAXP' ? waxChange : null, source: 'Alcor', updated: ts },
        { pair: `${t} / WAXP`, price: (tokenPriceVal && waxPrice) ? tokenPriceVal / waxPrice : null, change: null, source: 'Prix Alcor (ratio)', updated: ts },
        { pair: `WAXP / USD`, price: waxPrice, change: waxChange, source: 'CoinGecko / Alcor', updated: ts },
        { pair: `ETH / USD`, price: livePrice('ETH', 'WAXETH', 'WAXWETH'), change: null, source: 'Alcor (wrap.alcor)', updated: ts },
        { pair: `USDT / USD`, price: livePrice('USDT'), change: null, source: 'Alcor (wrap.alcor)', updated: ts },
        { pair: `BTC / USD`, price: livePrice('BTC', 'WBTC', 'WAXWBTC'), change: null, source: 'Alcor (wrap.alcor)', updated: ts }
      ];
      const seen = new Set();
      oracleData = oracleData.filter(f => { if (seen.has(f.pair)) return false; seen.add(f.pair); return true; });
      renderOracle();
      const avail = oracleData.filter(f => Number.isFinite(f.price) && f.price > 0).length;
      setStatus('oracleStatus', `Prix Alcor/CoinGecko chargés pour ${projectName()} : ${avail}/${oracleData.length} paires disponibles (sources publiques uniquement).`, avail > 0);
    }
    function renderOracle() {
      $('oracleTable').innerHTML = oracleData.map(f => {
        const ok = Number.isFinite(f.price) && f.price > 0;
        const changeClass = Number.isFinite(f.change) ? (f.change >= 0 ? 'up' : 'down') : '';
        return `<tr>
          <td><strong>${esc(f.pair)}</strong></td>
          <td>${fmtPrice(f.price)}</td>
          <td class="${changeClass}">${fmtChange(f.change)}</td>
          <td>${esc(f.source || '—')}</td>
          <td>${esc(f.updated || oracleFetchedAt || '—')}</td>
          <td>${ok ? '<span class="pill green">Disponible</span>' : '<span class="pill gray">Indisponible</span>'}</td>
        </tr>`;
      }).join('');
      const avail = oracleData.filter(f => Number.isFinite(f.price) && f.price > 0).length;
      $('oracleFeeds').textContent = avail + '/' + oracleData.length;
      $('oracleUpdated').textContent = oracleFetchedAt || '—';
      const changes = oracleData.map(f => f.change).filter(Number.isFinite);
      $('oracleDev').textContent = changes.length ? fmtChange(changes.reduce((a, b) => Math.abs(b) > Math.abs(a) ? b : a)) : '—';
    }
    async function refreshOracle() {
      if (oracleLoading) return;
      oracleLoading = true;
      setStatus('oracleStatus', 'Chargement des prix Alcor / CoinGecko…');
      try {
        await refreshOracleForProject();
        const avail = oracleData.filter(f => Number.isFinite(f.price) && f.price > 0).length;
        setStatus('oracleStatus', `Prix chargés à ${nowTime()} pour ${projectName()} : ${avail}/${oracleData.length} paires disponibles (Alcor / CoinGecko).`, avail > 0);
      } catch (e) {
        setStatus('oracleStatus', `Échec du chargement des prix : ${e.message}.`, false);
      } finally {
        oracleLoading = false;
      }
    }
    $('refreshOracle').addEventListener('click', refreshOracle);
    $('toggleOracleAuto').addEventListener('click', (e) => {
      if (oracleAuto) { clearInterval(oracleAuto); oracleAuto = null; e.target.textContent='Auto: OFF'; setStatus('oracleStatus','Actualisation automatique désactivée.'); }
      else { refreshOracle(); oracleAuto = setInterval(refreshOracle, 30000); e.target.textContent='Auto: ON'; }
    });
    $('saveOracleSupabase').addEventListener('click', async () => {
      const payload = oracleData.map(f => ({ project_id: selectedProject?.id || 'wax-generic', pair: f.pair, price: Number.isFinite(f.price) ? f.price : null, change_24h: Number.isFinite(f.change) ? f.change : null, confidence: null, sources: (Number.isFinite(f.price) && f.price > 0) ? 1 : 0, captured_at: new Date().toISOString() }));
      await supabaseInsert('oracle_snapshots', payload, 'oracleStatus', 'Snapshot oracle sauvegardé dans Supabase.');
    });

    // =========================
    // INDEXER
    // =========================
    const lastIndexer = { rows: [], head: [], source: '—' };
    function isWaxAccount(name) { return /^[a-z1-5.]{1,12}$/.test(String(name || '')); }
    function tokenRawSymbol() {
      const t = projectToken();
      const found = LIVE.findToken ? LIVE.findToken(t) : null;
      if (found && found.contract) return { sym: t, raw: found.raw_symbol || found.symbol || (t === 'WAXP' ? 'WAX' : t), contract: found.contract };
      return { sym: t, raw: t === 'WAXP' ? 'WAX' : t, contract: null };
    }
    function queryEndpointFor(key) {
      const acct = projectAccount();
      const limit = parseInt(($('queryLimit') && $('queryLimit').value) || '10', 10) || 10;
      const H = (LIVE.ENDPOINTS && LIVE.ENDPOINTS.hyperion) || 'https://wax.eosphere.io/v2/history';
      const A = (LIVE.ENDPOINTS && LIVE.ENDPOINTS.atomic) || 'https://wax.api.atomicassets.io/atomicassets/v1';
      if (key === 'nfts') return `GET ${A}/assets?owner=${encodeURIComponent(acct)}&limit=${limit}&sort=desc`;
      const lim = key === 'accounts' ? Math.max(limit * 5, 50) : Math.max(limit * 3, 20);
      return `GET ${H}/get_actions?account=${encodeURIComponent(acct)}&limit=${lim}&sort=desc`;
    }
    function loadQueryTemplate() {
      $('queryInput').value = queryEndpointFor($('queryTemplate').value);
    }
    async function fetchHyperionActions(limit) {
      const acct = projectAccount();
      if (!isWaxAccount(acct)) throw new Error(`Compte « ${acct} » invalide pour l'API Hyperion (1 à 12 caractères : a-z, 1-5, point). Sélectionnez un projet rattaché à un compte WAX valide.`);
      if (!LIVE.hyperionActions) throw new Error('Accès Hyperion indisponible (couche de données non chargée).');
      const lim = Math.min(100, Math.max(limit || 20, 20));
      const res = await LIVE.hyperionActions({ account: acct, limit: lim, sort: 'desc' });
      return Array.isArray(res && res.actions) ? res.actions : [];
    }
    function transferRowsFromActions(actions, limit) {
      const info = tokenRawSymbol();
      const want = LIVE.normalizeSym ? LIVE.normalizeSym(info.raw) : info.raw;
      return actions
        .filter(a => a && a.act && a.act.name === 'transfer' && a.act.data)
        .filter(a => {
          if (info.contract && a.act.account !== info.contract) return false;
          const q = LIVE.parseQuantity ? LIVE.parseQuantity(a.act.data.quantity) : null;
          return q ? (q.symbol === want || q.symbol === projectToken()) : true;
        })
        .slice(0, limit)
        .map(a => {
          const d = a.act.data;
          return [d.from || '—', d.to || '—', d.quantity || '—', d.memo || '', (String(a.trx_id || '').slice(0, 8) + '…'), shortTime(a.timestamp || a['@timestamp'])];
        });
    }
    function accountRowsFromActions(actions, limit) {
      const info = tokenRawSymbol();
      const sym = LIVE.normalizeSym ? LIVE.normalizeSym(info.raw) : info.raw;
      const map = new Map();
      const add = (name, amt, ts) => {
        if (!name) return;
        const e = map.get(name) || { count: 0, amount: 0, last: ts };
        e.count++;
        if (Number.isFinite(amt)) e.amount += amt;
        if (ts && (!e.last || ts > e.last)) e.last = ts;
        map.set(name, e);
      };
      actions.filter(a => a && a.act && a.act.name === 'transfer' && a.act.data).forEach(a => {
        const d = a.act.data;
        if (info.contract && a.act.account !== info.contract) return;
        const q = LIVE.parseQuantity ? LIVE.parseQuantity(d.quantity) : null;
        if (q && q.symbol !== sym) return;
        add(d.from, q ? q.amount : NaN, a.timestamp || a['@timestamp']);
        add(d.to, q ? q.amount : NaN, a.timestamp || a['@timestamp']);
      });
      return [...map.entries()]
        .sort((x, y) => y[1].count - x[1].count)
        .slice(0, limit)
        .map(([name, e]) => [name, String(e.count), e.amount.toLocaleString('fr-FR', { maximumFractionDigits: 4 }) + ' ' + sym, shortTime(e.last)]);
    }
    async function nftRows(limit) {
      const acct = projectAccount();
      if (!isWaxAccount(acct)) throw new Error(`Compte « ${acct} » invalide pour AtomicAssets. Sélectionnez un projet rattaché à un compte WAX valide.`);
      if (!LIVE.atomicAssets) throw new Error('Accès AtomicAssets indisponible (couche de données non chargée).');
      const res = await LIVE.atomicAssets({ owner: acct, limit: limit, sort: 'desc' });
      const data = Array.isArray(res && res.data) ? res.data : [];
      return data.map(asset => {
        const ts = asset.updated_at_time || asset.minted_at_time;
        const when = ts ? new Date(Number(ts)).toISOString() : '';
        return [asset.collection?.collection_name || '—', String(asset.asset_id || '—'), asset.owner || '—', String(asset.template?.template_id || asset.template?.data?.name || '—'), shortTime(when)];
      });
    }
    async function runQuery() {
      const key = $('queryTemplate').value;
      const limit = parseInt($('queryLimit').value, 10) || 10;
      const start = performance.now();
      loadQueryTemplate();
      setStatus('queryStatus', `Interrogation en cours pour ${projectName()}…`);
      let head = [];
      let rows = [];
      let source = '—';
      try {
        if (key === 'nfts') {
          head = ['Collection', 'Asset ID', 'Owner', 'Template', 'Mis à jour'];
          rows = await nftRows(limit);
          source = 'AtomicAssets';
        } else if (key === 'accounts') {
          head = ['Compte', 'Transferts (échantillon)', 'Montant (échantillon)', 'Dernière activité'];
          const actions = await fetchHyperionActions(Math.max(limit * 5, 50));
          rows = accountRowsFromActions(actions, limit);
          source = 'Hyperion';
        } else {
          head = ['De', 'Vers', 'Montant', 'Memo', 'Tx', 'Heure'];
          const actions = await fetchHyperionActions(Math.max(limit * 3, 20));
          let transfers = transferRowsFromActions(actions, Math.max(limit * 3, 30));
          if (key === 'swaps') {
            const dex = ['swap.alcor', 'swap.taco', 'swap.box', 'swap.nefty'];
            transfers = transfers.filter(r => /swap/i.test(String(r[3] || '')) || dex.includes(r[0]) || dex.includes(r[1]));
          }
          rows = transfers.slice(0, limit);
          source = 'Hyperion';
        }
      } catch (e) {
        head = ['Résultat'];
        rows = [[e.message]];
        $('resultHead').innerHTML = '<tr>' + head.map(h => `<th>${esc(h)}</th>`).join('') + '</tr>';
        $('resultBody').innerHTML = rows.map(r => '<tr>' + r.map(c => `<td>${esc(c)}</td>`).join('') + '</tr>').join('');
        $('qTime').textContent = Math.round(performance.now() - start) + ' ms';
        $('qRows').textContent = '0';
        $('qSource').textContent = 'Erreur';
        lastIndexer.rows = [];
        lastIndexer.head = head;
        lastIndexer.source = 'Erreur';
        $('indexerApiExample').textContent = `# Endpoint\n${$('queryInput').value.trim()}\n\n# Erreur\n${e.message}`;
        setStatus('queryStatus', `Échec de la requête : ${e.message}`, false);
        return;
      }
      $('resultHead').innerHTML = '<tr>' + head.map(h => `<th>${esc(h)}</th>`).join('') + '</tr>';
      $('resultBody').innerHTML = rows.length
        ? rows.map(r => '<tr>' + r.map(c => `<td>${esc(c)}</td>`).join('') + '</tr>').join('')
        : `<tr><td colspan="${head.length}" class="muted">Aucun résultat reçu pour ce filtre.</td></tr>`;
      $('qTime').textContent = Math.round(performance.now() - start) + ' ms';
      $('qRows').textContent = rows.length;
      $('qSource').textContent = source;
      lastIndexer.rows = rows;
      lastIndexer.head = head;
      lastIndexer.source = source;
      setStatus('queryStatus', `Requête exécutée pour ${projectName()} (${rows.length} ligne(s) reçue(s) via ${source}).`, rows.length > 0);
      $('indexerApiExample').textContent = `# Endpoint\n${$('queryInput').value.trim()}\n\n# Résultat (${source}, ${rows.length} lignes)\n${JSON.stringify(rows.map(r => Object.fromEntries(head.map((h, i) => [h, r[i]]))), null, 2)}`;
    }
    $('queryTemplate').addEventListener('change', () => { loadQueryTemplate(); runQuery(); });
    $('runQuery').addEventListener('click', runQuery);
    $('saveQuerySupabase').addEventListener('click', async () => {
      const payload = [{
        project_id: selectedProject?.id || 'wax-generic',
        project_name: projectName(),
        query_name: $('queryTemplate').value,
        query_text: $('queryInput').value,
        result_count: parseInt($('qRows').textContent || '0', 10),
        created_at: new Date().toISOString()
      }];
      await supabaseInsert('indexer_queries', payload, 'queryStatus', 'Requête sauvegardée dans Supabase.');
    });

    // =========================
    // LENDING
    // =========================
    const lendingScenario = { suppliedUSD: 0, borrowedUSD: 0 };
    function priceForToken(t) {
      const p = LIVE.tokenPrice ? LIVE.tokenPrice(t) : null;
      if (Number.isFinite(p) && p > 0) return p;
      const sym = normalizeToken(t);
      const rawSym = sym === 'WAXP' ? 'WAX' : sym;
      const found = WAX_TOKENS.find(x => x.symbol === rawSym && x.usd_price > 0 && x.trusted && !x.scam)
        || WAX_TOKENS.find(x => x.symbol === rawSym && x.usd_price > 0);
      return found ? found.usd_price : null;
    }
    function renderLendingMarkets() {
      const t = projectToken();
      $('lendTvl').textContent = '—';
      $('lendBorrowed').textContent = '—';
      $('lendSupplyApy').textContent = '—';
      const assets = [...new Set([t, 'WAXP', 'USDT', 'ETH'])];
      $('lendingMarkets').innerHTML = assets.map(sym => {
        const p = priceForToken(sym);
        return `<tr><td><strong>${esc(sym)}</strong></td><td>—</td><td>—</td><td>—</td><td><span class="pill gray">Non publié</span></td></tr>`;
      }).join('');
      $('lendAsset').innerHTML = assets.map(sym => {
        const p = priceForToken(sym);
        const label = p ? `${sym} — ${fmtPrice(p)}` : `${sym} — prix indisponible`;
        return `<option value="${esc(sym)}" data-price="${p === null ? '' : p}">${esc(label)}</option>`;
      }).join('');
      $('walletProjectLabel').textContent = `Wallet ${t} (non connecté)`;
      updateWalletUI();
    }
    function updateWalletUI() {
      $('walletProject').textContent = '—';
      $('walletUSDT').textContent = '—';
      $('healthFactor').textContent = '—';
      $('healthFactor').style.color = '';
    }
    $('lendSubmit').addEventListener('click', async () => {
      const action = $('lendAction').value;
      const asset = $('lendAsset').value;
      const opt = $('lendAsset').selectedOptions[0];
      let price = opt ? parseFloat(opt.dataset.price) : NaN;
      if (!Number.isFinite(price) || price <= 0) {
        try { if (LIVE.loadTokens) await LIVE.loadTokens(true); } catch (e) {}
        price = priceForToken(asset);
        renderLendingMarkets();
      }
      const amount = parseFloat($('lendAmount').value);
      if (!amount || amount <= 0) return setStatus('lendStatus', 'Montant invalide.', false);
      if (!Number.isFinite(price) || price <= 0) return setStatus('lendStatus', `Prix Alcor indisponible pour ${asset} : calcul impossible.`, false);
      const value = amount * price;
      if (action === 'supply') {
        lendingScenario.suppliedUSD += value;
        setStatus('lendStatus', `Scénario : dépôt de ${amount} ${asset} ≈ $${value.toFixed(2)} au prix Alcor (${fmtPrice(price)}). Aucune transaction envoyée.`, true);
      } else {
        lendingScenario.borrowedUSD += value;
        setStatus('lendStatus', `Scénario : emprunt de ${amount} ${asset} ≈ $${value.toFixed(2)} au prix Alcor (${fmtPrice(price)}). Aucun marché ni limite de collatéral n'est publié ici ; health factor non calculé.`, true);
      }
      updateWalletUI();
    });
    $('lendReset').addEventListener('click', () => {
      lendingScenario.suppliedUSD = 0;
      lendingScenario.borrowedUSD = 0;
      updateWalletUI();
      setStatus('lendStatus', 'Scénario réinitialisé. Aucune donnée de marché n\'est affichée.');
    });
    $('saveLendingSupabase').addEventListener('click', async () => {
      const payload = [{
        project_id: selectedProject?.id || 'wax-generic',
        wallet_project_balance: null,
        wallet_usdt_balance: null,
        supplied_usd: lendingScenario.suppliedUSD,
        borrowed_usd: lendingScenario.borrowedUSD,
        health_factor: null,
        created_at: new Date().toISOString()
      }];
      await supabaseInsert('lending_positions', payload, 'lendStatus', 'Scénario lending sauvegardé dans Supabase.');
    });

    // ANALYTICS
    // =========================
    function renderBars(containerId, labels, values, colorClass, formatter) {
      const nums = values.map(v => typeof v === 'number' ? v : parseFloat(v));
      const max = Math.max(0, ...nums.filter(Number.isFinite));
      if (!values.length || !(max > 0)) {
        $(containerId).innerHTML = '<div class="muted">Aucune donnée reçue sur cette période.</div>';
        return;
      }
      $(containerId).innerHTML = labels.map((label, i) => {
        const num = Number.isFinite(nums[i]) ? nums[i] : 0;
        const h = Math.max(6, Math.round((num / max) * 170));
        const display = formatter ? formatter(num) : values[i];
        return `<div class="bar-wrap"><div class="bar-val">${esc(display)}</div><div class="bar ${colorClass || ''}" style="height:${h}px"></div><div class="bar-label">${esc(label)}</div></div>`;
      }).join('');
    }
    function fmtCompactUSD(v) {
      if (!Number.isFinite(v)) return '—';
      if (v >= 1000000) return '$' + (v / 1000000).toFixed(2) + 'M';
      if (v >= 1000) return '$' + (v / 1000).toFixed(1) + 'K';
      return '$' + v.toFixed(2);
    }
    function clearAnalytics(msg) {
      $('anUsers').textContent = '—';
      $('anTx').textContent = '—';
      $('anVol').textContent = '—';
      $('anUsersDelta').textContent = '—'; $('anUsersDelta').className = 'delta';
      $('anTxDelta').textContent = '—'; $('anTxDelta').className = 'delta';
      $('anVolDelta').textContent = '—'; $('anVolDelta').className = 'delta';
      renderBars('dexChart', [], [], '');
      renderBars('txChart', [], [], 'blue');
      $('topEntities').innerHTML = `<tr><td colspan="4" class="muted">${esc(msg)}</td></tr>`;
      $('walletFeed').innerHTML = `<li><div class="muted">${esc(msg)}</div><span class="pill gray">Hyperion</span></li>`;
      if ($('analyticsStatus')) setStatus('analyticsStatus', msg, false);
    }
    async function renderAnalyticsForProject() {
      const acct = projectAccount();
      const tokenSym = projectToken();
      const tok = LIVE.findToken ? LIVE.findToken(tokenSym) : null;
      if (tok) {
        $('anRisk').textContent = tok.scam ? 'Scam signalé' : (tok.trusted ? 'Vérifié (Alcor)' : (tok.usd_price > 0 ? 'Prix Alcor' : 'Non vérifié'));
        $('anRiskNote').textContent = `Score Alcor ${tok.score ?? '—'} • ${tok.contract || '—'}`;
      } else {
        $('anRisk').textContent = '—';
        $('anRiskNote').textContent = 'Token introuvable chez Alcor';
      }
      if ($('analyticsStatus')) setStatus('analyticsStatus', `Chargement des actions récentes pour ${projectName()}…`);
      if (!isWaxAccount(acct)) {
        clearAnalytics(`Compte « ${acct} » invalide pour Hyperion : sélectionnez un projet rattaché à un compte WAX valide.`);
        return;
      }
      let actions = [];
      try {
        const since = new Date(Date.now() - 7 * 24 * 3600 * 1000).toISOString().slice(0, 19);
        const res = await LIVE.hyperionActions({ account: acct, limit: 500, sort: 'desc', after: since });
        actions = Array.isArray(res && res.actions) ? res.actions : [];
      } catch (e) {
        clearAnalytics(`Hyperion indisponible : ${e.message}`);
        return;
      }
      let assets = [];
      try {
        const r = await LIVE.atomicAssets({ owner: acct, limit: 5, sort: 'desc' });
        assets = Array.isArray(r && r.data) ? r.data : [];
      } catch (e) { assets = []; }

      const info = tokenRawSymbol();
      const symNorm = LIVE.normalizeSym ? LIVE.normalizeSym(info.raw) : info.raw;
      const price = priceForToken(tokenSym);
      const isTokenTransfer = a => {
        if (!a.act || a.act.name !== 'transfer' || !a.act.data) return false;
        if (info.contract && a.act.account !== info.contract) return false;
        const q = LIVE.parseQuantity ? LIVE.parseQuantity(a.act.data.quantity) : null;
        return q ? q.symbol === symNorm : true;
      };
      const transfers = actions.filter(isTokenTransfer);

      const dayKey = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      const dayLabels = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
      const days = [];
      for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setHours(0, 0, 0, 0);
        d.setDate(d.getDate() - i);
        days.push({ key: dayKey(d), label: dayLabels[d.getDay()] });
      }
      const txByDay = Object.fromEntries(days.map(d => [d.key, 0]));
      const volByDay = Object.fromEntries(days.map(d => [d.key, 0]));
      const actors = new Set();
      const cutoff24 = Date.now() - 24 * 3600 * 1000;
      let recent24 = 0;
      let totalVolUSD = 0;
      let totalVolToken = 0;
      actions.forEach(a => {
        const ts = new Date(a.timestamp || a['@timestamp']);
        if (Number.isNaN(ts.getTime())) return;
        const k = dayKey(ts);
        if (k in txByDay) txByDay[k]++;
        if (ts.getTime() >= cutoff24) {
          recent24++;
          const actor = a.act?.authorization?.[0]?.actor;
          if (actor) actors.add(actor);
          if (a.act?.data?.from) actors.add(a.act.data.from);
          if (a.act?.data?.to) actors.add(a.act.data.to);
        }
      });
      transfers.forEach(a => {
        const ts = new Date(a.timestamp || a['@timestamp']);
        const q = LIVE.parseQuantity ? LIVE.parseQuantity(a.act.data.quantity) : null;
        if (!q) return;
        totalVolToken += q.amount;
        if (Number.isFinite(price)) totalVolUSD += q.amount * price;
        if (!Number.isNaN(ts.getTime())) {
          const k = dayKey(ts);
          if (k in volByDay && Number.isFinite(price)) volByDay[k] += q.amount * price;
        }
      });

      $('anUsers').textContent = actors.size ? actors.size.toLocaleString('fr-FR') : '—';
      $('anTx').textContent = recent24 ? recent24.toLocaleString('fr-FR') : '—';
      $('anUsersDelta').textContent = `échantillon : ${actions.length} actions reçues`;
      $('anUsersDelta').className = 'delta';
      $('anTxDelta').textContent = 'actions des dernières 24 h (échantillon)';
      $('anTxDelta').className = 'delta';
      if (Number.isFinite(price)) {
        $('anVol').textContent = fmtCompactUSD(totalVolUSD);
      } else if (transfers.length) {
        $('anVol').textContent = totalVolToken.toLocaleString('fr-FR', { maximumFractionDigits: 2 }) + ' ' + symNorm;
      } else {
        $('anVol').textContent = '—';
      }
      $('anVolDelta').textContent = `7 jours : ${transfers.length} transfert(s) ${symNorm} reçu(s)`;
      $('anVolDelta').className = 'delta';

      renderBars('dexChart', days.map(d => d.label), days.map(d => volByDay[d.key]), '', fmtCompactUSD);
      renderBars('txChart', days.map(d => d.label), days.map(d => txByDay[d.key]), 'blue', v => String(Math.round(v)));

      const entMap = new Map();
      const addEnt = (name, amt) => {
        if (!name) return;
        const e = entMap.get(name) || { amount: 0, count: 0 };
        e.count++;
        if (Number.isFinite(amt)) e.amount += amt;
        entMap.set(name, e);
      };
      transfers.forEach(a => {
        const q = LIVE.parseQuantity ? LIVE.parseQuantity(a.act.data.quantity) : null;
        addEnt(a.act.data.from, q ? q.amount : NaN);
        addEnt(a.act.data.to, q ? q.amount : NaN);
      });
      const entities = [...entMap.entries()].sort((x, y) => y[1].amount - x[1].amount).slice(0, 8);
      $('topEntities').innerHTML = entities.length
        ? entities.map(([name, e]) => `<tr><td>${esc(name)}</td><td>${esc(e.amount.toLocaleString('fr-FR', { maximumFractionDigits: 4 }) + ' ' + symNorm)}</td><td>${e.count}</td><td>Hyperion</td></tr>`).join('')
        : `<tr><td colspan="4" class="muted">Aucun transfert ${esc(symNorm)} reçu dans l'échantillon.</td></tr>`;

      const events = [];
      transfers.slice(0, 8).forEach(a => {
        const d = a.act.data;
        events.push({ time: shortTime(a.timestamp || a['@timestamp']), text: `${d.from || '—'} → ${d.to || '—'} : ${d.quantity || '—'}`, tag: 'Transfert', cls: '' });
      });
      assets.slice(0, 4).forEach(asset => {
        const ts = asset.updated_at_time || asset.minted_at_time;
        events.push({ time: ts ? shortTime(new Date(Number(ts)).toISOString()) : '—', text: `${asset.owner || '—'} détient l'asset ${asset.asset_id || '—'} (${asset.collection?.collection_name || 'collection inconnue'})`, tag: 'NFT', cls: 'green' });
      });
      $('walletFeed').innerHTML = events.length
        ? events.map(e => `<li><div><strong>${esc(e.time)}</strong> — ${esc(e.text)}</div><span class="pill ${e.cls}">${esc(e.tag)}</span></li>`).join('')
        : `<li><div class="muted">Aucun transfert récent reçu pour ce compte.</div><span class="pill gray">Hyperion</span></li>`;

      if ($('analyticsStatus')) setStatus('analyticsStatus', `Données reçues à ${nowTime()} : ${actions.length} actions (7 j, échantillon limité à 500), ${transfers.length} transfert(s) ${symNorm}, ${assets.length} asset(s) AtomicAssets.`, actions.length > 0);
    }
    $('refreshFeed').addEventListener('click', () => { renderAnalyticsForProject(); });
    $('saveAnalyticsSupabase').addEventListener('click', async () => {
      const payload = [{
        project_id: selectedProject?.id || 'wax-generic',
        project_name: projectName(),
        active_accounts: $('anUsers').textContent,
        tx_24h: $('anTx').textContent,
        volume_24h: $('anVol').textContent,
        risk: $('anRisk').textContent,
        captured_at: new Date().toISOString()
      }];
      const res = await supabaseInsert('analytics_snapshots', payload, 'sbStatus', 'Snapshot analytics sauvegardé dans Supabase.');
      if (res && res.ok) alert('Snapshot analytics sauvegardé dans Supabase.');
      else if (res && res.error === 'missing_config') alert('Configurez Supabase dans l’onglet "Intégration Claude + Supabase" puis réessayez.');
    });

    // =========================
    // BRIDGE
    // =========================
    function renderBridgeRoutes() {
      const token = projectToken();
      const assets = [...new Set([token, 'WAXP', 'USDT', 'ETH'])];
      $('bridgeAsset').innerHTML = assets.map(a => `<option value="${esc(a)}">${esc(a)}</option>`).join('');
      const rows = [
        ['WAX ↔ Ethereum', 'À confirmer', '—', '—'],
        ['WAX ↔ BNB Chain', 'À confirmer', '—', '—'],
        ['WAX ↔ Solana', 'À confirmer', '—', '—'],
        ['Messaging universel (dApps)', 'Non vérifié', '—', '—']
      ];
      $('bridgeRoutes').innerHTML = rows.map(r => {
        const pill = r[1] === 'Actif' ? 'green' : r[1] === 'À confirmer' ? 'orange' : 'gray';
        return `<tr><td>${esc(r[0])}</td><td><span class="pill ${pill}">${esc(r[1])}</span></td><td>${esc(r[2])}</td><td>${esc(r[3])}</td></tr>`;
      }).join('');
      $('bridgeProjectName').textContent = projectName();
    }
    $('bridgeSend').addEventListener('click', async () => {
      const from = $('bridgeFrom').value, to = $('bridgeTo').value, asset = $('bridgeAsset').value;
      const amount = parseFloat($('bridgeAmount').value); const addr = $('bridgeAddr').value.trim();
      if (from === to) return setStatus('bridgeStatus', 'La source et la destination doivent être différentes.', false);
      if (!amount || amount <= 0) return setStatus('bridgeStatus', 'Montant invalide.', false);
      if (!addr) return setStatus('bridgeStatus', 'Adresse / compte destination requis.', false);
      setStatus('bridgeStatus', 'Vérification de la destination…');
      let verified = null;
      let detail = '';
      if (isWaxAccount(addr)) {
        const v = LIVE.verifyWaxAccount ? await LIVE.verifyWaxAccount(addr) : { ok: false, error: 'RPC indisponible' };
        verified = v.ok;
        detail = v.ok ? `compte WAX ${addr} trouvé via RPC` : `compte WAX ${addr} introuvable ou RPC en erreur (${v.error || 'réponse vide'})`;
      } else if (to === 'WAX') {
        verified = false;
        detail = `adresse « ${addr} » : format de compte WAX invalide`;
      } else {
        verified = null;
        detail = `destination ${to} non vérifiable ici (aucune API publique interrogée pour cette chaîne)`;
      }
      setStatus('bridgeStatus', `Vérification ${from} → ${to} : ${amount} ${asset} pour ${projectName()} — ${detail}. Aucun transfert effectué ; confirmez frais et délais auprès du bridge officiel.`, verified === true);
      window._lastBridge = { project_id: selectedProject?.id || 'wax-generic', asset, amount, from_chain: from, to_chain: to, destination: addr, fee_estimate: null, eta: null, created_at: new Date().toISOString() };
    });
    $('saveBridgeSupabase').addEventListener('click', async () => {
      if (!window._lastBridge) return setStatus('bridgeStatus', 'Aucune vérification à sauvegarder. Lancez d\'abord une vérification de destination.', false);
      await supabaseInsert('bridge_transfers', [window._lastBridge], 'bridgeStatus', 'Vérification bridge sauvegardée dans Supabase.');
    });

    // DEV & SECURITY
    // =========================
    function getChecklistForProject() {
      const common = [
        'Comptes & permissions (owner/active) vérifiés',
        'Tests des actions contrat (happy path)',
        'Gestion des erreurs & assertions',
        'Rate limiting / anti-spam côté app',
        'Logs & monitoring (actions/erreurs)',
        'Sauvegarde clés / procédure recovery',
        'Audit externe du smart contract',
        'Oracle/indexeur redondant (fallback)',
        'Plan incident (pause/rollback/annonce)'
      ];
      // Aucun contrôle n'est pré-coché : l'utilisateur atteste chaque point.
      return common.map(label => ({label, checked: false}));
    }
    function renderChecklist() {
      const items = getChecklistForProject();
      $('checklist').innerHTML = items.map((it, idx) => `
        <li>
          <label class="inline-check"><input type="checkbox" class="chk" ${it.checked ? 'checked' : ''} data-idx="${idx}">${it.label}</label>
          <span class="pill ${it.checked ? 'green' : 'orange'}">${it.checked ? 'OK' : 'À faire'}</span>
        </li>`).join('');
      $('checklist').querySelectorAll('.chk').forEach(c => c.addEventListener('change', updateScanScore));
    }
    function updateScanScore() {
      const checks = Array.from(document.querySelectorAll('.chk'));
      if (!checks.length) return {passed:0,total:0,score:0};
      const passed = checks.filter(c => c.checked).length;
      const total = checks.length;
      const score = Math.round((passed / total) * 100);
      $('checksPassed').textContent = `${passed}/${total}`;
      $('healthScore').textContent = `${score}/100`;
      $('healthScore').style.color = score >= 85 ? 'var(--green)' : (score >= 60 ? 'var(--accent2)' : 'var(--red)');
      const pills = $('checklist').querySelectorAll('.pill');
      checks.forEach((c, i) => {
        pills[i].className = 'pill ' + (c.checked ? 'green' : 'orange');
        pills[i].textContent = c.checked ? 'OK' : 'À faire';
      });
      return {passed,total,score};
    }
    function renderRecommendations() {
      const p = selectedProject;
      const needs = p ? p.needs : ["Oracle","Indexeur","Lending","Analytics","Bridge","Dev & Sécurité"];
      const map = {
        "Oracle": ["Prix/données fiables","Oracle décentralisé","Critique"],
        "Indexeur": ["Requêtes données rapides","Indexeur/subgraph","Critique"],
        "Lending": ["Marché crédit/liquidité","Protocole lending","Élevé"],
        "Analytics": ["Dashboards & alertes","Analytics on-chain","Élevé"],
        "Bridge": ["Interop cross-chain","Bridge + messaging","Moyen"],
        "Dev & Sécurité": ["Qualité & monitoring","Tests + audit + CI","Élevé"]
      };
      const rows = needs.map(n => map[n] || [n,n,"Moyen"]);
      // add default rows if few
      if (!rows.find(r=>r[1].includes('Oracle'))) rows.push(map['Oracle']);
      if (!rows.find(r=>r[1].includes('Indexeur'))) rows.push(map['Indexeur']);
      $('recommendations').innerHTML = rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td><span class="pill ${r[2]==='Critique'?'red':'orange'}">${r[2]}</span></td></tr>`).join('');
    }
    $('runScan').addEventListener('click', async () => {
      const {passed,total,score} = updateScanScore();
      const t = nowTime();
      $('lastScan').textContent = t;
      const acct = projectAccount();
      const lines = [
        `[${t}] Scan démarré pour ${projectName()}...`,
        `[check] Contrôles cochés : ${passed}/${total}`,
        `[score] Score d'auto-évaluation : ${score}/100`,
        score < 100 ? '[warn] Points non cochés : vérifiez notamment l\'audit, le fallback oracle/indexeur et le plan incident.' : '[ok] Tous les contrôles sont cochés dans la checklist.'
      ];
      if (isWaxAccount(acct) && LIVE.verifyWaxAccount) {
        const v = await LIVE.verifyWaxAccount(acct);
        lines.push(v.ok ? `[rpc] Compte ${acct} : trouvé via RPC WAX.` : `[rpc] Compte ${acct} : introuvable ou RPC en erreur (${v.error || 'réponse vide'}).`);
      } else {
        lines.push(`[rpc] Aucun compte WAX valide à vérifier (« ${acct} »).`);
      }
      lines.push(`[next] Priorités : ${(selectedProject?.needs||['Oracle','Indexeur']).join(', ')}`);
      $('consoleOut').textContent = lines.join('\n');
      setStatus('scanStatus', `Scan terminé (${t}) — ${passed}/${total} contrôles cochés, score ${score}/100.`, score >= 85 ? true : false);
      window._lastScan = { project_id: selectedProject?.id || 'wax-generic', project_name: projectName(), score, passed, total, created_at: new Date().toISOString() };
    });
    $('resetChecks').addEventListener('click', () => { renderChecklist(); updateScanScore(); $('lastScan').textContent='Jamais'; setStatus('scanStatus','Checklist réinitialisée.'); $('consoleOut').textContent='[init] Console réinitialisée.\n[info] Sélectionnez un projet puis lancez un scan.'; });
    $('saveScanSupabase').addEventListener('click', async () => {
      if (!window._lastScan) return setStatus('scanStatus','Aucun scan à sauvegarder. Lancez un scan d\'abord.', false);
      await supabaseInsert('security_scans', [window._lastScan], 'scanStatus', 'Scan sécurité sauvegardé dans Supabase.');
    });

    // =========================
    // TOKEN EXPLORER
    // =========================
    let tokenLimit = 100;
    function tokenPill(t) {
      if (t.scam) return '<span class="pill red">Scam signalé</span>';
      if (t.trusted) return '<span class="pill green">Vérifié</span>';
      if (t.usd_price > 0) return '<span class="pill orange">Prix dispo</span>';
      return '<span class="pill gray">Non vérifié</span>';
    }
    function filteredTokens() {
      const q = $('tokenSearch').value.trim().toLowerCase();
      const f = $('tokenFilter').value;
      return WAX_TOKENS.filter(t => {
        let ok = true;
        if (f === 'trusted') ok = t.trusted && !t.scam;
        else if (f === 'untrusted') ok = !t.trusted && !t.scam;
        else if (f === 'scam') ok = !!t.scam;
        else if (f === 'priced') ok = t.usd_price > 0;
        if (!ok) return false;
        if (!q) return true;
        const projectId = Object.keys(TOKEN_CONTRACTS).find(id => (TOKEN_CONTRACTS[id] || []).includes(t.contract)) || '';
        return `${normalizeToken(t.symbol)} ${t.symbol} ${t.contract} ${t.id||''} ${projectId}`.toLowerCase().includes(q);
      });
    }
    function renderTokenTable() {
      if (!$('tokenTableBody')) return;
      const list = filteredTokens();
      const shown = list.slice(0, tokenLimit);
      $('tokenTableBody').innerHTML = shown.map(t => `
        <tr>
          <td><strong>${normalizeToken(t.symbol)}</strong>${t.cmc_id ? ` <span class="muted" style="font-size:11px;">CMC ${t.cmc_id}</span>` : ''}</td>
          <td><code>${t.contract}</code> <span class="muted" style="font-size:11px;">(${t.decimals} dec)</span></td>
          <td>${t.usd_price > 0 ? fmtPrice(t.usd_price) : '—'}</td>
          <td>${t.score ?? '—'}</td>
          <td>${tokenPill(t)}</td>
          <td><button class="btn small secondary" data-s="${t.symbol}" data-c="${t.contract}">Utiliser</button></td>
        </tr>
      `).join('') || `<tr><td colspan="6" class="muted">Aucun token trouvé.</td></tr>`;
      $('tokenCount').textContent = `${shown.length} affiché(s) sur ${list.length} token(s) filtré(s) — ${WAX_TOKENS.length} tokens au total.`;
      setStatus('tokenStatus', `Référentiel Alcor chargé: ${WAX_TOKENS.length} tokens. ${list.length} résultat(s) pour ce filtre.`, true);
    }
    function ensureTokenProject(t) {
      const id = `token-${slugify(t.contract)}`;
      let p = ALL_PROJECTS.find(x => x.id === id);
      if (!p) {
        const toks = TOKENS_BY_CONTRACT[t.contract] || [t];
        const trusted = toks.filter(x => x.trusted && !x.scam);
        const best = bestToken(trusted.length ? trusted : toks);
        const symbols = [...new Set(toks.map(x => normalizeToken(x.symbol)))];
        p = {
          id,
          name: symbols.slice(0,3).join(', ') + ` (${t.contract})`,
          category: 'Token',
          type: `Token WAX / émetteur ${t.contract}`,
          token: normalizeToken(best.symbol),
          tokens: symbols,
          account: t.contract,
          website: `https://waxblock.io/account/${t.contract}`,
          status: t.scam ? 'Scam signalé' : (trusted.length ? 'Actif' : 'Non vérifié'),
          needs: ['Oracle','Indexeur','Analytics']
        };
        ALL_PROJECTS.push(p);
      }
      return p;
    }
    function activateToken(symbol, contract) {
      const t = WAX_TOKENS.find(x => x.symbol === symbol && x.contract === contract);
      if (!t) return;
      const p = ensureTokenProject(t);
      selectProject(p.id);
      selectedToken = t.symbol;
      applyProjectContext();
      setStatus('tokenStatus', `Token ${normalizeToken(t.symbol)} (${t.contract}) appliqué à tous les modules via ${p.name}.`, true);
      logIntegration(`Token activé: ${normalizeToken(t.symbol)} @ ${t.contract}`);
    }
    $('tokenSearch').addEventListener('input', () => { tokenLimit = 100; renderTokenTable(); });
    $('tokenFilter').addEventListener('change', () => { tokenLimit = 100; renderTokenTable(); });
    $('clearTokenSearch').addEventListener('click', () => {
      $('tokenSearch').value = ''; $('tokenFilter').value = 'all'; tokenLimit = 100; renderTokenTable();
    });
    $('moreTokens').addEventListener('click', () => { tokenLimit += 200; renderTokenTable(); });
    $('tokenTableBody').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-s]');
      if (btn) activateToken(btn.dataset.s, btn.dataset.c);
    });

    // =========================
    // SUPABASE INTEGRATION
    // =========================
    function getSbConfig() {
      return {
        url: $('sbUrl').value.trim().replace(/\/$/, ''),
        key: $('sbKey').value.trim(),
        schema: $('sbSchema').value.trim() || 'public',
        prefix: $('sbTablePrefix').value.trim() || 'wax_'
      };
    }
    function saveSbConfig() {
      const cfg = getSbConfig();
      localStorage.setItem('wax_toolkit_sb', JSON.stringify(cfg));
      setStatus('sbStatus', 'Configuration Supabase enregistrée localement (localStorage).', true);
      logIntegration('Config Supabase enregistrée localement.');
    }
    function loadSbConfig() {
      try {
        const raw = localStorage.getItem('wax_toolkit_sb');
        if (!raw) return;
        const cfg = JSON.parse(raw);
        $('sbUrl').value = cfg.url || '';
        $('sbKey').value = cfg.key || '';
        $('sbSchema').value = cfg.schema || 'public';
        $('sbTablePrefix').value = cfg.prefix || 'wax_';
        if (cfg.url) setStatus('sbStatus', 'Configuration Supabase chargée depuis localStorage.', true);
      } catch(e) {}
    }
    function clearSbConfig() {
      localStorage.removeItem('wax_toolkit_sb');
      $('sbUrl').value=''; $('sbKey').value=''; $('sbSchema').value='public'; $('sbTablePrefix').value='wax_';
      setStatus('sbStatus','Configuration Supabase effacée.');
      logIntegration('Config Supabase effacée.');
    }
    async function supabaseInsert(table, rows, statusElId, successMsg) {
      const cfg = getSbConfig();
      if (!cfg.url || !cfg.key) {
        setStatus(statusElId, 'Supabase non configuré. Allez dans l\'onglet "Intégration Claude + Supabase".', false);
        logIntegration(`Échec sauvegarde ${table}: config manquante.`);
        return { ok:false, error:'missing_config' };
      }
      const fullTable = table.startsWith(cfg.prefix) ? table : (cfg.prefix + table.replace(/^wax_/, ''));
      const endpoint = `${cfg.url}/rest/v1/${fullTable}`;
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'apikey': cfg.key,
            'Authorization': `Bearer ${cfg.key}`,
            'Content-Type': 'application/json',
            'Prefer': 'return=minimal'
          },
          body: JSON.stringify(rows)
        });
        if (!res.ok) {
          const txt = await res.text();
          setStatus(statusElId, `Erreur Supabase (${res.status}): ${txt.slice(0,180)}`, false);
          logIntegration(`Erreur insert ${fullTable}: ${res.status} ${txt.slice(0,200)}`);
          return { ok:false, status:res.status, error:txt };
        }
        setStatus(statusElId, successMsg, true);
        logIntegration(`Insert OK -> ${fullTable} (${rows.length} ligne(s)).`);
        return { ok:true };
      } catch (e) {
        setStatus(statusElId, `Erreur réseau Supabase: ${e.message}. (Si vous ouvrez en file://, utilisez un petit serveur local)`, false);
        logIntegration(`Erreur réseau ${fullTable}: ${e.message}`);
        return { ok:false, error:e.message };
      }
    }
    async function testSbConnection() {
      const cfg = getSbConfig();
      if (!cfg.url || !cfg.key) return setStatus('sbStatus','Renseignez URL + anon key.', false);
      setStatus('sbStatus','Test de connexion en cours...');
      try {
        // try a lightweight call to projects table
        const endpoint = `${cfg.url}/rest/v1/${cfg.prefix}projects?select=id&limit=1`;
        const res = await fetch(endpoint, { headers: { 'apikey': cfg.key, 'Authorization': `Bearer ${cfg.key}` } });
        if (res.ok) {
          setStatus('sbStatus','Connexion Supabase OK (lecture table projets réussie).', true);
          logIntegration('Test connexion Supabase: OK.');
          $('globalStatus').textContent = 'Supabase connecté (prêt à sauvegarder)';
          $('globalDot').style.background = 'var(--green)';
        } else {
          const txt = await res.text();
          setStatus('sbStatus',`Connexion atteinte mais erreur (${res.status}). Vérifiez SQL/RLS/tables. Détail: ${txt.slice(0,160)}`, false);
          logIntegration(`Test connexion: HTTP ${res.status} ${txt.slice(0,200)}`);
          $('globalStatus').textContent = 'Supabase configuré (erreur de table/RLS)';
          $('globalDot').style.background = 'var(--accent)';
        }
      } catch (e) {
        setStatus('sbStatus',`Erreur réseau: ${e.message}. Conseil: servez la page via localhost (pas file://) si besoin.`, false);
        logIntegration(`Test connexion erreur: ${e.message}`);
      }
    }
    $('saveSbConfig').addEventListener('click', saveSbConfig);
    $('testSbConnection').addEventListener('click', testSbConnection);
    $('clearSbConfig').addEventListener('click', clearSbConfig);

    // =========================
    // CLAUDE PROMPT + SQL + JS
    // =========================
    function buildProjectContext() {
      const p = selectedProject;
      const lines = [
        `Contexte WAXP Toolkit`,
        `Projet: ${p ? p.name : 'Générique WAX'}`,
        `Catégorie: ${p ? p.category : 'N/A'}`,
        `Type: ${p ? p.type : 'N/A'}`,
        `Tokens: ${p ? (p.tokens||[p.token]).join(', ') : 'WAXP'}`,
        `Token actif: ${projectToken()}`,
        `Compte: ${p ? p.account : 'N/A'}`,
        `Site: ${p ? p.website : 'https://www.wax.io'}`,
        `Besoins prioritaires: ${(p?.needs || ['Oracle','Indexeur','Lending','Analytics','Bridge','Dev & Sécurité']).join(', ')}`,
        ``,
        `Demande: analyse ce projet WAX et propose un plan d'implémentation concret pour combler les manques (oracle, indexeur/subgraph, lending, analytics, bridge, dev/sécurité), avec étapes techniques, tables Supabase, et risques.`
      ];
      return lines.join('\n');
    }
    function refreshClaudePrompt() {
      const p = selectedProject;
      $('claudePrompt').value =
`Tu es un architecte blockchain + data. Analyse le projet WAX suivant et propose une implémentation concrète des outils manquants.

Projet:
- Nom: ${p ? p.name : 'WAX (générique)'}
- Catégorie: ${p ? p.category : 'N/A'}
- Type: ${p ? p.type : 'N/A'}
- Token actif: ${projectToken()}
- Tous les tokens du projet: ${(p?.tokens||[p?.token||'WAXP']).join(', ')}
- Compte/contrat principal (approx): ${projectAccount()}
- Site: ${p ? p.website : 'https://www.wax.io'}
- Besoins prioritaires: ${(p?.needs || ['Oracle','Indexeur','Lending','Analytics','Bridge','Dev & Sécurité']).join(', ')}

Objectif:
1) Identifier les manques critiques (oracle, indexeur, lending, analytics, bridge, dev/sécurité).
2) Proposer l'architecture (APIs WAX/Hyperion/AtomicAssets, indexeur, Supabase, front).
3) Donner le schéma SQL Supabase (tables + RLS) et les endpoints/fonctions nécessaires.
4) Donner un plan d'exécution par phases (MVP -> prod) avec risques.
5) Générer les tâches prêtes à coder.

Contexte: WAX a un bon fit gaming/NFT mais manque d'outils DeFi/data standards comparé à Ethereum/Solana.`;
    }
    $('refreshClaudePrompt').addEventListener('click', () => { refreshClaudePrompt(); logIntegration('Prompt Claude régénéré.'); });
    $('copyClaudePrompt').addEventListener('click', () => copyText($('claudePrompt').value, 'Prompt Claude copié.'));

    const SQL_SCHEMA = `-- WAXP Toolkit schema (Supabase)
-- Ajustez le préfixe wax_ si besoin.

create table if not exists public.wax_projects (
  id text primary key,
  name text not null,
  category text,
  type text,
  token text,
  tokens text[] default '{}',
  account text,
  website text,
  status text default 'Actif',
  needs text[] default '{}',
  created_at timestamptz default now()
);

create table if not exists public.wax_tokens (
  id text primary key,
  symbol text not null,
  contract text not null,
  decimals int,
  usd_price numeric,
  score int,
  trusted boolean default false,
  scam boolean default false,
  cmc_id int,
  project_id text references public.wax_projects(id) on delete set null,
  captured_at timestamptz default now()
);

create table if not exists public.wax_oracle_snapshots (
  id bigserial primary key,
  project_id text references public.wax_projects(id) on delete set null,
  pair text not null,
  price numeric,
  change_24h numeric,
  confidence numeric,
  sources int,
  captured_at timestamptz default now()
);

create table if not exists public.wax_indexer_queries (
  id bigserial primary key,
  project_id text,
  project_name text,
  query_name text,
  query_text text,
  result_count int,
  created_at timestamptz default now()
);

create table if not exists public.wax_lending_positions (
  id bigserial primary key,
  project_id text,
  wallet_project_balance numeric,
  wallet_usdt_balance numeric,
  supplied_usd numeric,
  borrowed_usd numeric,
  health_factor numeric,
  created_at timestamptz default now()
);

create table if not exists public.wax_analytics_snapshots (
  id bigserial primary key,
  project_id text,
  project_name text,
  active_accounts text,
  tx_24h text,
  volume_24h text,
  risk text,
  captured_at timestamptz default now()
);

create table if not exists public.wax_bridge_transfers (
  id bigserial primary key,
  project_id text,
  asset text,
  amount numeric,
  from_chain text,
  to_chain text,
  destination text,
  fee_estimate numeric,
  eta text,
  created_at timestamptz default now()
);

create table if not exists public.wax_security_scans (
  id bigserial primary key,
  project_id text,
  project_name text,
  score int,
  passed int,
  total int,
  created_at timestamptz default now()
);

-- RLS basique (lecture/écriture anon). Pour la production, restreindre par utilisateur (auth.uid()).
alter table public.wax_projects enable row level security;
alter table public.wax_tokens enable row level security;
alter table public.wax_oracle_snapshots enable row level security;
alter table public.wax_indexer_queries enable row level security;
alter table public.wax_lending_positions enable row level security;
alter table public.wax_analytics_snapshots enable row level security;
alter table public.wax_bridge_transfers enable row level security;
alter table public.wax_security_scans enable row level security;

-- Policies à restreindre en production (lecture/écriture publique via anon par défaut)
create policy "anon_read_projects" on public.wax_projects for select using (true);
create policy "anon_insert_projects" on public.wax_projects for insert with check (true);
create policy "anon_read_tokens" on public.wax_tokens for select using (true);
create policy "anon_insert_tokens" on public.wax_tokens for insert with check (true);
create policy "anon_read_oracle" on public.wax_oracle_snapshots for select using (true);
create policy "anon_insert_oracle" on public.wax_oracle_snapshots for insert with check (true);
create policy "anon_read_indexer" on public.wax_indexer_queries for select using (true);
create policy "anon_insert_indexer" on public.wax_indexer_queries for insert with check (true);
create policy "anon_read_lending" on public.wax_lending_positions for select using (true);
create policy "anon_insert_lending" on public.wax_lending_positions for insert with check (true);
create policy "anon_read_analytics" on public.wax_analytics_snapshots for select using (true);
create policy "anon_insert_analytics" on public.wax_analytics_snapshots for insert with check (true);
create policy "anon_read_bridge" on public.wax_bridge_transfers for select using (true);
create policy "anon_insert_bridge" on public.wax_bridge_transfers for insert with check (true);
create policy "anon_read_scans" on public.wax_security_scans for select using (true);
create policy "anon_insert_scans" on public.wax_security_scans for insert with check (true);

-- Seed projets (791 projets)
insert into public.wax_projects (id,name,category,type,token,tokens,account,website,status,needs) values
('alien-worlds','Alien Worlds','GameFi','Jeu / Metaverse','TLM',array['TLM'],'alien.worlds','https://alienworlds.io','Actif',array['Analytics','Oracle','Indexeur']),
('farmers-world','Farmers World','GameFi','Jeu farming','FWF',array['FWG','FWF','FWW'],'farmersworld','https://farmersworld.io','Actif',array['Analytics','Indexeur','Dev & Sécurité']),
('alcor','Alcor Exchange','DeFi','DEX / Swap / Liquidity','WAXP',array['WAXP','BNB','ETH','POL','SOL','USDC','USDT','WAXUSDC','WAXUSDT','WAXWETH','WAXWBTC','WAXDAI'],'swap.alcor','https://alcor.exchange','Actif',array['Oracle','Analytics','Lending']),
('taco-swap','Taco Swap','DeFi','DEX / Swap / Liquidity','TACO',array['TACO','SHING','ONI','AFGLO','ASGLO','DEBLOA','DHCWAX','EUGLO','GLONA','GLOOC','GLOSA','GOLD','KEKLSW','NONWAX','USDWAXA','AUSCPAB','CBXWAX','CILDAS','COLWAXA','DAWDON','DREWAXB','EESBR','KEKLSWA','RUGZIO'],'t.taco','https://swap.tacocrypto.io','Actif',array['Oracle','Analytics','Bridge']),
('atomichub','AtomicHub','NFT','Marketplace NFT','WAXP',array['WAXP'],'atomicmarket','https://wax.atomichub.io','Actif',array['Indexeur','Analytics','Dev & Sécurité']),
('neftyblocks','NeftyBlocks','NFT','Marketplace / Création NFT','NEFTY',array['NEFTY'],'neftyblocksd','https://neftyblocks.com','Actif',array['Indexeur','Analytics','Bridge']),
('waxdao','WaxDAO','DAO/DeFi','DAO / Staking / Tokens','WAXDAO',array['WAXDAO'],'waxdaofarmer','https://waxdao.io','Actif',array['Oracle','Dev & Sécurité','Analytics']),
('cloud-wallet','WAX Cloud Wallet','Infrastructure','Wallet','WAXP',array['WAXP'],'mycloudwallet','https://www.mycloudwallet.com/','Actif',array['Dev & Sécurité','Bridge','Analytics']),
('anchor','Anchor Wallet','Infrastructure','Wallet','WAXP',array['WAXP'],'greymass','https://anchorwallet.io','Actif',array['Dev & Sécurité']),
('brawlers','Brawlers','GameFi','Jeu de cartes / Stratégie','BRWL',array['BRWL'],'bcbrawlers','https://www.bcbrawlers.com','Actif',array['Analytics','Indexeur','Oracle']),
('rplanet','R-Planet','GameFi','Jeu stratégie / staking NFT','AETHER',array['AETHER','APH','CAPON','ENEFT','RDAO','WAXON','WECAN'],'rplanet','https://rplanet.io','Actif',array['Analytics','Indexeur','Dev & Sécurité']),
('nfthive','NFTHive','NFT','Marketplace / Outils NFT','HIVE',array['HIVE'],'nfthivepacks','https://nfthive.io','Actif',array['Indexeur','Analytics','Dev & Sécurité']),
('kryptokumas','KryptoKumas','GameFi/NFT','Jeu / Collectibles','KUMA',array['KUMA'],'kryptokumas','https://kryptokumas.com','Actif',array['Indexeur','Analytics','Bridge']),
('novopangea','Novopangea','GameFi','Jeu / Storytelling','NOVO',array['NOVO'],'novopangea','https://novopangea.io','Actif',array['Analytics','Indexeur','Bridge']),
('wombat','Wombat','Infrastructure/GameFi','Wallet / Gaming platform','WOMBAT',array['WOMBAT'],'wombatmaster','https://www.wombat.app','Actif',array['Bridge','Analytics','Dev & Sécurité']),
('waxfusion','WAXFusion','DeFi','Liquid staking','LSWAX',array['LSWAX'],'dapp.fusion','https://waxfusion.io','Actif',array['Oracle','Dev & Sécurité','Analytics']),
('wax-blockchain','WAX Blockchain (écosystème)','Infrastructure','L1 Blockchain','WAXP',array['WAXP'],'wax','https://www.wax.io','Actif',array['Oracle','Indexeur','Lending','Analytics','Bridge','Dev & Sécurité']),
('a-dex','A-DEX','DeFi','DEX / Exchange Antelope','WAXP',array['WAXP'],'a-dex','https://wax.a-dex.io','Actif',array['Oracle','Analytics','Lending']),
('defibox','Defibox','DeFi','DEX / Liquidity','BOX',array['BOX'],'defibox','https://wax.defibox.io','Actif',array['Oracle','Analytics','Lending']),
('waxonedge','WaxOnEdge','DeFi','DEX aggregator','WAXP',array['WAXP'],'waxonedge','https://waxonedge.app','Actif',array['Oracle','Analytics','Bridge']),
('wax-fun','WAX.FUN','DeFi','DeFi / Gaming','WAXP',array['WAXP','KING'],'wax.fun','https://wax.fun','Actif',array['Oracle','Analytics','Dev & Sécurité']),
('music-mogul','Music Mogul','GameFi','Jeu musical','MUSIC',array['MUSIC'],'musicmogul','https://musicmogul.io','Actif',array['Analytics','Indexeur']),
('pantheon','Pantheon','GameFi','Jeu de cartes / Bluff','PANTHEON',array['PANTHEON'],'pantheon','https://pantheon.gg','Actif',array['Analytics','Oracle','Indexeur']),
('nft-battle-miners','NFT Battle Miners','GameFi','Jeu minier / Stratégie','NBMC',array['NBMC'],'nftbattleminers','https://nftbattleminers.com','Actif',array['Analytics','Indexeur','Oracle']),
('acryptia','Acryptia','GameFi','Jeu de cartes / Donjon','TACO',array['TACO'],'acryptia','https://acryptia.com','Actif',array['Analytics','Indexeur']),
('atomicads','AtomicAds','Marketing','Réseau publicitaire NFT/Web3','WAXP',array['WAXP'],'atomicads','https://atomicads.io','Actif',array['Analytics','Dev & Sécurité']),
('bountyblok','bountyblok','Outils','Campagnes / Giveaways / NFT tools','WAXP',array['WAXP'],'bountyblok','https://www.bountyblok.io','Actif',array['Dev & Sécurité','Analytics','Indexeur']),
('brigade','Brigade','GameFi','Jeu idle / Management','TACO',array['TACO'],'brigade','https://brigade.gg','Actif',array['Analytics','Indexeur']),
('chick-and-rich','Chick And Rich','GameFi','Jeu farming','CHICK',array['CHICK','CRG','CRF','CRW'],'chickandrich','https://www.chickandrich.com','Actif',array['Analytics','Indexeur']),
('combz','Combz','GameFi','Jeu idle / Gestion spatiale','COMBZ',array['COMBZ'],'combz','https://combz.io','Actif',array['Analytics','Indexeur']),
('consumerbreak','ConsumerBreak','NFT','Art / Cartes / Expériences','WAXP',array['WAXP'],'consumerbreak','https://consumerbreak.com','Actif',array['Indexeur','Analytics']),
('cryptomonkeys','cryptomonKeys','NFT','Collection communautaire','WAXP',array['WAXP'],'cryptomonkeys','https://cryptomonkeys.io','Actif',array['Indexeur','Analytics']),
('dark-country','Dark Country','GameFi','Jeu de cartes / TCG','WAXP',array['WAXP'],'darkcountry','https://darkcountry.io','Actif',array['Analytics','Oracle','Indexeur']),
('faded-monsuta','Faded Monsuta','GameFi','Collection / Cartes / Crafting','MONSUTA',array['MONSUTA'],'fadedmonsuta','https://fadedmonsuta.com','Actif',array['Analytics','Indexeur']),
('milky-way-miner','Milky Way Miner','GameFi','Jeu minier mobile','TLM',array['TLM'],'milkywayminer','https://www.doublecoconut.com','Actif',array['Analytics','Indexeur']),
('outlaw-troopers','Outlaw Troopers','GameFi','Jeu stratégie / RPG','TROOPER',array['TROOPER','OLT'],'outlawtroopers','https://outlawtroopers.io','Actif',array['Analytics','Indexeur','Oracle']),
('outlaw-troopers-drone-racing','Outlaw Troopers x Alien Worlds Drone Racing','GameFi','Jeu course / NFT','TLM',array['TLM'],'outlawtroopers','https://outlawtroopers.io','Actif',array['Analytics','Indexeur']),
('planetary-defense','Planetary Defense','GameFi','Jeu stratégie / Combat','TLM',array['TLM'],'planetarydefense','https://beta.planetarydefense.io','Actif',array['Analytics','Indexeur']),
('prospectors','Prospectors','GameFi','Jeu économie','PGL',array['PGL','PSS'],'prospectors','https://prospectors.io','Actif',array['Analytics','Oracle','Indexeur']),
('realm-of-aetherion','Realm of Aetherion','GameFi','RPG / Fantasy','AETHERION',array['AETHERION'],'aetherion','https://realmofaetherion.io','Actif',array['Analytics','Indexeur']),
('rustveil','Rustveil','GameFi','RPG / Mining / Crafting','WAXP',array['WAXP'],'rustveil','https://rustveil.io','Actif',array['Analytics','Indexeur']),
('the-captains-helm','The Captain''s Helm','GameFi','Jeu pirates / Stratégie','WAXP',array['WAXP','RUM'],'captainshelm','https://captainshelm.io','Actif',array['Analytics','Indexeur']),
('twitchy-tides','Twitchy Tides','GameFi','Collection / Streaming','WAXP',array['WAXP'],'twitchytides','https://twitchytides.io','Actif',array['Analytics','Indexeur']),
('virl-marketplace','vIRL Marketplace','NFT','Marketplace / Creator tools','WAXP',array['WAXP'],'virl','https://virl.com','Actif',array['Indexeur','Analytics']),
('warsaken','Warsaken','GameFi','Jeu de cartes / TCG','LOOT',array['LOOT'],'warsaken','https://warsaken.cards','Actif',array['Analytics','Oracle','Indexeur']),
('wax-items','WAX Items','Infrastructure','Explorateur / Marketplace NFT','WAXP',array['WAXP'],'waxitems','https://waxitems.com','Actif',array['Indexeur','Analytics']),
('wax-labs','WAX Labs','Infrastructure','Grants / Support écosystème','WAXP',array['WAXP'],'waxlabs','https://labs.wax.io','Actif',array['Dev & Sécurité','Analytics']),
('waxmarketcap','WAXMarketCap','Analytics','Analytics NFT / Collections','WAXP',array['WAXP'],'waxmarketcap','https://www.waxmarketcap.com','Actif',array['Analytics','Indexeur']),
('wharfkit','WharfKit','Outils','SDK Antelope / Wallet sessions','WAXP',array['WAXP'],'wharfkit','https://wharfkit.com','Actif',array['Dev & Sécurité']),
('wax-block-explorer','WAX Block Explorer','Infrastructure','Explorateur blockchain','WAXP',array['WAXP'],'waxblock','https://explorer.wax.io','Actif',array['Indexeur','Analytics']),
('waxblock-io','WAXBlock.io','Infrastructure','Explorateur blockchain','WAXP',array['WAXP'],'waxblock','https://waxblock.io','Actif',array['Indexeur','Analytics']),
('unicove','Unicove','Infrastructure','Wallet / Explorateur','WAXP',array['WAXP'],'unicove','https://wax.unicove.com','Actif',array['Dev & Sécurité']),
('eos-authority','EOS Authority','Infrastructure','Explorateur / Outils compte','WAXP',array['WAXP'],'eosauthority','https://eosauthority.com/?network=wax','Actif',array['Dev & Sécurité']),
('eoseyes','Eoseyes','Infrastructure','Explorateur / Monitoring','WAXP',array['WAXP'],'eoseyes','https://wax.eoseyes.com','Actif',array['Analytics','Dev & Sécurité']),
('bdata-one','bdata.one','Infrastructure','Explorateur multi-chaînes','WAXP',array['WAXP'],'bdata','https://bdata.one','Actif',array['Indexeur','Analytics']),
('wax-detective','WAX Detective','Analytics','Analyse forensique transferts','WAXP',array['WAXP'],'waxdetective','https://waxdetective.io','Actif',array['Analytics','Dev & Sécurité']),
('herdcheck','HerdCheck','Infrastructure','Découverte endpoints RPC','WAXP',array['WAXP'],'herdcheck','https://herdcheck.blocdraig.com/wax','Actif',array['Dev & Sécurité']),
('antelope-tools','Antelope Tools','Outils','Outils endpoints / infra','WAXP',array['WAXP'],'eosphere','https://antelope-wax.eosphere.io','Actif',array['Dev & Sécurité']),
('delphioracle','DelphiOracle','Oracle','Oracle de prix WAX/USDT/WAX/BTC','WAXP',array['WAXP'],'delphioracle','https://github.com/eostitan/delphioracle','Actif',array['Oracle','Dev & Sécurité']),
('wax-rng-oracle','WAX RNG Oracle','Oracle','Oracle RNG natif','WAXP',array['WAXP'],'waxorng','https://github.com/worldwide-asset-exchange/wax-orng','Actif',array['Oracle','Dev & Sécurité']),
('alcor-twap-oracle','Alcor TWAP Oracle','Oracle','Oracle TWAP on-chain','WAXP',array['WAXP'],'swap.alcor','https://github.com/alcorexchange/alcor-oracle-price','Actif',array['Oracle','Analytics']),
('wax-name-bids','WAX Name Bids','Infrastructure','Service noms premium','WAXP',array['WAXP'],'waxblock','https://waxblock.io/namebids','Actif',array['Dev & Sécurité']),
('wax-name-service','WAX Name Service','Infrastructure','Service de noms','WAXP',array['WAXP'],'waxnameservice','https://www.waxnameservice.io/','Actif',array['Dev & Sécurité']),
('waxdao-name-service','WaxDAO Name Service','Infrastructure','Sous-domaines premium','WAXP',array['WAXP'],'names.waxdao','https://names.waxdao.io','Actif',array['Dev & Sécurité']),
('waxdao-token-tracker','WaxDAO Token Tracker','Analytics','Tracking tokens / prix / volume','WAXP',array['WAXP','WAXDAO'],'waxdaofarmer','https://waxdao.io/tokens','Actif',array['Oracle','Analytics']),
('validationcore','Validationcore','Infrastructure','Monitoring producteurs / stats','WAXP',array['WAXP'],'validationcore','https://wax.validationcore.io','Actif',array['Dev & Sécurité','Analytics']),
('droppp','Droppp','NFT','Marketplace / Funko collectibles','WAXP',array['WAXP'],'droppp','https://droppp.io','Actif',array['Indexeur','Analytics']),
('chain-champs','Chain Champs','NFT','Marketplace NFT temps réel','WAXP',array['WAXP'],'chainchamps','https://market.chainchamps.com','Actif',array['Indexeur','Analytics']),
('pepper-stake','Pepper Stake','DeFi','Staking / Reward tools','WAXP',array['WAXP'],'pepperstake','https://pepperstake.online','Actif',array['Oracle','Dev & Sécurité']),
('launchbagz','LaunchBagz','DeFi','Launchpad WAX','WAXP',array['WAXP'],'launchbagz','https://wax.launchbagz.com','Actif',array['Oracle','Dev & Sécurité','Analytics']),
('neftyblocks-me','NeftyBlocks Me','NFT','Création marketplace NFT','WAXP',array['WAXP'],'neftyblocksd','https://neftyblocks.me','Actif',array['Indexeur','Analytics']),
('cerberus','Cerberus','Outils','Bot Discord / Vérification NFT','WAXP',array['WAXP'],'cerberus','https://cerberus.ledgerwise.io','Actif',array['Dev & Sécurité']),
('illusive','illusive.gg','Infrastructure','Annuaire jeux blockchain','WAXP',array['WAXP'],'illusive','https://www.illusive.gg','Actif',array['Analytics']),
('waxdapps','WaxDapps','Infrastructure','Annuaire dApps WAX','WAXP',array['WAXP'],'waxdapps','https://waxdapps.io','Actif',array['Analytics']),
('waxzilla','Waxzilla','Outils','Outil communauté / gestion','WAXP',array['WAXP'],'waxzilla','https://waxzilla.io','Actif',array['Dev & Sécurité']),
('wax-collection-verification','WAX Collection Verification Tool','Outils','Vérification collections','WAXP',array['WAXP'],'hivebp','https://verify.hivebp.io','Actif',array['Dev & Sécurité','Analytics']),
('token-parareserves','PARAUSD (parareserves)','Token','Token WAX / émetteur parareserves','PARAUSD',array['PARAUSD'],'parareserves','https://waxblock.io/account/parareserves','Actif',array['Oracle','Indexeur','Analytics']),
('token-leefmaincorp','LEEF (leefmaincorp)','Token','Token WAX / émetteur leefmaincorp','LEEF',array['LEEF'],'leefmaincorp','https://waxblock.io/account/leefmaincorp','Actif',array['Oracle','Indexeur','Analytics']),
('token-buzzingarden','BUZZ, BUTTERZ, CATERZ (buzzingarden)','Token','Token WAX / émetteur buzzingarden','BUZZ',array['BUZZ','BUTTERZ','CATERZ','DRAGONZ','HOPPERZ','LADYZ'],'buzzingarden','https://waxblock.io/account/buzzingarden','Actif',array['Oracle','Indexeur','Analytics']),
('token-graffitiking','WAXCASH, LFGKX, BANKSY (graffitiking)','Token','Token WAX / émetteur graffitiking','WAXCASH',array['WAXCASH','LFGKX','BANKSY','WAXOIL'],'graffitiking','https://waxblock.io/account/graffitiking','Actif',array['Oracle','Indexeur','Analytics']),
('token-gkniftyheads','NBG, PUNK, HITCOIN (gkniftyheads)','Token','Token WAX / émetteur gkniftyheads','NBG',array['NBG','PUNK','HITCOIN','OGGY','YNOT','BITCOIN','NIFTY','WAXGOD','ICECOLD','MOONBOY','SERCOIN','STONED','CULLEN','FUNKO','GRAFF','HODL','MEME','SATS','HOTDOG','MUG','BLAZIN','MART','NFT','DNTFCK','ELVIS'],'gkniftyheads','https://waxblock.io/account/gkniftyheads','Actif',array['Oracle','Indexeur','Analytics']),
('token-cleanuptoken','TRASH, CINDER (cleanuptoken)','Token','Token WAX / émetteur cleanuptoken','TRASH',array['TRASH','CINDER'],'cleanuptoken','https://waxblock.io/account/cleanuptoken','Actif',array['Oracle','Indexeur','Analytics']),
('token-defensetoken','DEF (defensetoken)','Token','Token WAX / émetteur defensetoken','DEF',array['DEF'],'defensetoken','https://waxblock.io/account/defensetoken','Actif',array['Oracle','Indexeur','Analytics']),
('token-aigodtokenwx','AIGOD (aigodtokenwx)','Token','Token WAX / émetteur aigodtokenwx','AIGOD',array['AIGOD'],'aigodtokenwx','https://waxblock.io/account/aigodtokenwx','Actif',array['Oracle','Indexeur','Analytics']),
('token-cheeseburger','CHEESE (cheeseburger)','Token','Token WAX / émetteur cheeseburger','CHEESE',array['CHEESE'],'cheeseburger','https://waxblock.io/account/cheeseburger','Actif',array['Oracle','Indexeur','Analytics']),
('token-wuffi','WUF (wuffi)','Token','Token WAX / émetteur wuffi','WUF',array['WUF'],'wuffi','https://waxblock.io/account/wuffi','Actif',array['Oracle','Indexeur','Analytics']),
('token-pixeljourney','WPIXAL, PXJ (pixeljourney)','Token','Token WAX / émetteur pixeljourney','WPIXAL',array['WPIXAL','PXJ'],'pixeljourney','https://waxblock.io/account/pixeljourney','Actif',array['Oracle','Indexeur','Analytics']),
('token-defiminingtf','DMT, DMC, DME (defiminingtf)','Token','Token WAX / émetteur defiminingtf','DMT',array['DMT','DMC','DME'],'defiminingtf','https://waxblock.io/account/defiminingtf','Actif',array['Oracle','Indexeur','Analytics']),
('token-token-yeet','YEET, PURR, CATNIP (token.yeet)','Token','Token WAX / émetteur token.yeet','YEET',array['YEET','PURR','CATNIP'],'token.yeet','https://waxblock.io/account/token.yeet','Actif',array['Oracle','Indexeur','Analytics']),
('token-waxpepetoken','KEK (waxpepetoken)','Token','Token WAX / émetteur waxpepetoken','KEK',array['KEK'],'waxpepetoken','https://waxblock.io/account/waxpepetoken','Actif',array['Oracle','Indexeur','Analytics']),
('token-lsw-alcor','LSW (lsw.alcor)','Token','Token WAX / émetteur lsw.alcor','LSW',array['LSW'],'lsw.alcor','https://waxblock.io/account/lsw.alcor','Actif',array['Oracle','Indexeur','Analytics']),
('token-kingsofgraff','LFGK, STAKE, DUMPIT (kingsofgraff)','Token','Token WAX / émetteur kingsofgraff','LFGK',array['LFGK','STAKE','DUMPIT','DISIZIT','SKUNK','SNIPE'],'kingsofgraff','https://waxblock.io/account/kingsofgraff','Actif',array['Oracle','Indexeur','Analytics']),
('token-sandsoflapis','LAPIS (sandsoflapis)','Token','Token WAX / émetteur sandsoflapis','LAPIS',array['LAPIS'],'sandsoflapis','https://waxblock.io/account/sandsoflapis','Actif',array['Oracle','Indexeur','Analytics']),
('token-fgltokenmgmt','FGL (fgltokenmgmt)','Token','Token WAX / émetteur fgltokenmgmt','FGL',array['FGL'],'fgltokenmgmt','https://waxblock.io/account/fgltokenmgmt','Actif',array['Oracle','Indexeur','Analytics']),
('token-goldenvaults','PIXIE, RAINBOW, BUBBLBO (goldenvaults)','Token','Token WAX / émetteur goldenvaults','PIXIE',array['PIXIE','RAINBOW','BUBBLBO','ECLIPSE','UNIPOOP'],'goldenvaults','https://waxblock.io/account/goldenvaults','Actif',array['Oracle','Indexeur','Analytics']),
('token-t-playmind','PLAI (t.playmind)','Token','Token WAX / émetteur t.playmind','PLAI',array['PLAI'],'t.playmind','https://waxblock.io/account/t.playmind','Actif',array['Oracle','Indexeur','Analytics']),
('token-chadtoken-gm','CHAD, BBCHAD (chadtoken.gm)','Token','Token WAX / émetteur chadtoken.gm','CHAD',array['CHAD','BBCHAD'],'chadtoken.gm','https://waxblock.io/account/chadtoken.gm','Actif',array['Oracle','Indexeur','Analytics']),
('token-trovenblade1','AUBAR, ONE, AVX (trovenblade1)','Token','Token WAX / émetteur trovenblade1','AUBAR',array['AUBAR','ONE','AVX'],'trovenblade1','https://waxblock.io/account/trovenblade1','Actif',array['Oracle','Indexeur','Analytics']),
('token-token-beast','BEAST (token.beast)','Token','Token WAX / émetteur token.beast','BEAST',array['BEAST'],'token.beast','https://waxblock.io/account/token.beast','Actif',array['Oracle','Indexeur','Analytics']),
('token-sattoken1111','SAT (sattoken1111)','Token','Token WAX / émetteur sattoken1111','SAT',array['SAT'],'sattoken1111','https://waxblock.io/account/sattoken1111','Actif',array['Oracle','Indexeur','Analytics']),
('token-token-nftg','NFTV (token.nftg)','Token','Token WAX / émetteur token.nftg','NFTV',array['NFTV'],'token.nftg','https://waxblock.io/account/token.nftg','Actif',array['Oracle','Indexeur','Analytics']),
('token-shippletoken','SHIL (shippletoken)','Token','Token WAX / émetteur shippletoken','SHIL',array['SHIL'],'shippletoken','https://waxblock.io/account/shippletoken','Actif',array['Oracle','Indexeur','Analytics']),
('token-meta33matrix','SHIT, CTHULHU, TESTIES (meta33matrix)','Token','Token WAX / émetteur meta33matrix','SHIT',array['SHIT','CTHULHU','TESTIES'],'meta33matrix','https://waxblock.io/account/meta33matrix','Actif',array['Oracle','Indexeur','Analytics']),
('token-alcorammswap','GOLDXXX, AETHDUS, WAXCUBE (alcorammswap)','Token','Token WAX / émetteur alcorammswap','GOLDXXX',array['GOLDXXX','AETHDUS','WAXCUBE','WAXKRYP','WAXKYAN','WAXPORN','WAXUVOI','WAXWINP','XXXHODL'],'alcorammswap','https://waxblock.io/account/alcorammswap','Actif',array['Oracle','Indexeur','Analytics']),
('token-theonlyjuans','JUAN (theonlyjuans)','Token','Token WAX / émetteur theonlyjuans','JUAN',array['JUAN'],'theonlyjuans','https://waxblock.io/account/theonlyjuans','Actif',array['Oracle','Indexeur','Analytics']),
('token-martia','MARTIA (martia)','Token','Token WAX / émetteur martia','MARTIA',array['MARTIA'],'martia','https://waxblock.io/account/martia','Actif',array['Oracle','Indexeur','Analytics']),
('token-token-wienr','WIENR (token.wienr)','Token','Token WAX / émetteur token.wienr','WIENR',array['WIENR'],'token.wienr','https://waxblock.io/account/token.wienr','Actif',array['Oracle','Indexeur','Analytics']),
('token-pixilminirpg','ROOK (pixilminirpg)','Token','Token WAX / émetteur pixilminirpg','ROOK',array['ROOK'],'pixilminirpg','https://waxblock.io/account/pixilminirpg','Actif',array['Oracle','Indexeur','Analytics']),
('token-metatoken-gm','SSN, CWL, CAITG (metatoken.gm)','Token','Token WAX / émetteur metatoken.gm','SSN',array['SSN','CWL','CAITG','MST','RPLM','XYTE','ZANY','PATRON'],'metatoken.gm','https://waxblock.io/account/metatoken.gm','Actif',array['Oracle','Indexeur','Analytics']),
('token-cointreasure','NWO, UNICOIN, EPICUS (cointreasure)','Token','Token WAX / émetteur cointreasure','NWO',array['NWO','UNICOIN','EPICUS','GORILLA','KRAKEN','MOOSE','PUMPAKI','USELESS','YOLO','ADORA','BAKTUN','BATTY','MUERTE','NUMMIUS','ALIEN','FIZZ','FLUFFY','GIGGLE','GROWFI','HIPPO','MONSTER','POP','SNOOZLE','SPOOKY','TWISTY','WHACKO'],'cointreasure','https://waxblock.io/account/cointreasure','Actif',array['Oracle','Indexeur','Analytics']),
('token-supergrinch1','FED, PLAY, PUMP (supergrinch1)','Token','Token WAX / émetteur supergrinch1','FED',array['FED','PLAY','PUMP','WURST','KILO','SHADOW','CERJ'],'supergrinch1','https://waxblock.io/account/supergrinch1','Actif',array['Oracle','Indexeur','Analytics']),
('token-maestrobeatz','TOMATOE, BANANAZ, BEATZ (maestrobeatz)','Token','Token WAX / émetteur maestrobeatz','TOMATOE',array['TOMATOE','BANANAZ','BEATZ','TICKETZ'],'maestrobeatz','https://waxblock.io/account/maestrobeatz','Actif',array['Oracle','Indexeur','Analytics']),
('token-dealwithitwx','DEAL (dealwithitwx)','Token','Token WAX / émetteur dealwithitwx','DEAL',array['DEAL'],'dealwithitwx','https://waxblock.io/account/dealwithitwx','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-hole-cheese','HOLE (hole.cheese)','Token','Token WAX / émetteur hole.cheese','HOLE',array['HOLE'],'hole.cheese','https://waxblock.io/account/hole.cheese','Actif',array['Oracle','Indexeur','Analytics']),
('token-farfromhomes','SOREN (farfromhomes)','Token','Token WAX / émetteur farfromhomes','SOREN',array['SOREN'],'farfromhomes','https://waxblock.io/account/farfromhomes','Actif',array['Oracle','Indexeur','Analytics']),
('token-anoncoin-gm','ANON (anoncoin.gm)','Token','Token WAX / émetteur anoncoin.gm','ANON',array['ANON'],'anoncoin.gm','https://waxblock.io/account/anoncoin.gm','Actif',array['Oracle','Indexeur','Analytics']),
('token-token-crop','CROP (token.crop)','Token','Token WAX / émetteur token.crop','CROP',array['CROP'],'token.crop','https://waxblock.io/account/token.crop','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-dusk-onmars','DUSK (dusk.onmars)','Token','Token WAX / émetteur dusk.onmars','DUSK',array['DUSK'],'dusk.onmars','https://waxblock.io/account/dusk.onmars','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-goldgoldgold','GOLD (goldgoldgold)','Token','Token WAX / émetteur goldgoldgold','GOLD',array['GOLD'],'goldgoldgold','https://waxblock.io/account/goldgoldgold','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-naturestoken','HERB, LEAF (naturestoken)','Token','Token WAX / émetteur naturestoken','HERB',array['HERB','LEAF'],'naturestoken','https://waxblock.io/account/naturestoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-krowndactokn','KROWN (krowndactokn)','Token','Token WAX / émetteur krowndactokn','KROWN',array['KROWN'],'krowndactokn','https://waxblock.io/account/krowndactokn','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-tokenizednft','LIFTIUM, NEON, BANGOUT (tokenizednft)','Token','Token WAX / émetteur tokenizednft','LIFTIUM',array['LIFTIUM','NEON','BANGOUT','BSHIELD','FFACE','IENERGY','MFACE','RIG','YOSHIBK','YOSHICN','CRICKET','MOUSE'],'tokenizednft','https://waxblock.io/account/tokenizednft','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-liquiditgold','LTCOPR, LTGYEAR, LTCHILL (liquiditgold)','Token','Token WAX / émetteur liquiditgold','LTCOPR',array['LTCOPR','LTGYEAR','LTCHILL','LTGOLD','LTGRENT','LTMNBTC','LTSILVE','LTSTABL','LTSYNTH','LTTIN'],'liquiditgold','https://waxblock.io/account/liquiditgold','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-token-ys','MINE (token.ys)','Token','Token WAX / émetteur token.ys','MINE',array['MINE'],'token.ys','https://waxblock.io/account/token.ys','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-battleminers','NBMCON, NBMACT, NBMFUS (battleminers)','Token','Token WAX / émetteur battleminers','NBMCON',array['NBMCON','NBMACT','NBMFUS','NBMMIN'],'battleminers','https://waxblock.io/account/battleminers','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-sugarqueenj2','SQJ (sugarqueenj2)','Token','Token WAX / émetteur sugarqueenj2','SQJ',array['SQJ'],'sugarqueenj2','https://waxblock.io/account/sugarqueenj2','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-xandercagez1','STREAM (xandercagez1)','Token','Token WAX / émetteur xandercagez1','STREAM',array['STREAM'],'xandercagez1','https://waxblock.io/account/xandercagez1','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-5haqw-wam','WAXART (5haqw.wam)','Token','Token WAX / émetteur 5haqw.wam','WAXART',array['WAXART'],'5haqw.wam','https://waxblock.io/account/5haqw.wam','Actif',array['Oracle','Indexeur','Analytics']),
('token-tokenumkmwax','WINP, SPACE, TIME (tokenumkmwax)','Token','Token WAX / émetteur tokenumkmwax','WINP',array['WINP','SPACE','TIME'],'tokenumkmwax','https://waxblock.io/account/tokenumkmwax','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-ageofswordsx','AOSX (ageofswordsx)','Token','Token WAX / émetteur ageofswordsx','AOSX',array['AOSX'],'ageofswordsx','https://waxblock.io/account/ageofswordsx','Actif',array['Oracle','Indexeur','Analytics']),
('token-beggarsto-gm','BEGGARS (beggarsto.gm)','Token','Token WAX / émetteur beggarsto.gm','BEGGARS',array['BEGGARS'],'beggarsto.gm','https://waxblock.io/account/beggarsto.gm','Actif',array['Oracle','Indexeur','Analytics']),
('token-bluemobwally','BLUWHL, WHALLY (bluemobwally)','Token','Token WAX / émetteur bluemobwally','BLUWHL',array['BLUWHL','WHALLY'],'bluemobwally','https://waxblock.io/account/bluemobwally','Actif',array['Oracle','Indexeur','Analytics']),
('token-coralgene-gm','CORAL (coralgene.gm)','Token','Token WAX / émetteur coralgene.gm','CORAL',array['CORAL'],'coralgene.gm','https://waxblock.io/account/coralgene.gm','Actif',array['Oracle','Indexeur','Analytics']),
('token-degenstable','DSTUSD (degenstable)','Token','Token WAX / émetteur degenstable','DSTUSD',array['DSTUSD'],'degenstable','https://waxblock.io/account/degenstable','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-litecake-gm','LTK (litecake.gm)','Token','Token WAX / émetteur litecake.gm','LTK',array['LTK'],'litecake.gm','https://waxblock.io/account/litecake.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-xpsgametoken','XPS, BMTL, LSM (xpsgametoken)','Token','Token WAX / émetteur xpsgametoken','XPS',array['XPS','BMTL','LSM','MNRL','OCP','REE'],'xpsgametoken','https://waxblock.io/account/xpsgametoken','Actif',array['Oracle','Indexeur','Analytics']),
('token-blowjobtoken','BJ (blowjobtoken)','Token','Token WAX / émetteur blowjobtoken','BJ',array['BJ'],'blowjobtoken','https://waxblock.io/account/blowjobtoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-moonmhe3tokn','HEL (moonmhe3tokn)','Token','Token WAX / émetteur moonmhe3tokn','HEL',array['HEL'],'moonmhe3tokn','https://waxblock.io/account/moonmhe3tokn','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-token-minty','MINTY (token.minty)','Token','Token WAX / émetteur token.minty','MINTY',array['MINTY'],'token.minty','https://waxblock.io/account/token.minty','Actif',array['Oracle','Indexeur','Analytics']),
('token-token-mf','CMX, CTZN, CHAMP (token.mf)','Token','Token WAX / émetteur token.mf','CMX',array['CMX','CTZN','CHAMP'],'token.mf','https://waxblock.io/account/token.mf','Actif',array['Oracle','Indexeur','Analytics']),
('token-token-rwax','AWTOOLS, RIRO, RRUGG (token.rwax)','Token','Token WAX / émetteur token.rwax','AWTOOLS',array['AWTOOLS','RIRO','RRUGG','RWAX'],'token.rwax','https://waxblock.io/account/token.rwax','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-sqsmodelsnft','SQS (sqsmodelsnft)','Token','Token WAX / émetteur sqsmodelsnft','SQS',array['SQS'],'sqsmodelsnft','https://waxblock.io/account/sqsmodelsnft','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-aimr-meromai','AIMR (aimr.meromai)','Token','Token WAX / émetteur aimr.meromai','AIMR',array['AIMR'],'aimr.meromai','https://waxblock.io/account/aimr.meromai','Actif',array['Oracle','Indexeur','Analytics']),
('token-kscopes-gm','FORGE (kscopes.gm)','Token','Token WAX / émetteur kscopes.gm','FORGE',array['FORGE'],'kscopes.gm','https://waxblock.io/account/kscopes.gm','Actif',array['Oracle','Indexeur','Analytics']),
('token-terraformers','BLKHL, RSRCH, DSCVR (terraformers)','Token','Token WAX / émetteur terraformers','BLKHL',array['BLKHL','RSRCH','DSCVR','INCPT','OBSRV'],'terraformers','https://waxblock.io/account/terraformers','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-kryptoncoins','KRYPTON (kryptoncoins)','Token','Token WAX / émetteur kryptoncoins','KRYPTON',array['KRYPTON'],'kryptoncoins','https://waxblock.io/account/kryptoncoins','Actif',array['Oracle','Indexeur','Analytics']),
('token-nova3mindweb','NCO (nova3mindweb)','Token','Token WAX / émetteur nova3mindweb','NCO',array['NCO'],'nova3mindweb','https://waxblock.io/account/nova3mindweb','Actif',array['Oracle','Indexeur','Analytics']),
('token-token-triple','TRIPLE (token.triple)','Token','Token WAX / émetteur token.triple','TRIPLE',array['TRIPLE'],'token.triple','https://waxblock.io/account/token.triple','Actif',array['Oracle','Indexeur','Analytics']),
('token-dovvaultfort','DOVX, DOVF, DOVH (dovvaultfort)','Token','Token WAX / émetteur dovvaultfort','DOVX',array['DOVX','DOVF','DOVH','DOVR','DOVS'],'dovvaultfort','https://waxblock.io/account/dovvaultfort','Actif',array['Oracle','Indexeur','Analytics']),
('token-pxawoutokens','PXAW (pxawoutokens)','Token','Token WAX / émetteur pxawoutokens','PXAW',array['PXAW'],'pxawoutokens','https://waxblock.io/account/pxawoutokens','Actif',array['Oracle','Indexeur','Analytics']),
('token-redmobwallet','RODC (redmobwallet)','Token','Token WAX / émetteur redmobwallet','RODC',array['RODC'],'redmobwallet','https://waxblock.io/account/redmobwallet','Actif',array['Oracle','Indexeur','Analytics']),
('token-defiminingtk','DMT, DMC, DME (defiminingtk)','Token','Token WAX / émetteur defiminingtk','DMT',array['DMT','DMC','DME'],'defiminingtk','https://waxblock.io/account/defiminingtk','Actif',array['Oracle','Indexeur','Analytics']),
('token-ftw','FTW (ftw)','Token','Token WAX / émetteur ftw','FTW',array['FTW'],'ftw','https://waxblock.io/account/ftw','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-novamainfund','NOVA (novamainfund)','Token','Token WAX / émetteur novamainfund','NOVA',array['NOVA'],'novamainfund','https://waxblock.io/account/novamainfund','Actif',array['Oracle','Indexeur','Analytics']),
('token-opticrdrm-gm','RDRM (opticrdrm.gm)','Token','Token WAX / émetteur opticrdrm.gm','RDRM',array['RDRM'],'opticrdrm.gm','https://waxblock.io/account/opticrdrm.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-token-agar','AGAR (token.agar)','Token','Token WAX / émetteur token.agar','AGAR',array['AGAR'],'token.agar','https://waxblock.io/account/token.agar','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-ageoftokenss','AOFF, AOFS, AOFW (ageoftokenss)','Token','Token WAX / émetteur ageoftokenss','AOFF',array['AOFF','AOFS','AOFW'],'ageoftokenss','https://waxblock.io/account/ageoftokenss','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-arkoviatoken','ARK (arkoviatoken)','Token','Token WAX / émetteur arkoviatoken','ARK',array['ARK'],'arkoviatoken','https://waxblock.io/account/arkoviatoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-nftpandabamb','BAM (nftpandabamb)','Token','Token WAX / émetteur nftpandabamb','BAM',array['BAM'],'nftpandabamb','https://waxblock.io/account/nftpandabamb','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-msourcetoken','BANQTF, BANQTA, BANQTB (msourcetoken)','Token','Token WAX / émetteur msourcetoken','BANQTF',array['BANQTF','BANQTA','BANQTB','BANQTC','BANQTD','BANQTE','CFWTEMP','CLUMBER','CMFTEMP','MSOURCE','RSOURCE','TSOURCE','MLUMBER'],'msourcetoken','https://waxblock.io/account/msourcetoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-beastreserve','BGALPHA, BGFOCUS, BGWATER (beastreserve)','Token','Token WAX / émetteur beastreserve','BGALPHA',array['BGALPHA','BGFOCUS','BGWATER'],'beastreserve','https://waxblock.io/account/beastreserve','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-rland','BIT (rland)','Token','Token WAX / émetteur rland','BIT',array['BIT'],'rland','https://waxblock.io/account/rland','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-bi-tt','BITT, BYTT (bi.tt)','Token','Token WAX / émetteur bi.tt','BITT',array['BITT','BYTT'],'bi.tt','https://waxblock.io/account/bi.tt','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-bludactokens','BLU (bludactokens)','Token','Token WAX / émetteur bludactokens','BLU',array['BLU'],'bludactokens','https://waxblock.io/account/bludactokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-csboomcsboom','BOOM, FOOD, GAS (csboomcsboom)','Token','Token WAX / émetteur csboomcsboom','BOOM',array['BOOM','FOOD','GAS','MARS'],'csboomcsboom','https://waxblock.io/account/csboomcsboom','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-tokencrafter','CAIT (tokencrafter)','Token','Token WAX / émetteur tokencrafter','CAIT',array['CAIT'],'tokencrafter','https://waxblock.io/account/tokencrafter','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-bobocoin-gm','COLLECT, NONE, ASSETS (bobocoin.gm)','Token','Token WAX / émetteur bobocoin.gm','COLLECT',array['COLLECT','NONE','ASSETS','BIPOT','BOBABU','BOBAC','BOBAE','BOBAG','BOBAGE','BOBAH','BOBAIA','BOBAJI','BOBAS','BOBAU','BOBAV','BOBAXA','BOBAYO','BOBEB','BOBED','BOBEDU','BOBEH','BOBEI','BOBEIO','BOBEJ','BOBEKA','BOBEN','BOBEO','BOBEOI','BOBESU','BOBEU','BOBEVO','BOBEX','BOBEXO','BOBEZ','BOBIB','BOBOYI','BOCO','BOPIXBO','BPVALUE','COFFEE','DEBTS','DOOR','FOOD','GOLD','KEY','MEPOT','METAL','PAARMY','PAPER','PEOPLE','ROARMY','ROCK','SCARMY','SCISSOR','SMPOT','STONE','TRUST','WOOD','BOBIE','BOBIJO','BOBIQU','BOBIZO','BOBOBO','BOBOS','BOBUBA'],'bobocoin.gm','https://waxblock.io/account/bobocoin.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-musictoken','CRED, CNOTE (musictoken)','Token','Token WAX / émetteur musictoken','CRED',array['CRED','CNOTE'],'musictoken','https://waxblock.io/account/musictoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-crewtreasury','CREWC (crewtreasury)','Token','Token WAX / émetteur crewtreasury','CREWC',array['CREWC'],'crewtreasury','https://waxblock.io/account/crewtreasury','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-cubepowcoins','CUBE (cubepowcoins)','Token','Token WAX / émetteur cubepowcoins','CUBE',array['CUBE'],'cubepowcoins','https://waxblock.io/account/cubepowcoins','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-deserttokens','DFW, DFE (deserttokens)','Token','Token WAX / émetteur deserttokens','DFW',array['DFW','DFE'],'deserttokens','https://waxblock.io/account/deserttokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-dahordescoin','DHC (dahordescoin)','Token','Token WAX / émetteur dahordescoin','DHC',array['DHC'],'dahordescoin','https://waxblock.io/account/dahordescoin','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-niftywizards','DUST (niftywizards)','Token','Token WAX / émetteur niftywizards','DUST',array['DUST'],'niftywizards','https://waxblock.io/account/niftywizards','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-embertokenio','EMBER (embertokenio)','Token','Token WAX / émetteur embertokenio','EMBER',array['EMBER'],'embertokenio','https://waxblock.io/account/embertokenio','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-watch2earnyt','FAUCET (watch2earnyt)','Token','Token WAX / émetteur watch2earnyt','FAUCET',array['FAUCET'],'watch2earnyt','https://waxblock.io/account/watch2earnyt','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-galaxytokens','GMO, GMA, GMP (galaxytokens)','Token','Token WAX / émetteur galaxytokens','GMO',array['GMO','GMA','GMP'],'galaxytokens','https://waxblock.io/account/galaxytokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-token-brpg','GOLD, BONE, CEE (token.brpg)','Token','Token WAX / émetteur token.brpg','GOLD',array['GOLD','BONE','CEE','EEE','HPPOT','IRNWOOD','PELT','RBTMEAT','REE','SHELL','SLIME','UEE'],'token.brpg','https://waxblock.io/account/token.brpg','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-journeytogod','GOVT, GODC, GODT (journeytogod)','Token','Token WAX / émetteur journeytogod','GOVT',array['GOVT','GODC','GODT'],'journeytogod','https://waxblock.io/account/journeytogod','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-goldtaptoken','GTAP (goldtaptoken)','Token','Token WAX / émetteur goldtaptoken','GTAP',array['GTAP'],'goldtaptoken','https://waxblock.io/account/goldtaptoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-foundry-tag','GUILD (foundry.tag)','Token','Token WAX / émetteur foundry.tag','GUILD',array['GUILD'],'foundry.tag','https://waxblock.io/account/foundry.tag','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-hustletokens','HDC, HTT, HTN (hustletokens)','Token','Token WAX / émetteur hustletokens','HDC',array['HDC','HTT','HTN','HCC'],'hustletokens','https://waxblock.io/account/hustletokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-tokenoftezca','HEARTWD, BONESHD, MAGESNC (tokenoftezca)','Token','Token WAX / émetteur tokenoftezca','HEARTWD',array['HEARTWD','BONESHD','MAGESNC','TEZCOIN'],'tokenoftezca','https://waxblock.io/account/tokenoftezca','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-nfthivehoney','HONEY (nfthivehoney)','Token','Token WAX / émetteur nfthivehoney','HONEY',array['HONEY'],'nfthivehoney','https://waxblock.io/account/nfthivehoney','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-appsbmtokens','KCHAT, KFARM, KOALA (appsbmtokens)','Token','Token WAX / émetteur appsbmtokens','KCHAT',array['KCHAT','KFARM','KOALA','KPOINT'],'appsbmtokens','https://waxblock.io/account/appsbmtokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-kenbrobro42o','KENN (kenbrobro42o)','Token','Token WAX / émetteur kenbrobro42o','KENN',array['KENN'],'kenbrobro42o','https://waxblock.io/account/kenbrobro42o','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-weskraven151','KRAVE (weskraven151)','Token','Token WAX / émetteur weskraven151','KRAVE',array['KRAVE'],'weskraven151','https://waxblock.io/account/weskraven151','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-kyanitelpnft','KYANITE (kyanitelpnft)','Token','Token WAX / émetteur kyanitelpnft','KYANITE',array['KYANITE'],'kyanitelpnft','https://waxblock.io/account/kyanitelpnft','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-lasvegaskind','LVAPE (lasvegaskind)','Token','Token WAX / émetteur lasvegaskind','LVAPE',array['LVAPE'],'lasvegaskind','https://waxblock.io/account/lasvegaskind','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-vicventura21','MERLINS, MORTALS (vicventura21)','Token','Token WAX / émetteur vicventura21','MERLINS',array['MERLINS','MORTALS'],'vicventura21','https://waxblock.io/account/vicventura21','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-morbspuppaxx','MORBS (morbspuppaxx)','Token','Token WAX / émetteur morbspuppaxx','MORBS',array['MORBS'],'morbspuppaxx','https://waxblock.io/account/morbspuppaxx','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-newstokenwax','NEWS (newstokenwax)','Token','Token WAX / émetteur newstokenwax','NEWS',array['NEWS'],'newstokenwax','https://waxblock.io/account/newstokenwax','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-clb4c-c-wam','NTHOHIO (clb4c.c.wam)','Token','Token WAX / émetteur clb4c.c.wam','NTHOHIO',array['NTHOHIO'],'clb4c.c.wam','https://waxblock.io/account/clb4c.c.wam','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-officetokens','OCOIN (officetokens)','Token','Token WAX / émetteur officetokens','OCOIN',array['OCOIN'],'officetokens','https://waxblock.io/account/officetokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-tokencreator','PEPEGOD, HAWK, DIAMOND (tokencreator)','Token','Token WAX / émetteur tokencreator','PEPEGOD',array['PEPEGOD','HAWK','DIAMOND','GOLDENP','MADMAN','PEPEONW','DOGE','FUNMAN','MEOWING','TRUMP','PEPE'],'tokencreator','https://waxblock.io/account/tokencreator','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-penguincoins','PIXEL (penguincoins)','Token','Token WAX / émetteur penguincoins','PIXEL',array['PIXEL'],'penguincoins','https://waxblock.io/account/penguincoins','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-pigmentiatkn','PMT (pigmentiatkn)','Token','Token WAX / émetteur pigmentiatkn','PMT',array['PMT'],'pigmentiatkn','https://waxblock.io/account/pigmentiatkn','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-purplepurple','PURPLE (purplepurple)','Token','Token WAX / émetteur purplepurple','PURPLE',array['PURPLE'],'purplepurple','https://waxblock.io/account/purplepurple','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-rentventures','RENT (rentventures)','Token','Token WAX / émetteur rentventures','RENT',array['RENT'],'rentventures','https://waxblock.io/account/rentventures','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-realmnftgame','RLM (realmnftgame)','Token','Token WAX / émetteur realmnftgame','RLM',array['RLM'],'realmnftgame','https://waxblock.io/account/realmnftgame','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-rareruggapes','RUGG, BANANAZ, BUI (rareruggapes)','Token','Token WAX / émetteur rareruggapes','RUGG',array['RUGG','BANANAZ','BUI','BUITHED','DUMP','FOMO','LAMBO','PONZI','PUMP','REKT','RUGWOLF','SCAMM'],'rareruggapes','https://waxblock.io/account/rareruggapes','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-farmingtoken','SEST, AUREUS, CBIT (farmingtoken)','Token','Token WAX / émetteur farmingtoken','SEST',array['SEST','AUREUS','CBIT'],'farmingtoken','https://waxblock.io/account/farmingtoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-token-gr','SHELL, FLORIA, NANORE (token.gr)','Token','Token WAX / émetteur token.gr','SHELL',array['SHELL','FLORIA','NANORE','SAP','VERSAT'],'token.gr','https://waxblock.io/account/token.gr','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-silversilver','SILVER (silversilver)','Token','Token WAX / émetteur silversilver','SILVER',array['SILVER'],'silversilver','https://waxblock.io/account/silversilver','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-novarallytok','SNAKGAS, BOOST, CHARM (novarallytok)','Token','Token WAX / émetteur novarallytok','SNAKGAS',array['SNAKGAS','BOOST','CHARM','SNAKOIL','SNAKPOW','SNAKVEN'],'novarallytok','https://waxblock.io/account/novarallytok','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-spacepowergm','SPW, GLX (spacepowergm)','Token','Token WAX / émetteur spacepowergm','SPW',array['SPW','GLX'],'spacepowergm','https://waxblock.io/account/spacepowergm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-stonkrewardx','STONKX, TOOLS (stonkrewardx)','Token','Token WAX / émetteur stonkrewardx','STONKX',array['STONKX','TOOLS'],'stonkrewardx','https://waxblock.io/account/stonkrewardx','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-tktntktntktn','TKTN (tktntktntktn)','Token','Token WAX / émetteur tktntktntktn','TKTN',array['TKTN'],'tktntktntktn','https://waxblock.io/account/tktntktntktn','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-hype-gm','TVL, HYPE (hype.gm)','Token','Token WAX / émetteur hype.gm','TVL',array['TVL','HYPE'],'hype.gm','https://waxblock.io/account/hype.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-growharvest1','VORA (growharvest1)','Token','Token WAX / émetteur growharvest1','VORA',array['VORA'],'growharvest1','https://waxblock.io/account/growharvest1','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-zzzzzzzzzzz2','WHOLY (zzzzzzzzzzz2)','Token','Token WAX / émetteur zzzzzzzzzzz2','WHOLY',array['WHOLY'],'zzzzzzzzzzz2','https://waxblock.io/account/zzzzzzzzzzz2','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-yellowmobbee','WOMBEE (yellowmobbee)','Token','Token WAX / émetteur yellowmobbee','WOMBEE',array['WOMBEE'],'yellowmobbee','https://waxblock.io/account/yellowmobbee','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-midgardtoken','YGD (midgardtoken)','Token','Token WAX / émetteur midgardtoken','YGD',array['YGD'],'midgardtoken','https://waxblock.io/account/midgardtoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-zendicoinage','ZENDI (zendicoinage)','Token','Token WAX / émetteur zendicoinage','ZENDI',array['ZENDI'],'zendicoinage','https://waxblock.io/account/zendicoinage','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-waxbinxcoins','BINX (waxbinxcoins)','Token','Token WAX / émetteur waxbinxcoins','BINX',array['BINX'],'waxbinxcoins','https://waxblock.io/account/waxbinxcoins','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-capta1nhowdy','GM (capta1nhowdy)','Token','Token WAX / émetteur capta1nhowdy','GM',array['GM'],'capta1nhowdy','https://waxblock.io/account/capta1nhowdy','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-dehoot-gm','HOOT (dehoot.gm)','Token','Token WAX / émetteur dehoot.gm','HOOT',array['HOOT'],'dehoot.gm','https://waxblock.io/account/dehoot.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-veneraxverse','MUBARAK, VXGEN, ALIFBAT (veneraxverse)','Token','Token WAX / émetteur veneraxverse','MUBARAK',array['MUBARAK','VXGEN','ALIFBAT','ARKR','AZURA','BULLWAX','CEPLAX','CLANKER','COLMEK','CUMWAX','DAJJAL','DAMNIT','FANG','FOURMEM','FUCRUSH','GENS','GODDAMN','HABIBI','HOLSHIT','HOTWAX','JESSE','KOTOK','LILLOL','LOCKING','LONTE','MOKONDO','MOONWAX','NUDEWAX','PHOENIS','PIGGY','RANCHIT','REVOXFC','SEXYWAX','SHUCSES','SPREM','VAGINAX','VENERAX','VXLOCKE','VXMEMEC','VXUNITE','VXUSD','VXWAX','WAXBONK','WAXBUZZ','WAXGAI','WAXGHO','WAXHASH','WAXHYPE','WAXIOT','WAXLESS','WAXNEO','WAXONED','WAXRON','WAXSHIB','WAXSOLL','WAXSUI','WAXTLM','WAXTON','WAXTORA','WAXVERS','WMONTOP','XLDQW'],'veneraxverse','https://waxblock.io/account/veneraxverse','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-unboundtoken','ORGAN, EMRLD, AMTHY (unboundtoken)','Token','Token WAX / émetteur unboundtoken','ORGAN',array['ORGAN','EMRLD','AMTHY','AZUR','BIONIC','DEX','DIVINE','DMT','EINST','EXALT','GRAV','JADE','LOOP','LSD','MERC','MTOR','MYTH','ORIC','PLUTO','THC','TITAN','VITA','VULC','COSMIC','QUANT'],'unboundtoken','https://waxblock.io/account/unboundtoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-rioqueensnft','RIOQ (rioqueensnft)','Token','Token WAX / émetteur rioqueensnft','RIOQ',array['RIOQ'],'rioqueensnft','https://waxblock.io/account/rioqueensnft','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-assyriancoin','ASS (assyriancoin)','Token','Token WAX / émetteur assyriancoin','ASS',array['ASS'],'assyriancoin','https://waxblock.io/account/assyriancoin','Actif',array['Oracle','Indexeur','Analytics']),
('token-boxmazecoins','BMP, BMC, BMR (boxmazecoins)','Token','Token WAX / émetteur boxmazecoins','BMP',array['BMP','BMC','BMR'],'boxmazecoins','https://waxblock.io/account/boxmazecoins','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-tonytrip-gm','CVPOINT, CVTOKEN (tonytrip.gm)','Token','Token WAX / émetteur tonytrip.gm','CVPOINT',array['CVPOINT','CVTOKEN'],'tonytrip.gm','https://waxblock.io/account/tonytrip.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-camelottoken','CWTF, CWTW, CWTG (camelottoken)','Token','Token WAX / émetteur camelottoken','CWTF',array['CWTF','CWTW','CWTG'],'camelottoken','https://waxblock.io/account/camelottoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-wrgametokens','NITRO (wrgametokens)','Token','Token WAX / émetteur wrgametokens','NITRO',array['NITRO'],'wrgametokens','https://waxblock.io/account/wrgametokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-pixeltbanker','PINV, PAGE (pixeltbanker)','Token','Token WAX / émetteur pixeltbanker','PINV',array['PINV','PAGE'],'pixeltbanker','https://waxblock.io/account/pixeltbanker','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-schwaxtokens','SCHWAX (schwaxtokens)','Token','Token WAX / émetteur schwaxtokens','SCHWAX',array['SCHWAX'],'schwaxtokens','https://waxblock.io/account/schwaxtokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-stockwaxcoms','TWAX (stockwaxcoms)','Token','Token WAX / émetteur stockwaxcoms','TWAX',array['TWAX'],'stockwaxcoms','https://waxblock.io/account/stockwaxcoms','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-underpunks55','UPMAX (underpunks55)','Token','Token WAX / émetteur underpunks55','UPMAX',array['UPMAX'],'underpunks55','https://waxblock.io/account/underpunks55','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-axreyltokens','AXR, AXY (axreyltokens)','Token','Token WAX / émetteur axreyltokens','AXR',array['AXR','AXY'],'axreyltokens','https://waxblock.io/account/axreyltokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-triumph-gm','EGO, KFW, GPN (triumph.gm)','Token','Token WAX / émetteur triumph.gm','EGO',array['EGO','KFW','GPN','TRIUMPH'],'triumph.gm','https://waxblock.io/account/triumph.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-spiceflowcnt','FLWD, FLWS (spiceflowcnt)','Token','Token WAX / émetteur spiceflowcnt','FLWD',array['FLWD','FLWS'],'spiceflowcnt','https://waxblock.io/account/spiceflowcnt','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-happyhallowe','HPYHLWN (happyhallowe)','Token','Token WAX / émetteur happyhallowe','HPYHLWN',array['HPYHLWN'],'happyhallowe','https://waxblock.io/account/happyhallowe','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-dogefellasio','MOB, FELLAS (dogefellasio)','Token','Token WAX / émetteur dogefellasio','MOB',array['MOB','FELLAS'],'dogefellasio','https://waxblock.io/account/dogefellasio','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-wxmafiagangs','MOB, FAM (wxmafiagangs)','Token','Token WAX / émetteur wxmafiagangs','MOB',array['MOB','FAM'],'wxmafiagangs','https://waxblock.io/account/wxmafiagangs','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-bmpm-gm','OXO, ME, AF (bmpm.gm)','Token','Token WAX / émetteur bmpm.gm','OXO',array['OXO','ME','AF','ALL','AS','BANKER','BING','COFREE','EU','EXP','GLOBOBS','GOLD','LEVEL','LOANS','NA','OC','SA','SAFE','G','GO'],'bmpm.gm','https://waxblock.io/account/bmpm.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-iwsgamecoins','PTC, IWS (iwsgamecoins)','Token','Token WAX / émetteur iwsgamecoins','PTC',array['PTC','IWS'],'iwsgamecoins','https://waxblock.io/account/iwsgamecoins','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-richragecoin','RR (richragecoin)','Token','Token WAX / émetteur richragecoin','RR',array['RR'],'richragecoin','https://waxblock.io/account/richragecoin','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-easywallet12','SCORPIO, EASYHOL, ESYEARN (easywallet12)','Token','Token WAX / émetteur easywallet12','SCORPIO',array['SCORPIO','EASYHOL','ESYEARN','ESTOKEN','ESYFARM','FARMER','MILIONT','EASY','ECOLECT','EFARM','EFRUIT','EHOLD','EMILION','EMINING','EMONEY','ESUMER','ETOKENS','ETOOLS','EWINTER','HOLDING'],'easywallet12','https://waxblock.io/account/easywallet12','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-trgametokens','TRP, TRW, TRC (trgametokens)','Token','Token WAX / émetteur trgametokens','TRP',array['TRP','TRW','TRC','TRE','TRT'],'trgametokens','https://waxblock.io/account/trgametokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-serpentvenom','VENOM (serpentvenom)','Token','Token WAX / émetteur serpentvenom','VENOM',array['VENOM'],'serpentvenom','https://waxblock.io/account/serpentvenom','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-token-mcc','ACTION (token.mcc)','Token','Token WAX / émetteur token.mcc','ACTION',array['ACTION'],'token.mcc','https://waxblock.io/account/token.mcc','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-puffdaddy-gm','BUD, HEMP, HIGHLIF (puffdaddy.gm)','Token','Token WAX / émetteur puffdaddy.gm','BUD',array['BUD','HEMP','HIGHLIF','KUSH','SOURKUS'],'puffdaddy.gm','https://waxblock.io/account/puffdaddy.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-tmoa4-c-wam','BUMMY, DOOBAPI, FIGMA (tmoa4.c.wam)','Token','Token WAX / émetteur tmoa4.c.wam','BUMMY',array['BUMMY','DOOBAPI','FIGMA','KIGMA','LUMMY','BALLIN','BIGMA','BOOPAPI','CHILLIN','CHUPAPY','DIGMA','DUMMY','GUMY','HIGMA','KOBBI','LIDDY','LOOPAPI','NIGGR','PILL','CUMCOIN','DOOBI','BBIGMA','KKIGMA','LLIGMA'],'tmoa4.c.wam','https://waxblock.io/account/tmoa4.c.wam','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-cilfunxtoken','BUZZY, BAKSOW, CHICKY (cilfunxtoken)','Token','Token WAX / émetteur cilfunxtoken','BUZZY',array['BUZZY','BAKSOW','CHICKY','CHUK','CLAP','CLXFFNN','CLXUSD','CLXUSDX','DASHA','FROGOLD','FUNORA','FUNZ','JOKR','KETCHUP','LOLK','MASTAKO','NOBODY','PANCI','PANGSIT','PAYU','PEDAS','PLASTIC','PLAYX','SAOS','SIOMAY','SLIPPY','SMILEX','SMIRK','SPARK','TAHUCO','BOOMBY','CHEERLY','SOTONG'],'cilfunxtoken','https://waxblock.io/account/cilfunxtoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-grrlbakeclub','CUPCAKE (grrlbakeclub)','Token','Token WAX / émetteur grrlbakeclub','CUPCAKE',array['CUPCAKE'],'grrlbakeclub','https://waxblock.io/account/grrlbakeclub','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-nfterritoria','CWTERR, PGTERR, CKTERR (nfterritoria)','Token','Token WAX / émetteur nfterritoria','CWTERR',array['CWTERR','PGTERR','CKTERR','OCTERR','FCTERR','FDTERR','RSTERR'],'nfterritoria','https://waxblock.io/account/nfterritoria','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-dbln1wallet1','DBLN (dbln1wallet1)','Token','Token WAX / émetteur dbln1wallet1','DBLN',array['DBLN'],'dbln1wallet1','https://waxblock.io/account/dbln1wallet1','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-mc5wo-wam','DICE, PDWOOD, WAXFREN (mc5wo.wam)','Token','Token WAX / émetteur mc5wo.wam','DICE',array['DICE','PDWOOD','WAXFREN','UWU','PDORE'],'mc5wo.wam','https://waxblock.io/account/mc5wo.wam','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-ilbau-wam','DOGD, SEX, WEED (ilbau.wam)','Token','Token WAX / émetteur ilbau.wam','DOGD',array['DOGD','SEX','WEED','CAT','JOKE','NIGGAS','RUGPULL','PORNHUB','A','B','C','D','E','F','G','MEME','NIGGA','NIGGER','NIGGERS','SUCKDIK','TRUMP'],'ilbau.wam','https://waxblock.io/account/ilbau.wam','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-diggerstoken','DWE, DWSP, DWD (diggerstoken)','Token','Token WAX / émetteur diggerstoken','DWE',array['DWE','DWSP','DWD','DWI','DWR','DWS'],'diggerstoken','https://waxblock.io/account/diggerstoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-yejjy-wam','FUNNYMO, BONUS, WAXWAG (yejjy.wam)','Token','Token WAX / émetteur yejjy.wam','FUNNYMO',array['FUNNYMO','BONUS','WAXWAG'],'yejjy.wam','https://waxblock.io/account/yejjy.wam','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-qrcode-gm','HOME, PIZZA, AXCILLA (qrcode.gm)','Token','Token WAX / émetteur qrcode.gm','HOME',array['HOME','PIZZA','AXCILLA','NEXTGEN'],'qrcode.gm','https://waxblock.io/account/qrcode.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-tokenscosmos','LCR, LCA, LCB (tokenscosmos)','Token','Token WAX / émetteur tokenscosmos','LCR',array['LCR','LCA','LCB'],'tokenscosmos','https://waxblock.io/account/tokenscosmos','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-loopy-gm','LOOPY (loopy.gm)','Token','Token WAX / émetteur loopy.gm','LOOPY',array['LOOPY'],'loopy.gm','https://waxblock.io/account/loopy.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-mns-gm','MPS, MKS, MNS (mns.gm)','Token','Token WAX / émetteur mns.gm','MPS',array['MPS','MKS','MNS'],'mns.gm','https://waxblock.io/account/mns.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-newenergyrsp','NEWRSP (newenergyrsp)','Token','Token WAX / émetteur newenergyrsp','NEWRSP',array['NEWRSP'],'newenergyrsp','https://waxblock.io/account/newenergyrsp','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-rtdgametoken','RTT, RTD (rtdgametoken)','Token','Token WAX / émetteur rtdgametoken','RTT',array['RTT','RTD'],'rtdgametoken','https://waxblock.io/account/rtdgametoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-themetagirls','RUMBLE, COIN, MARKET (themetagirls)','Token','Token WAX / émetteur themetagirls','RUMBLE',array['RUMBLE','COIN','MARKET','TMG'],'themetagirls','https://waxblock.io/account/themetagirls','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-skybourggame','SBFOOD, SBMCORE (skybourggame)','Token','Token WAX / émetteur skybourggame','SBFOOD',array['SBFOOD','SBMCORE'],'skybourggame','https://waxblock.io/account/skybourggame','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-sectortokens','SFOOD, SBM, SWAX (sectortokens)','Token','Token WAX / émetteur sectortokens','SFOOD',array['SFOOD','SBM','SWAX'],'sectortokens','https://waxblock.io/account/sectortokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-goldenfarmtk','WOOL, EGG, LEATHER (goldenfarmtk)','Token','Token WAX / émetteur goldenfarmtk','WOOL',array['WOOL','EGG','LEATHER','MEAT','MILK'],'goldenfarmtk','https://waxblock.io/account/goldenfarmtk','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-cryptoshield','WSHIELD, TSHIELD (cryptoshield)','Token','Token WAX / émetteur cryptoshield','WSHIELD',array['WSHIELD','TSHIELD'],'cryptoshield','https://waxblock.io/account/cryptoshield','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-rupdud143143','YIELD, BUXIUM, ARBITER (rupdud143143)','Token','Token WAX / émetteur rupdud143143','YIELD',array['YIELD','BUXIUM','ARBITER','ASUL','DILAW','DUDRUP','HARVEST','JINX','LUZON','MINDANA','NETSRIK','OOOOOOI','OOOOOOO','PENDING','PULA','RUCOIN','VERDE','VIOLET','VISAYAS','ALLCOIN','KAHEL'],'rupdud143143','https://waxblock.io/account/rupdud143143','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-1twothreefow','ZOINKS (1twothreefow)','Token','Token WAX / émetteur 1twothreefow','ZOINKS',array['ZOINKS'],'1twothreefow','https://waxblock.io/account/1twothreefow','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-iruq4-c-wam','AIGEN, LIFE, NECRO (iruq4.c.wam)','Token','Token WAX / émetteur iruq4.c.wam','AIGEN',array['AIGEN','LIFE','NECRO'],'iruq4.c.wam','https://waxblock.io/account/iruq4.c.wam','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-axcilla-gm','CHATGPT, CLEAR, AXIK (axcilla.gm)','Token','Token WAX / émetteur axcilla.gm','CHATGPT',array['CHATGPT','CLEAR','AXIK','AXIKLLA','WELCOME'],'axcilla.gm','https://waxblock.io/account/axcilla.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-futureusd-gm','EUSD, AUSD, BUSD (futureusd.gm)','Token','Token WAX / émetteur futureusd.gm','EUSD',array['EUSD','AUSD','BUSD','CUSD','DUSD','FUSD','HUSD','IUSD','JUSD','KUSD','LUSD','MUSD','NUSD','PUSD','SUSD','VUSD','XUSD','ZUSD'],'futureusd.gm','https://waxblock.io/account/futureusd.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-waxyuniverse','WAXY (waxyuniverse)','Token','Token WAX / émetteur waxyuniverse','WAXY',array['WAXY'],'waxyuniverse','https://waxblock.io/account/waxyuniverse','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-definedollar','YELLOW (definedollar)','Token','Token WAX / émetteur definedollar','YELLOW',array['YELLOW'],'definedollar','https://waxblock.io/account/definedollar','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-kilswitch-gm','A, AA, AAA (kilswitch.gm)','Token','Token WAX / émetteur kilswitch.gm','A',array['A','AA','AAA','B','BBBB','E','EE','EEE','G'],'kilswitch.gm','https://waxblock.io/account/kilswitch.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-picante-gm','A, AA, AAA (picante.gm)','Token','Token WAX / émetteur picante.gm','A',array['A','AA','AAA','AAAA','AAAAAAA','B','BB','BBBB','C','CC','CCCC','CDXX','D','DD','EE','EEEEE','F','FFF','FFFFFF','G','GGGG','GGGGGGG','GG','GGG'],'picante.gm','https://waxblock.io/account/picante.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-aarmetaverse','AAR (aarmetaverse)','Token','Token WAX / émetteur aarmetaverse','AAR',array['AAR'],'aarmetaverse','https://waxblock.io/account/aarmetaverse','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-warriorwombs','AAT (warriorwombs)','Token','Token WAX / émetteur warriorwombs','AAT',array['AAT'],'warriorwombs','https://waxblock.io/account/warriorwombs','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-meraputilabs','ABD, ENRG, MAG (meraputilabs)','Token','Token WAX / émetteur meraputilabs','ABD',array['ABD','ENRG','MAG','MERA','RZN'],'meraputilabs','https://waxblock.io/account/meraputilabs','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-academytoken','ACADEMY (academytoken)','Token','Token WAX / émetteur academytoken','ACADEMY',array['ACADEMY'],'academytoken','https://waxblock.io/account/academytoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-tiktoktobrut','ACHA, AGNESMO, AJENG (tiktoktobrut)','Token','Token WAX / émetteur tiktoktobrut','ACHA',array['ACHA','AGNESMO','AJENG','ANGELIN','ANYA','APRILIA','ASYANTI','AURAKSH','BETTY','BUNGA','CAMELIA','CATIZ','CLARA','CLARISA','CLAUDIA','CUMIFY','CUTTARI','DEVIKA','DEVINA','DEWI','DINA','ERVINA','ICHA','ISABELA','IZATY','JENNIE','JHARNA','JULE','JULEA','JULEB','JULEC','JULED','JULEE','JULEF','JULEG','KARAMOY','LATINA','LESTI','LINGERY','LISA','LITTA','MARIANA','MERLINE','NANCY','NAYLA','NONNIE','NOVITA','NURI','PUTRI','RACHEL','RANI','RATNA','RATU','RIHANNA','RORO','SARAH','SASHA','SELENA','SEPHIA','SERINA','SHERINA','SISKAAE','SMONTOK','STARLA','SULIS','TBRUTAL','TIARA','TIKTOK','TOBRUT','TOKET','TRULALA','VANESHA','VINAGRT','VIRLY','WULAN','ZAHRA','ZIYAN','ZULAEHA','TDOLLAR'],'tiktoktobrut','https://waxblock.io/account/tiktoktobrut','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-marstokensgo','ACK, FOOD, METAL (marstokensgo)','Token','Token WAX / émetteur marstokensgo','ACK',array['ACK','FOOD','METAL','RESTORE','STONE','WOOD'],'marstokensgo','https://waxblock.io/account/marstokensgo','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-arenaxptoken','AEXP (arenaxptoken)','Token','Token WAX / émetteur arenaxptoken','AEXP',array['AEXP'],'arenaxptoken','https://waxblock.io/account/arenaxptoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-agorastokens','AGORA (agorastokens)','Token','Token WAX / émetteur agorastokens','AGORA',array['AGORA'],'agorastokens','https://waxblock.io/account/agorastokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-serialskillu','AIHELL, AIHOUND, AIMOSES (serialskillu)','Token','Token WAX / émetteur serialskillu','AIHELL',array['AIHELL','AIHOUND','AIMOSES','AISATAN','ANAL','AWKWARD','BEADS','BITCON','CHAD','CHAOS','CRACK','CREAM','DOOM','FART','FELCH','FISH','FISSURE','FUCKS','IM','KILLER','OFFAL','ORAL','PIE','RETARD','SOYBOY','UPLIFT','CUMMING','CUNT','GOD','AIANAL','BIDEN','CHADAPE','GUDCHAD','SEX','TRUMP','SNIPER','AIALLAH','AIDOG','AIGOD','AIJESUS','ANALWUF','BATTLE','BEAR','BUKKAKE','BULL','CHADGPT','CRYINGM','DEATH','DEGEN','ENEMA','FUCKER','GAY','GAYWOLF','GOAT','HERPES','JIZZ','KOREY','OG','OMG','POODICK','REAL','ROCK','SHART','SONIC','TAINT','WHALE'],'serialskillu','https://waxblock.io/account/serialskillu','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-wnggtoken-gm','AIR, EARTH, EATHER (wnggtoken.gm)','Token','Token WAX / émetteur wnggtoken.gm','AIR',array['AIR','EARTH','EATHER','ELEMENT','LIGHT','SANTUAR','WATER','WNG','ZODIACS','FIRE','WNGG','SALT'],'wnggtoken.gm','https://waxblock.io/account/wnggtoken.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-newlive-gm','AIRNET, PHX, TOP (newlive.gm)','Token','Token WAX / émetteur newlive.gm','AIRNET',array['AIRNET','PHX','TOP'],'newlive.gm','https://waxblock.io/account/newlive.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-futurejpy-gm','AJPY, BJPY, CJPY (futurejpy.gm)','Token','Token WAX / émetteur futurejpy.gm','AJPY',array['AJPY','BJPY','CJPY','DJPY','EJPY','FJPY','HJPY','IJPY','JJPY','KJPY','LJPY','MJPY'],'futurejpy.gm','https://waxblock.io/account/futurejpy.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-alchemyswapy','ALCH (alchemyswapy)','Token','Token WAX / émetteur alchemyswapy','ALCH',array['ALCH'],'alchemyswapy','https://waxblock.io/account/alchemyswapy','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-token-alpha','ALFA (token.alpha)','Token','Token WAX / émetteur token.alpha','ALFA',array['ALFA'],'token.alpha','https://waxblock.io/account/token.alpha','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-coolkangaroo','ALPHA (coolkangaroo)','Token','Token WAX / émetteur coolkangaroo','ALPHA',array['ALPHA'],'coolkangaroo','https://waxblock.io/account/coolkangaroo','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-alpacastoken','ALPU (alpacastoken)','Token','Token WAX / émetteur alpacastoken','ALPU',array['ALPU'],'alpacastoken','https://waxblock.io/account/alpacastoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-noname4amigo','AMG, MADNESS (noname4amigo)','Token','Token WAX / émetteur noname4amigo','AMG',array['AMG','MADNESS'],'noname4amigo','https://waxblock.io/account/noname4amigo','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-alleycat-gm','ANANAS (alleycat.gm)','Token','Token WAX / émetteur alleycat.gm','ANANAS',array['ANANAS'],'alleycat.gm','https://waxblock.io/account/alleycat.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-anionereward','ANI (anionereward)','Token','Token WAX / émetteur anionereward','ANI',array['ANI'],'anionereward','https://waxblock.io/account/anionereward','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-animecoinart','ANIME (animecoinart)','Token','Token WAX / émetteur animecoinart','ANIME',array['ANIME'],'animecoinart','https://waxblock.io/account/animecoinart','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-futurenpr-gm','ANPR, BNPR, ZNPR (futurenpr.gm)','Token','Token WAX / émetteur futurenpr.gm','ANPR',array['ANPR','BNPR','ZNPR'],'futurenpr.gm','https://waxblock.io/account/futurenpr.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-tok-waxdeers','ANTLERS (tok.waxdeers)','Token','Token WAX / émetteur tok.waxdeers','ANTLERS',array['ANTLERS'],'tok.waxdeers','https://waxblock.io/account/tok.waxdeers','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-anubistokens','ANU, ANUBIS (anubistokens)','Token','Token WAX / émetteur anubistokens','ANU',array['ANU','ANUBIS'],'anubistokens','https://waxblock.io/account/anubistokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-waxlord-gm','ANVIL, ASH, AXLE (waxlord.gm)','Token','Token WAX / émetteur waxlord.gm','ANVIL',array['ANVIL','ASH','AXLE','BACON','BANJO','BANK','BARK','BARLEY','BARN','BEANS','BEAR','BEER','BEES','BEESWAX','BEET','BITE','BREAD','BREWERY','BRONZE','BULL','BUTTER','CAKE','CANDLE','CANE','CARROT','CHAIN','CHEESE','CHICKEN','CIRCUS','CLOWN','COAL','COMPOST','COOP','COPPER','CORN','COW','CULTURE','DAIRY','DAWG','DDOS','DEBT','DONK','DOOR','DOUGH','DRILL','DUCKY','DYOR','EGG','ENERGY','FARMER','FEATHER','FERMENT','FIELD','FIRE','FISH','FLOUR','FLOWER','FORGE','FUEL','FUN','GLASS','GOAT','GOOSE','GRAIN','HAMMER','HARVST','HATCH','HAY','HINGE','HIVE','HODL','HOE','HORSE','IRON','JAM','KEG','KNIFE','LADDER','LARD','LEAD','LEATHER','LION','LOOM','LOVE','MANURE','MEAD','MEMES','MILK','MILL','MINE','MINER','MOLE','MONEY','MUD','MULE','NAIL','NECTAR','NUGGET','ONE','ORE','PAPER','PEPPER','PICK','PIG','PILLOW','PIZZA','PLANK','PLOUGH','PLOW','POND','POPCORN','PUMPKIN','RABBIT','RAKE','REWARD','ROCK','ROPE','SADDLE','SALT','SANDWIC','SAP','SAW','SBR','SCYTHE','SEALANT','SEEDS','SHED','SHEEP','SILO','SILVER','SIXNINE','SPICE','STABLE','STEEL','SUGAR','SYRUP','TAR','TATER','TAX','TERMITE','TIME','TIN','TRACTR','TURKY','VINEGAR','VODKA','WAGON','WATER','WAXLORD','WEN','WHEAT','WIND','WOOD','WOOLY','WORKER','X','Y','YEAST','Z','FENCE','APPLE','GOLD','RAT','AXE','NET','ARROW','CHARCOA','PELT'],'waxlord.gm','https://waxblock.io/account/waxlord.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-arenaoftoken','AOGG (arenaoftoken)','Token','Token WAX / émetteur arenaoftoken','AOGG',array['AOGG'],'arenaoftoken','https://waxblock.io/account/arenaoftoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-waxapesmoker','APEASH (waxapesmoker)','Token','Token WAX / émetteur waxapesmoker','APEASH',array['APEASH'],'waxapesmoker','https://waxblock.io/account/waxapesmoker','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-hodlbits-gm','APEX, BITCORE, STASIS (hodlbits.gm)','Token','Token WAX / émetteur hodlbits.gm','APEX',array['APEX','BITCORE','STASIS','ZENITH'],'hodlbits.gm','https://waxblock.io/account/hodlbits.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-aquascapeart','AQUA, AQUAGOD, PASTA (aquascapeart)','Token','Token WAX / émetteur aquascapeart','AQUA',array['AQUA','AQUAGOD','PASTA'],'aquascapeart','https://waxblock.io/account/aquascapeart','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-godsofallera','AQUAFIN, GODGEMS, GODSERA (godsofallera)','Token','Token WAX / émetteur godsofallera','AQUAFIN',array['AQUAFIN','GODGEMS','GODSERA'],'godsofallera','https://waxblock.io/account/godsofallera','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-s-architect','ARBTC, ARBUS, ARLDS (s.architect)','Token','Token WAX / émetteur s.architect','ARBTC',array['ARBTC','ARBUS','ARLDS','ARVRT'],'s.architect','https://waxblock.io/account/s.architect','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-arcaniumtokn','ARCAN (arcaniumtokn)','Token','Token WAX / émetteur arcaniumtokn','ARCAN',array['ARCAN'],'arcaniumtokn','https://waxblock.io/account/arcaniumtokn','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-t-architect','ARCTH (t.architect)','Token','Token WAX / émetteur t.architect','ARCTH',array['ARCTH'],'t.architect','https://waxblock.io/account/t.architect','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-arealmtokens','ARFISH, ARGOLD, ARIRON (arealmtokens)','Token','Token WAX / émetteur arealmtokens','ARFISH',array['ARFISH','ARGOLD','ARIRON'],'arealmtokens','https://waxblock.io/account/arealmtokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-token-ark','ARK, SPARK (token.ark)','Token','Token WAX / émetteur token.ark','ARK',array['ARK','SPARK'],'token.ark','https://waxblock.io/account/token.ark','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-armsworldmag','ARMS (armsworldmag)','Token','Token WAX / émetteur armsworldmag','ARMS',array['ARMS'],'armsworldmag','https://waxblock.io/account/armsworldmag','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-chainexpotok','ART (chainexpotok)','Token','Token WAX / émetteur chainexpotok','ART',array['ART'],'chainexpotok','https://waxblock.io/account/chainexpotok','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-goldarttoken','ART (goldarttoken)','Token','Token WAX / émetteur goldarttoken','ART',array['ART'],'goldarttoken','https://waxblock.io/account/goldarttoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-nftburntoken','ASH (nftburntoken)','Token','Token WAX / émetteur nftburntoken','ASH',array['ASH'],'nftburntoken','https://waxblock.io/account/nftburntoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-bootiesforme','ASS (bootiesforme)','Token','Token WAX / émetteur bootiesforme','ASS',array['ASS'],'bootiesforme','https://waxblock.io/account/bootiesforme','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-astrotokensc','ASTRO (astrotokensc)','Token','Token WAX / émetteur astrotokensc','ASTRO',array['ASTRO'],'astrotokensc','https://waxblock.io/account/astrotokensc','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-atomatokensc','ATM (atomatokensc)','Token','Token WAX / émetteur atomatokensc','ATM',array['ATM'],'atomatokensc','https://waxblock.io/account/atomatokensc','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-futureugx-gm','AUGX, BUGX, ZUGX (futureugx.gm)','Token','Token WAX / émetteur futureugx.gm','AUGX',array['AUGX','BUGX','ZUGX'],'futureugx.gm','https://waxblock.io/account/futureugx.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-1auriantoken','AURI (1auriantoken)','Token','Token WAX / émetteur 1auriantoken','AURI',array['AURI'],'1auriantoken','https://waxblock.io/account/1auriantoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-awaxdaotoken','AWAX (awaxdaotoken)','Token','Token WAX / émetteur awaxdaotoken','AWAX',array['AWAX'],'awaxdaotoken','https://waxblock.io/account/awaxdaotoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-asteroxapvvx','AX (asteroxapvvx)','Token','Token WAX / émetteur asteroxapvvx','AX',array['AX'],'asteroxapvvx','https://waxblock.io/account/asteroxapvvx','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-babe-hodl','BABE (babe.hodl)','Token','Token WAX / émetteur babe.hodl','BABE',array['BABE'],'babe.hodl','https://waxblock.io/account/babe.hodl','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-goofancor-gm','BALLZ (goofancor.gm)','Token','Token WAX / émetteur goofancor.gm','BALLZ',array['BALLZ'],'goofancor.gm','https://waxblock.io/account/goofancor.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-banana-moon','BANANA, PEEL (banana.moon)','Token','Token WAX / émetteur banana.moon','BANANA',array['BANANA','PEEL'],'banana.moon','https://waxblock.io/account/banana.moon','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-qdil2-c-wam','BANANAS (qdil2.c.wam)','Token','Token WAX / émetteur qdil2.c.wam','BANANAS',array['BANANAS'],'qdil2.c.wam','https://waxblock.io/account/qdil2.c.wam','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-basedcoinzzz','BASED, HENTAI (basedcoinzzz)','Token','Token WAX / émetteur basedcoinzzz','BASED',array['BASED','HENTAI'],'basedcoinzzz','https://waxblock.io/account/basedcoinzzz','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-star-drgn','BATGAUN, MEGABAT (star.drgn)','Token','Token WAX / émetteur star.drgn','BATGAUN',array['BATGAUN','MEGABAT'],'star.drgn','https://waxblock.io/account/star.drgn','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-metagalact2s','BCT (metagalact2s)','Token','Token WAX / émetteur metagalact2s','BCT',array['BCT'],'metagalact2s','https://waxblock.io/account/metagalact2s','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-jurassic-fx','BEANS, COFFIN (jurassic.fx)','Token','Token WAX / émetteur jurassic.fx','BEANS',array['BEANS','COFFIN'],'jurassic.fx','https://waxblock.io/account/jurassic.fx','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-beewaxmarket','BEE, NEC (beewaxmarket)','Token','Token WAX / émetteur beewaxmarket','BEE',array['BEE','NEC'],'beewaxmarket','https://waxblock.io/account/beewaxmarket','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-beedeebeeeee','BEES (beedeebeeeee)','Token','Token WAX / émetteur beedeebeeeee','BEES',array['BEES'],'beedeebeeeee','https://waxblock.io/account/beedeebeeeee','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-betdividends','BET (betdividends)','Token','Token WAX / émetteur betdividends','BET',array['BET'],'betdividends','https://waxblock.io/account/betdividends','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-bytefactoryx','BFX, BYTE, VORTEX (bytefactoryx)','Token','Token WAX / émetteur bytefactoryx','BFX',array['BFX','BYTE','VORTEX'],'bytefactoryx','https://waxblock.io/account/bytefactoryx','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-genie-bx','BGT (genie.bx)','Token','Token WAX / émetteur genie.bx','BGT',array['BGT'],'genie.bx','https://waxblock.io/account/genie.bx','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-ahantravh-gm','BHOOMI, JIVURJA, SHRAM (ahantravh.gm)','Token','Token WAX / émetteur ahantravh.gm','BHOOMI',array['BHOOMI','JIVURJA','SHRAM','VAYAL','WARI','AHANTRA','KHANIJ'],'ahantravh.gm','https://waxblock.io/account/ahantravh.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-joshuaauhsoj','BILL, BULLS, CHIBI (joshuaauhsoj)','Token','Token WAX / émetteur joshuaauhsoj','BILL',array['BILL','BULLS','CHIBI','FREE','JN','LOOTED','MINIFIL','NAJIN','STABLE','STRONG','TOOLS','UNISEX','WIX','ZERO','ZEROS'],'joshuaauhsoj','https://waxblock.io/account/joshuaauhsoj','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-extexplorers','BITS (extexplorers)','Token','Token WAX / émetteur extexplorers','BITS',array['BITS'],'extexplorers','https://waxblock.io/account/extexplorers','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-exzoticfarms','BLOOM, DROSE, GZALE (exzoticfarms)','Token','Token WAX / émetteur exzoticfarms','BLOOM',array['BLOOM','DROSE','GZALE','HARVEST','KIWI','LUMORA','TOOTIE','XPERT','ZOTIC'],'exzoticfarms','https://waxblock.io/account/exzoticfarms','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-brixbrixtoke','BLOX, BRIX (brixbrixtoke)','Token','Token WAX / émetteur brixbrixtoke','BLOX',array['BLOX','BRIX'],'brixbrixtoke','https://waxblock.io/account/brixbrixtoke','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-blueeyesdesc','BLUE, EYE (blueeyesdesc)','Token','Token WAX / émetteur blueeyesdesc','BLUE',array['BLUE','EYE'],'blueeyesdesc','https://waxblock.io/account/blueeyesdesc','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-bluewizard','BLUEWIZ (bluewizard)','Token','Token WAX / émetteur bluewizard','BLUEWIZ',array['BLUEWIZ'],'bluewizard','https://waxblock.io/account/bluewizard','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-bluxbluxblux','BLUX (bluxbluxblux)','Token','Token WAX / émetteur bluxbluxblux','BLUX',array['BLUX'],'bluxbluxblux','https://waxblock.io/account/bluxbluxblux','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-blistaworld2','BLW, BLS (blistaworld2)','Token','Token WAX / émetteur blistaworld2','BLW',array['BLW','BLS'],'blistaworld2','https://waxblock.io/account/blistaworld2','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-superrunfund','BOC, WLY (superrunfund)','Token','Token WAX / émetteur superrunfund','BOC',array['BOC','WLY'],'superrunfund','https://waxblock.io/account/superrunfund','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-memecreators','BOOT, DARE, ECHO (memecreators)','Token','Token WAX / émetteur memecreators','BOOT',array['BOOT','DARE','ECHO','EXAMPLE','HODL','WRAP'],'memecreators','https://waxblock.io/account/memecreators','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-timberlegend','BORK, TIMBER (timberlegend)','Token','Token WAX / émetteur timberlegend','BORK',array['BORK','TIMBER'],'timberlegend','https://waxblock.io/account/timberlegend','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-boxycoinnfts','BOXY (boxycoinnfts)','Token','Token WAX / émetteur boxycoinnfts','BOXY',array['BOXY'],'boxycoinnfts','https://waxblock.io/account/boxycoinnfts','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-beeparktoken','BPB, BPH, BPR (beeparktoken)','Token','Token WAX / émetteur beeparktoken','BPB',array['BPB','BPH','BPR'],'beeparktoken','https://waxblock.io/account/beeparktoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-brokentools1','BROKE (brokentools1)','Token','Token WAX / émetteur brokentools1','BROKE',array['BROKE'],'brokentools1','https://waxblock.io/account/brokentools1','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-stockholmwax','BRONZEG, GAMINGG, GG (stockholmwax)','Token','Token WAX / émetteur stockholmwax','BRONZEG',array['BRONZEG','GAMINGG','GG','GGBITS','GGWIN','GOLDGG','PLAI','SILVERG','VECRED'],'stockholmwax','https://waxblock.io/account/stockholmwax','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-btcmoontknnn','BTC, CUM (btcmoontknnn)','Token','Token WAX / émetteur btcmoontknnn','BTC',array['BTC','CUM'],'btcmoontknnn','https://waxblock.io/account/btcmoontknnn','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-miningntwrkt','BTK (miningntwrkt)','Token','Token WAX / émetteur miningntwrkt','BTK',array['BTK'],'miningntwrkt','https://waxblock.io/account/miningntwrkt','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-waxbeatzcoin','BTZC (waxbeatzcoin)','Token','Token WAX / émetteur waxbeatzcoin','BTZC',array['BTZC'],'waxbeatzcoin','https://waxblock.io/account/waxbeatzcoin','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-yoyinsoly214','BUFR, FIREMAN, PUZZL (yoyinsoly214)','Token','Token WAX / émetteur yoyinsoly214','BUFR',array['BUFR','FIREMAN','PUZZL','TESTERU','TRUMP','WHATIF','WHATIFX','WTFBILL','WTFWUF','XMASZS','WTFSEA','WTFPOTI'],'yoyinsoly214','https://waxblock.io/account/yoyinsoly214','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-bunovartoken','BUNO (bunovartoken)','Token','Token WAX / émetteur bunovartoken','BUNO',array['BUNO'],'bunovartoken','https://waxblock.io/account/bunovartoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-trepur143143','BXM, ESSOR, OCILA (trepur143143)','Token','Token WAX / émetteur trepur143143','BXM',array['BXM','ESSOR','OCILA','SECOND','TREPUR'],'trepur143143','https://waxblock.io/account/trepur143143','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-token-bx','BXW (token.bx)','Token','Token WAX / émetteur token.bx','BXW',array['BXW'],'token.bx','https://waxblock.io/account/token.bx','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-burgerztoken','BZWB, BZWC, BZWP (burgerztoken)','Token','Token WAX / émetteur burgerztoken','BZWB',array['BZWB','BZWC','BZWP'],'burgerztoken','https://waxblock.io/account/burgerztoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-cabempirenft','CABI (cabempirenft)','Token','Token WAX / émetteur cabempirenft','CABI',array['CABI'],'cabempirenft','https://waxblock.io/account/cabempirenft','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-candystore21','CANDY (candystore21)','Token','Token WAX / émetteur candystore21','CANDY',array['CANDY'],'candystore21','https://waxblock.io/account/candystore21','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-heissavage11','CARZ (heissavage11)','Token','Token WAX / émetteur heissavage11','CARZ',array['CARZ'],'heissavage11','https://waxblock.io/account/heissavage11','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-parovparovpa','CASU, TNFD, TWAX (parovparovpa)','Token','Token WAX / émetteur parovparovpa','CASU',array['CASU','TNFD','TWAX'],'parovparovpa','https://waxblock.io/account/parovparovpa','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-funnycatsnft','CAT, CATNIP (funnycatsnft)','Token','Token WAX / émetteur funnycatsnft','CAT',array['CAT','CATNIP'],'funnycatsnft','https://waxblock.io/account/funnycatsnft','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-token-quasar','CBAND (token.quasar)','Token','Token WAX / émetteur token.quasar','CBAND',array['CBAND'],'token.quasar','https://waxblock.io/account/token.quasar','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-bawtokens-gm','CBX (bawtokens.gm)','Token','Token WAX / émetteur bawtokens.gm','CBX',array['CBX'],'bawtokens.gm','https://waxblock.io/account/bawtokens.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-clashdometkn','CDCARBZ, CDJIGO, LUDIO (clashdometkn)','Token','Token WAX / émetteur clashdometkn','CDCARBZ',array['CDCARBZ','CDJIGO','LUDIO'],'clashdometkn','https://waxblock.io/account/clashdometkn','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-metalwarmint','CDT, MDT, MECH (metalwarmint)','Token','Token WAX / émetteur metalwarmint','CDT',array['CDT','MDT','MECH','MWM','PDT','SHA','SHR','SHW','SHE','SHH','SHS'],'metalwarmint','https://waxblock.io/account/metalwarmint','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-chaincreatr2','CG (chaincreatr2)','Token','Token WAX / émetteur chaincreatr2','CG',array['CG'],'chaincreatr2','https://waxblock.io/account/chaincreatr2','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-element-tfmw','CHAOS, DUCT, ELDER (element.tfmw)','Token','Token WAX / émetteur element.tfmw','CHAOS',array['CHAOS','DUCT','ELDER','EXALT','GCP','HOLLOW','PRISMA','QUANT','SCRAP','SOLD','SYNTH','VOID','UUM'],'element.tfmw','https://waxblock.io/account/element.tfmw','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-xcryptotoken','CHAOS (xcryptotoken)','Token','Token WAX / émetteur xcryptotoken','CHAOS',array['CHAOS'],'xcryptotoken','https://waxblock.io/account/xcryptotoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-wahahawaha11','CHICKEN, SPRNTRL, TESTCOI (wahahawaha11)','Token','Token WAX / émetteur wahahawaha11','CHICKEN',array['CHICKEN','SPRNTRL','TESTCOI'],'wahahawaha11','https://waxblock.io/account/wahahawaha11','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-xcryptochips','CHIPS, LUX (xcryptochips)','Token','Token WAX / émetteur xcryptochips','CHIPS',array['CHIPS','LUX'],'xcryptochips','https://waxblock.io/account/xcryptochips','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-chimp-champs','CHMP (chimp.champs)','Token','Token WAX / émetteur chimp.champs','CHMP',array['CHMP'],'chimp.champs','https://waxblock.io/account/chimp.champs','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-visionz44-gm','CHOMP (visionz44.gm)','Token','Token WAX / émetteur visionz44.gm','CHOMP',array['CHOMP'],'visionz44.gm','https://waxblock.io/account/visionz44.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-chronatoken1','CHRONA (chronatoken1)','Token','Token WAX / émetteur chronatoken1','CHRONA',array['CHRONA'],'chronatoken1','https://waxblock.io/account/chronatoken1','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-chausartoken','CHSR (chausartoken)','Token','Token WAX / émetteur chausartoken','CHSR',array['CHSR'],'chausartoken','https://waxblock.io/account/chausartoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-masterxtoken','CILBORN, CILFUN, CILMAST (masterxtoken)','Token','Token WAX / émetteur masterxtoken','CILBORN',array['CILBORN','CILFUN','CILMAST','MASTERX'],'masterxtoken','https://waxblock.io/account/masterxtoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-ogcityrunner','CITYRUN (ogcityrunner)','Token','Token WAX / émetteur ogcityrunner','CITYRUN',array['CITYRUN'],'ogcityrunner','https://waxblock.io/account/ogcityrunner','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-clgguilde-gm','CLC (clgguilde.gm)','Token','Token WAX / émetteur clgguilde.gm','CLC',array['CLC'],'clgguilde.gm','https://waxblock.io/account/clgguilde.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-clevervision','CLEVERS (clevervision)','Token','Token WAX / émetteur clevervision','CLEVERS',array['CLEVERS'],'clevervision','https://waxblock.io/account/clevervision','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-cosmictokens','CMB (cosmictokens)','Token','Token WAX / émetteur cosmictokens','CMB',array['CMB'],'cosmictokens','https://waxblock.io/account/cosmictokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-cmtokenomics','CMW (cmtokenomics)','Token','Token WAX / émetteur cmtokenomics','CMW',array['CMW'],'cmtokenomics','https://waxblock.io/account/cmtokenomics','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-economy-mars','CONSTRN, DATA, ENGNEER (economy.mars)','Token','Token WAX / émetteur economy.mars','CONSTRN',array['CONSTRN','DATA','ENGNEER','FOOD','FUEL','LOGSTCS','MEDICNE','ORE','OXYGEN','POWER','REGOLTH','REPAIR','SCIENCE','SOCIAL','WATER','WELLBNG'],'economy.mars','https://waxblock.io/account/economy.mars','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-stratton-gm','CORE (stratton.gm)','Token','Token WAX / émetteur stratton.gm','CORE',array['CORE'],'stratton.gm','https://waxblock.io/account/stratton.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-coin-pirates','CPR, GCPR (coin.pirates)','Token','Token WAX / émetteur coin.pirates','CPR',array['CPR','GCPR'],'coin.pirates','https://waxblock.io/account/coin.pirates','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-tarukofficer','CR, SC, BLUPOT (tarukofficer)','Token','Token WAX / émetteur tarukofficer','CR',array['CR','SC','BLUPOT','GREPOT','PURPOT','REDPOT','YELPOT','TARUK'],'tarukofficer','https://waxblock.io/account/tarukofficer','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-station-dust','CRAZY, CRAZZY (station.dust)','Token','Token WAX / émetteur station.dust','CRAZY',array['CRAZY','CRAZZY'],'station.dust','https://waxblock.io/account/station.dust','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-crc-gm','CRCA, CRCF, CRCX (crc.gm)','Token','Token WAX / émetteur crc.gm','CRCA',array['CRCA','CRCF','CRCX'],'crc.gm','https://waxblock.io/account/crc.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-creepz-gm','CREEPZ (creepz.gm)','Token','Token WAX / émetteur creepz.gm','CREEPZ',array['CREEPZ'],'creepz.gm','https://waxblock.io/account/creepz.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-crid-gm','CRID, MCRID, VCRID (crid.gm)','Token','Token WAX / émetteur crid.gm','CRID',array['CRID','MCRID','VCRID'],'crid.gm','https://waxblock.io/account/crid.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-teeth-gm','CROWN, FILLING (teeth.gm)','Token','Token WAX / émetteur teeth.gm','CROWN',array['CROWN','FILLING'],'teeth.gm','https://waxblock.io/account/teeth.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-theopentoken','CRYSTAL, DMATTER, METAL (theopentoken)','Token','Token WAX / émetteur theopentoken','CRYSTAL',array['CRYSTAL','DMATTER','METAL','STRDUST','DEUTRYM','POINT'],'theopentoken','https://waxblock.io/account/theopentoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-xcrossworlds','CWAT (xcrossworlds)','Token','Token WAX / émetteur xcrossworlds','CWAT',array['CWAT'],'xcrossworlds','https://waxblock.io/account/xcrossworlds','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-craftwtokens','CWFOOD, CWGOLD, CWWOOD (craftwtokens)','Token','Token WAX / émetteur craftwtokens','CWFOOD',array['CWFOOD','CWGOLD','CWWOOD'],'craftwtokens','https://waxblock.io/account/craftwtokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-therealms4vr','DAB, RLMT (therealms4vr)','Token','Token WAX / émetteur therealms4vr','DAB',array['DAB','RLMT'],'therealms4vr','https://waxblock.io/account/therealms4vr','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-theriverstyx','DAE (theriverstyx)','Token','Token WAX / émetteur theriverstyx','DAE',array['DAE'],'theriverstyx','https://waxblock.io/account/theriverstyx','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-waxerdi12345','DETH (waxerdi12345)','Token','Token WAX / émetteur waxerdi12345','DETH',array['DETH'],'waxerdi12345','https://waxblock.io/account/waxerdi12345','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-devnagri123g','DEV (devnagri123g)','Token','Token WAX / émetteur devnagri123g','DEV',array['DEV'],'devnagri123g','https://waxblock.io/account/devnagri123g','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-cosmostokens','DIM (cosmostokens)','Token','Token WAX / émetteur cosmostokens','DIM',array['DIM'],'cosmostokens','https://waxblock.io/account/cosmostokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-dinotokenwax','DINO (dinotokenwax)','Token','Token WAX / émetteur dinotokenwax','DINO',array['DINO'],'dinotokenwax','https://waxblock.io/account/dinotokenwax','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-vladwaves123','DINO, RAWR (vladwaves123)','Token','Token WAX / émetteur vladwaves123','DINO',array['DINO','RAWR'],'vladwaves123','https://waxblock.io/account/vladwaves123','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-richworld1io','DLB, DLC, DLE (richworld1io)','Token','Token WAX / émetteur richworld1io','DLB',array['DLB','DLC','DLE'],'richworld1io','https://waxblock.io/account/richworld1io','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-dragontokens','DMD, DVG (dragontokens)','Token','Token WAX / émetteur dragontokens','DMD',array['DMD','DVG'],'dragontokens','https://waxblock.io/account/dragontokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-deepminedmet','DME (deepminedmet)','Token','Token WAX / émetteur deepminedmet','DME',array['DME'],'deepminedmet','https://waxblock.io/account/deepminedmet','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-metaversedmt','DMMT (metaversedmt)','Token','Token WAX / émetteur metaversedmt','DMMT',array['DMMT'],'metaversedmt','https://waxblock.io/account/metaversedmt','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-deepminetokn','DMP (deepminetokn)','Token','Token WAX / émetteur deepminetokn','DMP',array['DMP'],'deepminetokn','https://waxblock.io/account/deepminetokn','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-shmothership','DMT (shmothership)','Token','Token WAX / émetteur shmothership','DMT',array['DMT'],'shmothership','https://waxblock.io/account/shmothership','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-sofmytracoin','DOBLON (sofmytracoin)','Token','Token WAX / émetteur sofmytracoin','DOBLON',array['DOBLON'],'sofmytracoin','https://waxblock.io/account/sofmytracoin','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-raredoggorug','DOGGO (raredoggorug)','Token','Token WAX / émetteur raredoggorug','DOGGO',array['DOGGO'],'raredoggorug','https://waxblock.io/account/raredoggorug','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-doodlez-gm','DOODLEZ (doodlez.gm)','Token','Token WAX / émetteur doodlez.gm','DOODLEZ',array['DOODLEZ'],'doodlez.gm','https://waxblock.io/account/doodlez.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-doublooncoin','DOUB (doublooncoin)','Token','Token WAX / émetteur doublooncoin','DOUB',array['DOUB'],'doublooncoin','https://waxblock.io/account/doublooncoin','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-wahahawahaha','DRAWER, LANA, ONEA (wahahawahaha)','Token','Token WAX / émetteur wahahawahaha','DRAWER',array['DRAWER','LANA','ONEA','ONEB','ONEC','REWARDS','VALVE','WAHAHA','PCOIN'],'wahahawahaha','https://waxblock.io/account/wahahawahaha','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-dreamfractn1','DREAM (dreamfractn1)','Token','Token WAX / émetteur dreamfractn1','DREAM',array['DREAM'],'dreamfractn1','https://waxblock.io/account/dreamfractn1','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-virtualdream','DREAM (virtualdream)','Token','Token WAX / émetteur virtualdream','DREAM',array['DREAM'],'virtualdream','https://waxblock.io/account/virtualdream','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-drylandgame1','DRY (drylandgame1)','Token','Token WAX / émetteur drylandgame1','DRY',array['DRY'],'drylandgame1','https://waxblock.io/account/drylandgame1','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-tempestgame1','DTEM, DTX, MMO (tempestgame1)','Token','Token WAX / émetteur tempestgame1','DTEM',array['DTEM','DTX','MMO','TMC','TMP'],'tempestgame1','https://waxblock.io/account/tempestgame1','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-darktokenscx','DTF, DTX (darktokenscx)','Token','Token WAX / émetteur darktokenscx','DTF',array['DTF','DTX'],'darktokenscx','https://waxblock.io/account/darktokenscx','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-sailorstoken','DUB, FUEL, WRECK (sailorstoken)','Token','Token WAX / émetteur sailorstoken','DUB',array['DUB','FUEL','WRECK','PST'],'sailorstoken','https://waxblock.io/account/sailorstoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-pixelducknft','DUCK (pixelducknft)','Token','Token WAX / émetteur pixelducknft','DUCK',array['DUCK'],'pixelducknft','https://waxblock.io/account/pixelducknft','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-funmangalaxy','DUNG, MADMAN (funmangalaxy)','Token','Token WAX / émetteur funmangalaxy','DUNG',array['DUNG','MADMAN'],'funmangalaxy','https://waxblock.io/account/funmangalaxy','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-dao-dust','DUSTDAO (dao.dust)','Token','Token WAX / émetteur dao.dust','DUSTDAO',array['DUSTDAO'],'dao.dust','https://waxblock.io/account/dao.dust','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-ebidsnftsets','EBI (ebidsnftsets)','Token','Token WAX / émetteur ebidsnftsets','EBI',array['EBI'],'ebidsnftsets','https://waxblock.io/account/ebidsnftsets','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-ecreditcoin1','ECR (ecreditcoin1)','Token','Token WAX / émetteur ecreditcoin1','ECR',array['ECR'],'ecreditcoin1','https://waxblock.io/account/ecreditcoin1','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-empireduelst','EDL (empireduelst)','Token','Token WAX / émetteur empireduelst','EDL',array['EDL'],'empireduelst','https://waxblock.io/account/empireduelst','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-da111ad-gm','EE (da111ad.gm)','Token','Token WAX / émetteur da111ad.gm','EE',array['EE'],'da111ad.gm','https://waxblock.io/account/da111ad.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-token-lh','EFS (token.lh)','Token','Token WAX / émetteur token.lh','EFS',array['EFS'],'token.lh','https://waxblock.io/account/token.lh','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-dcyctokeneos','EGG (dcyctokeneos)','Token','Token WAX / émetteur dcyctokeneos','EGG',array['EGG'],'dcyctokeneos','https://waxblock.io/account/dcyctokeneos','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-elementaltkn','ELG (elementaltkn)','Token','Token WAX / émetteur elementaltkn','ELG',array['ELG'],'elementaltkn','https://waxblock.io/account/elementaltkn','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-elvenworld11','ELW (elvenworld11)','Token','Token WAX / émetteur elvenworld11','ELW',array['ELW'],'elvenworld11','https://waxblock.io/account/elvenworld11','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-gobminerstkn','EMBER (gobminerstkn)','Token','Token WAX / émetteur gobminerstkn','EMBER',array['EMBER'],'gobminerstkn','https://waxblock.io/account/gobminerstkn','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-waxtokenemc2','EMC (waxtokenemc2)','Token','Token WAX / émetteur waxtokenemc2','EMC',array['EMC'],'waxtokenemc2','https://waxblock.io/account/waxtokenemc2','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-earlytokenss','EMT, EET (earlytokenss)','Token','Token WAX / émetteur earlytokenss','EMT',array['EMT','EET'],'earlytokenss','https://waxblock.io/account/earlytokenss','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-underwtrader','ENRG (underwtrader)','Token','Token WAX / émetteur underwtrader','ENRG',array['ENRG'],'underwtrader','https://waxblock.io/account/underwtrader','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-ibc-wt-eos','EOS (ibc.wt.eos)','Token','Token WAX / émetteur ibc.wt.eos','EOS',array['EOS'],'ibc.wt.eos','https://waxblock.io/account/ibc.wt.eos','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-eraworldcoin','ERB, ERE, ERO (eraworldcoin)','Token','Token WAX / émetteur eraworldcoin','ERB',array['ERB','ERE','ERO'],'eraworldcoin','https://waxblock.io/account/eraworldcoin','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-esbcontracts','ESB (esbcontracts)','Token','Token WAX / émetteur esbcontracts','ESB',array['ESB'],'esbcontracts','https://waxblock.io/account/esbcontracts','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-essentianova','ESB (essentianova)','Token','Token WAX / émetteur essentianova','ESB',array['ESB'],'essentianova','https://waxblock.io/account/essentianova','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-seventhtoken','ESSENCE (seventhtoken)','Token','Token WAX / émetteur seventhtoken','ESSENCE',array['ESSENCE'],'seventhtoken','https://waxblock.io/account/seventhtoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-token-worlds','EYE, KAV, MAG (token.worlds)','Token','Token WAX / émetteur token.worlds','EYE',array['EYE','KAV','MAG','NAR','NER','VEL'],'token.worlds','https://waxblock.io/account/token.worlds','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-davidsm-gm','FANG, VENOM (davidsm.gm)','Token','Token WAX / émetteur davidsm.gm','FANG',array['FANG','VENOM'],'davidsm.gm','https://waxblock.io/account/davidsm.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-ranchersbank','FARM, RANCH, RCOIN (ranchersbank)','Token','Token WAX / émetteur ranchersbank','FARM',array['FARM','RANCH','RCOIN','TOOL'],'ranchersbank','https://waxblock.io/account/ranchersbank','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-f-immersys','FATE, IREWARD (f.immersys)','Token','Token WAX / émetteur f.immersys','FATE',array['FATE','IREWARD'],'f.immersys','https://waxblock.io/account/f.immersys','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-factoriestok','FAWE, FAWG, FAWO (factoriestok)','Token','Token WAX / émetteur factoriestok','FAWE',array['FAWE','FAWG','FAWO','FAWS'],'factoriestok','https://waxblock.io/account/factoriestok','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-token-duel','FIGHT, TRAIN (token.duel)','Token','Token WAX / émetteur token.duel','FIGHT',array['FIGHT','TRAIN'],'token.duel','https://waxblock.io/account/token.duel','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-fjb-gm','FJB (fjb.gm)','Token','Token WAX / émetteur fjb.gm','FJB',array['FJB'],'fjb.gm','https://waxblock.io/account/fjb.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-fightlandtkn','FLC, FLCB, FLF (fightlandtkn)','Token','Token WAX / émetteur fightlandtkn','FLC',array['FLC','FLCB','FLF','FLG','FLK'],'fightlandtkn','https://waxblock.io/account/fightlandtkn','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-token-flex','FLEX, TXS (token.flex)','Token','Token WAX / émetteur token.flex','FLEX',array['FLEX','TXS'],'token.flex','https://waxblock.io/account/token.flex','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-jesteroc-gm','FLUID, FLUX (jesteroc.gm)','Token','Token WAX / émetteur jesteroc.gm','FLUID',array['FLUID','FLUX'],'jesteroc.gm','https://waxblock.io/account/jesteroc.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-farmwarstokn','FOFW, GOFW, WAFW (farmwarstokn)','Token','Token WAX / émetteur farmwarstokn','FOFW',array['FOFW','GOFW','WAFW','WOFW'],'farmwarstokn','https://waxblock.io/account/farmwarstokn','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-meme-pasha','FOOD, TNS (meme.pasha)','Token','Token WAX / émetteur meme.pasha','FOOD',array['FOOD','TNS'],'meme.pasha','https://waxblock.io/account/meme.pasha','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-theonlineinn','FOOD, HOUSE, PIZZA (theonlineinn)','Token','Token WAX / émetteur theonlineinn','FOOD',array['FOOD','HOUSE','PIZZA','QUAX','SHIT','SOUL'],'theonlineinn','https://waxblock.io/account/theonlineinn','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-fork-gm','FORK (fork.gm)','Token','Token WAX / émetteur fork.gm','FORK',array['FORK'],'fork.gm','https://waxblock.io/account/fork.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-apexcqntoken','FORT (apexcqntoken)','Token','Token WAX / émetteur apexcqntoken','FORT',array['FORT'],'apexcqntoken','https://waxblock.io/account/apexcqntoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-token-parsec','FRCT (token.parsec)','Token','Token WAX / émetteur token.parsec','FRCT',array['FRCT'],'token.parsec','https://waxblock.io/account/token.parsec','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-seafarmstake','FSFT, MSFT, TSFT (seafarmstake)','Token','Token WAX / émetteur seafarmstake','FSFT',array['FSFT','MSFT','TSFT'],'seafarmstake','https://waxblock.io/account/seafarmstake','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-fishingcoins','FSLC, FSLF, FSLS (fishingcoins)','Token','Token WAX / émetteur fishingcoins','FSLC',array['FSLC','FSLF','FSLS'],'fishingcoins','https://waxblock.io/account/fishingcoins','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-flaffytokens','GAC, WAC (flaffytokens)','Token','Token WAX / émetteur flaffytokens','GAC',array['GAC','WAC'],'flaffytokens','https://waxblock.io/account/flaffytokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-greybadtoken','GBC, GBF, GBM (greybadtoken)','Token','Token WAX / émetteur greybadtoken','GBC',array['GBC','GBF','GBM'],'greybadtoken','https://waxblock.io/account/greybadtoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-gciogamemint','GCM (gciogamemint)','Token','Token WAX / émetteur gciogamemint','GCM',array['GCM'],'gciogamemint','https://waxblock.io/account/gciogamemint','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-galaxycoins1','GCOIN (galaxycoins1)','Token','Token WAX / émetteur galaxycoins1','GCOIN',array['GCOIN'],'galaxycoins1','https://waxblock.io/account/galaxycoins1','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-galacticescp','GEAE, GEBO, GESR (galacticescp)','Token','Token WAX / émetteur galacticescp','GEAE',array['GEAE','GEBO','GESR','GET'],'galacticescp','https://waxblock.io/account/galacticescp','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-gemlandtoken','GEM, GLD, GLE (gemlandtoken)','Token','Token WAX / émetteur gemlandtoken','GEM',array['GEM','GLD','GLE','GLF','GLG','GLH','GLW'],'gemlandtoken','https://waxblock.io/account/gemlandtoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-gems-tycoon','GEM (gems.tycoon)','Token','Token WAX / émetteur gems.tycoon','GEM',array['GEM'],'gems.tycoon','https://waxblock.io/account/gems.tycoon','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-gemsstonesss','GEMS (gemsstonesss)','Token','Token WAX / émetteur gemsstonesss','GEMS',array['GEMS'],'gemsstonesss','https://waxblock.io/account/gemsstonesss','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-gemstokensmd','GEMS (gemstokensmd)','Token','Token WAX / émetteur gemstokensmd','GEMS',array['GEMS'],'gemstokensmd','https://waxblock.io/account/gemstokensmd','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-goldenhillsc','GHCOIN (goldenhillsc)','Token','Token WAX / émetteur goldenhillsc','GHCOIN',array['GHCOIN'],'goldenhillsc','https://waxblock.io/account/goldenhillsc','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-pupadventure','GHOST (pupadventure)','Token','Token WAX / émetteur pupadventure','GHOST',array['GHOST'],'pupadventure','https://waxblock.io/account/pupadventure','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-giveawaybots','GIFT (giveawaybots)','Token','Token WAX / émetteur giveawaybots','GIFT',array['GIFT'],'giveawaybots','https://waxblock.io/account/giveawaybots','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-gamingtokens','GLITCH (gamingtokens)','Token','Token WAX / émetteur gamingtokens','GLITCH',array['GLITCH'],'gamingtokens','https://waxblock.io/account/gamingtokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-galaktitoken','GLK (galaktitoken)','Token','Token WAX / émetteur galaktitoken','GLK',array['GLK'],'galaktitoken','https://waxblock.io/account/galaktitoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-knightfortkn','GLORY, HEROISM (knightfortkn)','Token','Token WAX / émetteur knightfortkn','GLORY',array['GLORY','HEROISM'],'knightfortkn','https://waxblock.io/account/knightfortkn','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-goldmandiotk','GMD, GME, GMF (goldmandiotk)','Token','Token WAX / émetteur goldmandiotk','GMD',array['GMD','GME','GMF','GMM'],'goldmandiotk','https://waxblock.io/account/goldmandiotk','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-godsnlegends','GNL (godsnlegends)','Token','Token WAX / émetteur godsnlegends','GNL',array['GNL'],'godsnlegends','https://waxblock.io/account/godsnlegends','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-gnokentokens','GNOKEN (gnokentokens)','Token','Token WAX / émetteur gnokentokens','GNOKEN',array['GNOKEN'],'gnokentokens','https://waxblock.io/account/gnokentokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-godsglorynft','GOD (godsglorynft)','Token','Token WAX / émetteur godsglorynft','GOD',array['GOD'],'godsglorynft','https://waxblock.io/account/godsglorynft','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-tehgodfather','GODFATH (tehgodfather)','Token','Token WAX / émetteur tehgodfather','GODFATH',array['GODFATH'],'tehgodfather','https://waxblock.io/account/tehgodfather','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-token-gods','GOK (token.gods)','Token','Token WAX / émetteur token.gods','GOK',array['GOK'],'token.gods','https://waxblock.io/account/token.gods','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-waxlandia-gm','GOLDIA, LANDIA (waxlandia.gm)','Token','Token WAX / émetteur waxlandia.gm','GOLDIA',array['GOLDIA','LANDIA'],'waxlandia.gm','https://waxblock.io/account/waxlandia.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-crittertoken','GOOZE, MOTIV (crittertoken)','Token','Token WAX / émetteur crittertoken','GOOZE',array['GOOZE','MOTIV'],'crittertoken','https://waxblock.io/account/crittertoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-t-unlinked','GRAIN, PLASMA, SHARP (t.unlinked)','Token','Token WAX / émetteur t.unlinked','GRAIN',array['GRAIN','PLASMA','SHARP'],'t.unlinked','https://waxblock.io/account/t.unlinked','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-fxpt-gm','GRAMS, OUNCES (fxpt.gm)','Token','Token WAX / émetteur fxpt.gm','GRAMS',array['GRAMS','OUNCES'],'fxpt.gm','https://waxblock.io/account/fxpt.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-jumbiedao-gm','GROTON, RGBITS (jumbiedao.gm)','Token','Token WAX / émetteur jumbiedao.gm','GROTON',array['GROTON','RGBITS'],'jumbiedao.gm','https://waxblock.io/account/jumbiedao.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-fglcrytpo152','GSTT (fglcrytpo152)','Token','Token WAX / émetteur fglcrytpo152','GSTT',array['GSTT'],'fglcrytpo152','https://waxblock.io/account/fglcrytpo152','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-elmamikbagir','HAMMY (elmamikbagir)','Token','Token WAX / émetteur elmamikbagir','HAMMY',array['HAMMY'],'elmamikbagir','https://waxblock.io/account/elmamikbagir','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-hamster','HAMSTER (hamster)','Token','Token WAX / émetteur hamster','HAMSTER',array['HAMSTER'],'hamster','https://waxblock.io/account/hamster','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-harris-xpx','HARRISX (harris.xpx)','Token','Token WAX / émetteur harris.xpx','HARRISX',array['HARRISX'],'harris.xpx','https://waxblock.io/account/harris.xpx','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-kushkings-gm','HAZE (kushkings.gm)','Token','Token WAX / émetteur kushkings.gm','HAZE',array['HAZE'],'kushkings.gm','https://waxblock.io/account/kushkings.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-coastertoken','HCFIX, HCFUN, HCVIBE (coastertoken)','Token','Token WAX / émetteur coastertoken','HCFIX',array['HCFIX','HCFUN','HCVIBE'],'coastertoken','https://waxblock.io/account/coastertoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-pinup24heels','HEELS (pinup24heels)','Token','Token WAX / émetteur pinup24heels','HEELS',array['HEELS'],'pinup24heels','https://waxblock.io/account/pinup24heels','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-drhemstokenx','HEMS (drhemstokenx)','Token','Token WAX / émetteur drhemstokenx','HEMS',array['HEMS'],'drhemstokenx','https://waxblock.io/account/drhemstokenx','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-itctokens321','HISS, SNAKEY, SUPLIFT (itctokens321)','Token','Token WAX / émetteur itctokens321','HISS',array['HISS','SNAKEY','SUPLIFT','WAXDOGE','WAXXLM','SNAKEX'],'itctokens321','https://waxblock.io/account/itctokens321','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-hisoesmartco','HIT (hisoesmartco)','Token','Token WAX / émetteur hisoesmartco','HIT',array['HIT'],'hisoesmartco','https://waxblock.io/account/hisoesmartco','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-roblyaushall','HOMIE (roblyaushall)','Token','Token WAX / émetteur roblyaushall','HOMIE',array['HOMIE'],'roblyaushall','https://waxblock.io/account/roblyaushall','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-nfthivetoken','HONEY (nfthivetoken)','Token','Token WAX / émetteur nfthivetoken','HONEY',array['HONEY'],'nfthivetoken','https://waxblock.io/account/nfthivetoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-gellerwill11','HOURS (gellerwill11)','Token','Token WAX / émetteur gellerwill11','HOURS',array['HOURS'],'gellerwill11','https://waxblock.io/account/gellerwill11','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-husky-gm','HOWL, MOON (husky.gm)','Token','Token WAX / émetteur husky.gm','HOWL',array['HOWL','MOON'],'husky.gm','https://waxblock.io/account/husky.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-hopiumtokenx','HPM (hopiumtokenx)','Token','Token WAX / émetteur hopiumtokenx','HPM',array['HPM'],'hopiumtokenx','https://waxblock.io/account/hopiumtokenx','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-horizonblock','HRZN (horizonblock)','Token','Token WAX / émetteur horizonblock','HRZN',array['HRZN'],'horizonblock','https://waxblock.io/account/horizonblock','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-hackerstoken','HWB (hackerstoken)','Token','Token WAX / émetteur hackerstoken','HWB',array['HWB'],'hackerstoken','https://waxblock.io/account/hackerstoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-stonerstoken','HYBRID, INDICA, SATIVA (stonerstoken)','Token','Token WAX / émetteur stonerstoken','HYBRID',array['HYBRID','INDICA','SATIVA'],'stonerstoken','https://waxblock.io/account/stonerstoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-tokenalchemy','IAA (tokenalchemy)','Token','Token WAX / émetteur tokenalchemy','IAA',array['IAA'],'tokenalchemy','https://waxblock.io/account/tokenalchemy','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-waxdaosynths','ICEK, LTBRONZ, LTBRTON (waxdaosynths)','Token','Token WAX / émetteur waxdaosynths','ICEK',array['ICEK','LTBRONZ','LTBRTON','PASTAQA','RUGPULL','SCAMMED','SHADE','WAXITA','LPBURNR','LTBRXIO','MINUTE','PHEONIX','WAXWINP','WINPWUF','WNGBROK','ZIOAQUA'],'waxdaosynths','https://waxblock.io/account/waxdaosynths','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-theiconical1','ICONI (theiconical1)','Token','Token WAX / émetteur theiconical1','ICONI',array['ICONI'],'theiconical1','https://waxblock.io/account/theiconical1','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-joshuanicsan','IF, IA, IB (joshuanicsan)','Token','Token WAX / émetteur joshuanicsan','IF',array['IF','IA','IB','IC','ID','IE'],'joshuanicsan','https://waxblock.io/account/joshuanicsan','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-stabletokens','INDEX (stabletokens)','Token','Token WAX / émetteur stabletokens','INDEX',array['INDEX'],'stabletokens','https://waxblock.io/account/stabletokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-qvnwnfqcd-gm','IOTAN (qvnwnfqcd.gm)','Token','Token WAX / émetteur qvnwnfqcd.gm','IOTAN',array['IOTAN'],'qvnwnfqcd.gm','https://waxblock.io/account/qvnwnfqcd.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-ipfipfipfipf','IPF (ipfipfipfipf)','Token','Token WAX / émetteur ipfipfipfipf','IPF',array['IPF'],'ipfipfipfipf','https://waxblock.io/account/ipfipfipfipf','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-bayjewels-gm','JEWELS (bayjewels.gm)','Token','Token WAX / émetteur bayjewels.gm','JEWELS',array['JEWELS'],'bayjewels.gm','https://waxblock.io/account/bayjewels.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-thejitzcoins','JITZ (thejitzcoins)','Token','Token WAX / émetteur thejitzcoins','JITZ',array['JITZ'],'thejitzcoins','https://waxblock.io/account/thejitzcoins','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-tokenstokens','JUAN, VIRTUAL (tokenstokens)','Token','Token WAX / émetteur tokenstokens','JUAN',array['JUAN','VIRTUAL'],'tokenstokens','https://waxblock.io/account/tokenstokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-kalpataru-gm','KALPGBP, KALPWAX (kalpataru.gm)','Token','Token WAX / émetteur kalpataru.gm','KALPGBP',array['KALPGBP','KALPWAX'],'kalpataru.gm','https://waxblock.io/account/kalpataru.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-theonlykarma','KARMA (theonlykarma)','Token','Token WAX / émetteur theonlykarma','KARMA',array['KARMA'],'theonlykarma','https://waxblock.io/account/theonlykarma','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-unit-gm','KASH, NET (unit.gm)','Token','Token WAX / émetteur unit.gm','KASH',array['KASH','NET'],'unit.gm','https://waxblock.io/account/unit.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-kolobokbucks','KBUCKS (kolobokbucks)','Token','Token WAX / émetteur kolobokbucks','KBUCKS',array['KBUCKS'],'kolobokbucks','https://waxblock.io/account/kolobokbucks','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-kingdomswapp','KCF, KCG, KCS (kingdomswapp)','Token','Token WAX / émetteur kingdomswapp','KCF',array['KCF','KCG','KCS','KCT','KCW'],'kingdomswapp','https://waxblock.io/account/kingdomswapp','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-orchidtokens','KEIKI (orchidtokens)','Token','Token WAX / émetteur orchidtokens','KEIKI',array['KEIKI'],'orchidtokens','https://waxblock.io/account/orchidtokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-cryptojarcc1','KIJO, PWPS, TWIMPS (cryptojarcc1)','Token','Token WAX / émetteur cryptojarcc1','KIJO',array['KIJO','PWPS','TWIMPS'],'cryptojarcc1','https://waxblock.io/account/cryptojarcc1','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-kmex-gm','KMEX (kmex.gm)','Token','Token WAX / émetteur kmex.gm','KMEX',array['KMEX'],'kmex.gm','https://waxblock.io/account/kmex.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-landbox-gm','LANBX (landbox.gm)','Token','Token WAX / émetteur landbox.gm','LANBX',array['LANBX'],'landbox.gm','https://waxblock.io/account/landbox.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-glasshousesy','LEAF (glasshousesy)','Token','Token WAX / émetteur glasshousesy','LEAF',array['LEAF'],'glasshousesy','https://waxblock.io/account/glasshousesy','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-lhc-gm','LIGHT (lhc.gm)','Token','Token WAX / émetteur lhc.gm','LIGHT',array['LIGHT'],'lhc.gm','https://waxblock.io/account/lhc.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-tkn','LILCASH (tkn)','Token','Token WAX / émetteur tkn','LILCASH',array['LILCASH'],'tkn','https://waxblock.io/account/tkn','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-token-limbo','LIMBO (token.limbo)','Token','Token WAX / émetteur token.limbo','LIMBO',array['LIMBO'],'token.limbo','https://waxblock.io/account/token.limbo','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-mega','LIQUID, MEGA (mega)','Token','Token WAX / émetteur mega','LIQUID',array['LIQUID','MEGA'],'mega','https://waxblock.io/account/mega','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-legendstoken','LON, TLON (legendstoken)','Token','Token WAX / émetteur legendstoken','LON',array['LON','TLON'],'legendstoken','https://waxblock.io/account/legendstoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-lorenzino-gm','LORY (lorenzino.gm)','Token','Token WAX / émetteur lorenzino.gm','LORY',array['LORY'],'lorenzino.gm','https://waxblock.io/account/lorenzino.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-hodlmoon-gm','LOST (hodlmoon.gm)','Token','Token WAX / émetteur hodlmoon.gm','LOST',array['LOST'],'hodlmoon.gm','https://waxblock.io/account/hodlmoon.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-brsketchart1','LOVE, QUACK, SKART (brsketchart1)','Token','Token WAX / émetteur brsketchart1','LOVE',array['LOVE','QUACK','SKART'],'brsketchart1','https://waxblock.io/account/brsketchart1','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-machtokenmgt','MACH (machtokenmgt)','Token','Token WAX / émetteur machtokenmgt','MACH',array['MACH'],'machtokenmgt','https://waxblock.io/account/machtokenmgt','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-magictokensc','MAGIC (magictokensc)','Token','Token WAX / émetteur magictokensc','MAGIC',array['MAGIC'],'magictokensc','https://waxblock.io/account/magictokensc','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-tribalbooksm','MANA (tribalbooksm)','Token','Token WAX / émetteur tribalbooksm','MANA',array['MANA'],'tribalbooksm','https://waxblock.io/account/tribalbooksm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-mbgr','MBGR (mbgr)','Token','Token WAX / émetteur mbgr','MBGR',array['MBGR'],'mbgr','https://waxblock.io/account/mbgr','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-mbattletoken','MBT (mbattletoken)','Token','Token WAX / émetteur mbattletoken','MBT',array['MBT'],'mbattletoken','https://waxblock.io/account/mbattletoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-tokenlandsmc','MCOIN (tokenlandsmc)','Token','Token WAX / émetteur tokenlandsmc','MCOIN',array['MCOIN'],'tokenlandsmc','https://waxblock.io/account/tokenlandsmc','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-meowtcgtoken','MEOW (meowtcgtoken)','Token','Token WAX / émetteur meowtcgtoken','MEOW',array['MEOW'],'meowtcgtoken','https://waxblock.io/account/meowtcgtoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-metaswapcoin','METAA (metaswapcoin)','Token','Token WAX / émetteur metaswapcoin','METAA',array['METAA'],'metaswapcoin','https://waxblock.io/account/metaswapcoin','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-monkeybored1','MNK (monkeybored1)','Token','Token WAX / émetteur monkeybored1','MNK',array['MNK'],'monkeybored1','https://waxblock.io/account/monkeybored1','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-monkeystoken','MNKY (monkeystoken)','Token','Token WAX / émetteur monkeystoken','MNKY',array['MNKY'],'monkeystoken','https://waxblock.io/account/monkeystoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-nutritokenmb','MNT (nutritokenmb)','Token','Token WAX / émetteur nutritokenmb','MNT',array['MNT'],'nutritokenmb','https://waxblock.io/account/nutritokenmb','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-monstertoken','MOFI (monstertoken)','Token','Token WAX / émetteur monstertoken','MOFI',array['MOFI'],'monstertoken','https://waxblock.io/account/monstertoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-moo-cow','MOO (moo.cow)','Token','Token WAX / émetteur moo.cow','MOO',array['MOO'],'moo.cow','https://waxblock.io/account/moo.cow','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-monstatokens','MOWA (monstatokens)','Token','Token WAX / émetteur monstatokens','MOWA',array['MOWA'],'monstatokens','https://waxblock.io/account/monstatokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-microfinance','MPX (microfinance)','Token','Token WAX / émetteur microfinance','MPX',array['MPX'],'microfinance','https://waxblock.io/account/microfinance','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-mrptokenprod','MRB, MRP (mrptokenprod)','Token','Token WAX / émetteur mrptokenprod','MRB',array['MRB','MRP'],'mrptokenprod','https://waxblock.io/account/mrptokenprod','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-myraduntoken','MSCRAPS, MYRA, MYRIAD (myraduntoken)','Token','Token WAX / émetteur myraduntoken','MSCRAPS',array['MSCRAPS','MYRA','MYRIAD'],'myraduntoken','https://waxblock.io/account/myraduntoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-miningvoxelt','MVT (miningvoxelt)','Token','Token WAX / émetteur miningvoxelt','MVT',array['MVT'],'miningvoxelt','https://waxblock.io/account/miningvoxelt','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-modernworldt','MWM (modernworldt)','Token','Token WAX / émetteur modernworldt','MWM',array['MWM'],'modernworldt','https://waxblock.io/account/modernworldt','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-mysteriouspj','MYSP (mysteriouspj)','Token','Token WAX / émetteur mysteriouspj','MYSP',array['MYSP'],'mysteriouspj','https://waxblock.io/account/mysteriouspj','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-spectrumnfts','NFGC (spectrumnfts)','Token','Token WAX / émetteur spectrumnfts','NFGC',array['NFGC'],'spectrumnfts','https://waxblock.io/account/spectrumnfts','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-mynameislove','NFTDEAL, PLAYER, TNT (mynameislove)','Token','Token WAX / émetteur mynameislove','NFTDEAL',array['NFTDEAL','PLAYER','TNT'],'mynameislove','https://waxblock.io/account/mynameislove','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-blckmgic-gm','NFX, NFXCOIN (blckmgic.gm)','Token','Token WAX / émetteur blckmgic.gm','NFX',array['NFX','NFXCOIN'],'blckmgic.gm','https://waxblock.io/account/blckmgic.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-odyssey-gm','NIMA (odyssey.gm)','Token','Token WAX / émetteur odyssey.gm','NIMA',array['NIMA'],'odyssey.gm','https://waxblock.io/account/odyssey.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-nkfactorytkn','NKFE, NKFL, NKFR (nkfactorytkn)','Token','Token WAX / émetteur nkfactorytkn','NKFE',array['NKFE','NKFL','NKFR'],'nkfactorytkn','https://waxblock.io/account/nkfactorytkn','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-noagametoken','NOA (noagametoken)','Token','Token WAX / émetteur noagametoken','NOA',array['NOA'],'noagametoken','https://waxblock.io/account/noagametoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-rudrikwax-gm','NOKRDK (rudrikwax.gm)','Token','Token WAX / émetteur rudrikwax.gm','NOKRDK',array['NOKRDK'],'rudrikwax.gm','https://waxblock.io/account/rudrikwax.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-luminascoins','NOLA (luminascoins)','Token','Token WAX / émetteur luminascoins','NOLA',array['NOLA'],'luminascoins','https://waxblock.io/account/luminascoins','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-fvalereserve','NOVUM (fvalereserve)','Token','Token WAX / émetteur fvalereserve','NOVUM',array['NOVUM'],'fvalereserve','https://waxblock.io/account/fvalereserve','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-nrgsyndicate','NRG (nrgsyndicate)','Token','Token WAX / émetteur nrgsyndicate','NRG',array['NRG'],'nrgsyndicate','https://waxblock.io/account/nrgsyndicate','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-nerdworldwar','NWW (nerdworldwar)','Token','Token WAX / émetteur nerdworldwar','NWW',array['NWW'],'nerdworldwar','https://waxblock.io/account/nerdworldwar','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-olivelandtok','OLV (olivelandtok)','Token','Token WAX / émetteur olivelandtok','OLV',array['OLV'],'olivelandtok','https://waxblock.io/account/olivelandtok','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-ontontoken12','ONTOKEN (ontontoken12)','Token','Token WAX / émetteur ontontoken12','ONTOKEN',array['ONTOKEN'],'ontontoken12','https://waxblock.io/account/ontontoken12','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-waxonyxtoken','ONYX (waxonyxtoken)','Token','Token WAX / émetteur waxonyxtoken','ONYX',array['ONYX'],'waxonyxtoken','https://waxblock.io/account/waxonyxtoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-orocketsgame','ORC, ORD, ORE (orocketsgame)','Token','Token WAX / émetteur orocketsgame','ORC',array['ORC','ORD','ORE','ORM'],'orocketsgame','https://waxblock.io/account/orocketsgame','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-madmanspool1','OSM (madmanspool1)','Token','Token WAX / émetteur madmanspool1','OSM',array['OSM'],'madmanspool1','https://waxblock.io/account/madmanspool1','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-masterowlwax','OWLZ (masterowlwax)','Token','Token WAX / émetteur masterowlwax','OWLZ',array['OWLZ'],'masterowlwax','https://waxblock.io/account/masterowlwax','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-pacoca131313','PACOCA (pacoca131313)','Token','Token WAX / émetteur pacoca131313','PACOCA',array['PACOCA'],'pacoca131313','https://waxblock.io/account/pacoca131313','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-pawcoinwax11','PAWCOIN (pawcoinwax11)','Token','Token WAX / émetteur pawcoinwax11','PAWCOIN',array['PAWCOIN'],'pawcoinwax11','https://waxblock.io/account/pawcoinwax11','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-2ro4y-c-wam','PEAS (2ro4y.c.wam)','Token','Token WAX / émetteur 2ro4y.c.wam','PEAS',array['PEAS'],'2ro4y.c.wam','https://waxblock.io/account/2ro4y.c.wam','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-t-lefthouse','PEPE, TSS (t.lefthouse)','Token','Token WAX / émetteur t.lefthouse','PEPE',array['PEPE','TSS'],'t.lefthouse','https://waxblock.io/account/t.lefthouse','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-2gpbk-wam','PEPPER, SAUCE (2gpbk.wam)','Token','Token WAX / émetteur 2gpbk.wam','PEPPER',array['PEPPER','SAUCE'],'2gpbk.wam','https://waxblock.io/account/2gpbk.wam','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-worldwargtok','PETRI (worldwargtok)','Token','Token WAX / émetteur worldwargtok','PETRI',array['PETRI'],'worldwargtok','https://waxblock.io/account/worldwargtok','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-cyberpixnfts','PIX (cyberpixnfts)','Token','Token WAX / émetteur cyberpixnfts','PIX',array['PIX'],'cyberpixnfts','https://waxblock.io/account/cyberpixnfts','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-polyplayrwds','PLAYR (polyplayrwds)','Token','Token WAX / émetteur polyplayrwds','PLAYR',array['PLAYR'],'polyplayrwds','https://waxblock.io/account/polyplayrwds','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-pocketminers','POCKET (pocketminers)','Token','Token WAX / émetteur pocketminers','POCKET',array['POCKET'],'pocketminers','https://waxblock.io/account/pocketminers','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-pollpollpoll','POLL (pollpollpoll)','Token','Token WAX / émetteur pollpollpoll','POLL',array['POLL'],'pollpollpoll','https://waxblock.io/account/pollpollpoll','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-stonedtokens','POUNDSW (stonedtokens)','Token','Token WAX / émetteur stonedtokens','POUNDSW',array['POUNDSW'],'stonedtokens','https://waxblock.io/account/stonedtokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-profit-kid','PROFIT (profit.kid)','Token','Token WAX / émetteur profit.kid','PROFIT',array['PROFIT'],'profit.kid','https://waxblock.io/account/profit.kid','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-dayakorigins','PTK (dayakorigins)','Token','Token WAX / émetteur dayakorigins','PTK',array['PTK'],'dayakorigins','https://waxblock.io/account/dayakorigins','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-bottleofsoap','PUFT (bottleofsoap)','Token','Token WAX / émetteur bottleofsoap','PUFT',array['PUFT'],'bottleofsoap','https://waxblock.io/account/bottleofsoap','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-pumpkinpatch','PUMPKIN (pumpkinpatch)','Token','Token WAX / émetteur pumpkinpatch','PUMPKIN',array['PUMPKIN'],'pumpkinpatch','https://waxblock.io/account/pumpkinpatch','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-token-puzzlr','PUZZLR (token.puzzlr)','Token','Token WAX / émetteur token.puzzlr','PUZZLR',array['PUZZLR'],'token.puzzlr','https://waxblock.io/account/token.puzzlr','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-professorwax','PWAX (professorwax)','Token','Token WAX / émetteur professorwax','PWAX',array['PWAX'],'professorwax','https://waxblock.io/account/professorwax','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-waxartforall','PXF (waxartforall)','Token','Token WAX / émetteur waxartforall','PXF',array['PXF'],'waxartforall','https://waxblock.io/account/waxartforall','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-pixversetkns','PXN, PXSH (pixversetkns)','Token','Token WAX / émetteur pixversetkns','PXN',array['PXN','PXSH'],'pixversetkns','https://waxblock.io/account/pixversetkns','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-pixelracesmg','PXRS (pixelracesmg)','Token','Token WAX / émetteur pixelracesmg','PXRS',array['PXRS'],'pixelracesmg','https://waxblock.io/account/pixelracesmg','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-sanguoztoken','QIAN, YUAN, WEAPON (sanguoztoken)','Token','Token WAX / émetteur sanguoztoken','QIAN',array['QIAN','YUAN','WEAPON'],'sanguoztoken','https://waxblock.io/account/sanguoztoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-agmxo-wam','QKA, QKB, QKC (agmxo.wam)','Token','Token WAX / émetteur agmxo.wam','QKA',array['QKA','QKB','QKC','QKD','QKE','QQQCORE','QQQTEST','QQQWAX','ROOT','SWA','SWL','SWT','SWX','SWY','TTA','TTB','TTC','TTD','TTE','WAXA','WAXB','WAXC','WAXD','WDARE','WEXAMPL','WHODL','WLSW','WROOT','WTLM','WWDARE','YYA','YYB','YYC','YYD','YYE','YYF','YYG','YYR','YYS','YYT','YYV','YYW','YYX','YYY','YYZ','ZZWUF','USX','QQQUSDC','QQQWUF','ZZCORE','ZZSHIL','ZZSWA','ZZTLM','ZZUSD','ZZUSDA','ZZUSDB','ZZWAX'],'agmxo.wam','https://waxblock.io/account/agmxo.wam','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-aquaristatqt','QT (aquaristatqt)','Token','Token WAX / émetteur aquaristatqt','QT',array['QT'],'aquaristatqt','https://waxblock.io/account/aquaristatqt','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-collectwhale','RACOON (collectwhale)','Token','Token WAX / émetteur collectwhale','RACOON',array['RACOON'],'collectwhale','https://waxblock.io/account/collectwhale','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-radshroomers','RADS (radshroomers)','Token','Token WAX / émetteur radshroomers','RADS',array['RADS'],'radshroomers','https://waxblock.io/account/radshroomers','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-benbeckner52','RAIDD (benbeckner52)','Token','Token WAX / émetteur benbeckner52','RAIDD',array['RAIDD'],'benbeckner52','https://waxblock.io/account/benbeckner52','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-tokens-gm','RAIN, SNOW (tokens.gm)','Token','Token WAX / émetteur tokens.gm','RAIN',array['RAIN','SNOW'],'tokens.gm','https://waxblock.io/account/tokens.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-rarecitytokn','RARC (rarecitytokn)','Token','Token WAX / émetteur rarecitytokn','RARC',array['RARC'],'rarecitytokn','https://waxblock.io/account/rarecitytokn','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-galaxytoken1','RAREUM, XYTE (galaxytoken1)','Token','Token WAX / émetteur galaxytoken1','RAREUM',array['RAREUM','XYTE'],'galaxytoken1','https://waxblock.io/account/galaxytoken1','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-twmwaxcomics','RBIT (twmwaxcomics)','Token','Token WAX / émetteur twmwaxcomics','RBIT',array['RBIT'],'twmwaxcomics','https://waxblock.io/account/twmwaxcomics','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-reapers-gm','REAPER (reapers.gm)','Token','Token WAX / émetteur reapers.gm','REAPER',array['REAPER'],'reapers.gm','https://waxblock.io/account/reapers.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-bigblvd-gm','REFUEL (bigblvd.gm)','Token','Token WAX / émetteur bigblvd.gm','REFUEL',array['REFUEL'],'bigblvd.gm','https://waxblock.io/account/bigblvd.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-richymondayt','REN (richymondayt)','Token','Token WAX / émetteur richymondayt','REN',array['REN'],'richymondayt','https://waxblock.io/account/richymondayt','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-retrotokenss','RETRO (retrotokenss)','Token','Token WAX / émetteur retrotokenss','RETRO',array['RETRO'],'retrotokenss','https://waxblock.io/account/retrotokenss','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-token-rfox','RFOX (token.rfox)','Token','Token WAX / émetteur token.rfox','RFOX',array['RFOX'],'token.rfox','https://waxblock.io/account/token.rfox','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-therealjuans','RJUAN (therealjuans)','Token','Token WAX / émetteur therealjuans','RJUAN',array['RJUAN'],'therealjuans','https://waxblock.io/account/therealjuans','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-r4kzofficial','RKZ (r4kzofficial)','Token','Token WAX / émetteur r4kzofficial','RKZ',array['RKZ'],'r4kzofficial','https://waxblock.io/account/r4kzofficial','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-realmagnate1','RMG, RMI, RMO (realmagnate1)','Token','Token WAX / émetteur realmagnate1','RMG',array['RMG','RMI','RMO'],'realmagnate1','https://waxblock.io/account/realmagnate1','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-remixgamingx','RMX (remixgamingx)','Token','Token WAX / émetteur remixgamingx','RMX',array['RMX'],'remixgamingx','https://waxblock.io/account/remixgamingx','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-primerobucks','ROGUE (primerobucks)','Token','Token WAX / émetteur primerobucks','ROGUE',array['ROGUE'],'primerobucks','https://waxblock.io/account/primerobucks','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-token-rust','RUST (token.rust)','Token','Token WAX / émetteur token.rust','RUST',array['RUST'],'token.rust','https://waxblock.io/account/token.rust','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-yblrk-wam','RYP (yblrk.wam)','Token','Token WAX / émetteur yblrk.wam','RYP',array['RYP'],'yblrk.wam','https://waxblock.io/account/yblrk.wam','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-saschaahcsas','SASCHA (saschaahcsas)','Token','Token WAX / émetteur saschaahcsas','SASCHA',array['SASCHA'],'saschaahcsas','https://waxblock.io/account/saschaahcsas','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-spacecraftxt','SCIC, SCID, SCIW (spacecraftxt)','Token','Token WAX / émetteur spacecraftxt','SCIC',array['SCIC','SCID','SCIW'],'spacecraftxt','https://waxblock.io/account/spacecraftxt','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-terormonster','SCOIN, SCOINS, TERC (terormonster)','Token','Token WAX / émetteur terormonster','SCOIN',array['SCOIN','SCOINS','TERC','TERCOIN','TERCWAX','TEROR','TERORCO','TERORMO'],'terormonster','https://waxblock.io/account/terormonster','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-token-gene','SCRAP (token.gene)','Token','Token WAX / émetteur token.gene','SCRAP',array['SCRAP'],'token.gene','https://waxblock.io/account/token.gene','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-nightcitywax','SCRAPS, SKULL (nightcitywax)','Token','Token WAX / émetteur nightcitywax','SCRAPS',array['SCRAPS','SKULL'],'nightcitywax','https://waxblock.io/account/nightcitywax','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-darkcountryn','SDM (darkcountryn)','Token','Token WAX / émetteur darkcountryn','SDM',array['SDM'],'darkcountryn','https://waxblock.io/account/darkcountryn','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-applefactory','SEED (applefactory)','Token','Token WAX / émetteur applefactory','SEED',array['SEED'],'applefactory','https://waxblock.io/account/applefactory','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-moonstonestk','SELE (moonstonestk)','Token','Token WAX / émetteur moonstonestk','SELE',array['SELE'],'moonstonestk','https://waxblock.io/account/moonstonestk','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-nightclub-gm','SEXY, VENOM, WAXS (nightclub.gm)','Token','Token WAX / émetteur nightclub.gm','SEXY',array['SEXY','VENOM','WAXS'],'nightclub.gm','https://waxblock.io/account/nightclub.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-spacefarmtkn','SFT (spacefarmtkn)','Token','Token WAX / émetteur spacefarmtkn','SFT',array['SFT'],'spacefarmtkn','https://waxblock.io/account/spacefarmtkn','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-rebleoxtoken','SGMAYO, SHADOWS, WCHILI (rebleoxtoken)','Token','Token WAX / émetteur rebleoxtoken','SGMAYO',array['SGMAYO','SHADOWS','WCHILI'],'rebleoxtoken','https://waxblock.io/account/rebleoxtoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-swampshardss','SHARD (swampshardss)','Token','Token WAX / émetteur swampshardss','SHARD',array['SHARD'],'swampshardss','https://waxblock.io/account/swampshardss','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-ewni-c-wam','SHARKWO (.ewni.c.wam)','Token','Token WAX / émetteur .ewni.c.wam','SHARKWO',array['SHARKWO'],'.ewni.c.wam','https://waxblock.io/account/.ewni.c.wam','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-skatecoinwax','SKATE (skatecoinwax)','Token','Token WAX / émetteur skatecoinwax','SKATE',array['SKATE'],'skatecoinwax','https://waxblock.io/account/skatecoinwax','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-skunkytokens','SKUNKY (skunkytokens)','Token','Token WAX / émetteur skunkytokens','SKUNKY',array['SKUNKY'],'skunkytokens','https://waxblock.io/account/skunkytokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-slmgamescoin','SLM (slmgamescoin)','Token','Token WAX / émetteur slmgamescoin','SLM',array['SLM'],'slmgamescoin','https://waxblock.io/account/slmgamescoin','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-smsydigtlart','SMSY (smsydigtlart)','Token','Token WAX / émetteur smsydigtlart','SMSY',array['SMSY'],'smsydigtlart','https://waxblock.io/account/smsydigtlart','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-soulcontract','SOUL (soulcontract)','Token','Token WAX / émetteur soulcontract','SOUL',array['SOUL'],'soulcontract','https://waxblock.io/account/soulcontract','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-locker-gm','SPEED (locker.gm)','Token','Token WAX / émetteur locker.gm','SPEED',array['SPEED'],'locker.gm','https://waxblock.io/account/locker.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-spek-gm','SPEK (spek.gm)','Token','Token WAX / émetteur spek.gm','SPEK',array['SPEK'],'spek.gm','https://waxblock.io/account/spek.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-missionzerot','SPK (missionzerot)','Token','Token WAX / émetteur missionzerot','SPK',array['SPK'],'missionzerot','https://waxblock.io/account/missionzerot','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-simplemining','SPM (simplemining)','Token','Token WAX / émetteur simplemining','SPM',array['SPM'],'simplemining','https://waxblock.io/account/simplemining','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-spinniatoken','SPN (spinniatoken)','Token','Token WAX / émetteur spinniatoken','SPN',array['SPN'],'spinniatoken','https://waxblock.io/account/spinniatoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-earthblossom','SPORES (earthblossom)','Token','Token WAX / émetteur earthblossom','SPORES',array['SPORES'],'earthblossom','https://waxblock.io/account/earthblossom','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-rorgamenewtk','SSC, SSR, SSS (rorgamenewtk)','Token','Token WAX / émetteur rorgamenewtk','SSC',array['SSC','SSR','SSS'],'rorgamenewtk','https://waxblock.io/account/rorgamenewtk','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-waxdeerjc','STAG, GOLD, GRASS (waxdeerjc)','Token','Token WAX / émetteur waxdeerjc','STAG',array['STAG','GOLD','GRASS'],'waxdeerjc','https://waxblock.io/account/waxdeerjc','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-starcadiatok','STAR (starcadiatok)','Token','Token WAX / émetteur starcadiatok','STAR',array['STAR'],'starcadiatok','https://waxblock.io/account/starcadiatok','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-token-steak','STEAK (token.steak)','Token','Token WAX / émetteur token.steak','STEAK',array['STEAK'],'token.steak','https://waxblock.io/account/token.steak','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-waxsteaks-gm','STEAK (waxsteaks.gm)','Token','Token WAX / émetteur waxsteaks.gm','STEAK',array['STEAK'],'waxsteaks.gm','https://waxblock.io/account/waxsteaks.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-mysterytoken','STERY (mysterytoken)','Token','Token WAX / émetteur mysterytoken','STERY',array['STERY'],'mysterytoken','https://waxblock.io/account/mysterytoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-stonkcitytkn','STONKPT, SXP (stonkcitytkn)','Token','Token WAX / émetteur stonkcitytkn','STONKPT',array['STONKPT','SXP'],'stonkcitytkn','https://waxblock.io/account/stonkcitytkn','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-suntokenwaxp','SUN (suntokenwaxp)','Token','Token WAX / émetteur suntokenwaxp','SUN',array['SUN'],'suntokenwaxp','https://waxblock.io/account/suntokenwaxp','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-bon-er','SWL (bon.er)','Token','Token WAX / émetteur bon.er','SWL',array['SWL'],'bon.er','https://waxblock.io/account/bon.er','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-push-sx','SXCPU (push.sx)','Token','Token WAX / émetteur push.sx','SXCPU',array['SXCPU'],'push.sx','https://waxblock.io/account/push.sx','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-tokenlandstc','TCOIN (tokenlandstc)','Token','Token WAX / émetteur tokenlandstc','TCOIN',array['TCOIN'],'tokenlandstc','https://waxblock.io/account/tokenlandstc','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-tcptokenwax1','TCP (tcptokenwax1)','Token','Token WAX / émetteur tcptokenwax1','TCP',array['TCP'],'tcptokenwax1','https://waxblock.io/account/tcptokenwax1','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-tegridytoken','TGRD (tegridytoken)','Token','Token WAX / émetteur tegridytoken','TGRD',array['TGRD'],'tegridytoken','https://waxblock.io/account/tegridytoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-token-faded','THC (token.faded)','Token','Token WAX / émetteur token.faded','THC',array['THC'],'token.faded','https://waxblock.io/account/token.faded','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-twitchy1-gm','TIDE (twitchy1.gm)','Token','Token WAX / émetteur twitchy1.gm','TIDE',array['TIDE'],'twitchy1.gm','https://waxblock.io/account/twitchy1.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-tmdcwaxgame1','TMDC (tmdcwaxgame1)','Token','Token WAX / émetteur tmdcwaxgame1','TMDC',array['TMDC'],'tmdcwaxgame1','https://waxblock.io/account/tmdcwaxgame1','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-toc-century','TOCIUM (toc.century)','Token','Token WAX / émetteur toc.century','TOCIUM',array['TOCIUM'],'toc.century','https://waxblock.io/account/toc.century','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-tycoonstoken','TPG (tycoonstoken)','Token','Token WAX / émetteur tycoonstoken','TPG',array['TPG'],'tycoonstoken','https://waxblock.io/account/tycoonstoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-tradercoin12','TRADE (tradercoin12)','Token','Token WAX / émetteur tradercoin12','TRADE',array['TRADE'],'tradercoin12','https://waxblock.io/account/tradercoin12','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-trickyart-gm','TRICK (trickyart.gm)','Token','Token WAX / émetteur trickyart.gm','TRICK',array['TRICK'],'trickyart.gm','https://waxblock.io/account/trickyart.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-goldenharbor','TROPHY (goldenharbor)','Token','Token WAX / émetteur goldenharbor','TROPHY',array['TROPHY'],'goldenharbor','https://waxblock.io/account/goldenharbor','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-trump-xpx','TRUMPX (trump.xpx)','Token','Token WAX / émetteur trump.xpx','TRUMPX',array['TRUMPX'],'trump.xpx','https://waxblock.io/account/trump.xpx','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-trontrustcop','TRX (trontrustcop)','Token','Token WAX / émetteur trontrustcop','TRX',array['TRX'],'trontrustcop','https://waxblock.io/account/trontrustcop','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-lucas3333555','TSDM (lucas3333555)','Token','Token WAX / émetteur lucas3333555','TSDM',array['TSDM'],'lucas3333555','https://waxblock.io/account/lucas3333555','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-cryptoartes1','VART, VAL (cryptoartes1)','Token','Token WAX / émetteur cryptoartes1','VART',array['VART','VAL'],'cryptoartes1','https://waxblock.io/account/cryptoartes1','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-potheadz-gm','VIBEZ (potheadz.gm)','Token','Token WAX / émetteur potheadz.gm','VIBEZ',array['VIBEZ'],'potheadz.gm','https://waxblock.io/account/potheadz.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-viblumovietv','VIBLU (viblumovietv)','Token','Token WAX / émetteur viblumovietv','VIBLU',array['VIBLU'],'viblumovietv','https://waxblock.io/account/viblumovietv','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-voidlightvlt','VLC, VLM, VLSI (voidlightvlt)','Token','Token WAX / émetteur voidlightvlt','VLC',array['VLC','VLM','VLSI','VLT'],'voidlightvlt','https://waxblock.io/account/voidlightvlt','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-valora','VLR (valora)','Token','Token WAX / émetteur valora','VLR',array['VLR'],'valora','https://waxblock.io/account/valora','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-vintytokensx','VNTY (vintytokensx)','Token','Token WAX / émetteur vintytokensx','VNTY',array['VNTY'],'vintytokensx','https://waxblock.io/account/vintytokensx','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-onessusonwax','VOID (onessusonwax)','Token','Token WAX / émetteur onessusonwax','VOID',array['VOID'],'onessusonwax','https://waxblock.io/account/onessusonwax','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-jungleduckak','WAFFLE (jungleduckak)','Token','Token WAX / émetteur jungleduckak','WAFFLE',array['WAFFLE'],'jungleduckak','https://waxblock.io/account/jungleduckak','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-simplebridge','WAMP (simplebridge)','Token','Token WAX / émetteur simplebridge','WAMP',array['WAMP'],'simplebridge','https://waxblock.io/account/simplebridge','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-mdcryptonfts','WAXDAO, WOJAK (mdcryptonfts)','Token','Token WAX / émetteur mdcryptonfts','WAXDAO',array['WAXDAO','WOJAK'],'mdcryptonfts','https://waxblock.io/account/mdcryptonfts','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-waxgiveaway2','WAXDROP (waxgiveaway2)','Token','Token WAX / émetteur waxgiveaway2','WAXDROP',array['WAXDROP'],'waxgiveaway2','https://waxblock.io/account/waxgiveaway2','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-wrpgame-gm','WAXRC (wrpgame.gm)','Token','Token WAX / émetteur wrpgame.gm','WAXRC',array['WAXRC'],'wrpgame.gm','https://waxblock.io/account/wrpgame.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-weedborncoin','WBC (weedborncoin)','Token','Token WAX / émetteur weedborncoin','WBC',array['WBC'],'weedborncoin','https://waxblock.io/account/weedborncoin','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-weedborntokn','WBX (weedborntokn)','Token','Token WAX / émetteur weedborntokn','WBX',array['WBX'],'weedborntokn','https://waxblock.io/account/weedborntokn','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-antelopcache','WCACHE (antelopcache)','Token','Token WAX / émetteur antelopcache','WCACHE',array['WCACHE'],'antelopcache','https://waxblock.io/account/antelopcache','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-tokenswardor','WDC (tokenswardor)','Token','Token WAX / émetteur tokenswardor','WDC',array['WDC'],'tokenswardor','https://waxblock.io/account/tokenswardor','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-warforzvault','WFSLV (warforzvault)','Token','Token WAX / émetteur warforzvault','WFSLV',array['WFSLV'],'warforzvault','https://waxblock.io/account/warforzvault','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-kawaiievgame','WIST (kawaiievgame)','Token','Token WAX / émetteur kawaiievgame','WIST',array['WIST'],'kawaiievgame','https://waxblock.io/account/kawaiievgame','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-waxpnftgames','WNG (waxpnftgames)','Token','Token WAX / émetteur waxpnftgames','WNG',array['WNG'],'waxpnftgames','https://waxblock.io/account/waxpnftgames','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-worldventure','WOA (worldventure)','Token','Token WAX / émetteur worldventure','WOA',array['WOA'],'worldventure','https://waxblock.io/account/worldventure','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-edosari52213','WOMB (edosari52213)','Token','Token WAX / émetteur edosari52213','WOMB',array['WOMB'],'edosari52213','https://waxblock.io/account/edosari52213','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-dogzillawoof','WOOF (dogzillawoof)','Token','Token WAX / émetteur dogzillawoof','WOOF',array['WOOF'],'dogzillawoof','https://waxblock.io/account/dogzillawoof','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-warspacefund','WSF, WSG, WSS (warspacefund)','Token','Token WAX / émetteur warspacefund','WSF',array['WSF','WSG','WSS','WSW'],'warspacefund','https://waxblock.io/account/warspacefund','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-wtixtokenblo','WTIX (wtixtokenblo)','Token','Token WAX / émetteur wtixtokenblo','WTIX',array['WTIX'],'wtixtokenblo','https://waxblock.io/account/wtixtokenblo','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-degenpirates','WXBOOTY (degenpirates)','Token','Token WAX / émetteur degenpirates','WXBOOTY',array['WXBOOTY'],'degenpirates','https://waxblock.io/account/degenpirates','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-hiddengemsss','XGEMS (hiddengemsss)','Token','Token WAX / émetteur hiddengemsss','XGEMS',array['XGEMS'],'hiddengemsss','https://waxblock.io/account/hiddengemsss','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-xparty','XP, XPX (xparty)','Token','Token WAX / émetteur xparty','XP',array['XP','XPX'],'xparty','https://waxblock.io/account/xparty','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-yetibuddies1','YGT, YST, YWT (yetibuddies1)','Token','Token WAX / émetteur yetibuddies1','YGT',array['YGT','YST','YWT','YETI'],'yetibuddies1','https://waxblock.io/account/yetibuddies1','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-zombiecointk','ZBC, ZBF, ZBW (zombiecointk)','Token','Token WAX / émetteur zombiecointk','ZBC',array['ZBC','ZBF','ZBW'],'zombiecointk','https://waxblock.io/account/zombiecointk','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-zlivtokennew','ZLIV (zlivtokennew)','Token','Token WAX / émetteur zlivtokennew','ZLIV',array['ZLIV'],'zlivtokennew','https://waxblock.io/account/zlivtokennew','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-zombietokens','ZOMB (zombietokens)','Token','Token WAX / émetteur zombietokens','ZOMB',array['ZOMB'],'zombietokens','https://waxblock.io/account/zombietokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-bellafactory','BELLA (bellafactory)','Token','Token WAX / émetteur bellafactory','BELLA',array['BELLA'],'bellafactory','https://waxblock.io/account/bellafactory','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-lptoken-box','BOXT, BOXA, BOXAC (lptoken.box)','Token','Token WAX / émetteur lptoken.box','BOXT',array['BOXT','BOXA','BOXAC','BOXBA','BOXIE','BOXKC'],'lptoken.box','https://waxblock.io/account/lptoken.box','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-battletokenz','BTZ (battletokenz)','Token','Token WAX / émetteur battletokenz','BTZ',array['BTZ'],'battletokenz','https://waxblock.io/account/battletokenz','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-bitracetoken','DRIFT (bitracetoken)','Token','Token WAX / émetteur bitracetoken','DRIFT',array['DRIFT'],'bitracetoken','https://waxblock.io/account/bitracetoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-junglecatcat','JCC (junglecatcat)','Token','Token WAX / émetteur junglecatcat','JCC',array['JCC'],'junglecatcat','https://waxblock.io/account/junglecatcat','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-themeaderyio','MEAD (themeaderyio)','Token','Token WAX / émetteur themeaderyio','MEAD',array['MEAD'],'themeaderyio','https://waxblock.io/account/themeaderyio','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-superfstoken','SFG (superfstoken)','Token','Token WAX / émetteur superfstoken','SFG',array['SFG'],'superfstoken','https://waxblock.io/account/superfstoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-yvzf55ngm-gm','TEC (yvzf55ngm.gm)','Token','Token WAX / émetteur yvzf55ngm.gm','TEC',array['TEC'],'yvzf55ngm.gm','https://waxblock.io/account/yvzf55ngm.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-theld2coinio','XLDZ (theld2coinio)','Token','Token WAX / émetteur theld2coinio','XLDZ',array['XLDZ'],'theld2coinio','https://waxblock.io/account/theld2coinio','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-hometowncoin','HTC (hometowncoin)','Token','Token WAX / émetteur hometowncoin','HTC',array['HTC'],'hometowncoin','https://waxblock.io/account/hometowncoin','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-memewaxtoken','MEME (memewaxtoken)','Token','Token WAX / émetteur memewaxtoken','MEME',array['MEME'],'memewaxtoken','https://waxblock.io/account/memewaxtoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-marketadmins','MNFT (marketadmins)','Token','Token WAX / émetteur marketadmins','MNFT',array['MNFT'],'marketadmins','https://waxblock.io/account/marketadmins','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-zodarkrealms','MYTHR (zodarkrealms)','Token','Token WAX / émetteur zodarkrealms','MYTHR',array['MYTHR'],'zodarkrealms','https://waxblock.io/account/zodarkrealms','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-ea-xk-wam','PPG (ea.xk.wam)','Token','Token WAX / émetteur ea.xk.wam','PPG',array['PPG'],'ea.xk.wam','https://waxblock.io/account/ea.xk.wam','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-farmerrealms','REALM (farmerrealms)','Token','Token WAX / émetteur farmerrealms','REALM',array['REALM'],'farmerrealms','https://waxblock.io/account/farmerrealms','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-shadovvtoken','SDF (shadovvtoken)','Token','Token WAX / émetteur shadovvtoken','SDF',array['SDF'],'shadovvtoken','https://waxblock.io/account/shadovvtoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-brawlersnfts','BLT (brawlersnfts)','Token','Token WAX / émetteur brawlersnfts','BLT',array['BLT'],'brawlersnfts','https://waxblock.io/account/brawlersnfts','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-xpressive111','PCV (xpressive111)','Token','Token WAX / émetteur xpressive111','PCV',array['PCV'],'xpressive111','https://waxblock.io/account/xpressive111','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-apocalyptics','APOC (apocalyptics)','Token','Token WAX / émetteur apocalyptics','APOC',array['APOC'],'apocalyptics','https://waxblock.io/account/apocalyptics','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-waxthanhdat1','APPLE, NOKIA (waxthanhdat1)','Token','Token WAX / émetteur waxthanhdat1','APPLE',array['APPLE','NOKIA'],'waxthanhdat1','https://waxblock.io/account/waxthanhdat1','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-atomictokens','ATOM (atomictokens)','Token','Token WAX / émetteur atomictokens','ATOM',array['ATOM'],'atomictokens','https://waxblock.io/account/atomictokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-tokenanimal1','AWC (tokenanimal1)','Token','Token WAX / émetteur tokenanimal1','AWC',array['AWC'],'tokenanimal1','https://waxblock.io/account/tokenanimal1','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-awesomemoney','AWSM (awesomemoney)','Token','Token WAX / émetteur awesomemoney','AWSM',array['AWSM'],'awesomemoney','https://waxblock.io/account/awesomemoney','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-azuriumtoken','AZURIUM (azuriumtoken)','Token','Token WAX / émetteur azuriumtoken','AZURIUM',array['AZURIUM'],'azuriumtoken','https://waxblock.io/account/azuriumtoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-pack-worlds','BASE, LAND, PROMO (pack.worlds)','Token','Token WAX / émetteur pack.worlds','BASE',array['BASE','LAND','PROMO','RARE'],'pack.worlds','https://waxblock.io/account/pack.worlds','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-zxvgs-wam','BCARS, BOKI (zxvgs.wam)','Token','Token WAX / émetteur zxvgs.wam','BCARS',array['BCARS','BOKI'],'zxvgs.wam','https://waxblock.io/account/zxvgs.wam','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-beertokenwax','BEER (beertokenwax)','Token','Token WAX / émetteur beertokenwax','BEER',array['BEER'],'beertokenwax','https://waxblock.io/account/beertokenwax','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-loopbttokens','BLD, BLG, BLS (loopbttokens)','Token','Token WAX / émetteur loopbttokens','BLD',array['BLD','BLG','BLS'],'loopbttokens','https://waxblock.io/account/loopbttokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-blokchainrpg','BONE, GOLD, HPPOT (blokchainrpg)','Token','Token WAX / émetteur blokchainrpg','BONE',array['BONE','GOLD','HPPOT','IRNWOOD','PELT','RBTMEAT','SHELL','SLIME'],'blokchainrpg','https://waxblock.io/account/blokchainrpg','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-dyoq4-c-wam','BOOKA, BOOKB, BOOKC (dyoq4.c.wam)','Token','Token WAX / émetteur dyoq4.c.wam','BOOKA',array['BOOKA','BOOKB','BOOKC','BOOKD','BOTTLEA','BOTTLEB','BOTTLEC','BOTTLED','BOTTLEE','BOTTLEF','BOTTLEG','BOTTLEH','CHAI','COALA','COALB','COALC','COALD','COALE','EOSA','EOSB','FAKE','FREE','GIGGITY','HELP','HELPP','INDEX','KIGER','LAPTOPA','LAPTOPB','LAPTOPC','LAPTOPD','LETTERA','LETTERB','LETTERC','LETTERD','LIGHT','LOGSMTH','MONK','NIKOAVA','REVIVIE','ROOT','SLEEP','TEA','TIGER','TREE','TRENCH','TRUNK','WIGER'],'dyoq4.c.wam','https://waxblock.io/account/dyoq4.c.wam','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-openbrmwax11','BRM (openbrmwax11)','Token','Token WAX / émetteur openbrmwax11','BRM',array['BRM'],'openbrmwax11','https://waxblock.io/account/openbrmwax11','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-bigsteppa-gm','BST (bigsteppa.gm)','Token','Token WAX / émetteur bigsteppa.gm','BST',array['BST'],'bigsteppa.gm','https://waxblock.io/account/bigsteppa.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-waxbettokens','BTC, TRX (waxbettokens)','Token','Token WAX / émetteur waxbettokens','BTC',array['BTC','TRX'],'waxbettokens','https://waxblock.io/account/waxbettokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-potmonstr-gm','CBTZ (potmonstr.gm)','Token','Token WAX / émetteur potmonstr.gm','CBTZ',array['CBTZ'],'potmonstr.gm','https://waxblock.io/account/potmonstr.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-cryptofarmst','CFB, CFE, CFP (cryptofarmst)','Token','Token WAX / émetteur cryptofarmst','CFB',array['CFB','CFE','CFP'],'cryptofarmst','https://waxblock.io/account/cryptofarmst','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-cfcfightcats','CFC (cfcfightcats)','Token','Token WAX / émetteur cfcfightcats','CFC',array['CFC'],'cfcfightcats','https://waxblock.io/account/cfcfightcats','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-seeds-pet','CHIA (seeds.pet)','Token','Token WAX / émetteur seeds.pet','CHIA',array['CHIA'],'seeds.pet','https://waxblock.io/account/seeds.pet','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-lp-nefty','CJPAJP, KJPJJP, WAXCDX (lp.nefty)','Token','Token WAX / émetteur lp.nefty','CJPAJP',array['CJPAJP','KJPJJP','WAXCDX','WAXCDXA','WAXWAX'],'lp.nefty','https://waxblock.io/account/lp.nefty','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-hotwallet-gm','CLOWN, ENTRY, GUM (hotwallet.gm)','Token','Token WAX / émetteur hotwallet.gm','CLOWN',array['CLOWN','ENTRY','GUM','ICE','POPCORN','TICKET'],'hotwallet.gm','https://waxblock.io/account/hotwallet.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-waeqw-wam','CRAFT (waeqw.wam)','Token','Token WAX / émetteur waeqw.wam','CRAFT',array['CRAFT'],'waeqw.wam','https://waxblock.io/account/waeqw.wam','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-new-waxdeers','DEERIUM (new.waxdeers)','Token','Token WAX / émetteur new.waxdeers','DEERIUM',array['DEERIUM'],'new.waxdeers','https://waxblock.io/account/new.waxdeers','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-dinounivtoks','DNA (dinounivtoks)','Token','Token WAX / émetteur dinounivtoks','DNA',array['DNA'],'dinounivtoks','https://waxblock.io/account/dinounivtoks','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-onlyrocketss','DTD (onlyrocketss)','Token','Token WAX / émetteur onlyrocketss','DTD',array['DTD'],'onlyrocketss','https://waxblock.io/account/onlyrocketss','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-juvenales222','ENE, ENER (juvenales222)','Token','Token WAX / émetteur juvenales222','ENE',array['ENE','ENER'],'juvenales222','https://waxblock.io/account/juvenales222','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-underwtokens','ENRG (underwtokens)','Token','Token WAX / émetteur underwtokens','ENRG',array['ENRG'],'underwtokens','https://waxblock.io/account/underwtokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-exianexus111','EXIA (exianexus111)','Token','Token WAX / émetteur exianexus111','EXIA',array['EXIA'],'exianexus111','https://waxblock.io/account/exianexus111','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-exominetoken','EXO (exominetoken)','Token','Token WAX / émetteur exominetoken','EXO',array['EXO'],'exominetoken','https://waxblock.io/account/exominetoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-packs-topps','EXOFIVE, EXOMEGA, GPKFIVE (packs.topps)','Token','Token WAX / émetteur packs.topps','EXOFIVE',array['EXOFIVE','EXOMEGA','GPKFIVE','GPKMEGA','GPKTWOA','GPKTWOB','GPKTWOC'],'packs.topps','https://waxblock.io/account/packs.topps','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-mantical-gm','FAE (mantical.gm)','Token','Token WAX / émetteur mantical.gm','FAE',array['FAE'],'mantical.gm','https://waxblock.io/account/mantical.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-famerstokens','FAMER (famerstokens)','Token','Token WAX / émetteur famerstokens','FAMER',array['FAMER'],'famerstokens','https://waxblock.io/account/famerstokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-kainmaster42','FAST (kainmaster42)','Token','Token WAX / émetteur kainmaster42','FAST',array['FAST'],'kainmaster42','https://waxblock.io/account/kainmaster42','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-fbirdstokens','FBG (fbirdstokens)','Token','Token WAX / émetteur fbirdstokens','FBG',array['FBG'],'fbirdstokens','https://waxblock.io/account/fbirdstokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-fiveelementk','FEE, FEF, FEG (fiveelementk)','Token','Token WAX / émetteur fiveelementk','FEE',array['FEE','FEF','FEG','FEO','FEW'],'fiveelementk','https://waxblock.io/account/fiveelementk','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-factorytoken','FGP (factorytoken)','Token','Token WAX / émetteur factorytoken','FGP',array['FGP'],'factorytoken','https://waxblock.io/account/factorytoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-cinematokflm','FLM (cinematokflm)','Token','Token WAX / émetteur cinematokflm','FLM',array['FLM'],'cinematokflm','https://waxblock.io/account/cinematokflm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-fishingtoken','FSF (fishingtoken)','Token','Token WAX / émetteur fishingtoken','FSF',array['FSF'],'fishingtoken','https://waxblock.io/account/fishingtoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-gemlandcoins','GEM, GLD, GLE (gemlandcoins)','Token','Token WAX / émetteur gemlandcoins','GEM',array['GEM','GLD','GLE','GLF','GLG','GLH','GLW'],'gemlandcoins','https://waxblock.io/account/gemlandcoins','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-gildgearz-gm','GGZ (gildgearz.gm)','Token','Token WAX / émetteur gildgearz.gm','GGZ',array['GGZ'],'gildgearz.gm','https://waxblock.io/account/gildgearz.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-godstest1234','GOS (godstest1234)','Token','Token WAX / émetteur godstest1234','GOS',array['GOS'],'godstest1234','https://waxblock.io/account/godstest1234','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-grggametoken','GRG (grggametoken)','Token','Token WAX / émetteur grggametoken','GRG',array['GRG'],'grggametoken','https://waxblock.io/account/grggametoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-guda-guda','GUDA (guda.guda)','Token','Token WAX / émetteur guda.guda','GUDA',array['GUDA'],'guda.guda','https://waxblock.io/account/guda.guda','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-xcryptohippo','HIPPO (xcryptohippo)','Token','Token WAX / émetteur xcryptohippo','HIPPO',array['HIPPO'],'xcryptohippo','https://waxblock.io/account/xcryptohippo','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-thekasutoken','KASU (thekasutoken)','Token','Token WAX / émetteur thekasutoken','KASU',array['KASU'],'thekasutoken','https://waxblock.io/account/thekasutoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-kleeblatt-gm','KLEE (kleeblatt.gm)','Token','Token WAX / émetteur kleeblatt.gm','KLEE',array['KLEE'],'kleeblatt.gm','https://waxblock.io/account/kleeblatt.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-kingofquotes','KOQ (kingofquotes)','Token','Token WAX / émetteur kingofquotes','KOQ',array['KOQ'],'kingofquotes','https://waxblock.io/account/kingofquotes','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-lemon11token','LEMON (lemon11token)','Token','Token WAX / émetteur lemon11token','LEMON',array['LEMON'],'lemon11token','https://waxblock.io/account/lemon11token','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-starcadiamlk','MILK (starcadiamlk)','Token','Token WAX / émetteur starcadiamlk','MILK',array['MILK'],'starcadiamlk','https://waxblock.io/account/starcadiamlk','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-metavillagec','MVCOIN (metavillagec)','Token','Token WAX / émetteur metavillagec','MVCOIN',array['MVCOIN'],'metavillagec','https://waxblock.io/account/metavillagec','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-mammothtoken','MYTH (mammothtoken)','Token','Token WAX / émetteur mammothtoken','MYTH',array['MYTH'],'mammothtoken','https://waxblock.io/account/mammothtoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-ptxdevtest23','NABLA (ptxdevtest23)','Token','Token WAX / émetteur ptxdevtest23','NABLA',array['NABLA'],'ptxdevtest23','https://waxblock.io/account/ptxdevtest23','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-ouganomicsxx','OUGA (ouganomicsxx)','Token','Token WAX / émetteur ouganomicsxx','OUGA',array['OUGA'],'ouganomicsxx','https://waxblock.io/account/ouganomicsxx','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-szzpyactoken','PAG (szzpyactoken)','Token','Token WAX / émetteur szzpyactoken','PAG',array['PAG'],'szzpyactoken','https://waxblock.io/account/szzpyactoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-pandatutoken','PDA (pandatutoken)','Token','Token WAX / émetteur pandatutoken','PDA',array['PDA'],'pandatutoken','https://waxblock.io/account/pandatutoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-paquitotoken','PELE (paquitotoken)','Token','Token WAX / émetteur paquitotoken','PELE',array['PELE'],'paquitotoken','https://waxblock.io/account/paquitotoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-pesolargame1','PESOLAR (pesolargame1)','Token','Token WAX / émetteur pesolargame1','PESOLAR',array['PESOLAR'],'pesolargame1','https://waxblock.io/account/pesolargame1','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-pixelrealmtk','PRC, PRF, PRG (pixelrealmtk)','Token','Token WAX / émetteur pixelrealmtk','PRC',array['PRC','PRF','PRG','PRW'],'pixelrealmtk','https://waxblock.io/account/pixelrealmtk','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-token-rich','PRO, RICH (token.rich)','Token','Token WAX / émetteur token.rich','PRO',array['PRO','RICH'],'token.rich','https://waxblock.io/account/token.rich','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-promoplanet1','PT (promoplanet1)','Token','Token WAX / émetteur promoplanet1','PT',array['PT'],'promoplanet1','https://waxblock.io/account/promoplanet1','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-radiantxcoin','RAD (radiantxcoin)','Token','Token WAX / émetteur radiantxcoin','RAD',array['RAD'],'radiantxcoin','https://waxblock.io/account/radiantxcoin','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-rangertokens','RBR, RHN, RMS (rangertokens)','Token','Token WAX / émetteur rangertokens','RBR',array['RBR','RHN','RMS'],'rangertokens','https://waxblock.io/account/rangertokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-deadcitytokn','RDA (deadcitytokn)','Token','Token WAX / émetteur deadcitytokn','RDA',array['RDA'],'deadcitytokn','https://waxblock.io/account/deadcitytokn','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-visionfintec','RED (visionfintec)','Token','Token WAX / émetteur visionfintec','RED',array['RED'],'visionfintec','https://waxblock.io/account/visionfintec','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-reflecttoken','RFT (reflecttoken)','Token','Token WAX / émetteur reflecttoken','RFT',array['RFT'],'reflecttoken','https://waxblock.io/account/reflecttoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-waxpmoonsoon','RIP, THX (waxpmoonsoon)','Token','Token WAX / émetteur waxpmoonsoon','RIP',array['RIP','THX'],'waxpmoonsoon','https://waxblock.io/account/waxpmoonsoon','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-digdougrocks','ROCKS (digdougrocks)','Token','Token WAX / émetteur digdougrocks','ROCKS',array['ROCKS'],'digdougrocks','https://waxblock.io/account/digdougrocks','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-rorgametoken','RRC, RRR, RRS (rorgametoken)','Token','Token WAX / émetteur rorgametoken','RRC',array['RRC','RRR','RRS'],'rorgametoken','https://waxblock.io/account/rorgametoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-alexflycreat','SCK (alexflycreat)','Token','Token WAX / émetteur alexflycreat','SCK',array['SCK'],'alexflycreat','https://waxblock.io/account/alexflycreat','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-tokenseeker1','SEI (tokenseeker1)','Token','Token WAX / émetteur tokenseeker1','SEI',array['SEI'],'tokenseeker1','https://waxblock.io/account/tokenseeker1','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-spacedelcoin','SPC (spacedelcoin)','Token','Token WAX / émetteur spacedelcoin','SPC',array['SPC'],'spacedelcoin','https://waxblock.io/account/spacedelcoin','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-saargametkns','SRE, SRM, SRS (saargametkns)','Token','Token WAX / émetteur saargametkns','SRE',array['SRE','SRM','SRS','SRW'],'saargametkns','https://waxblock.io/account/saargametkns','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-crazycarsgam','STEEL (crazycarsgam)','Token','Token WAX / émetteur crazycarsgam','STEEL',array['STEEL'],'crazycarsgam','https://waxblock.io/account/crazycarsgam','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-happykingdom','STONE (happykingdom)','Token','Token WAX / émetteur happykingdom','STONE',array['STONE'],'happykingdom','https://waxblock.io/account/happykingdom','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-token-swiic','SWC (token.swiic)','Token','Token WAX / émetteur token.swiic','SWC',array['SWC'],'token.swiic','https://waxblock.io/account/token.swiic','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-truckerbucks','TBUCKS (truckerbucks)','Token','Token WAX / émetteur truckerbucks','TBUCKS',array['TBUCKS'],'truckerbucks','https://waxblock.io/account/truckerbucks','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-tetra','TETRA (tetra)','Token','Token WAX / émetteur tetra','TETRA',array['TETRA'],'tetra','https://waxblock.io/account/tetra','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-almightytokn','TNT (almightytokn)','Token','Token WAX / émetteur almightytokn','TNT',array['TNT'],'almightytokn','https://waxblock.io/account/almightytokn','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-tycoonwtoken','TWC (tycoonwtoken)','Token','Token WAX / émetteur tycoonwtoken','TWC',array['TWC'],'tycoonwtoken','https://waxblock.io/account/tycoonwtoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-vendetttoken','VCP (vendetttoken)','Token','Token WAX / émetteur vendetttoken','VCP',array['VCP'],'vendetttoken','https://waxblock.io/account/vendetttoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-vikingstoken','VGT (vikingstoken)','Token','Token WAX / émetteur vikingstoken','VGT',array['VGT'],'vikingstoken','https://waxblock.io/account/vikingstoken','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-varialandstk','VLF, VLG, VLS (varialandstk)','Token','Token WAX / émetteur varialandstk','VLF',array['VLF','VLG','VLS','VLW'],'varialandstk','https://waxblock.io/account/varialandstk','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-waxmaftoken1','WAMT (waxmaftoken1)','Token','Token WAX / émetteur waxmaftoken1','WAMT',array['WAMT'],'waxmaftoken1','https://waxblock.io/account/waxmaftoken1','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-waxw-gm','WAXBOY (waxw.gm)','Token','Token WAX / émetteur waxw.gm','WAXBOY',array['WAXBOY'],'waxw.gm','https://waxblock.io/account/waxw.gm','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-zksopskosuus','WBTC (zksopskosuus)','Token','Token WAX / émetteur zksopskosuus','WBTC',array['WBTC'],'zksopskosuus','https://waxblock.io/account/zksopskosuus','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-worldcrashtk','WCF, WCM, WCP (worldcrashtk)','Token','Token WAX / émetteur worldcrashtk','WCF',array['WCF','WCM','WCP','WCW'],'worldcrashtk','https://waxblock.io/account/worldcrashtk','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-weosdttokens','WEOSDT (weosdttokens)','Token','Token WAX / émetteur weosdttokens','WEOSDT',array['WEOSDT'],'weosdttokens','https://waxblock.io/account/weosdttokens','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-wareplaycoin','WPG (wareplaycoin)','Token','Token WAX / émetteur wareplaycoin','WPG',array['WPG'],'wareplaycoin','https://waxblock.io/account/wareplaycoin','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-packs-ws','WSFIVE, WSMEGA (packs.ws)','Token','Token WAX / émetteur packs.ws','WSFIVE',array['WSFIVE','WSMEGA'],'packs.ws','https://waxblock.io/account/packs.ws','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-wrecktiumtok','WTM (wrecktiumtok)','Token','Token WAX / émetteur wrecktiumtok','WTM',array['WTM'],'wrecktiumtok','https://waxblock.io/account/wrecktiumtok','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-bank-zos','ZILVER (bank.zos)','Token','Token WAX / émetteur bank.zos','ZILVER',array['ZILVER'],'bank.zos','https://waxblock.io/account/bank.zos','Non vérifié',array['Oracle','Indexeur','Analytics']),
('token-zoocoinplntt','ZOOCO (zoocoinplntt)','Token','Token WAX / émetteur zoocoinplntt','ZOOCO',array['ZOOCO'],'zoocoinplntt','https://waxblock.io/account/zoocoinplntt','Non vérifié',array['Oracle','Indexeur','Analytics'])
on conflict (id) do nothing;

-- Seed tokens (2286 tokens WAX, source API Alcor)
insert into public.wax_tokens (id,symbol,contract,decimals,usd_price,score,trusted,scam,cmc_id,project_id) values
('','WAX','eosio.token',8,0.00296506,97,true,false,2300,'wax-blockchain'),
('','WAXUSDC','eth.token',6,1.0252697668151525,96,true,false,null,'alcor'),
('','TLM','alien.worlds',4,0.0007051618782160116,94,true,false,9119,'alien-worlds'),
('','BNB','wrap.alcor',8,431.99,90,true,false,1839,'alcor'),
('','ETH','wrap.alcor',8,1408.12,90,true,false,1027,'alcor'),
('','POL','wrap.alcor',8,0.059122,90,true,false,28321,'alcor'),
('','SOL','wrap.alcor',8,56.35,90,true,false,null,'alcor'),
('','USDC','wrap.alcor',6,1,90,true,false,3408,'alcor'),
('','USDT','wrap.alcor',6,1,90,true,false,825,'alcor'),
('','PARAUSD','parareserves',6,0.8855619963072318,88,true,false,null,'token-parareserves'),
('','WAXUSDT','eth.token',6,1.0312252056973326,86,true,false,null,'alcor'),
('','LEEF','leefmaincorp',4,1.3725605154729585e-7,81,true,false,null,'token-leefmaincorp'),
('','BUZZ','buzzingarden',6,5.964074439312472e-7,80,true,false,null,'token-buzzingarden'),
('','AETHER','token.aether',8,0.01295741276346567,77,true,false,null,'rplanet'),
('','WAXCASH','graffitiking',8,0.00018912270942504473,74,true,false,null,'token-graffitiking'),
('','NBG','gkniftyheads',8,0.0017601864591958157,73,true,false,null,'token-gkniftyheads'),
('','USDT','usdt.alcor',4,1,73,true,false,825,'alcor'),
('','TRASH','cleanuptoken',3,3.0466473134373558e-12,71,true,false,null,'token-cleanuptoken'),
('','DEF','defensetoken',8,0.022295309660187463,70,true,false,null,'token-defensetoken'),
('','AIGOD','aigodtokenwx',4,1.0090357971826552e-10,68,true,false,null,'token-aigodtokenwx'),
('','BUTTERZ','buzzingarden',6,5.961749973216534e-7,68,true,false,null,'token-buzzingarden'),
('','CHEESE','cheeseburger',4,0.004013641140550775,68,true,false,null,'token-cheeseburger'),
('','WUF','wuffi',4,8.285368225195797e-9,68,true,false,30683,'token-wuffi'),
('','CATERZ','buzzingarden',6,5.956967006799149e-7,67,true,false,null,'token-buzzingarden'),
('','DRAGONZ','buzzingarden',6,5.95849940137196e-7,67,true,false,null,'token-buzzingarden'),
('','HOPPERZ','buzzingarden',6,5.955523779192823e-7,67,true,false,null,'token-buzzingarden'),
('','LADYZ','buzzingarden',6,5.957127161703461e-7,67,true,false,null,'token-buzzingarden'),
('','WPIXAL','pixeljourney',8,3.721348294285193,67,true,false,null,'token-pixeljourney'),
('','LOOT','warsaken',4,9.771891086013117e-7,65,true,false,null,'warsaken'),
('','DMT','defiminingtf',8,0.004285555689006544,64,true,false,null,'token-defiminingtf'),
('','PXJ','pixeljourney',8,0.00000573277611031229,64,true,false,null,'token-pixeljourney'),
('','YEET','token.yeet',8,0.000009320796035434308,64,true,false,null,'token-token-yeet'),
('','KEK','waxpepetoken',4,6.461242922541682e-11,63,true,false,null,'token-waxpepetoken'),
('','LSW','lsw.alcor',8,0.003922708252600584,62,true,false,null,'token-lsw-alcor'),
('','PUNK','gkniftyheads',4,1.3808951329981897e-8,61,true,false,null,'token-gkniftyheads'),
('','KING','alpha.waxfun',8,0.00002470417769723373,60,true,false,null,'wax-fun'),
('','LFGK','kingsofgraff',4,7.382296612592404e-7,60,true,false,null,'token-kingsofgraff'),
('','LSWAX','token.fusion',8,0.0034250153674735355,60,true,false,null,'waxfusion'),
('','STAKE','kingsofgraff',8,0.00003794255126064208,60,true,false,null,'token-kingsofgraff'),
('','PGL','prospectorsw',4,0.0022893241324610444,58,true,false,null,'prospectors'),
('','HITCOIN','gkniftyheads',8,1.5316673218821857,57,true,false,null,'token-gkniftyheads'),
('','CRG','chickentoken',4,0.00191950611894774,55,true,false,null,'chick-and-rich'),
('','LAPIS','sandsoflapis',4,0.0020094412278091876,55,true,false,null,'token-sandsoflapis'),
('','OGGY','gkniftyheads',8,13.838515397489438,55,true,false,null,'token-gkniftyheads'),
('','OLT','outlawtokenp',4,0.00003679175491248178,55,true,false,null,'outlaw-troopers'),
('','WOMBAT','wombattokens',8,0.000007349054452523907,55,true,false,null,'wombat'),
('','FGL','fgltokenmgmt',4,0.0004381104675959584,54,true,false,null,'token-fgltokenmgmt'),
('','PIXIE','goldenvaults',4,8.839406764364046e-7,54,true,false,null,'token-goldenvaults'),
('','PLAI','t.playmind',6,0.000031122879981265134,54,true,false,null,'token-t-playmind'),
('','RAINBOW','goldenvaults',4,8.846409711970426e-7,54,true,false,null,'token-goldenvaults'),
('','BUBBLBO','goldenvaults',4,8.844038748149267e-7,53,true,false,null,'token-goldenvaults'),
('','CHAD','chadtoken.gm',4,8.693004269606438e-9,53,true,false,null,'token-chadtoken-gm'),
('','ECLIPSE','goldenvaults',4,8.846457335690634e-7,53,true,false,null,'token-goldenvaults'),
('','UNIPOOP','goldenvaults',4,8.846713438364316e-7,53,true,false,null,'token-goldenvaults'),
('','AUBAR','trovenblade1',8,0.000006577356692644069,52,true,false,null,'token-trovenblade1'),
('','BEAST','token.beast',4,0.008752090607346582,50,true,false,null,'token-token-beast'),
('','SAT','sattoken1111',4,0.00003536847379506357,50,true,false,null,'token-sattoken1111'),
('','TACO','t.taco',4,0.0010209598139772568,50,true,false,null,'taco-swap'),
('','YNOT','gkniftyheads',8,11.091970023300512,50,true,false,null,'token-gkniftyheads'),
('','BITCOIN','gkniftyheads',8,1.8926938384415654e-7,49,true,false,null,'token-gkniftyheads'),
('','NFTV','token.nftg',8,0.00005624010458739509,49,true,false,null,'token-token-nftg'),
('','SHIL','shippletoken',6,2.931874175501167e-8,49,true,false,null,'token-shippletoken'),
('','SHIT','meta33matrix',6,0.0004039643100485532,49,true,false,null,'token-meta33matrix'),
('','WAXWETH','eth.token',8,1408.12,49,true,false,null,'alcor'),
('','CTHULHU','meta33matrix',6,9.224393432043358,48,true,false,null,'token-meta33matrix'),
('','GOLDXXX','alcorammswap',4,0.000004160455210930101,48,true,false,null,'token-alcorammswap'),
('','JUAN','theonlyjuans',4,0.0000043594604535294735,48,true,false,null,'token-theonlyjuans'),
('','MARTIA','martia',4,5.321741578662414e-7,48,true,false,17895,'token-martia'),
('','WIENR','token.wienr',4,1.579889086491723e-8,48,true,false,null,'token-token-wienr'),
('','NIFTY','gkniftyheads',8,0.000051231731610761005,46,true,false,null,'token-gkniftyheads'),
('','WAXGOD','gkniftyheads',4,1.1643993076255864e-8,46,true,false,null,'token-gkniftyheads'),
('','WAXWBTC','eth.token',8,44936,46,true,false,null,'alcor'),
('','PURR','token.yeet',8,0.007889898796773659,45,false,false,null,'token-token-yeet'),
('','ROOK','pixilminirpg',8,0.000012104764397169273,45,true,false,null,'token-pixilminirpg'),
('','SSN','metatoken.gm',8,0.000010139965820412129,45,true,false,null,'token-metatoken-gm'),
('','WAXDAO','token.waxdao',8,0.00014675812963116337,45,true,false,null,'waxdao-token-tracker'),
('','NWO','cointreasure',2,5.286468679203019e-12,44,true,false,null,'token-cointreasure'),
('','FED','supergrinch1',4,1.5352011274348004e-7,42,true,false,null,'token-supergrinch1'),
('','TOMATOE','maestrobeatz',8,3.964350072214196e-7,42,true,false,null,'token-maestrobeatz'),
('','DEAL','dealwithitwx',8,0.00005254012152153088,41,false,false,null,'token-dealwithitwx'),
('','HOLE','hole.cheese',8,0.012293560592981367,41,true,false,null,'token-hole-cheese'),
('','ICECOLD','gkniftyheads',8,0.000002978978017923832,41,false,false,null,'token-gkniftyheads'),
('','SOREN','farfromhomes',4,0.00025033464574761007,41,true,false,null,'token-farfromhomes'),
('','ANON','anoncoin.gm',4,6.02001865931677e-7,40,true,false,null,'token-anoncoin-gm'),
('','BRWL','brawlertoken',4,0.00013101562781061437,40,true,false,19216,'brawlers'),
('','CROP','token.crop',4,0.0025875210370946704,40,false,false,null,'token-token-crop'),
('','DUSK','dusk.onmars',3,0.00005832677201182093,40,false,false,null,'token-dusk-onmars'),
('','FWG','farmerstoken',4,4.4329179255117715e-8,40,false,false,null,'farmers-world'),
('','GOLD','goldgoldgold',4,3.2746284468182996e-9,40,false,false,null,'token-goldgoldgold'),
('','HERB','naturestoken',4,0.0030541379964150804,40,false,false,null,'token-naturestoken'),
('','KROWN','krowndactokn',4,8.656802019885288e-7,40,false,false,null,'token-krowndactokn'),
('','LIFTIUM','tokenizednft',4,4.038734026730253e-8,40,false,false,null,'token-tokenizednft'),
('','LTCOPR','liquiditgold',4,1.5672304258263482e-12,40,false,false,null,'token-liquiditgold'),
('','MINE','token.ys',4,0.00003987683958952264,40,false,false,null,'token-token-ys'),
('','MOONBOY','gkniftyheads',8,6.041563218602848e-7,40,true,false,null,'token-gkniftyheads'),
('','NBMCON','battleminers',6,2.733001745660578e-7,40,false,false,null,'token-battleminers'),
('','NEFTY','token.nefty',8,0.00013968314797091667,40,false,false,23224,'neftyblocks'),
('','NOVO','tokens.novo',4,0.0006472220091272746,40,false,false,null,'novopangea'),
('','ONE','trovenblade1',8,341.4335311260746,40,false,false,null,'token-trovenblade1'),
('','SERCOIN','gkniftyheads',8,0.0000011782667148934044,40,false,false,null,'token-gkniftyheads'),
('','SHING','t.taco',4,1.2304042553637533e-7,40,false,false,null,'taco-swap'),
('','SQJ','sugarqueenj2',8,0.000035217058518593364,40,false,false,null,'token-sugarqueenj2'),
('','STREAM','xandercagez1',8,0.004259284665748528,40,false,false,null,'token-xandercagez1'),
('','WAXART','5haqw.wam',8,0.000013021074517836949,40,true,false,null,'token-5haqw-wam'),
('','WINP','tokenumkmwax',8,3.747256750812129e-8,40,false,false,null,'token-tokenumkmwax'),
('','AOSX','ageofswordsx',4,0.00007890280688709986,39,true,false,null,'token-ageofswordsx'),
('','DUMPIT','kingsofgraff',8,7.466424566441763e-7,39,true,false,null,'token-kingsofgraff'),
('','WAXDAI','eth.token',8,1.0125404280410817,39,false,false,null,'alcor'),
('','BANANAZ','maestrobeatz',8,5.106388152926413e-8,38,true,false,null,'token-maestrobeatz'),
('','BEGGARS','beggarsto.gm',4,1.4916823378732207e-9,38,true,false,null,'token-beggarsto-gm'),
('','BLUWHL','bluemobwally',4,1.428621129520076e-10,38,true,false,null,'token-bluemobwally'),
('','CORAL','coralgene.gm',7,0.3696440733210525,38,true,false,null,'token-coralgene-gm'),
('','DSTUSD','degenstable',8,0.7687214941059244,38,false,false,null,'token-degenstable'),
('','LTK','litecake.gm',8,0.0000033478614915294717,38,false,false,null,'token-litecake-gm'),
('','XPS','xpsgametoken',6,0.000004483001921217308,38,true,false,null,'token-xpsgametoken'),
('','STONED','gkniftyheads',8,2.6392012450821298e-8,37,true,false,null,'token-gkniftyheads'),
('','BJ','blowjobtoken',4,5.913939970027584e-7,36,false,false,null,'token-blowjobtoken'),
('','HEL','moonmhe3tokn',4,0.00002133954119186519,36,false,false,null,'token-moonmhe3tokn'),
('','MINTY','token.minty',4,0.0002869626891888479,36,true,false,null,'token-token-minty'),
('','CMX','token.mf',8,0.0004114826015936057,35,true,false,null,'token-token-mf'),
('','LFGKX','graffitiking',8,0.000003231402851844793,35,false,false,null,'token-graffitiking'),
('','AWTOOLS','token.rwax',4,0.00047645344253351385,34,false,false,null,'token-token-rwax'),
('','BEATZ','maestrobeatz',8,1.4579674031962518e-7,34,true,false,null,'token-maestrobeatz'),
('','DMC','defiminingtf',8,0.0009632161713808116,34,true,false,null,'token-defiminingtf'),
('','SQS','sqsmodelsnft',8,0.0005183905220090404,34,false,false,null,'token-sqsmodelsnft'),
('','AIMR','aimr.meromai',8,0.0005232935951972333,33,true,false,null,'token-aimr-meromai'),
('','DME','defiminingtf',8,0.0014408032623224006,33,true,false,null,'token-defiminingtf'),
('','FORGE','kscopes.gm',8,0.00042382231873099155,33,true,false,null,'token-kscopes-gm'),
('','TICKETZ','maestrobeatz',6,2.5228956428808353e-10,33,true,false,null,'token-maestrobeatz'),
('','BLKHL','terraformers',8,0.0029550877281268656,32,false,false,null,'token-terraformers'),
('','UNICOIN','cointreasure',4,1.3731516736617177e-10,32,true,false,null,'token-cointreasure'),
('','EPICUS','cointreasure',6,1.0432588347604867e-8,31,true,false,null,'token-cointreasure'),
('','GORILLA','cointreasure',7,0.000003161675800533575,30,true,false,null,'token-cointreasure'),
('','KRAKEN','cointreasure',5,0.000004981016299033373,30,true,false,null,'token-cointreasure'),
('','KRYPTON','kryptoncoins',6,0.0016801264492899962,30,true,false,null,'token-kryptoncoins'),
('','MOOSE','cointreasure',6,0.000858396700474134,30,true,false,null,'token-cointreasure'),
('','NCO','nova3mindweb',4,0.0006395291842119197,30,true,false,null,'token-nova3mindweb'),
('','PUMPAKI','cointreasure',5,0.0000023571728131119096,30,true,false,null,'token-cointreasure'),
('','TRIPLE','token.triple',8,0.00001776407529564827,30,true,false,null,'token-token-triple'),
('','USELESS','cointreasure',5,0.0000012001974146489809,30,true,false,null,'token-cointreasure'),
('','YOLO','cointreasure',5,0.001326857143350601,30,true,false,null,'token-cointreasure'),
('','ADORA','cointreasure',5,0.000013339518207390007,29,true,false,null,'token-cointreasure'),
('','BAKTUN','cointreasure',5,0.009081559497059938,29,true,false,null,'token-cointreasure'),
('','BATTY','cointreasure',8,0.0000117409121880034,29,true,false,null,'token-cointreasure'),
('','DOVX','dovvaultfort',4,0.00002441631879405936,29,true,false,null,'token-dovvaultfort'),
('','MUERTE','cointreasure',4,1.7540096675913477,29,true,false,null,'token-cointreasure'),
('','NUMMIUS','cointreasure',5,0.000010826742431779498,29,true,false,null,'token-cointreasure'),
('','ALIEN','cointreasure',5,0.000028498521019988408,28,true,false,null,'token-cointreasure'),
('','BANKSY','graffitiking',8,0.0000023813506693057953,28,false,false,null,'token-graffitiking'),
('','FIZZ','cointreasure',6,0.000001385904687981663,28,true,false,null,'token-cointreasure'),
('','FLUFFY','cointreasure',5,0.0000012006176950866853,28,true,false,null,'token-cointreasure'),
('','GIGGLE','cointreasure',4,0.0000016252134151900771,28,true,false,null,'token-cointreasure'),
('','GROWFI','cointreasure',6,4.1576008366224884e-7,28,true,false,null,'token-cointreasure'),
('','HIPPO','cointreasure',6,0.000001362892151968395,28,true,false,null,'token-cointreasure'),
('','MONSTER','cointreasure',5,0.000009787256953934102,28,true,false,null,'token-cointreasure'),
('','POP','cointreasure',5,0.000009881584038258854,28,true,false,null,'token-cointreasure'),
('','PXAW','pxawoutokens',4,0.0038117389771462657,28,true,false,null,'token-pxawoutokens'),
('','RODC','redmobwallet',4,4.4901937151252503e-11,28,true,false,null,'token-redmobwallet'),
('','SNOOZLE','cointreasure',5,0.000001550731199651994,28,true,false,null,'token-cointreasure'),
('','SPOOKY','cointreasure',6,0.0000018346931238240728,28,true,false,null,'token-cointreasure'),
('','TWISTY','cointreasure',4,0.0000027119336526144164,28,true,false,null,'token-cointreasure'),
('','WHACKO','cointreasure',6,0.000001801295131850824,28,true,false,null,'token-cointreasure'),
('','DMT','defiminingtk',4,0.004075330803666296,27,true,false,null,'token-defiminingtk'),
('','FTW','ftw',6,2.6882514133201903e-7,26,false,false,null,'token-ftw'),
('','NOVA','novamainfund',4,0.0000358430026736693,26,true,false,null,'token-novamainfund'),
('','RDRM','opticrdrm.gm',4,0.00001912305222300269,26,false,false,null,'token-opticrdrm-gm'),
('','AETHER','e.rplanet',4,5.536399095988442e-10,25,false,false,null,'rplanet'),
('','AGAR','token.agar',8,0.000004068478591925171,25,false,false,null,'token-token-agar'),
('','AOFF','ageoftokenss',4,0,25,false,false,null,'token-ageoftokenss'),
('','ARK','arkoviatoken',0,0,25,false,false,null,'token-arkoviatoken'),
('','AVX','trovenblade1',8,0.6465334602793121,25,false,false,null,'token-trovenblade1'),
('','BAM','nftpandabamb',4,0.000007982549373822817,25,false,false,null,'token-nftpandabamb'),
('','BANQTF','msourcetoken',0,0,25,false,false,null,'token-msourcetoken'),
('','BBCHAD','chadtoken.gm',4,6.168026238018419e-12,25,false,false,null,'token-chadtoken-gm'),
('','BGALPHA','beastreserve',4,0.000019991858074960697,25,false,false,null,'token-beastreserve'),
('','BIT','rland',4,7.751108270587342e-8,25,false,false,null,'token-rland'),
('','BITT','bi.tt',4,0.020349747563139262,25,false,false,null,'token-bi-tt'),
('','BLU','bludactokens',4,2.5758041125310124e-7,25,false,false,null,'token-bludactokens'),
('','BOOM','csboomcsboom',4,0.0002026158051973942,25,false,false,null,'token-csboomcsboom'),
('','CAIT','tokencrafter',4,0.000005986397443086298,25,false,false,null,'token-tokencrafter'),
('','CINDER','cleanuptoken',6,0.00031003593684287813,25,false,false,null,'token-cleanuptoken'),
('','COLLECT','bobocoin.gm',8,0.000006832368540037961,25,false,false,null,'token-bobocoin-gm'),
('','CRED','musictoken',4,0.00019517996362516685,25,false,false,null,'token-musictoken'),
('','CREWC','crewtreasury',8,0.05065490539346515,25,false,false,null,'token-crewtreasury'),
('','CRF','chickentoken',4,0.0007013556541068192,25,false,false,null,'chick-and-rich'),
('','CRW','chickentoken',4,0.0013068288863583954,25,false,false,null,'chick-and-rich'),
('','CUBE','cubepowcoins',6,0.000012394840990002656,25,false,false,null,'token-cubepowcoins'),
('','CULLEN','gkniftyheads',8,0.000001661900727601661,25,false,false,null,'token-gkniftyheads'),
('','CWL','metatoken.gm',5,5.798855523394698e-7,25,false,false,null,'token-metatoken-gm'),
('','DFW','deserttokens',4,0.00038988886325747475,25,false,false,null,'token-deserttokens'),
('','DHC','dahordescoin',8,0.00023598617148316435,25,false,false,null,'token-dahordescoin'),
('','DISIZIT','kingsofgraff',8,3.357511896902264e-8,25,false,false,null,'token-kingsofgraff'),
('','DUST','niftywizards',4,0.000014354949103734786,25,false,false,6759,'token-niftywizards'),
('','EMBER','embertokenio',4,0.0004270390968868497,25,false,false,null,'token-embertokenio'),
('','FAUCET','watch2earnyt',8,0.00014251040703276916,25,false,false,null,'token-watch2earnyt'),
('','FUNKO','gkniftyheads',8,3.813002928844427e-8,25,false,false,null,'token-gkniftyheads'),
('','FWF','farmerstoken',4,1.808593283781859e-8,25,false,false,null,'farmers-world'),
('','FWW','farmerstoken',4,2.6080220450935066e-8,25,false,false,null,'farmers-world'),
('','GMO','galaxytokens',4,0,25,false,false,null,'token-galaxytokens'),
('','GOLD','token.brpg',8,55.555301687473055,25,false,false,null,'token-token-brpg'),
('','GOVT','journeytogod',0,0,25,false,false,null,'token-journeytogod'),
('','GRAFF','gkniftyheads',8,7.330648201448149e-9,25,false,false,null,'token-gkniftyheads'),
('','GTAP','goldtaptoken',4,1.1402413316756014e-8,25,false,false,null,'token-goldtaptoken'),
('','GUILD','foundry.tag',6,0.00004829070117962797,25,false,false,null,'token-foundry-tag'),
('','HDC','hustletokens',4,0.0020850937134056923,25,false,false,null,'token-hustletokens'),
('','HEARTWD','tokenoftezca',4,0.00000610678233302541,25,false,false,null,'token-tokenoftezca'),
('','HODL','gkniftyheads',8,3.134306691443374e-8,25,false,false,null,'token-gkniftyheads'),
('','HONEY','nfthivehoney',4,0.00031934816403428296,25,false,false,null,'token-nfthivehoney'),
('','KCHAT','appsbmtokens',2,0.00020307386600653665,25,false,false,null,'token-appsbmtokens'),
('','KENN','kenbrobro42o',4,0.0000026157923354587605,25,false,false,null,'token-kenbrobro42o'),
('','KFARM','appsbmtokens',2,0.000015420047544534344,25,false,false,null,'token-appsbmtokens'),
('','KOALA','appsbmtokens',2,0.0006933691268113306,25,false,false,null,'token-appsbmtokens'),
('','KRAVE','weskraven151',8,0.0000022046664581081592,25,false,false,null,'token-weskraven151'),
('','KYANITE','kyanitelpnft',4,4.313491710455754e-7,25,false,false,null,'token-kyanitelpnft'),
('','LVAPE','lasvegaskind',7,0.000913410656649552,25,false,false,null,'token-lasvegaskind'),
('','MEME','gkniftyheads',8,4.371425756573062e-9,25,false,false,null,'token-gkniftyheads'),
('','MERLINS','vicventura21',8,0.000036306825080937025,25,false,false,null,'token-vicventura21'),
('','MORBS','morbspuppaxx',4,0.000019109175535342138,25,false,false,null,'token-morbspuppaxx'),
('','MORTALS','vicventura21',8,0.00003346901906231555,25,false,false,null,'token-vicventura21'),
('','NBMACT','battleminers',6,2.577707528030238e-8,25,false,false,null,'token-battleminers'),
('','NBMFUS','battleminers',6,3.68017325753743e-8,25,false,false,null,'token-battleminers'),
('','NBMMIN','battleminers',6,5.017245847237075e-8,25,false,false,null,'token-battleminers'),
('','NEON','tokenizednft',4,0.017317711665753344,25,false,false,null,'token-tokenizednft'),
('','NEWS','newstokenwax',6,6.286128663808752e-7,25,false,false,null,'token-newstokenwax'),
('','NONE','bobocoin.gm',8,0.0000189899741058121,25,false,false,null,'token-bobocoin-gm'),
('','NTHOHIO','clb4c.c.wam',8,5.6796797987064024e-8,25,false,false,null,'token-clb4c-c-wam'),
('','OCOIN','officetokens',4,0.0000015262170121614671,25,false,false,null,'token-officetokens'),
('','PEPEGOD','tokencreator',0,0,25,false,false,null,'token-tokencreator'),
('','PIXEL','penguincoins',4,0.000004736716509010073,25,false,false,null,'token-penguincoins'),
('','PMT','pigmentiatkn',8,0.00001016009732263442,25,false,false,null,'token-pigmentiatkn'),
('','PURPLE','purplepurple',8,0.002298525435079743,25,false,false,null,'token-purplepurple'),
('','RENT','rentventures',8,0.000003855582439085498,25,false,false,null,'token-rentventures'),
('','RLM','realmnftgame',4,5.197192111400341e-7,25,false,false,null,'token-realmnftgame'),
('','RUGG','rareruggapes',8,0.000030750379822948506,25,false,false,null,'token-rareruggapes'),
('','SATS','gkniftyheads',8,6.366525717562948e-9,25,false,false,null,'token-gkniftyheads'),
('','SEST','farmingtoken',4,0.000009520273568937444,25,false,false,null,'token-farmingtoken'),
('','SHELL','token.gr',4,7.105882897215262e-10,25,false,false,null,'token-token-gr'),
('','SILVER','silversilver',4,4.337859917644019e-8,25,false,false,null,'token-silversilver'),
('','SNAKGAS','novarallytok',0,4.8052108961145895e-8,25,false,false,null,'token-novarallytok'),
('','SPW','spacepowergm',4,0,25,false,false,null,'token-spacepowergm'),
('','STONKX','stonkrewardx',8,0.00015027495554674155,25,false,false,null,'token-stonkrewardx'),
('','TKTN','tktntktntktn',4,1.1193751478666468e-9,25,false,false,null,'token-tktntktntktn'),
('','TVL','hype.gm',8,0.00003132468751636877,25,false,false,null,'token-hype-gm'),
('','VORA','growharvest1',8,0.000027314368956986345,25,false,false,null,'token-growharvest1'),
('','WAXOIL','graffitiking',4,3.9788161624380226e-8,25,false,false,null,'token-graffitiking'),
('','WHOLY','zzzzzzzzzzz2',8,0.0020547973506396897,25,false,false,null,'token-zzzzzzzzzzz2'),
('','WOMBEE','yellowmobbee',4,1.2218843356624055e-11,25,false,false,null,'token-yellowmobbee'),
('','YGD','midgardtoken',8,5.574484690552736e-7,25,false,false,null,'token-midgardtoken'),
('','ZENDI','zendicoinage',4,0.0007608306807780058,25,false,false,null,'token-zendicoinage'),
('','BINX','waxbinxcoins',8,0.000001817424615987308,24,false,false,null,'token-waxbinxcoins'),
('','DMC','defiminingtk',4,0.011143965269721194,24,false,false,null,'token-defiminingtk'),
('','GM','capta1nhowdy',8,0.00006204473112315314,24,false,false,null,'token-capta1nhowdy'),
('','GMA','galaxytokens',4,4.580258352078142e-8,24,false,false,null,'token-galaxytokens'),
('','HOOT','dehoot.gm',4,3.524719355872242e-7,24,false,false,null,'token-dehoot-gm'),
('','HOTDOG','gkniftyheads',8,5.3887478028184965e-9,24,false,false,null,'token-gkniftyheads'),
('','KPOINT','appsbmtokens',2,0.000433818105244976,24,false,false,null,'token-appsbmtokens'),
('','MUBARAK','veneraxverse',7,1.5591324452537236e-7,24,false,false,null,'token-veneraxverse'),
('','ORGAN','unboundtoken',4,0.0000010063717897825988,24,false,false,null,'token-unboundtoken'),
('','RIOQ','rioqueensnft',4,0,24,false,false,null,'token-rioqueensnft'),
('','ASS','assyriancoin',6,0.00002335606892231162,23,true,false,null,'token-assyriancoin'),
('','BMP','boxmazecoins',4,1.475955002119085e-7,23,false,false,null,'token-boxmazecoins'),
('','CVPOINT','tonytrip.gm',8,0.000006194210261067798,23,false,false,null,'token-tonytrip-gm'),
('','CWTF','camelottoken',0,0.023075662837478167,23,false,false,null,'token-camelottoken'),
('','NITRO','wrgametokens',2,0.000005654191584668392,23,false,false,null,'token-wrgametokens'),
('','PINV','pixeltbanker',8,0.000013047156065698544,23,false,false,null,'token-pixeltbanker'),
('','SCHWAX','schwaxtokens',8,0.00005296357344632656,23,false,false,null,'token-schwaxtokens'),
('','TWAX','stockwaxcoms',4,0.005532354543755223,23,false,false,null,'token-stockwaxcoms'),
('','UPMAX','underpunks55',8,0.001921904693220964,23,false,false,null,'token-underpunks55'),
('','AXR','axreyltokens',8,1.1391321649994145e-8,22,false,false,null,'token-axreyltokens'),
('','EGO','triumph.gm',8,7.50488037783881e-8,22,false,false,null,'token-triumph-gm'),
('','EMRLD','unboundtoken',8,0,22,false,false,null,'token-unboundtoken'),
('','FLWD','spiceflowcnt',8,0,22,false,false,null,'token-spiceflowcnt'),
('','HAWK','tokencreator',0,0,22,false,false,null,'token-tokencreator'),
('','HPYHLWN','happyhallowe',8,0,22,false,false,null,'token-happyhallowe'),
('','HTT','hustletokens',4,0.023203242874130538,22,false,false,null,'token-hustletokens'),
('','MOB','dogefellasio',4,0.0000028117851103914888,22,false,false,null,'token-dogefellasio'),
('','MOB','wxmafiagangs',0,0,22,false,false,null,'token-wxmafiagangs'),
('','OXO','bmpm.gm',2,0,22,false,false,null,'token-bmpm-gm'),
('','PLAY','supergrinch1',8,0,22,false,false,null,'token-supergrinch1'),
('','PTC','iwsgamecoins',8,0,22,false,false,null,'token-iwsgamecoins'),
('','RR','richragecoin',4,0,22,false,false,null,'token-richragecoin'),
('','SCORPIO','easywallet12',8,1.0583868478233491e-7,22,false,false,null,'token-easywallet12'),
('','SPACE','tokenumkmwax',8,1.4714584181235394e-8,22,false,false,null,'token-tokenumkmwax'),
('','TRP','trgametokens',4,0,22,false,false,null,'token-trgametokens'),
('','TRW','trgametokens',4,0,22,false,false,null,'token-trgametokens'),
('','VENOM','serpentvenom',8,3.017858128187911e-8,22,false,false,null,'token-serpentvenom'),
('','ACTION','token.mcc',8,0.006603672836939594,21,false,false,null,'token-token-mcc'),
('','BUD','puffdaddy.gm',8,0,21,false,false,null,'token-puffdaddy-gm'),
('','BUMMY','tmoa4.c.wam',5,0,21,false,false,null,'token-tmoa4-c-wam'),
('','BUZZY','cilfunxtoken',9,7.987419218807776e-8,21,false,false,null,'token-cilfunxtoken'),
('','CUPCAKE','grrlbakeclub',8,0.0005524800124812018,21,false,false,null,'token-grrlbakeclub'),
('','CWTERR','nfterritoria',4,0,21,false,false,null,'token-nfterritoria'),
('','DBLN','dbln1wallet1',0,1.9971793961954365e-7,21,false,false,null,'token-dbln1wallet1'),
('','DIAMOND','tokencreator',0,0,21,false,false,null,'token-tokencreator'),
('','DICE','mc5wo.wam',8,0,21,false,false,null,'token-mc5wo-wam'),
('','DOGD','ilbau.wam',8,0,21,false,false,null,'token-ilbau-wam'),
('','DOOBAPI','tmoa4.c.wam',5,0.00002802362695782916,21,false,false,null,'token-tmoa4-c-wam'),
('','DWE','diggerstoken',4,0.0004737387565264072,21,false,false,null,'token-diggerstoken'),
('','DWSP','diggerstoken',4,0,21,false,false,null,'token-diggerstoken'),
('','EASYHOL','easywallet12',4,7.499584423560487e-10,21,false,false,null,'token-easywallet12'),
('','ESYEARN','easywallet12',4,6.5963887234976175e-12,21,false,false,null,'token-easywallet12'),
('','FIGMA','tmoa4.c.wam',5,0,21,false,false,null,'token-tmoa4-c-wam'),
('','FUNNYMO','yejjy.wam',8,0,21,false,false,null,'token-yejjy-wam'),
('','GOLDENP','tokencreator',0,0,21,false,false,null,'token-tokencreator'),
('','HOME','qrcode.gm',8,2.1832929861507457,21,false,false,null,'token-qrcode-gm'),
('','HTN','hustletokens',4,0.0030867572397036734,21,false,false,null,'token-hustletokens'),
('','KIGMA','tmoa4.c.wam',5,0.00003562444900199343,21,false,false,null,'token-tmoa4-c-wam'),
('','LCR','tokenscosmos',8,0,21,false,false,null,'token-tokenscosmos'),
('','LOOPY','loopy.gm',8,0,21,false,false,null,'token-loopy-gm'),
('','LTGYEAR','liquiditgold',8,0.0000013457264808202506,21,false,false,null,'token-liquiditgold'),
('','LUMMY','tmoa4.c.wam',5,0,21,false,false,null,'token-tmoa4-c-wam'),
('','MADMAN','tokencreator',6,0,21,false,false,null,'token-tokencreator'),
('','ME','bmpm.gm',4,0,21,false,false,null,'token-bmpm-gm'),
('','MPS','mns.gm',8,0,21,false,false,null,'token-mns-gm'),
('','MUG','gkniftyheads',8,1.7960631484260172e-9,21,false,false,null,'token-gkniftyheads'),
('','NEWRSP','newenergyrsp',8,0,21,false,false,null,'token-newenergyrsp'),
('','PDWOOD','mc5wo.wam',8,4.662613528926939e-9,21,false,false,null,'token-mc5wo-wam'),
('','PEPEONW','tokencreator',0,0,21,false,false,null,'token-tokencreator'),
('','PIZZA','qrcode.gm',8,0,21,false,false,null,'token-qrcode-gm'),
('','PUMP','supergrinch1',4,0.00001631345389614711,21,false,false,null,'token-supergrinch1'),
('','RTT','rtdgametoken',8,0.0014288378815486764,21,false,false,null,'token-rtdgametoken'),
('','RUMBLE','themetagirls',8,0.00002317562608348191,21,false,false,null,'token-themetagirls'),
('','SBFOOD','skybourggame',8,0.4176044727299964,21,false,false,null,'token-skybourggame'),
('','SEX','ilbau.wam',6,0,21,false,false,null,'token-ilbau-wam'),
('','SFOOD','sectortokens',4,0,21,false,false,null,'token-sectortokens'),
('','WEED','ilbau.wam',6,0,21,false,false,null,'token-ilbau-wam'),
('','WOOL','goldenfarmtk',4,0,21,false,false,null,'token-goldenfarmtk'),
('','WSHIELD','cryptoshield',8,0,21,false,false,null,'token-cryptoshield'),
('','YIELD','rupdud143143',8,0,21,false,false,null,'token-rupdud143143'),
('','ZOINKS','1twothreefow',4,0.0003353013187205211,21,false,false,null,'token-1twothreefow'),
('','AIGEN','iruq4.c.wam',8,0,20,false,false,null,'token-iruq4-c-wam'),
('','BALLIN','tmoa4.c.wam',5,0,20,false,false,null,'token-tmoa4-c-wam'),
('','BIGMA','tmoa4.c.wam',5,0,20,false,false,null,'token-tmoa4-c-wam'),
('','BOOPAPI','tmoa4.c.wam',5,0,20,false,false,null,'token-tmoa4-c-wam'),
('','BUXIUM','rupdud143143',4,0,20,false,false,null,'token-rupdud143143'),
('','CAT','ilbau.wam',8,0,20,false,false,null,'token-ilbau-wam'),
('','CHATGPT','axcilla.gm',8,0.0002300265116137231,20,false,false,null,'token-axcilla-gm'),
('','CHILLIN','tmoa4.c.wam',5,0.000033057193605390236,20,false,false,null,'token-tmoa4-c-wam'),
('','CHUPAPY','tmoa4.c.wam',5,0,20,false,false,null,'token-tmoa4-c-wam'),
('','CLEAR','axcilla.gm',8,10.785751754345064,20,false,false,null,'token-axcilla-gm'),
('','COIN','themetagirls',8,0,20,false,false,null,'token-themetagirls'),
('','DIGMA','tmoa4.c.wam',5,0,20,false,false,null,'token-tmoa4-c-wam'),
('','DUMMY','tmoa4.c.wam',5,0,20,false,false,null,'token-tmoa4-c-wam'),
('','ESTOKEN','easywallet12',4,2.3413018830097413e-11,20,false,false,null,'token-easywallet12'),
('','ESYFARM','easywallet12',4,0,20,false,false,null,'token-easywallet12'),
('','EUSD','futureusd.gm',8,8.248248601124421e-10,20,false,false,null,'token-futureusd-gm'),
('','FARMER','easywallet12',8,0.00000720378252343984,20,false,false,null,'token-easywallet12'),
('','GUMY','tmoa4.c.wam',5,0,20,false,false,null,'token-tmoa4-c-wam'),
('','HEMP','puffdaddy.gm',8,0,20,false,false,null,'token-puffdaddy-gm'),
('','HIGMA','tmoa4.c.wam',5,0.00002787218106787298,20,false,false,null,'token-tmoa4-c-wam'),
('','JOKE','ilbau.wam',2,0,20,false,false,null,'token-ilbau-wam'),
('','KOBBI','tmoa4.c.wam',5,0,20,false,false,null,'token-tmoa4-c-wam'),
('','LEAF','naturestoken',4,0,20,false,false,null,'token-naturestoken'),
('','LIDDY','tmoa4.c.wam',5,0,20,false,false,null,'token-tmoa4-c-wam'),
('','LOOPAPI','tmoa4.c.wam',5,0,20,false,false,null,'token-tmoa4-c-wam'),
('','MARKET','themetagirls',8,0.000034216014375405826,20,false,false,null,'token-themetagirls'),
('','MILIONT','easywallet12',4,2.444327291543347e-10,20,false,false,null,'token-easywallet12'),
('','MKS','mns.gm',8,0,20,false,false,null,'token-mns-gm'),
('','NIGGAS','ilbau.wam',6,0.00002627690125486708,20,false,false,null,'token-ilbau-wam'),
('','NIGGR','tmoa4.c.wam',5,0,20,false,false,null,'token-tmoa4-c-wam'),
('','PGTERR','nfterritoria',4,0,20,false,false,null,'token-nfterritoria'),
('','PILL','tmoa4.c.wam',5,0,20,false,false,null,'token-tmoa4-c-wam'),
('','RUGPULL','ilbau.wam',4,0,20,false,false,null,'token-ilbau-wam'),
('','SBMCORE','skybourggame',8,0,20,false,false,null,'token-skybourggame'),
('','TSHIELD','cryptoshield',8,0.022882002317352667,20,false,false,null,'token-cryptoshield'),
('','WAXY','waxyuniverse',8,1.7630093893285794,20,false,false,null,'token-waxyuniverse'),
('','YELLOW','definedollar',8,0.2459975090068206,20,false,false,null,'token-definedollar'),
('','AXY','axreyltokens',8,0,19,false,false,null,'token-axreyltokens'),
('','WURST','supergrinch1',4,0.3051247851682113,17,false,false,null,'token-supergrinch1'),
('','VXGEN','veneraxverse',7,1.0173070847540013e-8,16,false,false,null,'token-veneraxverse'),
('','A','kilswitch.gm',8,2.050123341271527e-9,15,false,false,null,'token-kilswitch-gm'),
('','A','picante.gm',8,2.2478803199765118e-10,15,false,false,null,'token-picante-gm'),
('','AA','kilswitch.gm',8,4.997892327404008e-10,15,false,false,null,'token-kilswitch-gm'),
('','AA','picante.gm',8,0,15,false,false,null,'token-picante-gm'),
('','AAA','kilswitch.gm',8,0,15,false,false,null,'token-kilswitch-gm'),
('','AAA','picante.gm',8,6.422461915076208e-10,15,false,false,null,'token-picante-gm'),
('','AAAA','picante.gm',8,3.294415449632142e-10,15,false,false,null,'token-picante-gm'),
('','AAAAAAA','picante.gm',8,2.768726498596542e-10,15,false,false,null,'token-picante-gm'),
('','AAR','aarmetaverse',8,0.00033974864603384747,15,false,false,null,'token-aarmetaverse'),
('','AAT','warriorwombs',8,0.10410447437966422,15,false,false,null,'token-warriorwombs'),
('','ABD','meraputilabs',9,9.95529398601798e-8,15,false,false,null,'token-meraputilabs'),
('','ACADEMY','academytoken',8,0,15,false,false,null,'token-academytoken'),
('','ACHA','tiktoktobrut',8,0,15,false,false,null,'token-tiktoktobrut'),
('','ACK','marstokensgo',4,0.000009876359628827775,15,false,false,null,'token-marstokensgo'),
('','AEXP','arenaxptoken',4,0.000004678042669931872,15,false,false,null,'token-arenaxptoken'),
('','AF','bmpm.gm',8,5.069417474691508e-9,15,false,false,null,'token-bmpm-gm'),
('','AFGLO','swap.taco',4,6.808521478317836e-13,15,false,false,null,'taco-swap'),
('','AGNESMO','tiktoktobrut',7,1.284606181597308e-9,15,false,false,null,'token-tiktoktobrut'),
('','AGORA','agorastokens',8,0.000013071968854309437,15,false,false,null,'token-agorastokens'),
('','AIHELL','serialskillu',8,0,15,false,false,null,'token-serialskillu'),
('','AIHOUND','serialskillu',8,1.0225157234338176e-8,15,false,false,null,'token-serialskillu'),
('','AIMOSES','serialskillu',8,8.393416023194748e-9,15,false,false,null,'token-serialskillu'),
('','AIR','wnggtoken.gm',2,0,15,false,false,null,'token-wnggtoken-gm'),
('','AIRNET','newlive.gm',8,0.00002343768490746444,15,false,false,null,'token-newlive-gm'),
('','AISATAN','serialskillu',8,4.682311690842315e-7,15,false,false,null,'token-serialskillu'),
('','AJENG','tiktoktobrut',8,9.379481294389802e-7,15,false,false,null,'token-tiktoktobrut'),
('','AJPY','futurejpy.gm',8,2.5149395792873275e-10,15,false,false,null,'token-futurejpy-gm'),
('','ALCH','alchemyswapy',4,0,15,false,false,null,'token-alchemyswapy'),
('','ALFA','token.alpha',4,1.5585987474780322e-9,15,false,false,null,'token-token-alpha'),
('','ALIFBAT','veneraxverse',8,0,15,false,false,null,'token-veneraxverse'),
('','ALL','bmpm.gm',8,0.09360988176012008,15,false,false,null,'token-bmpm-gm'),
('','ALPHA','coolkangaroo',0,0,15,false,false,null,'token-coolkangaroo'),
('','ALPU','alpacastoken',8,0.00003754119966033742,15,false,false,null,'token-alpacastoken'),
('','AMG','noname4amigo',9,0.00009226930732659208,15,false,false,null,'token-noname4amigo'),
('','AMTHY','unboundtoken',6,0,15,false,false,null,'token-unboundtoken'),
('','ANAL','serialskillu',8,7.332421962694846e-8,15,false,false,null,'token-serialskillu'),
('','ANANAS','alleycat.gm',8,0.025442239018986835,15,false,false,null,'token-alleycat-gm'),
('','ANGELIN','tiktoktobrut',8,9.90844743465681e-7,15,false,false,null,'token-tiktoktobrut'),
('','ANI','anionereward',0,0,15,false,false,null,'token-anionereward'),
('','ANIME','animecoinart',8,0,15,false,false,null,'token-animecoinart'),
('','ANPR','futurenpr.gm',8,0,15,false,false,null,'token-futurenpr-gm'),
('','ANTLERS','tok.waxdeers',4,6.713243382751109e-7,15,false,false,null,'token-tok-waxdeers'),
('','ANU','anubistokens',4,0,15,false,false,null,'token-anubistokens'),
('','ANVIL','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','ANYA','tiktoktobrut',8,7.378189633402683e-10,15,false,false,null,'token-tiktoktobrut'),
('','AOFS','ageoftokenss',4,0,15,false,false,null,'token-ageoftokenss'),
('','AOFW','ageoftokenss',4,0.0000059622590751356,15,false,false,null,'token-ageoftokenss'),
('','AOGG','arenaoftoken',4,0.0000015222863492290338,15,false,false,null,'token-arenaoftoken'),
('','APEASH','waxapesmoker',8,0.0005946360637710973,15,false,false,null,'token-waxapesmoker'),
('','APEX','hodlbits.gm',8,2.278144985693119e-7,15,false,false,null,'token-hodlbits-gm'),
('','APH','e.rplanet',4,0.00009159214350511328,15,false,false,null,'rplanet'),
('','APRILIA','tiktoktobrut',8,9.204626443892258e-7,15,false,false,null,'token-tiktoktobrut'),
('','AQUA','aquascapeart',8,0.00843643427165966,15,false,false,null,'token-aquascapeart'),
('','AQUAFIN','godsofallera',8,0.0000030965225595948095,15,false,false,null,'token-godsofallera'),
('','AQUAGOD','aquascapeart',8,1.0878602736697127,15,false,false,null,'token-aquascapeart'),
('','ARBITER','rupdud143143',8,0.542268035295223,15,false,false,null,'token-rupdud143143'),
('','ARBTC','s.architect',8,0.000001565601554248519,15,false,false,null,'token-s-architect'),
('','ARBUS','s.architect',8,0.0013436912087667618,15,false,false,null,'token-s-architect'),
('','ARCAN','arcaniumtokn',8,0.0003763575613086772,15,false,false,null,'token-arcaniumtokn'),
('','ARCTH','t.architect',8,0.00011644382925287706,15,false,false,null,'token-t-architect'),
('','ARFISH','arealmtokens',4,0.000024338034983937425,15,false,false,null,'token-arealmtokens'),
('','ARGOLD','arealmtokens',4,0.00002764561741053081,15,false,false,null,'token-arealmtokens'),
('','ARIRON','arealmtokens',4,0.0000341120918534888,15,false,false,null,'token-arealmtokens'),
('','ARK','token.ark',4,2.911271906165124e-7,15,false,false,null,'token-token-ark'),
('','ARKR','veneraxverse',9,0,15,false,false,null,'token-veneraxverse'),
('','ARLDS','s.architect',8,0,15,false,false,null,'token-s-architect'),
('','ARMS','armsworldmag',8,0.036627530546317455,15,false,false,null,'token-armsworldmag'),
('','ART','chainexpotok',4,0,15,false,false,null,'token-chainexpotok'),
('','ART','goldarttoken',4,0.000033677698596138,15,false,false,null,'token-goldarttoken'),
('','AS','bmpm.gm',8,2.364077214115515e-9,15,false,false,null,'token-bmpm-gm'),
('','ASGLO','swap.taco',4,4.586543248870425e-13,15,false,false,null,'taco-swap'),
('','ASH','nftburntoken',8,0,15,false,false,null,'token-nftburntoken'),
('','ASH','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','ASS','bootiesforme',4,0.00003393037274149644,15,false,false,null,'token-bootiesforme'),
('','ASSETS','bobocoin.gm',8,9.129252263051275e-8,15,false,false,null,'token-bobocoin-gm'),
('','ASTRO','astrotokensc',8,8.653278707750913e-8,15,false,false,null,'token-astrotokensc'),
('','ASUL','rupdud143143',2,1.1796633816126896e-15,15,false,false,null,'token-rupdud143143'),
('','ASYANTI','tiktoktobrut',8,0.000001231721826995135,15,false,false,null,'token-tiktoktobrut'),
('','ATM','atomatokensc',4,0,15,false,false,null,'token-atomatokensc'),
('','AUGX','futureugx.gm',8,5.596660523265577e-10,15,false,false,null,'token-futureugx-gm'),
('','AURAKSH','tiktoktobrut',8,9.379338458721032e-9,15,false,false,null,'token-tiktoktobrut'),
('','AUREUS','farmingtoken',4,0.00034553328439905967,15,false,false,null,'token-farmingtoken'),
('','AURI','1auriantoken',3,0.00014961149565878242,15,false,false,null,'token-1auriantoken'),
('','AUSD','futureusd.gm',8,1.9636931536098424e-10,15,false,false,null,'token-futureusd-gm'),
('','AWAX','awaxdaotoken',4,0,15,false,false,null,'token-awaxdaotoken'),
('','AWKWARD','serialskillu',8,1.8457285120344197e-9,15,false,false,null,'token-serialskillu'),
('','AX','asteroxapvvx',4,0,15,false,false,null,'token-asteroxapvvx'),
('','AXCILLA','qrcode.gm',8,0.00491682435775868,15,false,false,null,'token-qrcode-gm'),
('','AXIK','axcilla.gm',8,0.00016582723757304195,15,false,false,null,'token-axcilla-gm'),
('','AXIKLLA','axcilla.gm',8,8.549854280023622e-7,15,false,false,null,'token-axcilla-gm'),
('','AXLE','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','AZUR','unboundtoken',8,0.0000025477390390161525,15,false,false,null,'token-unboundtoken'),
('','AZURA','veneraxverse',8,1.913664831434833e-8,15,false,false,null,'token-veneraxverse'),
('','B','kilswitch.gm',8,8.160959704239592e-10,15,false,false,null,'token-kilswitch-gm'),
('','B','picante.gm',8,0,15,false,false,null,'token-picante-gm'),
('','BABE','babe.hodl',0,0,15,false,false,null,'token-babe-hodl'),
('','BACON','waxlord.gm',4,0,15,false,false,null,'token-waxlord-gm'),
('','BAKSOW','cilfunxtoken',9,1.9332932989880342e-8,15,false,false,null,'token-cilfunxtoken'),
('','BALLZ','goofancor.gm',8,0.0000028280598632070164,15,false,false,null,'token-goofancor-gm'),
('','BANANA','banana.moon',4,0.00025347883896344083,15,false,false,null,'token-banana-moon'),
('','BANANAS','qdil2.c.wam',8,4.1968900505718696e-7,15,false,false,null,'token-qdil2-c-wam'),
('','BANANAZ','rareruggapes',8,1.2558279363952153e-7,15,false,false,null,'token-rareruggapes'),
('','BANGOUT','tokenizednft',4,0.0026014847114054804,15,false,false,null,'token-tokenizednft'),
('','BANJO','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','BANK','waxlord.gm',4,2.3083675037870165e-13,15,false,false,null,'token-waxlord-gm'),
('','BANKER','bmpm.gm',8,1.7245098128793448e-9,15,false,false,null,'token-bmpm-gm'),
('','BANQTA','msourcetoken',0,0,15,false,false,null,'token-msourcetoken'),
('','BANQTB','msourcetoken',0,0,15,false,false,null,'token-msourcetoken'),
('','BANQTC','msourcetoken',0,0,15,false,false,null,'token-msourcetoken'),
('','BANQTD','msourcetoken',0,0,15,false,false,null,'token-msourcetoken'),
('','BANQTE','msourcetoken',0,0,15,false,false,null,'token-msourcetoken'),
('','BARK','waxlord.gm',4,1.1660578086039524e-13,15,false,false,null,'token-waxlord-gm'),
('','BARLEY','waxlord.gm',4,2.1444965417428498e-13,15,false,false,null,'token-waxlord-gm'),
('','BARN','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','BASED','basedcoinzzz',7,6.37836942376828e-8,15,false,false,null,'token-basedcoinzzz'),
('','BATGAUN','star.drgn',8,0,15,false,false,null,'token-star-drgn'),
('','BB','picante.gm',8,0,15,false,false,null,'token-picante-gm'),
('','BBBB','kilswitch.gm',8,0,15,false,false,null,'token-kilswitch-gm'),
('','BBBB','picante.gm',8,6.531933525416151e-9,15,false,false,null,'token-picante-gm'),
('','BCT','metagalact2s',4,0,15,false,false,null,'token-metagalact2s'),
('','BEADS','serialskillu',8,1.7989106595756672e-11,15,false,false,null,'token-serialskillu'),
('','BEANS','jurassic.fx',8,0.0000012075794883971966,15,false,false,null,'token-jurassic-fx'),
('','BEANS','waxlord.gm',4,0,15,false,false,null,'token-waxlord-gm'),
('','BEAR','waxlord.gm',2,1.1623646375238668e-14,15,false,false,null,'token-waxlord-gm'),
('','BEE','beewaxmarket',8,0.000013113820626043757,15,false,false,null,'token-beewaxmarket'),
('','BEER','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','BEES','beedeebeeeee',8,0.041566154971201474,15,false,false,null,'token-beedeebeeeee'),
('','BEES','waxlord.gm',4,2.95873020322281e-13,15,false,false,null,'token-waxlord-gm'),
('','BEESWAX','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','BEET','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','BET','betdividends',4,0.0008977160066813985,15,false,false,null,'token-betdividends'),
('','BETTY','tiktoktobrut',8,7.662182958418564e-10,15,false,false,null,'token-tiktoktobrut'),
('','BFX','bytefactoryx',8,0,15,false,false,null,'token-bytefactoryx'),
('','BGFOCUS','beastreserve',4,0.0000047828345411075715,15,false,false,null,'token-beastreserve'),
('','BGT','genie.bx',8,0.000011358289696024507,15,false,false,null,'token-genie-bx'),
('','BGWATER','beastreserve',4,5.58474413991904e-7,15,false,false,null,'token-beastreserve'),
('','BHOOMI','ahantravh.gm',8,1.999424558581618e-7,15,false,false,null,'token-ahantravh-gm'),
('','BILL','joshuaauhsoj',8,7.400688138149531e-7,15,false,false,null,'token-joshuaauhsoj'),
('','BING','bmpm.gm',8,2.054181609351223e-8,15,false,false,null,'token-bmpm-gm'),
('','BIONIC','unboundtoken',4,4.08533881150234e-7,15,false,false,null,'token-unboundtoken'),
('','BIPOT','bobocoin.gm',8,0.29549952571133065,15,false,false,null,'token-bobocoin-gm'),
('','BITCON','serialskillu',8,1.2262126503771953e-10,15,false,false,null,'token-serialskillu'),
('','BITCORE','hodlbits.gm',8,0.012013105411818104,15,false,false,null,'token-hodlbits-gm'),
('','BITE','waxlord.gm',8,2.2759868716542163e-8,15,false,false,null,'token-waxlord-gm'),
('','BITS','extexplorers',4,0.0003050637474840896,15,false,false,null,'token-extexplorers'),
('','BJPY','futurejpy.gm',8,2.873905986399778e-10,15,false,false,null,'token-futurejpy-gm'),
('','BLAZIN','gkniftyheads',8,3.532317088289862e-7,15,false,false,null,'token-gkniftyheads'),
('','BLOOM','exzoticfarms',8,5.668104891033022,15,false,false,null,'token-exzoticfarms'),
('','BLOX','brixbrixtoke',8,0.00006320222403238693,15,false,false,null,'token-brixbrixtoke'),
('','BLUE','blueeyesdesc',8,0.000006859415603221031,15,false,false,null,'token-blueeyesdesc'),
('','BLUEWIZ','bluewizard',8,0.0000953370606435794,15,false,false,null,'token-bluewizard'),
('','BLUX','bluxbluxblux',0,5.944429841625388e-7,15,false,false,null,'token-bluxbluxblux'),
('','BLW','blistaworld2',8,1.2214714796007287e-7,15,false,false,null,'token-blistaworld2'),
('','BMC','boxmazecoins',4,1.993650952117389e-7,15,false,false,null,'token-boxmazecoins'),
('','BMR','boxmazecoins',4,1.6442886171148702e-7,15,false,false,null,'token-boxmazecoins'),
('','BMTL','xpsgametoken',6,0.0000016862788293947546,15,false,false,null,'token-xpsgametoken'),
('','BNPR','futurenpr.gm',8,0,15,false,false,null,'token-futurenpr-gm'),
('','BOBABU','bobocoin.gm',4,0,15,false,false,null,'token-bobocoin-gm'),
('','BOBAC','bobocoin.gm',4,0,15,false,false,null,'token-bobocoin-gm'),
('','BOBAE','bobocoin.gm',4,0,15,false,false,null,'token-bobocoin-gm'),
('','BOBAG','bobocoin.gm',4,0,15,false,false,null,'token-bobocoin-gm'),
('','BOBAGE','bobocoin.gm',4,0,15,false,false,null,'token-bobocoin-gm'),
('','BOBAH','bobocoin.gm',4,0,15,false,false,null,'token-bobocoin-gm'),
('','BOBAIA','bobocoin.gm',4,0,15,false,false,null,'token-bobocoin-gm'),
('','BOBAJI','bobocoin.gm',4,0,15,false,false,null,'token-bobocoin-gm'),
('','BOBAS','bobocoin.gm',4,0,15,false,false,null,'token-bobocoin-gm'),
('','BOBAU','bobocoin.gm',4,0,15,false,false,null,'token-bobocoin-gm'),
('','BOBAV','bobocoin.gm',4,0,15,false,false,null,'token-bobocoin-gm'),
('','BOBAXA','bobocoin.gm',4,0,15,false,false,null,'token-bobocoin-gm'),
('','BOBAYO','bobocoin.gm',4,0,15,false,false,null,'token-bobocoin-gm'),
('','BOBEB','bobocoin.gm',4,0,15,false,false,null,'token-bobocoin-gm'),
('','BOBED','bobocoin.gm',4,0,15,false,false,null,'token-bobocoin-gm'),
('','BOBEDU','bobocoin.gm',4,0,15,false,false,null,'token-bobocoin-gm'),
('','BOBEH','bobocoin.gm',4,0,15,false,false,null,'token-bobocoin-gm'),
('','BOBEI','bobocoin.gm',4,0,15,false,false,null,'token-bobocoin-gm'),
('','BOBEIO','bobocoin.gm',4,0.12204064065081684,15,false,false,null,'token-bobocoin-gm'),
('','BOBEJ','bobocoin.gm',4,0,15,false,false,null,'token-bobocoin-gm'),
('','BOBEKA','bobocoin.gm',4,0,15,false,false,null,'token-bobocoin-gm'),
('','BOBEN','bobocoin.gm',4,0,15,false,false,null,'token-bobocoin-gm'),
('','BOBEO','bobocoin.gm',4,0,15,false,false,null,'token-bobocoin-gm'),
('','BOBEOI','bobocoin.gm',4,0,15,false,false,null,'token-bobocoin-gm'),
('','BOBESU','bobocoin.gm',4,0,15,false,false,null,'token-bobocoin-gm'),
('','BOBEU','bobocoin.gm',4,0,15,false,false,null,'token-bobocoin-gm'),
('','BOBEVO','bobocoin.gm',4,0,15,false,false,null,'token-bobocoin-gm'),
('','BOBEX','bobocoin.gm',4,0,15,false,false,null,'token-bobocoin-gm'),
('','BOBEXO','bobocoin.gm',4,0,15,false,false,null,'token-bobocoin-gm'),
('','BOBEZ','bobocoin.gm',4,0,15,false,false,null,'token-bobocoin-gm'),
('','BOBIB','bobocoin.gm',4,0,15,false,false,null,'token-bobocoin-gm'),
('','BOBOYI','bobocoin.gm',4,0,15,false,false,null,'token-bobocoin-gm'),
('','BOC','superrunfund',4,0,15,false,false,null,'token-superrunfund'),
('','BOCO','bobocoin.gm',8,7.533143577417525e-7,15,false,false,null,'token-bobocoin-gm'),
('','BONE','token.brpg',0,0.00011456416861611526,15,false,false,null,'token-token-brpg'),
('','BONESHD','tokenoftezca',4,0.00000575697622269941,15,false,false,null,'token-tokenoftezca'),
('','BONUS','yejjy.wam',8,0.000001654309302640279,15,false,false,null,'token-yejjy-wam'),
('','BOOST','novarallytok',0,5.001620677095281e-10,15,false,false,null,'token-novarallytok'),
('','BOOT','memecreators',8,6.268895580118989e-10,15,false,false,null,'token-memecreators'),
('','BOPIXBO','bobocoin.gm',8,1.8781563109816532e-9,15,false,false,null,'token-bobocoin-gm'),
('','BORK','timberlegend',7,0.0013215885112475342,15,false,false,null,'token-timberlegend'),
('','BOX','token.box',6,0.005174238681842494,15,false,false,null,'defibox'),
('','BOXY','boxycoinnfts',0,0,15,false,false,null,'token-boxycoinnfts'),
('','BPB','beeparktoken',4,0,15,false,false,null,'token-beeparktoken'),
('','BPH','beeparktoken',4,0,15,false,false,null,'token-beeparktoken'),
('','BPR','beeparktoken',4,0,15,false,false,null,'token-beeparktoken'),
('','BPVALUE','bobocoin.gm',8,0.0000013532531910354328,15,false,false,null,'token-bobocoin-gm'),
('','BREAD','waxlord.gm',8,2.9367510679412705e-9,15,false,false,null,'token-waxlord-gm'),
('','BREWERY','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','BRIX','brixbrixtoke',4,0.000008566352047709704,15,false,false,null,'token-brixbrixtoke'),
('','BROKE','brokentools1',8,0.000019969989043508257,15,false,false,null,'token-brokentools1'),
('','BRONZE','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','BRONZEG','stockholmwax',6,0,15,false,false,null,'token-stockholmwax'),
('','BSHIELD','tokenizednft',4,0,15,false,false,null,'token-tokenizednft'),
('','BTC','btcmoontknnn',8,0,15,false,false,null,'token-btcmoontknnn'),
('','BTK','miningntwrkt',4,0.000006636289027056292,15,false,false,null,'token-miningntwrkt'),
('','BTZC','waxbeatzcoin',6,8.467891678882097e-7,15,false,false,null,'token-waxbeatzcoin'),
('','BUFR','yoyinsoly214',8,0.0018089349483045023,15,false,false,null,'token-yoyinsoly214'),
('','BUGX','futureugx.gm',8,8.211202095207484e-10,15,false,false,null,'token-futureugx-gm'),
('','BUI','rareruggapes',8,0.016736654993857344,15,false,false,null,'token-rareruggapes'),
('','BUITHED','rareruggapes',8,0.119508103420771,15,false,false,null,'token-rareruggapes'),
('','BULL','waxlord.gm',2,1.7273469336392472e-14,15,false,false,null,'token-waxlord-gm'),
('','BULLS','joshuaauhsoj',8,3.028055617224557e-7,15,false,false,null,'token-joshuaauhsoj'),
('','BULLWAX','veneraxverse',8,0,15,false,false,null,'token-veneraxverse'),
('','BUNGA','tiktoktobrut',7,7.697792518573741e-10,15,false,false,null,'token-tiktoktobrut'),
('','BUNO','bunovartoken',4,0,15,false,false,null,'token-bunovartoken'),
('','BUSD','futureusd.gm',8,2.464129783983066e-10,15,false,false,null,'token-futureusd-gm'),
('','BUTTER','waxlord.gm',8,3.9768456192247253e-7,15,false,false,null,'token-waxlord-gm'),
('','BXM','trepur143143',8,0.018478978444197533,15,false,false,null,'token-trepur143143'),
('','BXW','token.bx',4,0.00006285873218862883,15,false,false,null,'token-token-bx'),
('','BYTE','bytefactoryx',8,0,15,false,false,null,'token-bytefactoryx'),
('','BYTT','bi.tt',5,0.16344765559730917,15,false,false,null,'token-bi-tt'),
('','BZWB','burgerztoken',4,0.000002161830965459368,15,false,false,null,'token-burgerztoken'),
('','BZWC','burgerztoken',4,0.000001947877698408834,15,false,false,null,'token-burgerztoken'),
('','BZWP','burgerztoken',4,0.0000021314062093371543,15,false,false,null,'token-burgerztoken'),
('','C','picante.gm',8,4.939046995622081e-9,15,false,false,null,'token-picante-gm'),
('','CABI','cabempirenft',2,0.0008817085900861926,15,false,false,null,'token-cabempirenft'),
('','CAITG','metatoken.gm',0,0,15,false,false,null,'token-metatoken-gm'),
('','CAKE','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','CAMELIA','tiktoktobrut',8,0.0000010129375781748956,15,false,false,null,'token-tiktoktobrut'),
('','CANDLE','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','CANDY','candystore21',4,0.0019407191658684256,15,false,false,null,'token-candystore21'),
('','CANE','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','CAPON','e.rplanet',4,2.0322113076193464e-8,15,false,false,null,'rplanet'),
('','CARROT','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','CARZ','heissavage11',8,1.54715395635785e-7,15,false,false,null,'token-heissavage11'),
('','CASU','parovparovpa',4,0.000015822740644921833,15,false,false,null,'token-parovparovpa'),
('','CAT','funnycatsnft',2,4.786089043072637e-7,15,false,false,null,'token-funnycatsnft'),
('','CATIZ','tiktoktobrut',7,8.774954736701886e-9,15,false,false,null,'token-tiktoktobrut'),
('','CATNIP','funnycatsnft',2,1.6540536925998406e-7,15,false,false,null,'token-funnycatsnft'),
('','CATNIP','token.yeet',8,0.007441011514008749,15,false,false,null,'token-token-yeet'),
('','CBAND','token.quasar',4,0.0017159695365823496,15,false,false,null,'token-token-quasar'),
('','CBIT','farmingtoken',4,0.00007072680495421683,15,false,false,null,'token-farmingtoken'),
('','CBX','bawtokens.gm',8,1.4032107913033412e-7,15,false,false,null,'token-bawtokens-gm'),
('','CC','picante.gm',8,0,15,false,false,null,'token-picante-gm'),
('','CCCC','picante.gm',8,2.307042100423497e-10,15,false,false,null,'token-picante-gm'),
('','CDCARBZ','clashdometkn',4,0.000019328433439699807,15,false,false,null,'token-clashdometkn'),
('','CDJIGO','clashdometkn',4,0.000009067738826934224,15,false,false,null,'token-clashdometkn'),
('','CDT','metalwarmint',0,0,15,false,false,null,'token-metalwarmint'),
('','CDXX','picante.gm',8,0.010324791953987804,15,false,false,null,'token-picante-gm'),
('','CEE','token.brpg',0,0.00011259927513090148,15,false,false,null,'token-token-brpg'),
('','CEPLAX','veneraxverse',6,0,15,false,false,null,'token-veneraxverse'),
('','CFWTEMP','msourcetoken',0,0,15,false,false,null,'token-msourcetoken'),
('','CG','chaincreatr2',8,0.0007576352232435182,15,false,false,null,'token-chaincreatr2'),
('','CHAD','serialskillu',8,6.064123470406378e-10,15,false,false,null,'token-serialskillu'),
('','CHAIN','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','CHAOS','element.tfmw',0,4.117017151652403e-9,15,false,false,null,'token-element-tfmw'),
('','CHAOS','serialskillu',8,1.1765033307796124e-10,15,false,false,null,'token-serialskillu'),
('','CHAOS','xcryptotoken',0,9.667074488980403e-11,15,false,false,null,'token-xcryptotoken'),
('','CHARM','novarallytok',3,0.0000010776919339692678,15,false,false,null,'token-novarallytok'),
('','CHEESE','waxlord.gm',8,0.000015879179089047233,15,false,false,null,'token-waxlord-gm'),
('','CHIBI','joshuaauhsoj',4,0.02149899495238623,15,false,false,null,'token-joshuaauhsoj'),
('','CHICKEN','wahahawaha11',8,0.009420043299878042,15,false,false,null,'token-wahahawaha11'),
('','CHICKEN','waxlord.gm',8,1.202600307238191e-8,15,false,false,null,'token-waxlord-gm'),
('','CHICKY','cilfunxtoken',9,6.6719482882435725e-9,15,false,false,null,'token-cilfunxtoken'),
('','CHIPS','xcryptochips',8,5.5108741940354155e-8,15,false,false,null,'token-xcryptochips'),
('','CHMP','chimp.champs',0,0,15,false,false,null,'token-chimp-champs'),
('','CHOMP','visionz44.gm',8,0.000007991084413327641,15,false,false,null,'token-visionz44-gm'),
('','CHRONA','chronatoken1',4,0.0018632273565878197,15,false,false,null,'token-chronatoken1'),
('','CHSR','chausartoken',4,0.00152189796892779,15,false,false,null,'token-chausartoken'),
('','CHUK','cilfunxtoken',9,0,15,false,false,null,'token-cilfunxtoken'),
('','CILBORN','masterxtoken',6,1.5261206208088505e-9,15,false,false,null,'token-masterxtoken'),
('','CILFUN','masterxtoken',9,2.3098359591541636e-8,15,false,false,null,'token-masterxtoken'),
('','CILMAST','masterxtoken',9,8.232835574181267e-9,15,false,false,null,'token-masterxtoken'),
('','CIRCUS','waxlord.gm',8,0.000056966424658534624,15,false,false,null,'token-waxlord-gm'),
('','CITYRUN','ogcityrunner',8,0.000026827192274384977,15,false,false,null,'token-ogcityrunner'),
('','CJPY','futurejpy.gm',8,0,15,false,false,null,'token-futurejpy-gm'),
('','CKTERR','nfterritoria',4,0,15,false,false,null,'token-nfterritoria'),
('','CLANKER','veneraxverse',4,6.621239905105586e-13,15,false,false,null,'token-veneraxverse'),
('','CLAP','cilfunxtoken',9,1.0080640038696555e-8,15,false,false,null,'token-cilfunxtoken'),
('','CLARA','tiktoktobrut',8,9.802549964891151e-7,15,false,false,null,'token-tiktoktobrut'),
('','CLARISA','tiktoktobrut',8,0.0000010563546363125477,15,false,false,null,'token-tiktoktobrut'),
('','CLAUDIA','tiktoktobrut',8,1.2049786188527026e-8,15,false,false,null,'token-tiktoktobrut'),
('','CLC','clgguilde.gm',8,0.008234616741038295,15,false,false,null,'token-clgguilde-gm'),
('','CLEVERS','clevervision',6,0.00001111172260153538,15,false,false,null,'token-clevervision'),
('','CLOWN','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','CLUMBER','msourcetoken',0,0,15,false,false,null,'token-msourcetoken'),
('','CLXFFNN','cilfunxtoken',9,8.677409148818557e-9,15,false,false,null,'token-cilfunxtoken'),
('','CLXUSD','cilfunxtoken',4,0,15,false,false,null,'token-cilfunxtoken'),
('','CLXUSDX','cilfunxtoken',4,0.0026662960701312735,15,false,false,null,'token-cilfunxtoken'),
('','CMB','cosmictokens',4,0,15,false,false,null,'token-cosmictokens'),
('','CMFTEMP','msourcetoken',0,0.00017277960572068782,15,false,false,null,'token-msourcetoken'),
('','CMW','cmtokenomics',11,0.00002693042596031328,15,false,false,null,'token-cmtokenomics'),
('','CNOTE','musictoken',4,0.00010224964781948492,15,false,false,null,'token-musictoken'),
('','COAL','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','COFFEE','bobocoin.gm',8,2.3176686400163314e-8,15,false,false,null,'token-bobocoin-gm'),
('','COFREE','bmpm.gm',0,2.865529611396593e-9,15,false,false,null,'token-bmpm-gm'),
('','COLMEK','veneraxverse',8,2.3046848520135034e-9,15,false,false,null,'token-veneraxverse'),
('','COMPOST','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','CONSTRN','economy.mars',4,7.91960066104687e-9,15,false,false,null,'token-economy-mars'),
('','COOP','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','COPPER','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','CORE','stratton.gm',4,0,15,false,false,null,'token-stratton-gm'),
('','CORN','waxlord.gm',4,0,15,false,false,null,'token-waxlord-gm'),
('','COW','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','CPR','coin.pirates',8,0.000005523138116164568,15,false,false,null,'token-coin-pirates'),
('','CR','tarukofficer',0,0,15,false,false,null,'token-tarukofficer'),
('','CRACK','serialskillu',8,6.937149770308384e-10,15,false,false,null,'token-serialskillu'),
('','CRAZY','station.dust',4,2.5508914013580007e-9,15,false,false,null,'token-station-dust'),
('','CRAZZY','station.dust',8,0,15,false,false,null,'token-station-dust'),
('','CRCA','crc.gm',8,0.000005080491074734613,15,false,false,null,'token-crc-gm'),
('','CRCF','crc.gm',8,0.000039267026805462264,15,false,false,null,'token-crc-gm'),
('','CRCX','crc.gm',8,0.4073003307870908,15,false,false,null,'token-crc-gm'),
('','CREAM','serialskillu',8,6.855552879059592e-11,15,false,false,null,'token-serialskillu'),
('','CREEPZ','creepz.gm',8,3.3841374920108927e-9,15,false,false,null,'token-creepz-gm'),
('','CRID','crid.gm',8,0.00010015568421043098,15,false,false,null,'token-crid-gm'),
('','CROWN','teeth.gm',4,0.0000017302073018772727,15,false,false,null,'token-teeth-gm'),
('','CRYSTAL','theopentoken',4,0,15,false,false,null,'token-theopentoken'),
('','CTZN','token.mf',8,0,15,false,false,null,'token-token-mf'),
('','CULTURE','waxlord.gm',8,0.002140836356033675,15,false,false,null,'token-waxlord-gm'),
('','CUM','btcmoontknnn',8,0.00000830781955191031,15,false,false,null,'token-btcmoontknnn'),
('','CUMCOIN','tmoa4.c.wam',6,0.000003098017673327568,15,false,false,null,'token-tmoa4-c-wam'),
('','CUMIFY','tiktoktobrut',8,4.537499972928544e-8,15,false,false,null,'token-tiktoktobrut'),
('','CUMWAX','veneraxverse',8,1.1337129135801238e-8,15,false,false,null,'token-veneraxverse'),
('','CUSD','futureusd.gm',8,2.356869936017223e-10,15,false,false,null,'token-futureusd-gm'),
('','CUTTARI','tiktoktobrut',8,0.000001176858548760343,15,false,false,null,'token-tiktoktobrut'),
('','CVTOKEN','tonytrip.gm',8,0.6669922568577077,15,false,false,null,'token-tonytrip-gm'),
('','CWAT','xcrossworlds',8,0.0009152249043816632,15,false,false,null,'token-xcrossworlds'),
('','CWFOOD','craftwtokens',4,0.00004163523946638334,15,false,false,null,'token-craftwtokens'),
('','CWGOLD','craftwtokens',4,0.00019764493203189903,15,false,false,null,'token-craftwtokens'),
('','CWTW','camelottoken',0,0,15,false,false,null,'token-camelottoken'),
('','CWWOOD','craftwtokens',4,0,15,false,false,null,'token-craftwtokens'),
('','D','picante.gm',8,9.254081477044519e-10,15,false,false,null,'token-picante-gm'),
('','DAB','therealms4vr',4,0.0010375544568325872,15,false,false,null,'token-therealms4vr'),
('','DAE','theriverstyx',4,0.000009837069315747445,15,false,false,null,'token-theriverstyx'),
('','DAIRY','waxlord.gm',4,0,15,false,false,null,'token-waxlord-gm'),
('','DAJJAL','veneraxverse',5,9.986635829104145e-8,15,false,false,null,'token-veneraxverse'),
('','DAMNIT','veneraxverse',8,1.0818178794842609e-8,15,false,false,null,'token-veneraxverse'),
('','DARE','memecreators',8,1.8532726188064562e-7,15,false,false,null,'token-memecreators'),
('','DASHA','cilfunxtoken',7,2.0220988203992782e-11,15,false,false,null,'token-cilfunxtoken'),
('','DATA','economy.mars',4,0.000001365141301468184,15,false,false,null,'token-economy-mars'),
('','DAWG','waxlord.gm',8,4.897255813447446e-7,15,false,false,null,'token-waxlord-gm'),
('','DD','picante.gm',8,0,15,false,false,null,'token-picante-gm'),
('','DDOS','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','DEBLOA','swap.taco',4,1.9114229526533915e-12,15,false,false,null,'taco-swap'),
('','DEBT','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','DEBTS','bobocoin.gm',8,1.0211055998462365e-8,15,false,false,null,'token-bobocoin-gm'),
('','DETH','waxerdi12345',8,0,15,false,false,null,'token-waxerdi12345'),
('','DEV','devnagri123g',8,0.000023696753898046616,15,false,false,null,'token-devnagri123g'),
('','DEVIKA','tiktoktobrut',8,9.871876789327858e-7,15,false,false,null,'token-tiktoktobrut'),
('','DEVINA','tiktoktobrut',8,0.0000012978028717315366,15,false,false,null,'token-tiktoktobrut'),
('','DEWI','tiktoktobrut',8,9.76029642606588e-7,15,false,false,null,'token-tiktoktobrut'),
('','DEX','unboundtoken',8,0,15,false,false,null,'token-unboundtoken'),
('','DFE','deserttokens',4,0.00016279751052493993,15,false,false,null,'token-deserttokens'),
('','DHCWAX','swap.taco',4,1.8172203311537698e-7,15,false,false,null,'taco-swap'),
('','DILAW','rupdud143143',4,1.06645655755205e-13,15,false,false,null,'token-rupdud143143'),
('','DIM','cosmostokens',4,6.148503848855544e-8,15,false,false,null,'token-cosmostokens'),
('','DINA','tiktoktobrut',8,8.573036517989424e-7,15,false,false,null,'token-tiktoktobrut'),
('','DINO','dinotokenwax',4,0,15,false,false,null,'token-dinotokenwax'),
('','DINO','vladwaves123',8,0,15,false,false,null,'token-vladwaves123'),
('','DIVINE','unboundtoken',4,0.0000020739916965651373,15,false,false,null,'token-unboundtoken'),
('','DJPY','futurejpy.gm',8,3.3929182036087844e-10,15,false,false,null,'token-futurejpy-gm'),
('','DLB','richworld1io',4,0,15,false,false,null,'token-richworld1io'),
('','DLC','richworld1io',4,0.0005138184015598574,15,false,false,null,'token-richworld1io'),
('','DLE','richworld1io',4,0,15,false,false,null,'token-richworld1io'),
('','DMATTER','theopentoken',8,0.008059751184877959,15,false,false,null,'token-theopentoken'),
('','DMD','dragontokens',4,0.00001580514346749586,15,false,false,null,'token-dragontokens'),
('','DME','deepminedmet',8,0,15,false,false,null,'token-deepminedmet'),
('','DME','defiminingtk',4,0.002590934972313665,15,false,false,null,'token-defiminingtk'),
('','DMMT','metaversedmt',8,1.4454633894394888e-7,15,false,false,null,'token-metaversedmt'),
('','DMP','deepminetokn',8,0.000006752580493729545,15,false,false,null,'token-deepminetokn'),
('','DMT','shmothership',4,4.866764973340672e-7,15,false,false,null,'token-shmothership'),
('','DMT','unboundtoken',8,0,15,false,false,null,'token-unboundtoken'),
('','DOBLON','sofmytracoin',4,2.3193090739016415e-7,15,false,false,null,'token-sofmytracoin'),
('','DOGE','tokencreator',4,0.000964496989561418,15,false,false,null,'token-tokencreator'),
('','DOGGO','raredoggorug',8,0,15,false,false,null,'token-raredoggorug'),
('','DONK','waxlord.gm',4,7.323371309946834e-13,15,false,false,null,'token-waxlord-gm'),
('','DOOBI','tmoa4.c.wam',5,0.00003081771049189759,15,false,false,null,'token-tmoa4-c-wam'),
('','DOODLEZ','doodlez.gm',8,2.8609509392587475e-9,15,false,false,null,'token-doodlez-gm'),
('','DOOM','serialskillu',8,1.2211985594507962e-7,15,false,false,null,'token-serialskillu'),
('','DOOR','bobocoin.gm',8,0.000020668432184220163,15,false,false,null,'token-bobocoin-gm'),
('','DOOR','waxlord.gm',8,0.09203918974868848,15,false,false,null,'token-waxlord-gm'),
('','DOUB','doublooncoin',8,1.487554324072062e-7,15,false,false,null,'token-doublooncoin'),
('','DOUGH','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','DOVF','dovvaultfort',4,0.0000028048841000449757,15,false,false,null,'token-dovvaultfort'),
('','DOVH','dovvaultfort',4,0.000008959416538621986,15,false,false,null,'token-dovvaultfort'),
('','DOVR','dovvaultfort',4,0.0000026030124604153284,15,false,false,null,'token-dovvaultfort'),
('','DOVS','dovvaultfort',4,0.000003317072182838237,15,false,false,null,'token-dovvaultfort'),
('','DRAWER','wahahawahaha',8,0,15,false,false,null,'token-wahahawahaha'),
('','DREAM','dreamfractn1',8,0,15,false,false,null,'token-dreamfractn1'),
('','DREAM','virtualdream',4,2.4616632156888176e-7,15,false,false,null,'token-virtualdream'),
('','DRILL','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','DROSE','exzoticfarms',4,2.407729003513969e-10,15,false,false,null,'token-exzoticfarms'),
('','DRY','drylandgame1',4,0.00006427461991382247,15,false,false,null,'token-drylandgame1'),
('','DTEM','tempestgame1',6,0.00031636312129156355,15,false,false,null,'token-tempestgame1'),
('','DTF','darktokenscx',4,0.00001138887496659541,15,false,false,null,'token-darktokenscx'),
('','DTX','darktokenscx',4,0.00004864794564967156,15,false,false,null,'token-darktokenscx'),
('','DUB','sailorstoken',4,0.0000014431620220214531,15,false,false,null,'token-sailorstoken'),
('','DUCK','pixelducknft',4,6.011400564953874e-12,15,false,false,null,'token-pixelducknft'),
('','DUCKY','waxlord.gm',4,0,15,false,false,null,'token-waxlord-gm'),
('','DUCT','element.tfmw',0,8.251285618953296e-9,15,false,false,null,'token-element-tfmw'),
('','DUDRUP','rupdud143143',4,0,15,false,false,null,'token-rupdud143143'),
('','DUMP','rareruggapes',8,0.00001916439681424252,15,false,false,null,'token-rareruggapes'),
('','DUNG','funmangalaxy',6,0.00004141511395705128,15,false,false,null,'token-funmangalaxy'),
('','DUSD','futureusd.gm',8,1.3248661960021928e-10,15,false,false,null,'token-futureusd-gm'),
('','DUSTDAO','dao.dust',8,0.004739706595636072,15,false,false,null,'token-dao-dust'),
('','DVG','dragontokens',4,0.00002024679047686651,15,false,false,null,'token-dragontokens'),
('','DWD','diggerstoken',4,0.0000011465710963292749,15,false,false,null,'token-diggerstoken'),
('','DWI','diggerstoken',4,0.0000036995964853331393,15,false,false,null,'token-diggerstoken'),
('','DWR','diggerstoken',4,0,15,false,false,null,'token-diggerstoken'),
('','DWS','diggerstoken',4,0.0000032644982522851556,15,false,false,null,'token-diggerstoken'),
('','DYOR','waxlord.gm',4,2.0146900176772764e-12,15,false,false,null,'token-waxlord-gm'),
('','E','kilswitch.gm',8,0,15,false,false,null,'token-kilswitch-gm'),
('','EARTH','wnggtoken.gm',2,0,15,false,false,null,'token-wnggtoken-gm'),
('','EASY','easywallet12',8,0.00006209838012597428,15,false,false,null,'token-easywallet12'),
('','EATHER','wnggtoken.gm',2,0,15,false,false,null,'token-wnggtoken-gm'),
('','EBI','ebidsnftsets',4,0,15,false,false,null,'token-ebidsnftsets'),
('','ECHO','memecreators',8,3.994651219616497e-9,15,false,false,null,'token-memecreators'),
('','ECOLECT','easywallet12',4,0,15,false,false,null,'token-easywallet12'),
('','ECR','ecreditcoin1',6,3.132208049982232e-11,15,false,false,null,'token-ecreditcoin1'),
('','EDL','empireduelst',6,0.004523316725974113,15,false,false,null,'token-empireduelst'),
('','EE','da111ad.gm',8,0.04774885642056834,15,false,false,null,'token-da111ad-gm'),
('','EE','kilswitch.gm',8,0,15,false,false,null,'token-kilswitch-gm'),
('','EE','picante.gm',8,2.2256711895137526e-10,15,false,false,null,'token-picante-gm'),
('','EEE','kilswitch.gm',8,0,15,false,false,null,'token-kilswitch-gm'),
('','EEE','token.brpg',0,0,15,false,false,null,'token-token-brpg'),
('','EEEEE','picante.gm',8,0,15,false,false,null,'token-picante-gm'),
('','EFARM','easywallet12',4,1.3499529890272234e-8,15,false,false,null,'token-easywallet12'),
('','EFRUIT','easywallet12',4,5.4794310692605137e-8,15,false,false,null,'token-easywallet12'),
('','EFS','token.lh',2,1.4020576995539502e-7,15,false,false,null,'token-token-lh'),
('','EGG','dcyctokeneos',8,0.0000010286647135212611,15,false,false,null,'token-dcyctokeneos'),
('','EGG','goldenfarmtk',4,0,15,false,false,null,'token-goldenfarmtk'),
('','EGG','waxlord.gm',8,3.8955141028623384e-7,15,false,false,null,'token-waxlord-gm'),
('','EHOLD','easywallet12',4,2.5818566859053352e-8,15,false,false,null,'token-easywallet12'),
('','EINST','unboundtoken',8,0,15,false,false,null,'token-unboundtoken'),
('','EJPY','futurejpy.gm',8,1.415441752824649e-10,15,false,false,null,'token-futurejpy-gm'),
('','ELDER','element.tfmw',0,1.6641419317985385e-7,15,false,false,null,'token-element-tfmw'),
('','ELEMENT','wnggtoken.gm',8,0.08871776799659835,15,false,false,null,'token-wnggtoken-gm'),
('','ELG','elementaltkn',4,0.00005214894027713808,15,false,false,null,'token-elementaltkn'),
('','ELW','elvenworld11',8,0.00274294880919712,15,false,false,null,'token-elvenworld11'),
('','EMBER','gobminerstkn',8,4.989719626668689e-7,15,false,false,null,'token-gobminerstkn'),
('','EMC','waxtokenemc2',8,18.13917644519496,15,false,false,null,'token-waxtokenemc2'),
('','EMILION','easywallet12',4,9.567438193276836e-9,15,false,false,null,'token-easywallet12'),
('','EMINING','easywallet12',4,0.0000010629609127501496,15,false,false,null,'token-easywallet12'),
('','EMONEY','easywallet12',4,3.3794588920529742e-9,15,false,false,null,'token-easywallet12'),
('','EMT','earlytokenss',8,0.000038807024042562974,15,false,false,null,'token-earlytokenss'),
('','ENEFT','e.rplanet',4,2.304562074035742e-8,15,false,false,null,'rplanet'),
('','ENERGY','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','ENGNEER','economy.mars',4,0.0000013554001952500714,15,false,false,null,'token-economy-mars'),
('','ENRG','meraputilabs',9,9.606698901248992e-8,15,false,false,null,'token-meraputilabs'),
('','ENRG','underwtrader',8,0,15,false,false,null,'token-underwtrader'),
('','EOS','bosibc.io',4,0,15,false,true,null,null),
('','EOS','ibc.wt.eos',4,0.2352998943879761,15,false,false,1765,'token-ibc-wt-eos'),
('','ERB','eraworldcoin',4,0.0003241441820362223,15,false,false,null,'token-eraworldcoin'),
('','ERE','eraworldcoin',4,0.00043400675700170786,15,false,false,null,'token-eraworldcoin'),
('','ERO','eraworldcoin',4,0.00007639490769013897,15,false,false,null,'token-eraworldcoin'),
('','ERVINA','tiktoktobrut',7,1.2777310921994062e-9,15,false,false,null,'token-tiktoktobrut'),
('','ESB','esbcontracts',8,0.0001409519738804836,15,false,false,null,'token-esbcontracts'),
('','ESB','essentianova',4,0.0004501625272957196,15,false,false,null,'token-essentianova'),
('','ESSENCE','seventhtoken',4,0,15,false,false,null,'token-seventhtoken'),
('','ESSOR','trepur143143',4,0.00010955388933726308,15,false,false,null,'token-trepur143143'),
('','ESUMER','easywallet12',4,0,15,false,false,null,'token-easywallet12'),
('','ETOKENS','easywallet12',4,4.133386476331903e-9,15,false,false,null,'token-easywallet12'),
('','ETOOLS','easywallet12',8,0,15,false,false,null,'token-easywallet12'),
('','EU','bmpm.gm',8,8.59376333249599e-9,15,false,false,null,'token-bmpm-gm'),
('','EUGLO','swap.taco',4,0,15,false,false,null,'taco-swap'),
('','EWINTER','easywallet12',4,0,15,false,false,null,'token-easywallet12'),
('','EXALT','element.tfmw',0,5.645467486186334e-8,15,false,false,null,'token-element-tfmw'),
('','EXALT','unboundtoken',8,0,15,false,false,null,'token-unboundtoken'),
('','EXAMPLE','memecreators',8,2.5656637738777563e-8,15,false,false,null,'token-memecreators'),
('','EXP','bmpm.gm',4,5.221187425816914e-10,15,false,false,null,'token-bmpm-gm'),
('','EYE','blueeyesdesc',8,0,15,false,false,null,'token-blueeyesdesc'),
('','EYE','token.worlds',4,0.0005065281766720703,15,false,false,null,'token-token-worlds'),
('','F','picante.gm',8,0,15,false,false,null,'token-picante-gm'),
('','FAM','wxmafiagangs',0,3.3063166740930115e-7,15,false,false,null,'token-wxmafiagangs'),
('','FANG','davidsm.gm',8,0.0474652816299347,15,false,false,null,'token-davidsm-gm'),
('','FANG','veneraxverse',8,6.504642590195038e-9,15,false,false,null,'token-veneraxverse'),
('','FARM','ranchersbank',4,6.291142524569195e-7,15,false,false,null,'token-ranchersbank'),
('','FARMER','waxlord.gm',8,0.0014049213517661329,15,false,false,null,'token-waxlord-gm'),
('','FART','serialskillu',8,5.850649617643906e-12,15,false,false,null,'token-serialskillu'),
('','FATE','f.immersys',8,6.61574989908814e-8,15,false,false,null,'token-f-immersys'),
('','FAWE','factoriestok',4,0,15,false,false,null,'token-factoriestok'),
('','FAWG','factoriestok',4,0,15,false,false,null,'token-factoriestok'),
('','FAWO','factoriestok',4,0,15,false,false,null,'token-factoriestok'),
('','FAWS','factoriestok',4,0,15,false,false,null,'token-factoriestok'),
('','FEATHER','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','FELCH','serialskillu',8,8.24884291802733e-11,15,false,false,null,'token-serialskillu'),
('','FELLAS','dogefellasio',4,0.00000769084171895518,15,false,false,null,'token-dogefellasio'),
('','FERMENT','waxlord.gm',8,104.56357624140074,15,false,false,null,'token-waxlord-gm'),
('','FFACE','tokenizednft',4,0,15,false,false,null,'token-tokenizednft'),
('','FFF','picante.gm',8,1.0928157536958327e-7,15,false,false,null,'token-picante-gm'),
('','FFFFFF','picante.gm',8,0,15,false,false,null,'token-picante-gm'),
('','FIELD','waxlord.gm',8,2.0792641950371798e-8,15,false,false,null,'token-waxlord-gm'),
('','FIGHT','token.duel',8,0,15,false,false,null,'token-token-duel'),
('','FILLING','teeth.gm',4,2.767219390467347e-9,15,false,false,null,'token-teeth-gm'),
('','FIRE','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','FIREMAN','yoyinsoly214',5,6.140273208512471e-7,15,false,false,null,'token-yoyinsoly214'),
('','FISH','serialskillu',8,0.0000017286524679761349,15,false,false,null,'token-serialskillu'),
('','FISH','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','FISSURE','serialskillu',8,0.00071758896536361,15,false,false,null,'token-serialskillu'),
('','FJB','fjb.gm',8,0,15,false,false,null,'token-fjb-gm'),
('','FJPY','futurejpy.gm',8,3.4186817833237854e-10,15,false,false,null,'token-futurejpy-gm'),
('','FLC','fightlandtkn',4,0,15,false,false,null,'token-fightlandtkn'),
('','FLCB','fightlandtkn',4,0,15,false,false,null,'token-fightlandtkn'),
('','FLEX','token.flex',4,0,15,false,false,null,'token-token-flex'),
('','FLF','fightlandtkn',4,7.641099995757024e-9,15,false,false,null,'token-fightlandtkn'),
('','FLG','fightlandtkn',4,0,15,false,false,null,'token-fightlandtkn'),
('','FLK','fightlandtkn',4,0.00024810921777976963,15,false,false,null,'token-fightlandtkn'),
('','FLORIA','token.gr',4,0.0002239731639752789,15,false,false,null,'token-token-gr'),
('','FLOUR','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','FLOWER','waxlord.gm',4,0,15,false,false,null,'token-waxlord-gm'),
('','FLUID','jesteroc.gm',0,0,15,false,false,null,'token-jesteroc-gm'),
('','FLUX','jesteroc.gm',8,9.272428552003865e-7,15,false,false,null,'token-jesteroc-gm'),
('','FLWS','spiceflowcnt',8,0,15,false,false,null,'token-spiceflowcnt'),
('','FOFW','farmwarstokn',4,0.0001495049705345257,15,false,false,null,'token-farmwarstokn'),
('','FOMO','rareruggapes',8,0.016051620092651684,15,false,false,null,'token-rareruggapes'),
('','FOOD','bobocoin.gm',8,0.0002963743399873843,15,false,false,null,'token-bobocoin-gm'),
('','FOOD','csboomcsboom',4,0.00008378574020937303,15,false,false,null,'token-csboomcsboom'),
('','FOOD','economy.mars',4,0.0000019276812800371738,15,false,false,null,'token-economy-mars'),
('','FOOD','marstokensgo',4,0.000020047418059539308,15,false,false,null,'token-marstokensgo'),
('','FOOD','meme.pasha',0,0,15,false,false,null,'token-meme-pasha'),
('','FOOD','theonlineinn',8,0.00008239475944924582,15,false,false,null,'token-theonlineinn'),
('','FORGE','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','FORK','fork.gm',8,3.7149909999995336e-9,15,false,false,null,'token-fork-gm'),
('','FORT','apexcqntoken',4,0.0002463271767030095,15,false,false,null,'token-apexcqntoken'),
('','FOURMEM','veneraxverse',4,7.627814560098855e-12,15,false,false,null,'token-veneraxverse'),
('','FRCT','token.parsec',8,0.0002040347641447672,15,false,false,null,'token-token-parsec'),
('','FREE','joshuaauhsoj',7,5.4507022455072766e-9,15,false,false,null,'token-joshuaauhsoj'),
('','FROGOLD','cilfunxtoken',9,5.936502542251575e-9,15,false,false,null,'token-cilfunxtoken'),
('','FSFT','seafarmstake',0,0.000005067718827090679,15,false,false,null,'token-seafarmstake'),
('','FSLC','fishingcoins',4,0,15,false,false,null,'token-fishingcoins'),
('','FSLF','fishingcoins',4,0,15,false,false,null,'token-fishingcoins'),
('','FSLS','fishingcoins',4,0,15,false,false,null,'token-fishingcoins'),
('','FUCKS','serialskillu',8,0,15,false,false,null,'token-serialskillu'),
('','FUCRUSH','veneraxverse',7,0,15,false,false,null,'token-veneraxverse'),
('','FUEL','economy.mars',4,8.672888411702266e-8,15,false,false,null,'token-economy-mars'),
('','FUEL','sailorstoken',4,5.734885193840897e-7,15,false,false,null,'token-sailorstoken'),
('','FUEL','waxlord.gm',4,5.078228750438136e-13,15,false,false,null,'token-waxlord-gm'),
('','FUN','waxlord.gm',8,0.0024840959816805424,15,false,false,null,'token-waxlord-gm'),
('','FUNMAN','tokencreator',6,0,15,false,false,null,'token-tokencreator'),
('','FUNORA','cilfunxtoken',9,1.2930994476433125e-8,15,false,false,null,'token-cilfunxtoken'),
('','FUNZ','cilfunxtoken',9,1.1704422755857744e-8,15,false,false,null,'token-cilfunxtoken'),
('','FUSD','futureusd.gm',8,2.8637193304104466e-10,15,false,false,null,'token-futureusd-gm'),
('','G','kilswitch.gm',8,0,15,false,false,null,'token-kilswitch-gm'),
('','G','picante.gm',8,1.935238181920767e-10,15,false,false,null,'token-picante-gm'),
('','GAC','flaffytokens',8,0,15,false,false,null,'token-flaffytokens'),
('','GAMINGG','stockholmwax',4,0,15,false,false,null,'token-stockholmwax'),
('','GAS','csboomcsboom',4,0.00007749367404563297,15,false,false,null,'token-csboomcsboom'),
('','GBC','greybadtoken',4,0,15,false,false,null,'token-greybadtoken'),
('','GBF','greybadtoken',4,0.00033203339368636256,15,false,false,null,'token-greybadtoken'),
('','GBM','greybadtoken',4,0,15,false,false,null,'token-greybadtoken'),
('','GCM','gciogamemint',0,0.000021374462435129695,15,false,false,null,'token-gciogamemint'),
('','GCOIN','galaxycoins1',8,0.00018985227373452,15,false,false,null,'token-galaxycoins1'),
('','GCP','element.tfmw',0,3.069371448061374e-8,15,false,false,null,'token-element-tfmw'),
('','GCPR','coin.pirates',0,0,15,false,false,null,'token-coin-pirates'),
('','GEAE','galacticescp',2,0,15,false,false,null,'token-galacticescp'),
('','GEBO','galacticescp',2,0,15,false,false,null,'token-galacticescp'),
('','GEM','gemlandtoken',4,0.002659428508009973,15,false,false,null,'token-gemlandtoken'),
('','GEM','gems.tycoon',8,0.0008230806258237061,15,false,false,null,'token-gems-tycoon'),
('','GEMS','gemsstonesss',8,0,15,false,false,null,'token-gemsstonesss'),
('','GEMS','gemstokensmd',4,0.01693640962174476,15,false,false,null,'token-gemstokensmd'),
('','GENS','veneraxverse',8,1.115229317683081e-9,15,false,false,null,'token-veneraxverse'),
('','GESR','galacticescp',2,0.0002619830924852851,15,false,false,null,'token-galacticescp'),
('','GET','galacticescp',4,0,15,false,false,null,'token-galacticescp'),
('','GG','stockholmwax',8,1.9419111372759324e-8,15,false,false,null,'token-stockholmwax'),
('','GGBITS','stockholmwax',4,0,15,false,false,null,'token-stockholmwax'),
('','GGGG','picante.gm',8,1.0875206656623171e-8,15,false,false,null,'token-picante-gm'),
('','GGGGGGG','picante.gm',8,0,15,false,false,null,'token-picante-gm'),
('','GGWIN','stockholmwax',6,1.4221945069059277e-9,15,false,false,null,'token-stockholmwax'),
('','GHCOIN','goldenhillsc',4,0.000034288596923532794,15,false,false,null,'token-goldenhillsc'),
('','GHOST','pupadventure',4,1.7089883178162126e-8,15,false,false,null,'token-pupadventure'),
('','GIFT','giveawaybots',4,0.005064122861717658,15,false,false,null,'token-giveawaybots'),
('','GLASS','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','GLD','gemlandtoken',4,0,15,false,false,null,'token-gemlandtoken'),
('','GLE','gemlandtoken',4,0.000834023121457505,15,false,false,null,'token-gemlandtoken'),
('','GLF','gemlandtoken',4,0.0015027982614027532,15,false,false,null,'token-gemlandtoken'),
('','GLG','gemlandtoken',4,0,15,false,false,null,'token-gemlandtoken'),
('','GLH','gemlandtoken',4,0.00039057678686954696,15,false,false,null,'token-gemlandtoken'),
('','GLITCH','gamingtokens',0,0,15,false,false,null,'token-gamingtokens'),
('','GLK','galaktitoken',8,0.000001814012692713212,15,false,false,null,'token-galaktitoken'),
('','GLOBOBS','bmpm.gm',8,2.36875434191966e-9,15,false,false,null,'token-bmpm-gm'),
('','GLONA','swap.taco',4,1.0042647871160385e-12,15,false,false,null,'taco-swap'),
('','GLOOC','swap.taco',4,0,15,false,false,null,'taco-swap'),
('','GLORY','knightfortkn',4,0.000012125152401282856,15,false,false,null,'token-knightfortkn'),
('','GLOSA','swap.taco',4,0,15,false,false,null,'taco-swap'),
('','GLW','gemlandtoken',4,0,15,false,false,null,'token-gemlandtoken'),
('','GLX','spacepowergm',4,0.000300253267043828,15,false,false,null,'token-spacepowergm'),
('','GMD','goldmandiotk',4,0.0008243942721361958,15,false,false,null,'token-goldmandiotk'),
('','GME','goldmandiotk',4,0.000029451968843272715,15,false,false,null,'token-goldmandiotk'),
('','GMF','goldmandiotk',4,0.000031002262791275176,15,false,false,null,'token-goldmandiotk'),
('','GMM','goldmandiotk',4,0,15,false,false,null,'token-goldmandiotk'),
('','GMP','galaxytokens',4,1.865944237438103e-8,15,false,false,null,'token-galaxytokens'),
('','GNL','godsnlegends',2,4.172278108850257e-9,15,false,false,null,'token-godsnlegends'),
('','GNOKEN','gnokentokens',4,1.2718636042852577e-7,15,false,false,null,'token-gnokentokens'),
('','GOAT','waxlord.gm',4,2.227514062497017e-11,15,false,false,null,'token-waxlord-gm'),
('','GOD','godsglorynft',6,0.000003003350609543311,15,false,false,null,'token-godsglorynft'),
('','GODC','journeytogod',0,0,15,false,false,null,'token-journeytogod'),
('','GODDAMN','veneraxverse',8,0,15,false,false,null,'token-veneraxverse'),
('','GODFATH','tehgodfather',8,0.048012600734157466,15,false,false,null,'token-tehgodfather'),
('','GODGEMS','godsofallera',8,0,15,false,false,null,'token-godsofallera'),
('','GODSERA','godsofallera',8,0.007989451048627718,15,false,false,null,'token-godsofallera'),
('','GODT','journeytogod',0,0.000003806009999849842,15,false,false,null,'token-journeytogod'),
('','GOFW','farmwarstokn',4,0,15,false,false,null,'token-farmwarstokn'),
('','GOK','token.gods',2,0,15,false,false,null,'token-token-gods'),
('','GOLD','bmpm.gm',8,0.000010360100300859268,15,false,false,null,'token-bmpm-gm'),
('','GOLD','bobocoin.gm',8,0.000003260897834993023,15,false,false,null,'token-bobocoin-gm'),
('','GOLD','swap.taco',4,2.226651814957988e-11,15,false,false,null,'taco-swap'),
('','GOLDGG','stockholmwax',6,0,15,false,false,null,'token-stockholmwax'),
('','GOLDIA','waxlandia.gm',7,0.000008777105660100661,15,false,false,null,'token-waxlandia-gm'),
('','GOOSE','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','GOOZE','crittertoken',2,0,15,false,false,null,'token-crittertoken'),
('','GRAIN','t.unlinked',4,0,15,false,false,null,'token-t-unlinked'),
('','GRAIN','waxlord.gm',4,3.060200876318148e-12,15,false,false,null,'token-waxlord-gm'),
('','GRAMS','fxpt.gm',8,6.714708891374091e-10,15,false,false,null,'token-fxpt-gm'),
('','GRAV','unboundtoken',8,0,15,false,false,null,'token-unboundtoken'),
('','GROTON','jumbiedao.gm',8,0.00025601471211330825,15,false,false,null,'token-jumbiedao-gm'),
('','GSTT','fglcrytpo152',4,0,15,false,false,null,'token-fglcrytpo152'),
('','GZALE','exzoticfarms',8,0.12210905483708114,15,false,false,null,'token-exzoticfarms'),
('','HABIBI','veneraxverse',7,0,15,false,false,null,'token-veneraxverse'),
('','HAMMER','waxlord.gm',8,0.00025599010432923437,15,false,false,null,'token-waxlord-gm'),
('','HAMMY','elmamikbagir',8,8.135296246996847e-7,15,false,false,null,'token-elmamikbagir'),
('','HAMSTER','hamster',4,6.2106176685667804e-12,15,false,false,null,'token-hamster'),
('','HARRISX','harris.xpx',0,2.9744779392087897e-8,15,false,false,null,'token-harris-xpx'),
('','HARVEST','exzoticfarms',8,0.002320028067579238,15,false,false,null,'token-exzoticfarms'),
('','HARVEST','rupdud143143',8,0,15,false,false,null,'token-rupdud143143'),
('','HARVST','waxlord.gm',4,2.005505515133899e-13,15,false,false,null,'token-waxlord-gm'),
('','HATCH','waxlord.gm',4,1.044101713044126e-13,15,false,false,null,'token-waxlord-gm'),
('','HAY','waxlord.gm',4,1.240599110245063e-11,15,false,false,null,'token-waxlord-gm'),
('','HAZE','kushkings.gm',7,1.487587630817546e-7,15,false,false,null,'token-kushkings-gm'),
('','HCC','hustletokens',4,0.0001431802336628711,15,false,false,null,'token-hustletokens'),
('','HCFIX','coastertoken',4,1.321886659479664e-7,15,false,false,null,'token-coastertoken'),
('','HCFUN','coastertoken',4,1.5639141186684176e-7,15,false,false,null,'token-coastertoken'),
('','HCVIBE','coastertoken',4,1.3078099502457806e-7,15,false,false,null,'token-coastertoken'),
('','HEELS','pinup24heels',4,0,15,false,false,null,'token-pinup24heels'),
('','HEMS','drhemstokenx',4,0.0000069165904132004646,15,false,false,null,'token-drhemstokenx'),
('','HENTAI','basedcoinzzz',8,286.2569897575369,15,false,false,null,'token-basedcoinzzz'),
('','HEROISM','knightfortkn',4,0,15,false,false,null,'token-knightfortkn'),
('','HIGHLIF','puffdaddy.gm',8,0.000003607063634008776,15,false,false,null,'token-puffdaddy-gm'),
('','HINGE','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','HISS','itctokens321',4,0.09082392232175202,15,false,false,null,'token-itctokens321'),
('','HIT','hisoesmartco',1,1.0087382850700251e-7,15,false,false,null,'token-hisoesmartco'),
('','HIVE','waxlord.gm',4,0,15,false,false,null,'token-waxlord-gm'),
('','HJPY','futurejpy.gm',8,1.5906104488763803e-10,15,false,false,null,'token-futurejpy-gm'),
('','HODL','memecreators',8,0.0000012194829295559826,15,false,false,null,'token-memecreators'),
('','HODL','waxlord.gm',8,0.00019169250676472028,15,false,false,null,'token-waxlord-gm'),
('','HOE','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','HOLDING','easywallet12',4,1.8045096675881468e-12,15,false,false,null,'token-easywallet12'),
('','HOLLOW','element.tfmw',0,3.084288256473674e-8,15,false,false,null,'token-element-tfmw'),
('','HOLSHIT','veneraxverse',8,0,15,false,false,null,'token-veneraxverse'),
('','HOMIE','roblyaushall',8,0.001098991119347028,15,false,false,null,'token-roblyaushall'),
('','HONEY','nfthivetoken',4,0.00003282123827760893,15,false,false,null,'token-nfthivetoken'),
('','HORSE','waxlord.gm',4,0,15,false,false,null,'token-waxlord-gm'),
('','HOTWAX','veneraxverse',8,0,15,false,false,null,'token-veneraxverse'),
('','HOURS','gellerwill11',8,0.000007567225608563526,15,false,false,null,'token-gellerwill11'),
('','HOUSE','theonlineinn',8,0.000038889064486688545,15,false,false,null,'token-theonlineinn'),
('','HOWL','husky.gm',8,2.1335691561529167e-7,15,false,false,null,'token-husky-gm'),
('','HPM','hopiumtokenx',8,0.000003390157369844158,15,false,false,null,'token-hopiumtokenx'),
('','HPPOT','token.brpg',0,0.00011704253177281794,15,false,false,null,'token-token-brpg'),
('','HRZN','horizonblock',4,0.0016736484152086104,15,false,false,null,'token-horizonblock'),
('','HUSD','futureusd.gm',8,1.7365951850890345e-10,15,false,false,null,'token-futureusd-gm'),
('','HWB','hackerstoken',4,0.000007476373505571514,15,false,false,null,'token-hackerstoken'),
('','HYBRID','stonerstoken',8,0.0005043743097569811,15,false,false,null,'token-stonerstoken'),
('','HYPE','hype.gm',8,6.948846921216733e-7,15,false,false,null,'token-hype-gm'),
('','IAA','tokenalchemy',8,3.970866078650448e-7,15,false,false,null,'token-tokenalchemy'),
('','ICEK','waxdaosynths',8,0.02631293202013802,15,false,false,null,'token-waxdaosynths'),
('','ICHA','tiktoktobrut',7,1.248632463103316e-9,15,false,false,null,'token-tiktoktobrut'),
('','ICONI','theiconical1',4,0.00022822527355151117,15,false,false,null,'token-theiconical1'),
('','IENERGY','tokenizednft',4,0.00021497968743699493,15,false,false,null,'token-tokenizednft'),
('','IF','joshuanicsan',7,0,15,false,false,null,'token-joshuanicsan'),
('','IJPY','futurejpy.gm',8,4.3411077662079765e-10,15,false,false,null,'token-futurejpy-gm'),
('','IM','serialskillu',8,4.998734488718174e-10,15,false,false,null,'token-serialskillu'),
('','INDEX','stabletokens',2,0,15,false,false,null,'token-stabletokens'),
('','INDICA','stonerstoken',8,4.3681964931404357e-7,15,false,false,null,'token-stonerstoken'),
('','IOTAN','qvnwnfqcd.gm',8,9.000076778987282e-7,15,false,false,null,'token-qvnwnfqcd-gm'),
('','IPF','ipfipfipfipf',4,0.0003857865119721699,15,false,false,null,'token-ipfipfipfipf'),
('','IREWARD','f.immersys',8,0.0005889670930440557,15,false,false,null,'token-f-immersys'),
('','IRNWOOD','token.brpg',0,0.00013309131125672564,15,false,false,null,'token-token-brpg'),
('','IRON','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','ISABELA','tiktoktobrut',8,9.231743166786132e-7,15,false,false,null,'token-tiktoktobrut'),
('','IUSD','futureusd.gm',8,0,15,false,false,null,'token-futureusd-gm'),
('','IZATY','tiktoktobrut',8,9.489434061477602e-7,15,false,false,null,'token-tiktoktobrut'),
('','JADE','unboundtoken',8,0,15,false,false,null,'token-unboundtoken'),
('','JAM','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','JENNIE','tiktoktobrut',8,1.259486019580743e-8,15,false,false,null,'token-tiktoktobrut'),
('','JESSE','veneraxverse',8,0,15,false,false,null,'token-veneraxverse'),
('','JEWELS','bayjewels.gm',7,0.06188682717641687,15,false,false,null,'token-bayjewels-gm'),
('','JHARNA','tiktoktobrut',8,4.164300976977824e-9,15,false,false,null,'token-tiktoktobrut'),
('','JINX','rupdud143143',8,1.3645723829005943e-8,15,false,false,null,'token-rupdud143143'),
('','JITZ','thejitzcoins',2,0,15,false,false,null,'token-thejitzcoins'),
('','JIVURJA','ahantravh.gm',8,0.0002953199304328649,15,false,false,null,'token-ahantravh-gm'),
('','JJPY','futurejpy.gm',8,3.806924811404301e-10,15,false,false,null,'token-futurejpy-gm'),
('','JN','joshuaauhsoj',8,1.436442010919934e-8,15,false,false,null,'token-joshuaauhsoj'),
('','JOKR','cilfunxtoken',9,1.3894841576875961e-8,15,false,false,null,'token-cilfunxtoken'),
('','JUAN','tokenstokens',4,2.3267079779572394e-7,15,false,false,null,'token-tokenstokens'),
('','JULE','tiktoktobrut',8,1.765477874660903e-8,15,false,false,null,'token-tiktoktobrut'),
('','JULEA','tiktoktobrut',8,1.5652307535317797e-8,15,false,false,null,'token-tiktoktobrut'),
('','JULEB','tiktoktobrut',8,1.600670201734104e-8,15,false,false,null,'token-tiktoktobrut'),
('','JULEC','tiktoktobrut',8,1.4334100893736192e-8,15,false,false,null,'token-tiktoktobrut'),
('','JULED','tiktoktobrut',8,1.4406249010700036e-8,15,false,false,null,'token-tiktoktobrut'),
('','JULEE','tiktoktobrut',8,1.465560203456425e-8,15,false,false,null,'token-tiktoktobrut'),
('','JULEF','tiktoktobrut',8,9.464082091924142e-9,15,false,false,null,'token-tiktoktobrut'),
('','JULEG','tiktoktobrut',8,1.188205406852069e-8,15,false,false,null,'token-tiktoktobrut'),
('','JUSD','futureusd.gm',8,5.928245386503371e-10,15,false,false,null,'token-futureusd-gm'),
('','KALPGBP','kalpataru.gm',8,4.355231973455423,15,false,false,null,'token-kalpataru-gm'),
('','KALPWAX','kalpataru.gm',8,0,15,false,false,null,'token-kalpataru-gm'),
('','KARAMOY','tiktoktobrut',8,0.0000011284196406926116,15,false,false,null,'token-tiktoktobrut'),
('','KARMA','theonlykarma',4,9.574919030106975e-7,15,false,false,null,'token-theonlykarma'),
('','KASH','unit.gm',8,0.00003104628214678269,15,false,false,null,'token-unit-gm'),
('','KAV','token.worlds',4,0.0007029694888051089,15,false,false,null,'token-token-worlds'),
('','KBUCKS','kolobokbucks',4,0.0000027171654963723686,15,false,false,null,'token-kolobokbucks'),
('','KCF','kingdomswapp',4,0,15,false,false,null,'token-kingdomswapp'),
('','KCG','kingdomswapp',4,0,15,false,false,null,'token-kingdomswapp'),
('','KCS','kingdomswapp',4,0.000001455347413794508,15,false,false,null,'token-kingdomswapp'),
('','KCT','kingdomswapp',4,0.000028587081408784976,15,false,false,null,'token-kingdomswapp'),
('','KCW','kingdomswapp',4,0,15,false,false,null,'token-kingdomswapp'),
('','KEG','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','KEIKI','orchidtokens',4,0.000008245601505061168,15,false,false,null,'token-orchidtokens'),
('','KEKLSW','swap.taco',4,0,15,false,false,null,'taco-swap'),
('','KETCHUP','cilfunxtoken',9,8.669953873714795e-9,15,false,false,null,'token-cilfunxtoken'),
('','KEY','bobocoin.gm',8,0.026045076328518327,15,false,false,null,'token-bobocoin-gm'),
('','KFW','triumph.gm',8,0,15,false,false,null,'token-triumph-gm'),
('','KIJO','cryptojarcc1',4,0,15,false,false,null,'token-cryptojarcc1'),
('','KILLER','serialskillu',8,0.000006352223626155212,15,false,false,null,'token-serialskillu'),
('','KILO','supergrinch1',4,0.00005245290968193853,15,false,false,null,'token-supergrinch1'),
('','KIWI','exzoticfarms',4,1.4039110750259387e-10,15,false,false,null,'token-exzoticfarms'),
('','KJPY','futurejpy.gm',8,3.704009174212962e-10,15,false,false,null,'token-futurejpy-gm'),
('','KMEX','kmex.gm',8,0.000057264494476372126,15,false,false,null,'token-kmex-gm'),
('','KNIFE','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','KOTOK','veneraxverse',6,0,15,false,false,null,'token-veneraxverse'),
('','KROWN','bosibc.io',4,0,15,false,true,null,null),
('','KUSD','futureusd.gm',8,5.385797982016101e-10,15,false,false,null,'token-futureusd-gm'),
('','KUSH','puffdaddy.gm',8,2.531819599005664e-7,15,false,false,null,'token-puffdaddy-gm'),
('','LADDER','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','LAMBO','rareruggapes',8,0.027626436357862626,15,false,false,null,'token-rareruggapes'),
('','LANA','wahahawahaha',6,4.577021196766106e-10,15,false,false,null,'token-wahahawahaha'),
('','LANBX','landbox.gm',4,1.1591336568633068e-7,15,false,false,null,'token-landbox-gm'),
('','LANDIA','waxlandia.gm',7,4.111224161613611e-7,15,false,false,null,'token-waxlandia-gm'),
('','LARD','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','LATINA','tiktoktobrut',9,9.386917284072948e-9,15,false,false,null,'token-tiktoktobrut'),
('','LCA','tokenscosmos',8,0.056891553498390125,15,false,false,null,'token-tokenscosmos'),
('','LCB','tokenscosmos',8,0,15,false,false,null,'token-tokenscosmos'),
('','LEAD','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','LEAF','glasshousesy',4,0.0001633132110449371,15,false,false,null,'token-glasshousesy'),
('','LEATHER','goldenfarmtk',4,0,15,false,false,null,'token-goldenfarmtk'),
('','LEATHER','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','LESTI','tiktoktobrut',8,9.83043590843296e-7,15,false,false,null,'token-tiktoktobrut'),
('','LEVEL','bmpm.gm',4,1.7506656687013206e-10,15,false,false,null,'token-bmpm-gm'),
('','LIFE','iruq4.c.wam',8,0.00000455993431052887,15,false,false,null,'token-iruq4-c-wam'),
('','LIGHT','lhc.gm',8,1.1383452387204922e-7,15,false,false,null,'token-lhc-gm'),
('','LIGHT','wnggtoken.gm',2,0,15,false,false,null,'token-wnggtoken-gm'),
('','LILCASH','tkn',2,0.0005864436573033351,15,false,false,null,'token-tkn'),
('','LILLOL','veneraxverse',7,0,15,false,false,null,'token-veneraxverse'),
('','LIMBO','token.limbo',8,2.582518351650509e-7,15,false,false,null,'token-token-limbo'),
('','LINGERY','tiktoktobrut',6,1.0364154355781357e-10,15,false,false,null,'token-tiktoktobrut'),
('','LION','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','LIQUID','mega',6,0.715896958411462,15,false,false,null,'token-mega'),
('','LISA','tiktoktobrut',8,1.56058945866343e-8,15,false,false,null,'token-tiktoktobrut'),
('','LITTA','tiktoktobrut',8,1.3121701425977254e-8,15,false,false,null,'token-tiktoktobrut'),
('','LJPY','futurejpy.gm',8,2.1246898022565962e-10,15,false,false,null,'token-futurejpy-gm'),
('','LOANS','bmpm.gm',8,1.0606616362289334e-8,15,false,false,null,'token-bmpm-gm'),
('','LOCKING','veneraxverse',5,0.0023817448913916292,15,false,false,null,'token-veneraxverse'),
('','LOGSTCS','economy.mars',4,0.00000447319307196669,15,false,false,null,'token-economy-mars'),
('','LOLK','cilfunxtoken',9,1.1861213494407825e-8,15,false,false,null,'token-cilfunxtoken'),
('','LON','legendstoken',0,0,15,false,false,null,'token-legendstoken'),
('','LONTE','veneraxverse',8,4.986867712943845e-9,15,false,false,null,'token-veneraxverse'),
('','LOOM','waxlord.gm',8,3.0750754872136095e-8,15,false,false,null,'token-waxlord-gm'),
('','LOOP','unboundtoken',8,0,15,false,false,null,'token-unboundtoken'),
('','LOOTED','joshuaauhsoj',5,6.268602212241134e-10,15,false,false,null,'token-joshuaauhsoj'),
('','LORY','lorenzino.gm',4,0.0008700466956472647,15,false,false,null,'token-lorenzino-gm'),
('','LOST','hodlmoon.gm',8,0.000010520686329677428,15,false,false,null,'token-hodlmoon-gm'),
('','LOVE','brsketchart1',4,6.087544840986301e-7,15,false,false,null,'token-brsketchart1'),
('','LOVE','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','LSD','unboundtoken',8,0.0000166766956982024,15,false,false,null,'token-unboundtoken'),
('','LSM','xpsgametoken',6,0.0000017143172219936348,15,false,false,null,'token-xpsgametoken'),
('','LTBRONZ','waxdaosynths',8,1.1261271761958588e-9,15,false,false,null,'token-waxdaosynths'),
('','LTBRTON','waxdaosynths',8,0,15,false,false,null,'token-waxdaosynths'),
('','LTCHILL','liquiditgold',8,5.6693028905404386e-9,15,false,false,null,'token-liquiditgold'),
('','LTGOLD','liquiditgold',8,2.1564999335422653e-8,15,false,false,null,'token-liquiditgold'),
('','LTGRENT','liquiditgold',8,3.5237668924294916e-7,15,false,false,null,'token-liquiditgold'),
('','LTMNBTC','liquiditgold',8,3.501867301133932e-7,15,false,false,null,'token-liquiditgold'),
('','LTSILVE','liquiditgold',8,1.1050563349080648e-8,15,false,false,null,'token-liquiditgold'),
('','LTSTABL','liquiditgold',6,0.0000026808803914544515,15,false,false,null,'token-liquiditgold'),
('','LTSYNTH','liquiditgold',8,1.3463666212230445e-9,15,false,false,null,'token-liquiditgold'),
('','LTTIN','liquiditgold',4,3.0045376282066427e-12,15,false,false,null,'token-liquiditgold'),
('','LUDIO','clashdometkn',4,0.0000118620214903124,15,false,false,null,'token-clashdometkn'),
('','LUMORA','exzoticfarms',8,0.20598094720528445,15,false,false,null,'token-exzoticfarms'),
('','LUSD','futureusd.gm',8,2.1250045929453524e-10,15,false,false,null,'token-futureusd-gm'),
('','LUX','xcryptochips',8,0.0000084616107783645,15,false,false,null,'token-xcryptochips'),
('','LUZON','rupdud143143',8,0.00001600364412010587,15,false,false,null,'token-rupdud143143'),
('','MACH','machtokenmgt',4,0.000028376501138983536,15,false,false,null,'token-machtokenmgt'),
('','MADMAN','funmangalaxy',6,0.00012672841394553513,15,false,false,null,'token-funmangalaxy'),
('','MADNESS','noname4amigo',8,0.008947730642655487,15,false,false,null,'token-noname4amigo'),
('','MAG','meraputilabs',9,1.0596978868398768e-7,15,false,false,null,'token-meraputilabs'),
('','MAG','token.worlds',4,0.0006906327039935546,15,false,false,null,'token-token-worlds'),
('','MAGESNC','tokenoftezca',4,0.000006202158065519565,15,false,false,null,'token-tokenoftezca'),
('','MAGIC','magictokensc',8,0.0010865763577680028,15,false,false,null,'token-magictokensc'),
('','MANA','tribalbooksm',0,0,15,false,false,null,'token-tribalbooksm'),
('','MANURE','waxlord.gm',8,0.000778522632413688,15,false,false,null,'token-waxlord-gm'),
('','MARIANA','tiktoktobrut',8,0.0000011154389906345733,15,false,false,null,'token-tiktoktobrut'),
('','MARS','csboomcsboom',4,0.00037390968125697966,15,false,false,null,'token-csboomcsboom'),
('','MART','gkniftyheads',8,2.152261302570219e-8,15,false,false,null,'token-gkniftyheads'),
('','MASTAKO','cilfunxtoken',9,1.3479164700548195e-8,15,false,false,null,'token-cilfunxtoken'),
('','MASTERX','masterxtoken',4,0.007017773724712793,15,false,false,null,'token-masterxtoken'),
('','MBGR','mbgr',4,0.00020117072412425516,15,false,false,null,'token-mbgr'),
('','MBT','mbattletoken',4,0,15,false,false,null,'token-mbattletoken'),
('','MCOIN','tokenlandsmc',4,0.000001561163357815816,15,false,false,null,'token-tokenlandsmc'),
('','MCRID','crid.gm',8,0.00001270518350156877,15,false,false,null,'token-crid-gm'),
('','MDT','metalwarmint',0,0.00002489430781469427,15,false,false,null,'token-metalwarmint'),
('','MEAD','waxlord.gm',8,0.1052744365565971,15,false,false,null,'token-waxlord-gm'),
('','MEAT','goldenfarmtk',4,0,15,false,false,null,'token-goldenfarmtk'),
('','MECH','metalwarmint',0,0,15,false,false,null,'token-metalwarmint'),
('','MEDICNE','economy.mars',4,0.0000016283274570285415,15,false,false,null,'token-economy-mars'),
('','MEGA','mega',8,4.248130393438826,15,false,false,null,'token-mega'),
('','MEGABAT','star.drgn',8,0.000010724067300169578,15,false,false,null,'token-star-drgn'),
('','MEMES','waxlord.gm',8,0.000014789516652176972,15,false,false,null,'token-waxlord-gm'),
('','MEOW','meowtcgtoken',4,0.00011127756854012554,15,false,false,null,'token-meowtcgtoken'),
('','MEOWING','tokencreator',4,0,15,false,false,null,'token-tokencreator'),
('','MEPOT','bobocoin.gm',8,0.0295116303802548,15,false,false,null,'token-bobocoin-gm'),
('','MERA','meraputilabs',6,0.000011330029042768668,15,false,false,null,'token-meraputilabs'),
('','MERC','unboundtoken',6,0,15,false,false,null,'token-unboundtoken'),
('','MERLINE','tiktoktobrut',8,0,15,false,false,null,'token-tiktoktobrut'),
('','METAA','metaswapcoin',4,0.00002007058081661773,15,false,false,null,'token-metaswapcoin'),
('','METAL','bobocoin.gm',8,1.6964708919337502e-8,15,false,false,null,'token-bobocoin-gm'),
('','METAL','marstokensgo',4,0.000041353612304812574,15,false,false,null,'token-marstokensgo'),
('','METAL','theopentoken',4,0,15,false,false,null,'token-theopentoken'),
('','MFACE','tokenizednft',4,0.0007463413387549063,15,false,false,null,'token-tokenizednft'),
('','MILK','goldenfarmtk',4,0,15,false,false,null,'token-goldenfarmtk'),
('','MILK','waxlord.gm',4,0,15,false,false,null,'token-waxlord-gm'),
('','MILL','waxlord.gm',8,0.0013461356290481205,15,false,false,null,'token-waxlord-gm'),
('','MINDANA','rupdud143143',4,0.000008721431550684544,15,false,false,null,'token-rupdud143143'),
('','MINE','waxlord.gm',8,0.0004604959580015059,15,false,false,null,'token-waxlord-gm'),
('','MINER','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','MINIFIL','joshuaauhsoj',8,0.0000015190500025695273,15,false,false,null,'token-joshuaauhsoj'),
('','MJPY','futurejpy.gm',8,1.2798638618798931e-10,15,false,false,null,'token-futurejpy-gm'),
('','MNK','monkeybored1',8,8.916410812253168e-9,15,false,false,null,'token-monkeybored1'),
('','MNKY','monkeystoken',4,0.0011723014895372549,15,false,false,null,'token-monkeystoken'),
('','MNRL','xpsgametoken',6,0.0000020429528766243136,15,false,false,null,'token-xpsgametoken'),
('','MNS','mns.gm',8,0.0001674323329382048,15,false,false,null,'token-mns-gm'),
('','MNT','nutritokenmb',4,8.59758169456065e-7,15,false,false,null,'token-nutritokenmb'),
('','MOFI','monstertoken',4,0.00010657668284705656,15,false,false,null,'token-monstertoken'),
('','MOKONDO','veneraxverse',6,7.974356738442139e-9,15,false,false,null,'token-veneraxverse'),
('','MOLE','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','MONEY','waxlord.gm',8,0.000007308689359122616,15,false,false,null,'token-waxlord-gm'),
('','MOO','moo.cow',8,0,15,false,false,null,'token-moo-cow'),
('','MOON','husky.gm',8,0.0003079069767612889,15,false,false,null,'token-husky-gm'),
('','MOONWAX','veneraxverse',8,0.000001972304124240975,15,false,false,null,'token-veneraxverse'),
('','MOTIV','crittertoken',4,0.00003180227972692811,15,false,false,null,'token-crittertoken'),
('','MOWA','monstatokens',4,0,15,false,false,null,'token-monstatokens'),
('','MPX','microfinance',4,0,15,false,false,null,'token-microfinance'),
('','MRB','mrptokenprod',4,0,15,false,false,null,'token-mrptokenprod'),
('','MRP','mrptokenprod',4,0.0000011493820664022783,15,false,false,null,'token-mrptokenprod'),
('','MSCRAPS','myraduntoken',4,7.663920756982529e-7,15,false,false,null,'token-myraduntoken'),
('','MSFT','seafarmstake',0,0,15,false,false,null,'token-seafarmstake'),
('','MSOURCE','msourcetoken',0,1.6570373677838623e-9,15,false,false,null,'token-msourcetoken'),
('','MST','metatoken.gm',8,0.000054184981956220405,15,false,false,null,'token-metatoken-gm'),
('','MTOR','unboundtoken',8,0,15,false,false,null,'token-unboundtoken'),
('','MUD','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','MULE','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','MUSD','futureusd.gm',8,2.1985892404871176e-10,15,false,false,null,'token-futureusd-gm'),
('','MVT','miningvoxelt',4,0.00006255850326081802,15,false,false,null,'token-miningvoxelt'),
('','MWM','metalwarmint',0,2.0483587189186622e-7,15,false,false,null,'token-metalwarmint'),
('','MWM','modernworldt',4,0.000028680331514565687,15,false,false,null,'token-modernworldt'),
('','MYRA','myraduntoken',4,0,15,false,false,null,'token-myraduntoken'),
('','MYRIAD','myraduntoken',4,0,15,false,false,null,'token-myraduntoken'),
('','MYSP','mysteriouspj',4,3.543209017446179e-7,15,false,false,null,'token-mysteriouspj'),
('','MYTH','unboundtoken',6,0,15,false,false,null,'token-unboundtoken'),
('','NA','bmpm.gm',8,1.1486752571438505e-8,15,false,false,null,'token-bmpm-gm'),
('','NAIL','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','NAJIN','joshuaauhsoj',4,0.00006824966797086393,15,false,false,null,'token-joshuaauhsoj'),
('','NANCY','tiktoktobrut',7,9.464393670217265e-9,15,false,false,null,'token-tiktoktobrut'),
('','NANORE','token.gr',4,0.0002286216269246102,15,false,false,null,'token-token-gr'),
('','NAR','token.worlds',4,0.0004868602121289296,15,false,false,null,'token-token-worlds'),
('','NAYLA','tiktoktobrut',7,9.562472904680434e-9,15,false,false,null,'token-tiktoktobrut'),
('','NEC','beewaxmarket',8,1.3942249880154746e-7,15,false,false,null,'token-beewaxmarket'),
('','NECRO','iruq4.c.wam',8,0.0009540159080501556,15,false,false,null,'token-iruq4-c-wam'),
('','NECTAR','waxlord.gm',4,1.1133900372185246e-13,15,false,false,null,'token-waxlord-gm'),
('','NER','token.worlds',4,0.0006993618838258529,15,false,false,null,'token-token-worlds'),
('','NET','unit.gm',2,0,15,false,false,null,'token-unit-gm'),
('','NETSRIK','rupdud143143',2,0,15,false,false,null,'token-rupdud143143'),
('','NEXTGEN','qrcode.gm',8,0,15,false,false,null,'token-qrcode-gm'),
('','NFGC','spectrumnfts',8,0,15,false,false,null,'token-spectrumnfts'),
('','NFT','gkniftyheads',8,1.5879387482843747e-8,15,false,false,null,'token-gkniftyheads'),
('','NFTDEAL','mynameislove',8,0.00035253995263186664,15,false,false,null,'token-mynameislove'),
('','NFX','blckmgic.gm',8,0.000018164221089782235,15,false,false,null,'token-blckmgic-gm'),
('','NFXCOIN','blckmgic.gm',8,5.6120317356245396e-8,15,false,false,null,'token-blckmgic-gm'),
('','NIMA','odyssey.gm',7,4.5413272884850896e-7,15,false,false,null,'token-odyssey-gm'),
('','NKFE','nkfactorytkn',4,0.0000044004462345700295,15,false,false,null,'token-nkfactorytkn'),
('','NKFL','nkfactorytkn',4,4.076736203856901e-7,15,false,false,null,'token-nkfactorytkn'),
('','NKFR','nkfactorytkn',4,3.4059630559632015e-7,15,false,false,null,'token-nkfactorytkn'),
('','NOA','noagametoken',4,0.00000522619754924449,15,false,false,null,'token-noagametoken'),
('','NOBODY','cilfunxtoken',9,9.580188469492859e-9,15,false,false,null,'token-cilfunxtoken'),
('','NOKRDK','rudrikwax.gm',8,0,15,false,false,null,'token-rudrikwax-gm'),
('','NOLA','luminascoins',8,8.098010483868936e-7,15,false,false,null,'token-luminascoins'),
('','NONNIE','tiktoktobrut',7,2.2887047766650523e-8,15,false,false,null,'token-tiktoktobrut'),
('','NONWAX','swap.taco',4,0,15,false,false,null,'taco-swap'),
('','NOVITA','tiktoktobrut',8,9.059683908041777e-9,15,false,false,null,'token-tiktoktobrut'),
('','NOVUM','fvalereserve',4,0.0000028058277111927687,15,false,false,null,'token-fvalereserve'),
('','NRG','nrgsyndicate',4,0.00005697442212738974,15,false,false,null,'token-nrgsyndicate'),
('','NUDEWAX','veneraxverse',8,1.2574236319580272e-8,15,false,false,null,'token-veneraxverse'),
('','NUGGET','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','NURI','tiktoktobrut',8,9.641384020464087e-7,15,false,false,null,'token-tiktoktobrut'),
('','NUSD','futureusd.gm',8,3.915290879372605e-10,15,false,false,null,'token-futureusd-gm'),
('','NWW','nerdworldwar',8,0,15,false,false,null,'token-nerdworldwar'),
('','OC','bmpm.gm',8,1.1335964078621504e-7,15,false,false,null,'token-bmpm-gm'),
('','OCILA','trepur143143',8,0.0000012662871242140577,15,false,false,null,'token-trepur143143'),
('','OCP','xpsgametoken',6,0.0000014743142763166676,15,false,false,null,'token-xpsgametoken'),
('','OCTERR','nfterritoria',4,0.010800408415638608,15,false,false,null,'token-nfterritoria'),
('','OFFAL','serialskillu',8,2.747629382065148e-9,15,false,false,null,'token-serialskillu'),
('','OLV','olivelandtok',0,1.0753480191203899e-10,15,false,false,null,'token-olivelandtok'),
('','OMNI','orderofomnis',4,0,15,false,true,null,null),
('','ONE','waxlord.gm',4,2.963888602359643e-7,15,false,false,null,'token-waxlord-gm'),
('','ONEA','wahahawahaha',3,1.1597782184333493e-8,15,false,false,null,'token-wahahawahaha'),
('','ONEB','wahahawahaha',3,0,15,false,false,null,'token-wahahawahaha'),
('','ONEC','wahahawahaha',3,3.8914080705612564e-8,15,false,false,null,'token-wahahawahaha'),
('','ONI','t.taco',4,0.0007449565217469857,15,false,false,null,'taco-swap'),
('','ONTOKEN','ontontoken12',4,0,15,false,false,null,'token-ontontoken12'),
('','ONYX','waxonyxtoken',4,0.0026663299163997185,15,false,false,null,'token-waxonyxtoken'),
('','OOOOOOI','rupdud143143',2,0,15,false,false,null,'token-rupdud143143'),
('','OOOOOOO','rupdud143143',2,8.941014807200935e-15,15,false,false,null,'token-rupdud143143'),
('','ORAL','serialskillu',8,4.735277203278664e-10,15,false,false,null,'token-serialskillu'),
('','ORC','orocketsgame',4,0.0000037113350077741584,15,false,false,null,'token-orocketsgame'),
('','ORD','orocketsgame',4,0.000004110387979491594,15,false,false,null,'token-orocketsgame'),
('','ORE','economy.mars',4,4.1452086580106826e-8,15,false,false,null,'token-economy-mars'),
('','ORE','orocketsgame',4,0.0000036109051672259264,15,false,false,null,'token-orocketsgame'),
('','ORE','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','ORIC','unboundtoken',8,0.000002883689610501647,15,false,false,null,'token-unboundtoken'),
('','ORM','orocketsgame',4,0.000004481954635839755,15,false,false,null,'token-orocketsgame'),
('','OSM','madmanspool1',4,0,15,false,false,null,'token-madmanspool1'),
('','OUNCES','fxpt.gm',8,4.2262424767084426e-10,15,false,false,null,'token-fxpt-gm'),
('','OWLZ','masterowlwax',8,6.35541207419169e-8,15,false,false,null,'token-masterowlwax'),
('','OXYGEN','economy.mars',4,3.671917801822459e-7,15,false,false,null,'token-economy-mars'),
('','PAARMY','bobocoin.gm',8,0.14225781609964191,15,false,false,null,'token-bobocoin-gm'),
('','PACOCA','pacoca131313',4,0.000018272725612461596,15,false,false,null,'token-pacoca131313'),
('','PAGE','pixeltbanker',8,0.3969893270739337,15,false,false,null,'token-pixeltbanker'),
('','PANCI','cilfunxtoken',9,1.2765362322373782e-8,15,false,false,null,'token-cilfunxtoken'),
('','PANGSIT','cilfunxtoken',9,5.926653623672343e-9,15,false,false,null,'token-cilfunxtoken'),
('','PAPER','bobocoin.gm',8,8.899029464657377e-8,15,false,false,null,'token-bobocoin-gm'),
('','PAPER','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','PASTA','aquascapeart',8,0.002165991649210386,15,false,false,null,'token-aquascapeart'),
('','PASTAQA','waxdaosynths',8,0,15,false,false,null,'token-waxdaosynths'),
('','PAWCOIN','pawcoinwax11',4,0.00010655665106530794,15,false,false,null,'token-pawcoinwax11'),
('','PAYU','cilfunxtoken',9,6.740131864407129e-9,15,false,false,null,'token-cilfunxtoken'),
('','PDT','metalwarmint',0,0,15,false,false,null,'token-metalwarmint'),
('','PEAS','2ro4y.c.wam',8,0.000004669695196366639,15,false,false,null,'token-2ro4y-c-wam'),
('','PEDAS','cilfunxtoken',9,6.970791205371933e-9,15,false,false,null,'token-cilfunxtoken'),
('','PELT','token.brpg',0,0,15,false,false,null,'token-token-brpg'),
('','PENDING','rupdud143143',8,0.00000446986652076404,15,false,false,null,'token-rupdud143143'),
('','PEOPLE','bobocoin.gm',8,6.806123174952069e-9,15,false,false,null,'token-bobocoin-gm'),
('','PEPE','t.lefthouse',4,1.4390530001542852e-11,15,false,false,null,'token-t-lefthouse'),
('','PEPPER','2gpbk.wam',8,0.000010635577837758488,15,false,false,null,'token-2gpbk-wam'),
('','PEPPER','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','PETRI','worldwargtok',6,7.808267448792071e-9,15,false,false,null,'token-worldwargtok'),
('','PHOENIS','veneraxverse',8,0,15,false,false,null,'token-veneraxverse'),
('','PICK','waxlord.gm',8,0.0009542296676554212,15,false,false,null,'token-waxlord-gm'),
('','PIE','serialskillu',8,1.0611196591527953e-9,15,false,false,null,'token-serialskillu'),
('','PIG','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','PIGGY','veneraxverse',8,0,15,false,false,null,'token-veneraxverse'),
('','PILLOW','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','PIX','cyberpixnfts',4,6.780397976696993e-8,15,false,false,null,'token-cyberpixnfts'),
('','PIZZA','theonlineinn',8,0.00004185054784418411,15,false,false,null,'token-theonlineinn'),
('','PIZZA','waxlord.gm',8,0.000007713552590587917,15,false,false,null,'token-waxlord-gm'),
('','PLAI','stockholmwax',8,0,15,false,false,null,'token-stockholmwax'),
('','PLANK','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','PLASMA','t.unlinked',4,0.00024492355272464646,15,false,false,null,'token-t-unlinked'),
('','PLASTIC','cilfunxtoken',9,9.075612173019407e-9,15,false,false,null,'token-cilfunxtoken'),
('','PLAYER','mynameislove',8,0.000001286794369043562,15,false,false,null,'token-mynameislove'),
('','PLAYR','polyplayrwds',3,1.5783817845525247e-9,15,false,false,null,'token-polyplayrwds'),
('','PLAYX','cilfunxtoken',9,8.035902765702753e-9,15,false,false,null,'token-cilfunxtoken'),
('','PLOUGH','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','PLOW','waxlord.gm',4,0,15,false,false,null,'token-waxlord-gm'),
('','PLUTO','unboundtoken',8,0,15,false,false,null,'token-unboundtoken'),
('','POCKET','pocketminers',2,0.002934696208547763,15,false,false,null,'token-pocketminers'),
('','POLL','pollpollpoll',4,1.903841131235183e-7,15,false,false,null,'token-pollpollpoll'),
('','POND','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','PONZI','rareruggapes',8,0.2723513764208907,15,false,false,null,'token-rareruggapes'),
('','POPCORN','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','PORNHUB','ilbau.wam',6,4.283428903103148e-7,15,false,false,null,'token-ilbau-wam'),
('','POUNDSW','stonedtokens',8,4.3964288520842857e-7,15,false,false,null,'token-stonedtokens'),
('','POWER','economy.mars',4,6.411694462952793e-9,15,false,false,null,'token-economy-mars'),
('','PRISMA','element.tfmw',0,3.3240243231218336e-8,15,false,false,null,'token-element-tfmw'),
('','PROFIT','profit.kid',0,0,15,false,false,null,'token-profit-kid'),
('','PSS','prospectorsw',0,0,15,false,false,null,'prospectors'),
('','PTK','dayakorigins',8,0.0001569776096678764,15,false,false,null,'token-dayakorigins'),
('','PUFT','bottleofsoap',6,0.000006116423705930028,15,false,false,null,'token-bottleofsoap'),
('','PULA','rupdud143143',8,0.000020743965318143557,15,false,false,null,'token-rupdud143143'),
('','PUMP','rareruggapes',8,0.002153162758840479,15,false,false,null,'token-rareruggapes'),
('','PUMPKIN','pumpkinpatch',8,9.575355887786571e-7,15,false,false,null,'token-pumpkinpatch'),
('','PUMPKIN','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','PUSD','futureusd.gm',8,0,15,false,false,null,'token-futureusd-gm'),
('','PUTRI','tiktoktobrut',8,9.648164656486499e-10,15,false,false,null,'token-tiktoktobrut'),
('','PUZZL','yoyinsoly214',8,0.0007373965000279167,15,false,false,null,'token-yoyinsoly214'),
('','PUZZLR','token.puzzlr',8,0.00033640750884906677,15,false,false,null,'token-token-puzzlr'),
('','PWAX','professorwax',8,0.0048645056459088055,15,false,false,null,'token-professorwax'),
('','PWPS','cryptojarcc1',4,4.692611154967833e-9,15,false,false,null,'token-cryptojarcc1'),
('','PXF','waxartforall',8,0.000003044131424344335,15,false,false,null,'token-waxartforall'),
('','PXN','pixversetkns',4,0.000004390313200266712,15,false,false,null,'token-pixversetkns'),
('','PXRS','pixelracesmg',8,9.88122383600497e-8,15,false,false,null,'token-pixelracesmg'),
('','PXSH','pixversetkns',4,0.000004013566516707972,15,false,false,null,'token-pixversetkns'),
('','QIAN','sanguoztoken',0,0,15,false,false,null,'token-sanguoztoken'),
('','QKA','agmxo.wam',8,7.07775580874374e-10,15,false,false,null,'token-agmxo-wam'),
('','QKB','agmxo.wam',8,7.019252570965844e-10,15,false,false,null,'token-agmxo-wam'),
('','QKC','agmxo.wam',8,6.979087069420643e-10,15,false,false,null,'token-agmxo-wam'),
('','QKD','agmxo.wam',8,7.124529886447424e-10,15,false,false,null,'token-agmxo-wam'),
('','QKE','agmxo.wam',8,7.097208741498072e-10,15,false,false,null,'token-agmxo-wam'),
('','QQQCORE','agmxo.wam',8,0.0034212825494218235,15,false,false,null,'token-agmxo-wam'),
('','QQQTEST','agmxo.wam',8,1.1094296213996973e-9,15,false,false,null,'token-agmxo-wam'),
('','QQQWAX','agmxo.wam',8,2.229721863691634e-9,15,false,false,null,'token-agmxo-wam'),
('','QT','aquaristatqt',8,0.00002532895699756935,15,false,false,null,'token-aquaristatqt'),
('','QUACK','brsketchart1',8,0.0009268623247922576,15,false,false,null,'token-brsketchart1'),
('','QUANT','element.tfmw',0,4.1219239937506634e-8,15,false,false,null,'token-element-tfmw'),
('','QUAX','theonlineinn',8,0.00011151737763829788,15,false,false,null,'token-theonlineinn'),
('','RABBIT','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','RACHEL','tiktoktobrut',8,7.861254427885754e-10,15,false,false,null,'token-tiktoktobrut'),
('','RACOON','collectwhale',4,5.559613731602149e-8,15,false,false,null,'token-collectwhale'),
('','RADS','radshroomers',4,1.2707700247077386e-11,15,false,false,null,'token-radshroomers'),
('','RAIDD','benbeckner52',8,0.00153023141599181,15,false,false,null,'token-benbeckner52'),
('','RAIN','tokens.gm',8,0.0008453855210095064,15,false,false,null,'token-tokens-gm'),
('','RAKE','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','RANCH','ranchersbank',4,0.0000014691276934412697,15,false,false,null,'token-ranchersbank'),
('','RANCHIT','veneraxverse',8,1.5043301769421784e-7,15,false,false,null,'token-veneraxverse'),
('','RANI','tiktoktobrut',7,9.365812555247108e-10,15,false,false,null,'token-tiktoktobrut'),
('','RARC','rarecitytokn',4,2.318156197264976e-7,15,false,false,null,'token-rarecitytokn'),
('','RAREUM','galaxytoken1',8,0.002571135955037491,15,false,false,null,'token-galaxytoken1'),
('','RATNA','tiktoktobrut',8,9.738274786674133e-7,15,false,false,null,'token-tiktoktobrut'),
('','RATU','tiktoktobrut',6,4.1715746370422365e-9,15,false,false,null,'token-tiktoktobrut'),
('','RAWR','vladwaves123',8,1.4100650199427443e-7,15,false,false,null,'token-vladwaves123'),
('','RBIT','twmwaxcomics',8,0,15,false,false,null,'token-twmwaxcomics'),
('','RBTMEAT','token.brpg',0,0.00006591234865268511,15,false,false,null,'token-token-brpg'),
('','RCOIN','ranchersbank',4,0.0002277155260200382,15,false,false,null,'token-ranchersbank'),
('','RDAO','e.rplanet',4,0.00027242701703838616,15,false,false,null,'rplanet'),
('','REAPER','reapers.gm',4,0.0000012759863127299254,15,false,false,null,'token-reapers-gm'),
('','REE','token.brpg',0,0,15,false,false,null,'token-token-brpg'),
('','REE','xpsgametoken',6,0,15,false,false,null,'token-xpsgametoken'),
('','REFUEL','bigblvd.gm',8,0,15,false,false,null,'token-bigblvd-gm'),
('','REGOLTH','economy.mars',4,1.106771350360369e-8,15,false,false,null,'token-economy-mars'),
('','REKT','rareruggapes',8,28.434456809240007,15,false,false,null,'token-rareruggapes'),
('','REN','richymondayt',4,0.028448775653914155,15,false,false,null,'token-richymondayt'),
('','REPAIR','economy.mars',4,0.000002015589212873973,15,false,false,null,'token-economy-mars'),
('','RESTORE','marstokensgo',4,0,15,false,false,null,'token-marstokensgo'),
('','RETARD','serialskillu',8,7.582764552467629e-7,15,false,false,null,'token-serialskillu'),
('','RETRO','retrotokenss',0,0,15,false,false,null,'token-retrotokenss'),
('','REVOXFC','veneraxverse',6,2.401689346073835e-8,15,false,false,null,'token-veneraxverse'),
('','REWARD','waxlord.gm',8,0.00002496708342288116,15,false,false,null,'token-waxlord-gm'),
('','REWARDS','wahahawahaha',8,1.982631614870758e-8,15,false,false,null,'token-wahahawahaha'),
('','RFOX','token.rfox',8,0.00043917539538243695,15,false,false,null,'token-token-rfox'),
('','RGBITS','jumbiedao.gm',8,4.5188546053891634e-8,15,false,false,null,'token-jumbiedao-gm'),
('','RIG','tokenizednft',4,0,15,false,false,null,'token-tokenizednft'),
('','RIHANNA','tiktoktobrut',7,1.0062822611962987e-9,15,false,false,null,'token-tiktoktobrut'),
('','RIRO','token.rwax',8,0.7271847863155467,15,false,false,null,'token-token-rwax'),
('','RJUAN','therealjuans',8,0.0001759179133432701,15,false,false,null,'token-therealjuans'),
('','RKZ','r4kzofficial',8,0.000001586795009760298,15,false,false,null,'token-r4kzofficial'),
('','RLMT','therealms4vr',0,0,15,false,false,null,'token-therealms4vr'),
('','RMG','realmagnate1',4,0.0000519850425981187,15,false,false,null,'token-realmagnate1'),
('','RMI','realmagnate1',4,0.00007380521224586169,15,false,false,null,'token-realmagnate1'),
('','RMO','realmagnate1',4,0.0000894836617117037,15,false,false,null,'token-realmagnate1'),
('','RMX','remixgamingx',8,0.00018084985687516744,15,false,false,null,'token-remixgamingx'),
('','ROARMY','bobocoin.gm',8,0.15956038715781837,15,false,false,null,'token-bobocoin-gm'),
('','ROCK','bobocoin.gm',8,3.2195455149237214e-7,15,false,false,null,'token-bobocoin-gm'),
('','ROCK','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','ROGUE','primerobucks',8,0.0000020096955988425,15,false,false,null,'token-primerobucks'),
('','ROOT','agmxo.wam',6,0.000833216795002777,15,false,false,null,'token-agmxo-wam'),
('','ROPE','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','RORO','tiktoktobrut',7,8.516168888294762e-10,15,false,false,null,'token-tiktoktobrut'),
('','RPLM','metatoken.gm',4,1.2463470530403207e-8,15,false,false,null,'token-metatoken-gm'),
('','RRUGG','token.rwax',8,1.0755920601866793,15,false,false,null,'token-token-rwax'),
('','RSOURCE','msourcetoken',4,0.000003216716101360509,15,false,false,null,'token-msourcetoken'),
('','RSRCH','terraformers',8,0.00006074594957943583,15,false,false,null,'token-terraformers'),
('','RTD','rtdgametoken',8,0.0001682687942676576,15,false,false,null,'token-rtdgametoken'),
('','RUCOIN','rupdud143143',4,0.00000944255552404608,15,false,false,null,'token-rupdud143143'),
('','RUGPULL','waxdaosynths',8,0.001724252079200826,15,false,false,null,'token-waxdaosynths'),
('','RUGWOLF','rareruggapes',8,0.0000018098838179760751,15,false,false,null,'token-rareruggapes'),
('','RUM','captainshelm',8,0.0007104483901312483,15,false,false,null,'the-captains-helm'),
('','RUST','token.rust',8,0.0000058632690490609035,15,false,false,null,'token-token-rust'),
('','RWAX','token.rwax',8,0.01259080188237753,15,false,false,null,'token-token-rwax'),
('','RYP','yblrk.wam',4,0,15,false,false,null,'token-yblrk-wam'),
('','RZN','meraputilabs',9,9.131164710036014e-8,15,false,false,null,'token-meraputilabs'),
('','SA','bmpm.gm',8,1.3214813421972421e-8,15,false,false,null,'token-bmpm-gm'),
('','SADDLE','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','SAFE','bmpm.gm',8,7.903039047361848,15,false,false,null,'token-bmpm-gm'),
('','SALT','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','SANDWIC','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','SANTUAR','wnggtoken.gm',4,3.6451602779337565e-8,15,false,false,null,'token-wnggtoken-gm'),
('','SAOS','cilfunxtoken',9,7.835158258721222e-9,15,false,false,null,'token-cilfunxtoken'),
('','SAP','token.gr',4,0.000246317267662166,15,false,false,null,'token-token-gr'),
('','SAP','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','SARAH','tiktoktobrut',7,1.1645569633120873e-8,15,false,false,null,'token-tiktoktobrut'),
('','SASCHA','saschaahcsas',8,0,15,false,false,null,'token-saschaahcsas'),
('','SASHA','tiktoktobrut',7,9.252028409854937e-10,15,false,false,null,'token-tiktoktobrut'),
('','SATIVA','stonerstoken',8,4.4335515903735493e-7,15,false,false,null,'token-stonerstoken'),
('','SAUCE','2gpbk.wam',8,0.000010448127367061095,15,false,false,null,'token-2gpbk-wam'),
('','SAW','waxlord.gm',8,0.013023074403105388,15,false,false,null,'token-waxlord-gm'),
('','SBM','sectortokens',4,0.0025526908066742424,15,false,false,null,'token-sectortokens'),
('','SBR','waxlord.gm',0,1.053320668105839e-11,15,false,false,null,'token-waxlord-gm'),
('','SC','tarukofficer',0,0.000004433330441381494,15,false,false,null,'token-tarukofficer'),
('','SCAMM','rareruggapes',8,0.002900098043002015,15,false,false,null,'token-rareruggapes'),
('','SCAMMED','waxdaosynths',8,0,15,false,false,null,'token-waxdaosynths'),
('','SCARMY','bobocoin.gm',8,0.18694290213783687,15,false,false,null,'token-bobocoin-gm'),
('','SCIC','spacecraftxt',4,5.9095243181082074e-8,15,false,false,null,'token-spacecraftxt'),
('','SCID','spacecraftxt',4,7.952064045678482e-8,15,false,false,null,'token-spacecraftxt'),
('','SCIENCE','economy.mars',4,0.000001440950240824262,15,false,false,null,'token-economy-mars'),
('','SCISSOR','bobocoin.gm',8,1.309014259729818e-7,15,false,false,null,'token-bobocoin-gm'),
('','SCIW','spacecraftxt',4,0,15,false,false,null,'token-spacecraftxt'),
('','SCOIN','terormonster',8,0.00004308981804492459,15,false,false,null,'token-terormonster'),
('','SCOINS','terormonster',8,0.00017344238104563786,15,false,false,null,'token-terormonster'),
('','SCRAP','element.tfmw',0,9.98802271101178e-9,15,false,false,null,'token-element-tfmw'),
('','SCRAP','token.gene',4,0.00009137950588805837,15,false,false,null,'token-token-gene'),
('','SCRAPS','nightcitywax',8,1.2012538110136873e-8,15,false,false,null,'token-nightcitywax'),
('','SCYTHE','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','SDM','darkcountryn',4,1.272567979019561e-7,15,false,false,null,'token-darkcountryn'),
('','SEALANT','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','SECOND','trepur143143',0,1.698704040114296e-7,15,false,false,null,'token-trepur143143'),
('','SEED','applefactory',0,0,15,false,false,null,'token-applefactory'),
('','SEEDS','waxlord.gm',4,0,15,false,false,null,'token-waxlord-gm'),
('','SELE','moonstonestk',4,0.000012715285663071083,15,false,false,null,'token-moonstonestk'),
('','SELENA','tiktoktobrut',8,9.410875539688846e-7,15,false,false,null,'token-tiktoktobrut'),
('','SEPHIA','tiktoktobrut',8,9.90229462149246e-7,15,false,false,null,'token-tiktoktobrut'),
('','SERINA','tiktoktobrut',8,8.052975109789346e-9,15,false,false,null,'token-tiktoktobrut'),
('','SEXY','nightclub.gm',8,3.5080889474184036e-7,15,false,false,null,'token-nightclub-gm'),
('','SEXYWAX','veneraxverse',8,1.1809578972640704e-8,15,false,false,null,'token-veneraxverse'),
('','SFT','spacefarmtkn',2,0,15,false,false,null,'token-spacefarmtkn'),
('','SGMAYO','rebleoxtoken',7,0,15,false,false,null,'token-rebleoxtoken'),
('','SHA','metalwarmint',0,0,15,false,false,null,'token-metalwarmint'),
('','SHADE','waxdaosynths',8,0.00011614099825242213,15,false,false,null,'token-waxdaosynths'),
('','SHADOW','supergrinch1',4,0,15,false,false,null,'token-supergrinch1'),
('','SHADOWS','rebleoxtoken',7,1.1643817623261823e-9,15,false,false,null,'token-rebleoxtoken'),
('','SHARD','swampshardss',4,0.0000014068651864014794,15,false,false,null,'token-swampshardss'),
('','SHARKWO','.ewni.c.wam',8,5.155747148706479e-9,15,false,false,null,'token-ewni-c-wam'),
('','SHARP','t.unlinked',4,0,15,false,false,null,'token-t-unlinked'),
('','SHED','waxlord.gm',8,0.0011090271270492553,15,false,false,null,'token-waxlord-gm'),
('','SHEEP','waxlord.gm',4,0,15,false,false,null,'token-waxlord-gm'),
('','SHELL','token.brpg',0,0.0003556672241148221,15,false,false,null,'token-token-brpg'),
('','SHERINA','tiktoktobrut',7,1.113941763568423e-8,15,false,false,null,'token-tiktoktobrut'),
('','SHIT','theonlineinn',8,2.038343999847202e-8,15,false,false,null,'token-theonlineinn'),
('','SHR','metalwarmint',0,0,15,false,false,null,'token-metalwarmint'),
('','SHRAM','ahantravh.gm',8,0.00009451339321007477,15,false,false,null,'token-ahantravh-gm'),
('','SHUCSES','veneraxverse',6,0,15,false,false,null,'token-veneraxverse'),
('','SHW','metalwarmint',0,0,15,false,false,null,'token-metalwarmint'),
('','SILO','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','SILVER','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','SILVERG','stockholmwax',6,2.0368340450582166e-10,15,false,false,null,'token-stockholmwax'),
('','SIOMAY','cilfunxtoken',9,0,15,false,false,null,'token-cilfunxtoken'),
('','SISKAAE','tiktoktobrut',9,0.0000011745241785173935,15,false,false,null,'token-tiktoktobrut'),
('','SIXNINE','waxlord.gm',8,0.000009746896015663054,15,false,false,null,'token-waxlord-gm'),
('','SKART','brsketchart1',8,0.00015963469994127204,15,false,false,null,'token-brsketchart1'),
('','SKATE','skatecoinwax',4,0.0006526543052906339,15,false,false,null,'token-skatecoinwax'),
('','SKULL','nightcitywax',8,9.7326902172076,15,false,false,null,'token-nightcitywax'),
('','SKUNK','kingsofgraff',8,4.319813670235122e-9,15,false,false,null,'token-kingsofgraff'),
('','SKUNKY','skunkytokens',8,0.000010899018451789872,15,false,false,null,'token-skunkytokens'),
('','SLIME','token.brpg',0,0.00002504200263620654,15,false,false,null,'token-token-brpg'),
('','SLIPPY','cilfunxtoken',9,0,15,false,false,null,'token-cilfunxtoken'),
('','SLM','slmgamescoin',4,0.01130131836286666,15,false,false,null,'token-slmgamescoin'),
('','SMILEX','cilfunxtoken',9,5.932093311068452e-9,15,false,false,null,'token-cilfunxtoken'),
('','SMIRK','cilfunxtoken',9,5.736313664218277e-9,15,false,false,null,'token-cilfunxtoken'),
('','SMONTOK','tiktoktobrut',7,0,15,false,false,null,'token-tiktoktobrut'),
('','SMPOT','bobocoin.gm',8,0.002947380310392305,15,false,false,null,'token-bobocoin-gm'),
('','SMSY','smsydigtlart',8,2.1308416088832132e-8,15,false,false,null,'token-smsydigtlart'),
('','SNAKEY','itctokens321',4,0.0013988280635172776,15,false,false,null,'token-itctokens321'),
('','SNAKOIL','novarallytok',0,3.2492845358472515e-9,15,false,false,null,'token-novarallytok'),
('','SNAKPOW','novarallytok',0,1.4897521805317714e-7,15,false,false,null,'token-novarallytok'),
('','SNAKVEN','novarallytok',0,7.688269304787376e-8,15,false,false,null,'token-novarallytok'),
('','SNIPE','kingsofgraff',8,2.315695347698737e-7,15,false,false,null,'token-kingsofgraff'),
('','SNOW','tokens.gm',8,0.0016559045726912529,15,false,false,null,'token-tokens-gm'),
('','SOCIAL','economy.mars',4,0.000001332024130380979,15,false,false,null,'token-economy-mars'),
('','SOL','token.gr',4,0,15,false,true,null,'token-token-gr'),
('','SOLD','element.tfmw',0,2.976480410801517e-8,15,false,false,null,'token-element-tfmw'),
('','SOUL','soulcontract',2,0,15,false,false,null,'token-soulcontract'),
('','SOUL','theonlineinn',8,5.83870427761916e-9,15,false,false,null,'token-theonlineinn'),
('','SOURKUS','puffdaddy.gm',8,0.0007185216074203926,15,false,false,null,'token-puffdaddy-gm'),
('','SOYBOY','serialskillu',8,7.990832544298555e-10,15,false,false,null,'token-serialskillu'),
('','SPARK','cilfunxtoken',9,0,15,false,false,null,'token-cilfunxtoken'),
('','SPARK','token.ark',4,0.000018924976482703087,15,false,false,null,'token-token-ark'),
('','SPEED','locker.gm',4,0.000015888961945388444,15,false,false,null,'token-locker-gm'),
('','SPEK','spek.gm',8,0.023507674516296036,15,false,false,null,'token-spek-gm'),
('','SPICE','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','SPK','missionzerot',4,0,15,false,false,null,'token-missionzerot'),
('','SPM','simplemining',8,0.000005327265271315402,15,false,false,null,'token-simplemining'),
('','SPN','spinniatoken',4,0.000006277159437345612,15,false,false,null,'token-spinniatoken'),
('','SPORES','earthblossom',8,0,15,false,false,null,'token-earthblossom'),
('','SPREM','veneraxverse',8,7.547995502586118e-10,15,false,false,null,'token-veneraxverse'),
('','SPRNTRL','wahahawaha11',8,0.08511155411008225,15,false,false,null,'token-wahahawaha11'),
('','SSC','rorgamenewtk',4,0,15,false,false,null,'token-rorgamenewtk'),
('','SSR','rorgamenewtk',4,0,15,false,false,null,'token-rorgamenewtk'),
('','SSS','rorgamenewtk',4,0,15,false,false,null,'token-rorgamenewtk'),
('','STABLE','joshuaauhsoj',6,0.001975022701465134,15,false,false,null,'token-joshuaauhsoj'),
('','STABLE','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','STAG','waxdeerjc',4,1.7595395612998733e-10,15,false,false,null,'token-waxdeerjc'),
('','STAR','starcadiatok',5,0.0013628754542246563,15,false,false,null,'token-starcadiatok'),
('','STARLA','tiktoktobrut',8,0.000001290431393658038,15,false,false,null,'token-tiktoktobrut'),
('','STASIS','hodlbits.gm',8,0.008962289956378119,15,false,false,null,'token-hodlbits-gm'),
('','STEAK','token.steak',4,0.000001245594932469422,15,false,false,null,'token-token-steak'),
('','STEAK','waxsteaks.gm',8,0.0001051032696303593,15,false,false,null,'token-waxsteaks-gm'),
('','STEEL','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','STERY','mysterytoken',4,0,15,false,false,null,'token-mysterytoken'),
('','STONE','bobocoin.gm',8,2.3558137928927406e-7,15,false,false,null,'token-bobocoin-gm'),
('','STONE','marstokensgo',4,0.00005279462295109964,15,false,false,null,'token-marstokensgo'),
('','STONKPT','stonkcitytkn',8,0.00020495550685389768,15,false,false,null,'token-stonkcitytkn'),
('','STRDUST','theopentoken',4,0,15,false,false,null,'token-theopentoken'),
('','STRONG','joshuaauhsoj',8,1.6068651575269648e-7,15,false,false,null,'token-joshuaauhsoj'),
('','SUGAR','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','SULIS','tiktoktobrut',8,1.2758459719207224e-9,15,false,false,null,'token-tiktoktobrut'),
('','SUN','suntokenwaxp',8,0.12585913390575462,15,false,false,null,'token-suntokenwaxp'),
('','SUPLIFT','itctokens321',8,0.0016276332289293976,15,false,false,null,'token-itctokens321'),
('','SUSD','futureusd.gm',8,2.4336350845846326e-10,15,false,false,null,'token-futureusd-gm'),
('','SWA','agmxo.wam',8,0.00058622303125069,15,false,false,null,'token-agmxo-wam'),
('','SWAX','sectortokens',4,0,15,false,false,null,'token-sectortokens'),
('','SWL','agmxo.wam',8,0.0029583037111442683,15,false,false,null,'token-agmxo-wam'),
('','SWL','bon.er',4,4.273286453519488e-7,15,false,false,null,'token-bon-er'),
('','SWT','agmxo.wam',6,0.0005135044529624014,15,false,false,null,'token-agmxo-wam'),
('','SWX','agmxo.wam',8,0.0002517437486786625,15,false,false,null,'token-agmxo-wam'),
('','SWY','agmxo.wam',8,3.4794111556018897e-9,15,false,false,null,'token-agmxo-wam'),
('','SXCPU','push.sx',4,0,15,false,false,null,'token-push-sx'),
('','SXP','stonkcitytkn',4,0.0000036074253895736463,15,false,false,null,'token-stonkcitytkn'),
('','SYNTH','element.tfmw',0,0,15,false,false,null,'token-element-tfmw'),
('','SYRUP','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','TAHUCO','cilfunxtoken',9,0,15,false,false,null,'token-cilfunxtoken'),
('','TAR','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','TATER','waxlord.gm',4,0,15,false,false,null,'token-waxlord-gm'),
('','TAX','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','TBRUTAL','tiktoktobrut',7,0,15,false,false,null,'token-tiktoktobrut'),
('','TCOIN','tokenlandstc',4,1.5533160795029474e-7,15,false,false,null,'token-tokenlandstc'),
('','TCP','tcptokenwax1',3,0,15,false,false,null,'token-tcptokenwax1'),
('','TERC','terormonster',8,5.033422208745062e-9,15,false,false,null,'token-terormonster'),
('','TERCOIN','terormonster',8,0.0000819379127922197,15,false,false,null,'token-terormonster'),
('','TERCWAX','terormonster',8,2.2643104616700902e-8,15,false,false,null,'token-terormonster'),
('','TERMITE','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','TEROR','terormonster',8,2.680616406987721e-7,15,false,false,null,'token-terormonster'),
('','TERORCO','terormonster',8,3.7350074626491147e-7,15,false,false,null,'token-terormonster'),
('','TERORMO','terormonster',8,3.8089761472071996e-7,15,false,false,null,'token-terormonster'),
('','TESTCOI','wahahawaha11',8,0.0012299172323033518,15,false,false,null,'token-wahahawaha11'),
('','TESTERU','yoyinsoly214',8,0.0002726900452577933,15,false,false,null,'token-yoyinsoly214'),
('','TEZCOIN','tokenoftezca',4,0.0000010666235063002575,15,false,false,null,'token-tokenoftezca'),
('','TGRD','tegridytoken',4,0.000002791179803321828,15,false,false,null,'token-tegridytoken'),
('','THC','token.faded',4,0.00019991890397504892,15,false,false,null,'token-token-faded'),
('','THC','unboundtoken',8,0.010124276852694122,15,false,false,null,'token-unboundtoken'),
('','TIARA','tiktoktobrut',8,0.000001075733173678262,15,false,false,null,'token-tiktoktobrut'),
('','TIDE','twitchy1.gm',4,0.000006243150857963675,15,false,false,null,'token-twitchy1-gm'),
('','TIKTOK','tiktoktobrut',6,2.573120671248185e-7,15,false,false,null,'token-tiktoktobrut'),
('','TIMBER','timberlegend',7,0.000012890403296516778,15,false,false,null,'token-timberlegend'),
('','TIME','tokenumkmwax',8,7.90676691020706e-9,15,false,false,null,'token-tokenumkmwax'),
('','TIME','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','TIN','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','TITAN','unboundtoken',8,0,15,false,false,null,'token-unboundtoken'),
('','TLON','legendstoken',8,1.1040009579920966,15,false,false,null,'token-legendstoken'),
('','TMDC','tmdcwaxgame1',8,0.00002510401729627788,15,false,false,null,'token-tmdcwaxgame1'),
('','TMG','themetagirls',8,7.600326067876236e-8,15,false,false,null,'token-themetagirls'),
('','TNS','meme.pasha',0,0,15,false,false,null,'token-meme-pasha'),
('','TNT','mynameislove',8,0.000052992430757125726,15,false,false,null,'token-mynameislove'),
('','TOBRUT','tiktoktobrut',8,1.4113969506786115e-8,15,false,false,null,'token-tiktoktobrut'),
('','TOCIUM','toc.century',4,3.641269148064768e-8,15,false,false,null,'token-toc-century'),
('','TOKET','tiktoktobrut',4,1.477265680381948e-13,15,false,false,null,'token-tiktoktobrut'),
('','TOOL','ranchersbank',4,0.0000019717532266880905,15,false,false,null,'token-ranchersbank'),
('','TOOLS','joshuaauhsoj',8,0.00000973055012348487,15,false,false,null,'token-joshuaauhsoj'),
('','TOOLS','stonkrewardx',4,0.0000025979012970131346,15,false,false,null,'token-stonkrewardx'),
('','TOOTIE','exzoticfarms',8,0,15,false,false,null,'token-exzoticfarms'),
('','TPG','tycoonstoken',4,0,15,false,false,null,'token-tycoonstoken'),
('','TRACTR','waxlord.gm',8,0.00000716708628918975,15,false,false,null,'token-waxlord-gm'),
('','TRADE','tradercoin12',4,0.00002775938571353615,15,false,false,null,'token-tradercoin12'),
('','TRAIN','token.duel',8,0.000014970592821591505,15,false,false,null,'token-token-duel'),
('','TRC','trgametokens',4,0.000009712970603338209,15,false,false,null,'token-trgametokens'),
('','TRE','trgametokens',4,0.0004863087480915069,15,false,false,null,'token-trgametokens'),
('','TREPUR','trepur143143',4,0.0014539078177038423,15,false,false,null,'token-trepur143143'),
('','TRICK','trickyart.gm',4,0.0000017710464908750252,15,false,false,null,'token-trickyart-gm'),
('','TROPHY','goldenharbor',8,0.0066626499918083,15,false,false,null,'token-goldenharbor'),
('','TRT','trgametokens',8,0.0137585138779464,15,false,false,null,'token-trgametokens'),
('','TRULALA','tiktoktobrut',9,0.00001221717428613361,15,false,false,null,'token-tiktoktobrut'),
('','TRUMP','tokencreator',6,0.000023880717968586413,15,false,false,null,'token-tokencreator'),
('','TRUMP','yoyinsoly214',9,1.115844497845351e-8,15,false,false,null,'token-yoyinsoly214'),
('','TRUMPX','trump.xpx',0,7.179791760140742e-8,15,false,false,null,'token-trump-xpx'),
('','TRUST','bobocoin.gm',8,7.953027086016222,15,false,false,null,'token-bobocoin-gm'),
('','TRX','trontrustcop',8,1.990860916253531e-9,15,false,false,null,'token-trontrustcop'),
('','TSDM','lucas3333555',4,4.2203745454064976e-7,15,false,false,null,'token-lucas3333555'),
('','TSFT','seafarmstake',0,0,15,false,false,null,'token-seafarmstake'),
('','TSOURCE','msourcetoken',0,0.000001760294593035707,15,false,false,null,'token-msourcetoken'),
('','TSS','t.lefthouse',8,0.000001645598430737124,15,false,false,null,'token-t-lefthouse'),
('','TTA','agmxo.wam',8,0.0013688427798101489,15,false,false,null,'token-agmxo-wam'),
('','TTB','agmxo.wam',8,0.023287986000639995,15,false,false,null,'token-agmxo-wam'),
('','TTC','agmxo.wam',8,2.2633614766000995e-7,15,false,false,null,'token-agmxo-wam'),
('','TTD','agmxo.wam',8,0.0007670425267601841,15,false,false,null,'token-agmxo-wam'),
('','TTE','agmxo.wam',8,0.0005649094910005703,15,false,false,null,'token-agmxo-wam'),
('','TURKY','waxlord.gm',4,4.654759512888322e-11,15,false,false,null,'token-waxlord-gm'),
('','TWIMPS','cryptojarcc1',4,4.324241273280359e-9,15,false,false,null,'token-cryptojarcc1'),
('','TXS','token.flex',4,0,15,false,false,null,'token-token-flex'),
('','UEE','token.brpg',0,0.0018823151296116637,15,false,false,null,'token-token-brpg'),
('','UNISEX','joshuaauhsoj',6,0.006563865876787279,15,false,false,null,'token-joshuaauhsoj'),
('','UPLIFT','serialskillu',8,0,15,false,false,null,'token-serialskillu'),
('','USDWAXA','swap.taco',4,0,15,false,false,null,'taco-swap'),
('','VAGINAX','veneraxverse',7,0,15,false,false,null,'token-veneraxverse'),
('','VALVE','wahahawahaha',6,5.598887237267835e-11,15,false,false,null,'token-wahahawahaha'),
('','VANESHA','tiktoktobrut',8,0.000001217915098080045,15,false,false,null,'token-tiktoktobrut'),
('','VART','cryptoartes1',8,2.8891060708566562e-8,15,false,false,null,'token-cryptoartes1'),
('','VAYAL','ahantravh.gm',8,4.0106871715675294e-8,15,false,false,null,'token-ahantravh-gm'),
('','VCRID','crid.gm',8,0.019173243122096343,15,false,false,null,'token-crid-gm'),
('','VECRED','stockholmwax',6,4.949626035482298e-7,15,false,false,null,'token-stockholmwax'),
('','VEL','token.worlds',4,0.0006881072806478222,15,false,false,null,'token-token-worlds'),
('','VENERAX','veneraxverse',7,9.169784538216933e-10,15,false,false,null,'token-veneraxverse'),
('','VENOM','davidsm.gm',8,0.010154068186036544,15,false,false,null,'token-davidsm-gm'),
('','VENOM','nightclub.gm',8,0,15,false,false,null,'token-nightclub-gm'),
('','VERDE','rupdud143143',8,8.205373402896501e-10,15,false,false,null,'token-rupdud143143'),
('','VERSAT','token.gr',4,0.0002875270105582939,15,false,false,null,'token-token-gr'),
('','VIBEZ','potheadz.gm',8,0,15,false,false,null,'token-potheadz-gm'),
('','VIBLU','viblumovietv',4,0,15,false,false,null,'token-viblumovietv'),
('','VINAGRT','tiktoktobrut',9,0.0000011863194449289194,15,false,false,null,'token-tiktoktobrut'),
('','VINEGAR','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','VIOLET','rupdud143143',4,6.799513586291171e-14,15,false,false,null,'token-rupdud143143'),
('','VIRLY','tiktoktobrut',8,0.0000016173730518225551,15,false,false,null,'token-tiktoktobrut'),
('','VIRTUAL','tokenstokens',4,8.011047919325945e-9,15,false,false,null,'token-tokenstokens'),
('','VISAYAS','rupdud143143',4,0.000005139255116402415,15,false,false,null,'token-rupdud143143'),
('','VITA','unboundtoken',8,0,15,false,false,null,'token-unboundtoken'),
('','VLC','voidlightvlt',4,2.987349718255095e-7,15,false,false,null,'token-voidlightvlt'),
('','VLM','voidlightvlt',4,3.008190992100618e-7,15,false,false,null,'token-voidlightvlt'),
('','VLR','valora',4,2.6033902467266266e-7,15,false,false,null,'token-valora'),
('','VLSI','voidlightvlt',4,3.627033086901794e-7,15,false,false,null,'token-voidlightvlt'),
('','VLT','voidlightvlt',4,3.467330625482074e-7,15,false,false,null,'token-voidlightvlt'),
('','VNTY','vintytokensx',4,0.000029986372570278625,15,false,false,null,'token-vintytokensx'),
('','VODKA','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','VOID','element.tfmw',0,0,15,false,false,null,'token-element-tfmw'),
('','VOID','onessusonwax',4,6.2712807213707576e-9,15,false,false,null,'token-onessusonwax'),
('','VORTEX','bytefactoryx',8,0,15,false,false,null,'token-bytefactoryx'),
('','VULC','unboundtoken',8,0,15,false,false,null,'token-unboundtoken'),
('','VUSD','futureusd.gm',8,2.518135155894552e-10,15,false,false,null,'token-futureusd-gm'),
('','VXLOCKE','veneraxverse',9,0,15,false,false,null,'token-veneraxverse'),
('','VXMEMEC','veneraxverse',7,0,15,false,false,null,'token-veneraxverse'),
('','VXUNITE','veneraxverse',7,2.152050410111364e-9,15,false,false,null,'token-veneraxverse'),
('','VXUSD','veneraxverse',7,8.984187780023971e-10,15,false,false,null,'token-veneraxverse'),
('','VXWAX','veneraxverse',8,1.0921093069495898e-9,15,false,false,null,'token-veneraxverse'),
('','WAC','flaffytokens',8,0,15,false,false,null,'token-flaffytokens'),
('','WAFFLE','jungleduckak',8,0,15,false,false,null,'token-jungleduckak'),
('','WAFW','farmwarstokn',4,0,15,false,false,null,'token-farmwarstokn'),
('','WAGON','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','WAHAHA','wahahawahaha',7,0.00000264667311489207,15,false,false,null,'token-wahahawahaha'),
('','WAMP','simplebridge',4,0.000004908983912888116,15,false,false,null,'token-simplebridge'),
('','WARI','ahantravh.gm',8,0.001007917712190483,15,false,false,null,'token-ahantravh-gm'),
('','WATER','economy.mars',4,1.0188928281063531e-8,15,false,false,null,'token-economy-mars'),
('','WATER','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','WATER','wnggtoken.gm',2,0,15,false,false,null,'token-wnggtoken-gm'),
('','WAXA','agmxo.wam',6,0.002970097644753851,15,false,false,null,'token-agmxo-wam'),
('','WAXB','agmxo.wam',6,1.0682822106279623e-8,15,false,false,null,'token-agmxo-wam'),
('','WAXBONK','veneraxverse',7,1.306140603013557e-9,15,false,false,null,'token-veneraxverse'),
('','WAXBUZZ','veneraxverse',7,1.4410157677860093e-9,15,false,false,null,'token-veneraxverse'),
('','WAXC','agmxo.wam',6,1.4353284259201902e-7,15,false,false,null,'token-agmxo-wam'),
('','WAXD','agmxo.wam',6,0,15,false,false,null,'token-agmxo-wam'),
('','WAXDAO','mdcryptonfts',8,0.00015415972050299907,15,false,false,null,'token-mdcryptonfts'),
('','WAXDOGE','itctokens321',8,0.018207695194793563,15,false,false,null,'token-itctokens321'),
('','WAXDROP','waxgiveaway2',4,6.437308416782588e-7,15,false,false,null,'token-waxgiveaway2'),
('','WAXFREN','mc5wo.wam',8,4.406878262357394e-7,15,false,false,null,'token-mc5wo-wam'),
('','WAXGAI','veneraxverse',7,8.230295570578999e-10,15,false,false,null,'token-veneraxverse'),
('','WAXGHO','veneraxverse',7,9.099303723253095e-10,15,false,false,null,'token-veneraxverse'),
('','WAXHASH','veneraxverse',7,8.548924781485385e-10,15,false,false,null,'token-veneraxverse'),
('','WAXHYPE','veneraxverse',7,8.743535206036449e-10,15,false,false,null,'token-veneraxverse'),
('','WAXIOT','veneraxverse',7,0,15,false,false,null,'token-veneraxverse'),
('','WAXITA','waxdaosynths',8,0.02088434463614098,15,false,false,null,'token-waxdaosynths'),
('','WAXLESS','veneraxverse',7,4.5148339188051215e-8,15,false,false,null,'token-veneraxverse'),
('','WAXLORD','waxlord.gm',8,15.22675710922048,15,false,false,null,'token-waxlord-gm'),
('','WAXNEO','veneraxverse',7,0,15,false,false,null,'token-veneraxverse'),
('','WAXON','e.rplanet',4,1.5513354770311762e-8,15,false,false,null,'rplanet'),
('','WAXONED','veneraxverse',7,7.325679172483729e-10,15,false,false,null,'token-veneraxverse'),
('','WAXRC','wrpgame.gm',4,7.744455623461937e-10,15,false,false,null,'token-wrpgame-gm'),
('','WAXRON','veneraxverse',7,1.3222419345446636e-9,15,false,false,null,'token-veneraxverse'),
('','WAXS','nightclub.gm',8,0,15,false,false,null,'token-nightclub-gm'),
('','WAXSHIB','veneraxverse',7,8.45749111590183e-10,15,false,false,null,'token-veneraxverse'),
('','WAXSOLL','veneraxverse',7,8.069994506251729e-10,15,false,false,null,'token-veneraxverse'),
('','WAXSUI','veneraxverse',7,8.473837075715827e-10,15,false,false,null,'token-veneraxverse'),
('','WAXTLM','veneraxverse',7,7.886175599879457e-10,15,false,false,null,'token-veneraxverse'),
('','WAXTON','veneraxverse',7,0,15,false,false,null,'token-veneraxverse'),
('','WAXTORA','veneraxverse',7,8.539240004639075e-10,15,false,false,null,'token-veneraxverse'),
('','WAXVERS','veneraxverse',7,7.365072051971436e-10,15,false,false,null,'token-veneraxverse'),
('','WAXWAG','yejjy.wam',8,2.0533633073366113e-9,15,false,false,null,'token-yejjy-wam'),
('','WAXXLM','itctokens321',7,0.4912318039282019,15,false,false,null,'token-itctokens321'),
('','WBC','weedborncoin',4,0.0004112652082863844,15,false,false,null,'token-weedborncoin'),
('','WBX','weedborntokn',4,0.00003798800267498556,15,false,false,null,'token-weedborntokn'),
('','WCACHE','antelopcache',4,0.0004220361157496875,15,false,false,null,'token-antelopcache'),
('','WCHILI','rebleoxtoken',7,1.818073289647177e-9,15,false,false,null,'token-rebleoxtoken'),
('','WDARE','agmxo.wam',8,9.3910500034922e-8,15,false,false,null,'token-agmxo-wam'),
('','WDC','tokenswardor',8,0,15,false,false,null,'token-tokenswardor'),
('','WECAN','e.rplanet',4,1.3258887862138298e-8,15,false,false,null,'rplanet'),
('','WELCOME','axcilla.gm',8,0.00026527200729743093,15,false,false,null,'token-axcilla-gm'),
('','WELLBNG','economy.mars',4,6.372155182717611e-7,15,false,false,null,'token-economy-mars'),
('','WEN','waxlord.gm',8,0.0002338871100348784,15,false,false,null,'token-waxlord-gm'),
('','WEXAMPL','agmxo.wam',8,1.0957535742675694e-8,15,false,false,null,'token-agmxo-wam'),
('','WFSLV','warforzvault',4,0.0006488120296119826,15,false,false,null,'token-warforzvault'),
('','WHALLY','bluemobwally',4,1.5359277502303692e-10,15,false,false,null,'token-bluemobwally'),
('','WHATIF','yoyinsoly214',8,5.440419799943008e-7,15,false,false,null,'token-yoyinsoly214'),
('','WHATIFX','yoyinsoly214',8,0.0010514344479420096,15,false,false,null,'token-yoyinsoly214'),
('','WHEAT','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','WHODL','agmxo.wam',8,5.799010565682842e-7,15,false,false,null,'token-agmxo-wam'),
('','WIND','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','WIST','kawaiievgame',4,0.00003830703237311176,15,false,false,null,'token-kawaiievgame'),
('','WIX','joshuaauhsoj',8,0.000003870913082157722,15,false,false,null,'token-joshuaauhsoj'),
('','WLSW','agmxo.wam',8,0.002980212423810107,15,false,false,null,'token-agmxo-wam'),
('','WLY','superrunfund',4,0.00003191968782789866,15,false,false,null,'token-superrunfund'),
('','WMONTOP','veneraxverse',8,0,15,false,false,null,'token-veneraxverse'),
('','WNG','waxpnftgames',8,0.0000012023088612642713,15,false,false,null,'token-waxpnftgames'),
('','WNG','wnggtoken.gm',8,2.3793678787166378e-7,15,false,false,null,'token-wnggtoken-gm'),
('','WOA','worldventure',8,3.8381251941999867e-7,15,false,false,null,'token-worldventure'),
('','WOFW','farmwarstokn',4,0,15,false,false,null,'token-farmwarstokn'),
('','WOJAK','mdcryptonfts',0,0,15,false,false,null,'token-mdcryptonfts'),
('','WOMB','edosari52213',8,0,15,false,false,null,'token-edosari52213'),
('','WOOD','bobocoin.gm',8,1.0441483037636805e-8,15,false,false,null,'token-bobocoin-gm'),
('','WOOD','marstokensgo',4,0.00002026865861674938,15,false,false,null,'token-marstokensgo'),
('','WOOD','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','WOOF','dogzillawoof',0,0.0000025767935243573054,15,false,false,null,'token-dogzillawoof'),
('','WOOLY','waxlord.gm',4,3.377722532464332e-11,15,false,false,null,'token-waxlord-gm'),
('','WORKER','waxlord.gm',8,9.201977435668863e-7,15,false,false,null,'token-waxlord-gm'),
('','WRAP','memecreators',8,3.378951638385146e-8,15,false,false,null,'token-memecreators'),
('','WRECK','sailorstoken',4,9.63532819077134e-7,15,false,false,null,'token-sailorstoken'),
('','WROOT','agmxo.wam',8,0.0008319878256747851,15,false,false,null,'token-agmxo-wam'),
('','WSF','warspacefund',4,8.699743810979722e-8,15,false,false,null,'token-warspacefund'),
('','WSG','warspacefund',4,1.9802370601542695e-8,15,false,false,null,'token-warspacefund'),
('','WSS','warspacefund',4,9.05312138031752e-8,15,false,false,null,'token-warspacefund'),
('','WSW','warspacefund',4,2.9676496869959178e-8,15,false,false,null,'token-warspacefund'),
('','WTFBILL','yoyinsoly214',8,0.35449744436518116,15,false,false,null,'token-yoyinsoly214'),
('','WTFWUF','yoyinsoly214',8,0.00002558373164461217,15,false,false,null,'token-yoyinsoly214'),
('','WTIX','wtixtokenblo',8,0,15,false,false,null,'token-wtixtokenblo'),
('','WTLM','agmxo.wam',8,0.0006971982682542286,15,false,false,null,'token-agmxo-wam'),
('','WULAN','tiktoktobrut',8,0.0000011047921266740834,15,false,false,null,'token-tiktoktobrut'),
('','WWDARE','agmxo.wam',6,9.13339331995936e-8,15,false,false,null,'token-agmxo-wam'),
('','WXBOOTY','degenpirates',2,0.00037176001856005253,15,false,false,null,'token-degenpirates'),
('','X','waxlord.gm',8,1.8107685021939152e-7,15,false,false,null,'token-waxlord-gm'),
('','XGEMS','hiddengemsss',4,0,15,false,false,null,'token-hiddengemsss'),
('','XLDQW','veneraxverse',8,1.324036865494788e-9,15,false,false,null,'token-veneraxverse'),
('','XMASZS','yoyinsoly214',6,0.10910056715619548,15,false,false,null,'token-yoyinsoly214'),
('','XP','xparty',0,0,15,false,false,null,'token-xparty'),
('','XPERT','exzoticfarms',8,0.015255576838914832,15,false,false,null,'token-exzoticfarms'),
('','XPX','xparty',8,0.000857891423877272,15,false,false,null,'token-xparty'),
('','XUSD','futureusd.gm',8,0,15,false,false,null,'token-futureusd-gm'),
('','XYTE','galaxytoken1',8,3.488682890413002e-7,15,false,false,null,'token-galaxytoken1'),
('','XYTE','metatoken.gm',8,0.0000015651150632851451,15,false,false,null,'token-metatoken-gm'),
('','Y','waxlord.gm',8,1.835172661757403e-9,15,false,false,null,'token-waxlord-gm'),
('','YEAST','waxlord.gm',8,0,15,false,false,null,'token-waxlord-gm'),
('','YGT','yetibuddies1',8,0,15,false,false,null,'token-yetibuddies1'),
('','YOSHIBK','tokenizednft',4,0.000012069922353702288,15,false,false,null,'token-tokenizednft'),
('','YOSHICN','tokenizednft',4,0.0015013508797499062,15,false,false,null,'token-tokenizednft'),
('','YST','yetibuddies1',8,0,15,false,false,null,'token-yetibuddies1'),
('','YUAN','sanguoztoken',0,0,15,false,false,null,'token-sanguoztoken'),
('','YWT','yetibuddies1',8,0.000035419366813949286,15,false,false,null,'token-yetibuddies1'),
('','YYA','agmxo.wam',8,7.125986127770638e-10,15,false,false,null,'token-agmxo-wam'),
('','YYB','agmxo.wam',8,7.056343018973138e-10,15,false,false,null,'token-agmxo-wam'),
('','YYC','agmxo.wam',8,7.108938015095686e-10,15,false,false,null,'token-agmxo-wam'),
('','YYD','agmxo.wam',8,7.129796390964893e-10,15,false,false,null,'token-agmxo-wam'),
('','YYE','agmxo.wam',8,7.030098892882061e-10,15,false,false,null,'token-agmxo-wam'),
('','YYF','agmxo.wam',8,7.083455835939599e-10,15,false,false,null,'token-agmxo-wam'),
('','YYG','agmxo.wam',8,7.063551002793232e-10,15,false,false,null,'token-agmxo-wam'),
('','YYR','agmxo.wam',8,7.185839458903716e-10,15,false,false,null,'token-agmxo-wam'),
('','YYS','agmxo.wam',8,7.136059494220426e-10,15,false,false,null,'token-agmxo-wam'),
('','YYT','agmxo.wam',8,7.139821849726574e-10,15,false,false,null,'token-agmxo-wam'),
('','YYV','agmxo.wam',8,7.005644860870443e-10,15,false,false,null,'token-agmxo-wam'),
('','YYW','agmxo.wam',8,7.014860611401604e-10,15,false,false,null,'token-agmxo-wam'),
('','YYX','agmxo.wam',8,7.146107233392112e-10,15,false,false,null,'token-agmxo-wam'),
('','YYY','agmxo.wam',8,7.140260438014957e-10,15,false,false,null,'token-agmxo-wam'),
('','YYZ','agmxo.wam',8,7.155431633346254e-10,15,false,false,null,'token-agmxo-wam'),
('','Z','waxlord.gm',8,0.00006556443606167579,15,false,false,null,'token-waxlord-gm'),
('','ZAHRA','tiktoktobrut',7,1.2477165805131572e-8,15,false,false,null,'token-tiktoktobrut'),
('','ZANY','metatoken.gm',4,0.00006393473674153101,15,false,false,null,'token-metatoken-gm'),
('','ZBC','zombiecointk',4,0.000029238371120885176,15,false,false,null,'token-zombiecointk'),
('','ZBF','zombiecointk',4,3.6526955589239756e-7,15,false,false,null,'token-zombiecointk'),
('','ZBW','zombiecointk',4,0.000005084406949619365,15,false,false,null,'token-zombiecointk'),
('','ZENITH','hodlbits.gm',8,0.07439635642686464,15,false,false,null,'token-hodlbits-gm'),
('','ZERO','joshuaauhsoj',6,2.1899799023838578e-7,15,false,false,null,'token-joshuaauhsoj'),
('','ZEROS','joshuaauhsoj',6,3.518186879878002e-8,15,false,false,null,'token-joshuaauhsoj'),
('','ZIYAN','tiktoktobrut',8,9.217877842326162e-10,15,false,false,null,'token-tiktoktobrut'),
('','ZLIV','zlivtokennew',8,0,15,false,false,null,'token-zlivtokennew'),
('','ZNPR','futurenpr.gm',8,0,15,false,false,null,'token-futurenpr-gm'),
('','ZODIACS','wnggtoken.gm',6,0.0000035977815815208957,15,false,false,null,'token-wnggtoken-gm'),
('','ZOMB','zombietokens',4,0.000007482331617018431,15,false,false,null,'token-zombietokens'),
('','ZOTIC','exzoticfarms',8,0.0000342227228027846,15,false,false,null,'token-exzoticfarms'),
('','ZUGX','futureugx.gm',8,0,15,false,false,null,'token-futureugx-gm'),
('','ZULAEHA','tiktoktobrut',7,9.148726603362983e-10,15,false,false,null,'token-tiktoktobrut'),
('','ZUSD','futureusd.gm',8,2.27982843075472e-10,15,false,false,null,'token-futureusd-gm'),
('','ZZWUF','agmxo.wam',4,0.002959481208558934,15,false,false,null,'token-agmxo-wam'),
('','BLUPOT','tarukofficer',0,0,14,false,false,null,'token-tarukofficer'),
('','CERJ','supergrinch1',3,0,14,false,false,null,'token-supergrinch1'),
('','CWTG','camelottoken',0,0,14,false,false,null,'token-camelottoken'),
('','FENCE','waxlord.gm',4,0,14,false,false,null,'token-waxlord-gm'),
('','GREPOT','tarukofficer',0,0,14,false,false,null,'token-tarukofficer'),
('','PURPOT','tarukofficer',0,0,14,false,false,null,'token-tarukofficer'),
('','REDPOT','tarukofficer',0,0,14,false,false,null,'token-tarukofficer'),
('','TESTIES','meta33matrix',0,7.038949949363625e-7,14,false,false,null,'token-meta33matrix'),
('','USX','agmxo.wam',8,0.003894247276519172,14,false,false,null,'token-agmxo-wam'),
('','UWU','mc5wo.wam',8,2.98188559308775e-8,14,false,false,null,'token-mc5wo-wam'),
('','YELPOT','tarukofficer',0,0,14,false,false,null,'token-tarukofficer'),
('','APPLE','waxlord.gm',8,0,13,false,false,null,'token-waxlord-gm'),
('','BELLA','bellafactory',4,0,13,false,false,null,'token-bellafactory'),
('','BOXT','lptoken.box',0,0,13,false,false,null,'token-lptoken-box'),
('','BTZ','battletokenz',4,0.0000922929972334664,13,false,false,null,'token-battletokenz'),
('','DRIFT','bitracetoken',4,0.00014813856535999078,13,false,false,null,'token-bitracetoken'),
('','G','bmpm.gm',0,1.3863063726361997e-7,13,false,false,null,'token-bmpm-gm'),
('','GOLD','waxlord.gm',8,0,13,false,false,null,'token-waxlord-gm'),
('','GPN','triumph.gm',8,1.359191955337191e-9,13,false,false,null,'token-triumph-gm'),
('','IWS','iwsgamecoins',4,0,13,false,false,null,'token-iwsgamecoins'),
('','JCC','junglecatcat',4,0,13,false,false,null,'token-junglecatcat'),
('','MEAD','themeaderyio',4,0,13,false,false,null,'token-themeaderyio'),
('','PDORE','mc5wo.wam',8,0,13,false,false,null,'token-mc5wo-wam'),
('','RAT','waxlord.gm',8,0.0019458832389152505,13,false,false,null,'token-waxlord-gm'),
('','SFG','superfstoken',4,0.00010677651098423176,13,false,false,null,'token-superfstoken'),
('','TEC','yvzf55ngm.gm',0,9.743560294550239e-10,13,false,false,null,'token-yvzf55ngm-gm'),
('','XLDZ','theld2coinio',4,0,13,false,false,null,'token-theld2coinio'),
('','YETI','yetibuddies1',8,0,13,false,false,null,'token-yetibuddies1'),
('','AXE','waxlord.gm',8,0.007757169917695105,12,false,false,null,'token-waxlord-gm'),
('','CHAMP','token.mf',2,0,12,false,false,null,'token-token-mf'),
('','CUMMING','serialskillu',8,0,12,false,false,null,'token-serialskillu'),
('','CUNT','serialskillu',8,3.412398373240151e-10,12,false,false,null,'token-serialskillu'),
('','FIRE','wnggtoken.gm',2,0,12,false,false,null,'token-wnggtoken-gm'),
('','GOD','serialskillu',8,0,12,false,false,null,'token-serialskillu'),
('','HTC','hometowncoin',0,0,12,false,false,null,'token-hometowncoin'),
('','MEME','memewaxtoken',8,0.00001324797597056756,12,false,false,null,'token-memewaxtoken'),
('','MNFT','marketadmins',8,0,12,false,false,null,'token-marketadmins'),
('','MYTHR','zodarkrealms',4,0,12,false,false,null,'token-zodarkrealms'),
('','NET','waxlord.gm',8,0,12,false,false,null,'token-waxlord-gm'),
('','PPG','ea.xk.wam',0,0.002593795252049966,12,false,false,null,'token-ea-xk-wam'),
('','REALM','farmerrealms',8,0,12,false,false,null,'token-farmerrealms'),
('','SDF','shadovvtoken',8,0,12,false,false,null,'token-shadovvtoken'),
('','TDOLLAR','tiktoktobrut',4,1.4644648826398482e-7,12,false,false,null,'token-tiktoktobrut'),
('','TRIUMPH','triumph.gm',8,8.212845185418817e-7,12,false,false,null,'token-triumph-gm'),
('','WNGG','wnggtoken.gm',2,0,12,false,false,null,'token-wnggtoken-gm'),
('','WTFSEA','yoyinsoly214',6,0,12,false,false,null,'token-yoyinsoly214'),
('','AIANAL','serialskillu',8,0,11,false,false,null,'token-serialskillu'),
('','ARROW','waxlord.gm',8,0,11,false,false,null,'token-waxlord-gm'),
('','BIDEN','serialskillu',8,0,11,false,false,null,'token-serialskillu'),
('','BLT','brawlersnfts',8,0,11,false,false,null,'token-brawlersnfts'),
('','CHADAPE','serialskillu',8,6.315313370457787e-11,11,false,false,null,'token-serialskillu'),
('','GO','bmpm.gm',8,0.0000010230697876702394,11,false,false,null,'token-bmpm-gm'),
('','GUDCHAD','serialskillu',8,1.0825641006172462e-9,11,false,false,null,'token-serialskillu'),
('','PCOIN','wahahawahaha',8,0,11,false,false,null,'token-wahahawahaha'),
('','PCV','xpressive111',8,0,11,false,false,null,'token-xpressive111'),
('','SEX','serialskillu',8,4.2392185124390934e-10,11,false,false,null,'token-serialskillu'),
('','TRUMP','serialskillu',8,4.5675316798273924e-8,11,false,false,null,'token-serialskillu'),
('','SNIPER','serialskillu',8,0.00001234340051724238,2,false,false,null,'token-serialskillu'),
('','A','ilbau.wam',6,0,0,false,false,null,'token-ilbau-wam'),
('','AETHDUS','alcorammswap',4,0,0,false,false,null,'token-alcorammswap'),
('','AHANTRA','ahantravh.gm',8,0,0,false,false,null,'token-ahantravh-gm'),
('','AIALLAH','serialskillu',8,0,0,false,false,null,'token-serialskillu'),
('','AIDOG','serialskillu',8,0,0,false,false,null,'token-serialskillu'),
('','AIGOD','serialskillu',8,0,0,false,false,null,'token-serialskillu'),
('','AIJESUS','serialskillu',8,0,0,false,false,null,'token-serialskillu'),
('','ALLCOIN','rupdud143143',0,0,0,false,false,null,'token-rupdud143143'),
('','ANALWUF','serialskillu',8,0,0,false,false,null,'token-serialskillu'),
('','ANUBIS','anubistokens',4,0,0,false,false,null,'token-anubistokens'),
('','APOC','apocalyptics',5,0,0,false,false,null,'token-apocalyptics'),
('','APPLE','waxthanhdat1',4,0,0,false,false,null,'token-waxthanhdat1'),
('','ARMY','machine.army',4,0,0,false,true,null,null),
('','ARVRT','s.architect',8,0,0,false,false,null,'token-s-architect'),
('','ASTRO','machine.army',4,0,0,false,true,null,null),
('','ATOM','atomictokens',6,0,0,false,false,null,'token-atomictokens'),
('','AUSCPAB','swap.taco',4,0,0,false,false,null,'taco-swap'),
('','AWC','tokenanimal1',4,0,0,false,false,null,'token-tokenanimal1'),
('','AWSM','awesomemoney',4,0,0,false,false,null,'token-awesomemoney'),
('','AZURIUM','azuriumtoken',0,0,0,false,false,null,'token-azuriumtoken'),
('','B','ilbau.wam',6,0,0,false,false,null,'token-ilbau-wam'),
('','BASE','pack.worlds',0,0,0,false,false,null,'token-pack-worlds'),
('','BATTLE','serialskillu',8,0,0,false,false,null,'token-serialskillu'),
('','BBIGMA','tmoa4.c.wam',5,0,0,false,false,null,'token-tmoa4-c-wam'),
('','BCARS','zxvgs.wam',1,0,0,false,false,null,'token-zxvgs-wam'),
('','BEAR','serialskillu',8,0,0,false,false,null,'token-serialskillu'),
('','BEER','beertokenwax',4,0,0,false,false,null,'token-beertokenwax'),
('','BLD','loopbttokens',4,0,0,false,false,null,'token-loopbttokens'),
('','BLG','loopbttokens',4,0,0,false,false,null,'token-loopbttokens'),
('','BLS','blistaworld2',8,0,0,false,false,null,'token-blistaworld2'),
('','BLS','loopbttokens',4,0,0,false,false,null,'token-loopbttokens'),
('','BOBIE','bobocoin.gm',4,0,0,false,false,null,'token-bobocoin-gm'),
('','BOBIJO','bobocoin.gm',4,0,0,false,false,null,'token-bobocoin-gm'),
('','BOBIQU','bobocoin.gm',4,0,0,false,false,null,'token-bobocoin-gm'),
('','BOBIZO','bobocoin.gm',4,0,0,false,false,null,'token-bobocoin-gm'),
('','BOBOBO','bobocoin.gm',4,0,0,false,false,null,'token-bobocoin-gm'),
('','BOBOS','bobocoin.gm',4,0,0,false,false,null,'token-bobocoin-gm'),
('','BOBUBA','bobocoin.gm',4,0,0,false,false,null,'token-bobocoin-gm'),
('','BOKI','zxvgs.wam',8,0,0,false,false,null,'token-zxvgs-wam'),
('','BONE','blokchainrpg',0,0,0,false,false,null,'token-blokchainrpg'),
('','BOOKA','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','BOOKB','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','BOOKC','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','BOOKD','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','BOOMBY','cilfunxtoken',9,0,0,false,false,null,'token-cilfunxtoken'),
('','BOTTLEA','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','BOTTLEB','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','BOTTLEC','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','BOTTLED','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','BOTTLEE','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','BOTTLEF','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','BOTTLEG','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','BOTTLEH','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','BOXA','lptoken.box',0,0,0,false,false,null,'token-lptoken-box'),
('','BOXAC','lptoken.box',0,0,0,false,false,null,'token-lptoken-box'),
('','BOXBA','lptoken.box',0,0,0,false,false,null,'token-lptoken-box'),
('','BOXIE','lptoken.box',0,0,0,false,false,null,'token-lptoken-box'),
('','BOXKC','lptoken.box',0,0,0,false,false,null,'token-lptoken-box'),
('','BRM','openbrmwax11',4,0,0,false,false,null,'token-openbrmwax11'),
('','BST','bigsteppa.gm',8,0,0,false,false,null,'token-bigsteppa-gm'),
('','BTC','waxbettokens',8,0,0,false,false,null,'token-waxbettokens'),
('','BUKKAKE','serialskillu',8,0,0,false,false,null,'token-serialskillu'),
('','BULL','bullwaxtoken',4,0,0,false,true,null,null),
('','BULL','serialskillu',8,0,0,false,false,null,'token-serialskillu'),
('','C','ilbau.wam',6,0,0,false,false,null,'token-ilbau-wam'),
('','CASINO','createtokens',4,0,0,false,true,null,null),
('','CBTZ','potmonstr.gm',6,0,0,false,false,null,'token-potmonstr-gm'),
('','CBXWAX','swap.taco',4,0,0,false,false,null,'taco-swap'),
('','CFB','cryptofarmst',4,0,0,false,false,null,'token-cryptofarmst'),
('','CFC','cfcfightcats',8,0,0,false,false,null,'token-cfcfightcats'),
('','CFE','cryptofarmst',4,0,0,false,false,null,'token-cryptofarmst'),
('','CFP','cryptofarmst',4,0,0,false,false,null,'token-cryptofarmst'),
('','CHADGPT','serialskillu',8,0,0,false,false,null,'token-serialskillu'),
('','CHAI','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','CHARCOA','waxlord.gm',8,0,0,false,false,null,'token-waxlord-gm'),
('','CHEERLY','cilfunxtoken',9,0,0,false,false,null,'token-cilfunxtoken'),
('','CHIA','seeds.pet',8,0,0,false,false,null,'token-seeds-pet'),
('','CILDAS','swap.taco',4,0,0,false,false,null,'taco-swap'),
('','CJPAJP','lp.nefty',0,0,0,false,false,null,'token-lp-nefty'),
('','CLOWN','hotwallet.gm',0,0,0,false,false,null,'token-hotwallet-gm'),
('','COALA','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','COALB','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','COALC','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','COALD','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','COALE','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','COFFIN','jurassic.fx',8,0,0,false,false,null,'token-jurassic-fx'),
('','COLWAXA','swap.taco',4,0,0,false,false,null,'taco-swap'),
('','COSMIC','unboundtoken',4,0,0,false,false,null,'token-unboundtoken'),
('','CRAFT','waeqw.wam',8,0,0,false,false,null,'token-waeqw-wam'),
('','CRICKET','tokenizednft',4,0,0,false,false,null,'token-tokenizednft'),
('','CRYINGM','serialskillu',8,0,0,false,false,null,'token-serialskillu'),
('','D','ilbau.wam',6,0,0,false,false,null,'token-ilbau-wam'),
('','DAWDON','swap.taco',4,0,0,false,false,null,'taco-swap'),
('','DEATH','serialskillu',8,0,0,false,false,null,'token-serialskillu'),
('','DEERIUM','new.waxdeers',4,0,0,false,false,null,'token-new-waxdeers'),
('','DEGEN','serialskillu',8,0,0,false,false,null,'token-serialskillu'),
('','DEUTRYM','theopentoken',4,0,0,false,false,null,'token-theopentoken'),
('','DNA','dinounivtoks',8,0,0,false,false,null,'token-dinounivtoks'),
('','DNTFCK','gkniftyheads',0,0,0,false,false,null,'token-gkniftyheads'),
('','DOPE','createtokens',4,0,0,false,true,null,null),
('','DREWAXB','swap.taco',4,0,0,false,false,null,'taco-swap'),
('','DSCVR','terraformers',8,0,0,false,false,null,'token-terraformers'),
('','DTD','onlyrocketss',4,0,0,false,false,null,'token-onlyrocketss'),
('','DTX','tempestgame1',6,0,0,false,false,null,'token-tempestgame1'),
('','E','ilbau.wam',6,0,0,false,false,null,'token-ilbau-wam'),
('','EESBR','swap.taco',4,0,0,false,false,null,'taco-swap'),
('','EET','earlytokenss',8,0,0,false,false,null,'token-earlytokenss'),
('','ELVIS','gkniftyheads',8,0,0,false,false,null,'token-gkniftyheads'),
('','ENE','juvenales222',8,0,0,false,false,null,'token-juvenales222'),
('','ENEMA','serialskillu',8,0,0,false,false,null,'token-serialskillu'),
('','ENER','juvenales222',8,0,0,false,false,null,'token-juvenales222'),
('','ENRG','underwtokens',8,0,0,false,false,null,'token-underwtokens'),
('','ENTRY','hotwallet.gm',8,0,0,false,false,null,'token-hotwallet-gm'),
('','EOSA','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','EOSB','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','ETH','waxbettokens',8,0,0,false,true,null,'token-waxbettokens'),
('','EXIA','exianexus111',4,0,0,false,false,null,'token-exianexus111'),
('','EXO','exominetoken',8,0,0,false,false,null,'token-exominetoken'),
('','EXOFIVE','packs.topps',0,0,0,false,false,null,'token-packs-topps'),
('','EXOMEGA','packs.topps',0,0,0,false,false,null,'token-packs-topps'),
('','F','ilbau.wam',6,0,0,false,false,null,'token-ilbau-wam'),
('','FAE','mantical.gm',4,0,0,false,false,null,'token-mantical-gm'),
('','FAKE','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','FAMER','famerstokens',4,0,0,false,false,null,'token-famerstokens'),
('','FAST','kainmaster42',3,0,0,false,false,null,'token-kainmaster42'),
('','FBG','fbirdstokens',8,0,0,false,false,null,'token-fbirdstokens'),
('','FCTERR','nfterritoria',4,0,0,false,false,null,'token-nfterritoria'),
('','FDTERR','nfterritoria',4,0,0,false,false,null,'token-nfterritoria'),
('','FEE','fiveelementk',0,0,0,false,false,null,'token-fiveelementk'),
('','FEF','fiveelementk',0,0,0,false,false,null,'token-fiveelementk'),
('','FEG','fiveelementk',0,0,0,false,false,null,'token-fiveelementk'),
('','FEO','fiveelementk',0,0,0,false,false,null,'token-fiveelementk'),
('','FEW','fiveelementk',0,0,0,false,false,null,'token-fiveelementk'),
('','FGP','factorytoken',4,0,0,false,false,null,'token-factorytoken'),
('','FLM','cinematokflm',4,0,0,false,false,null,'token-cinematokflm'),
('','FREE','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','FSF','fishingtoken',4,0,0,false,false,null,'token-fishingtoken'),
('','FUCKER','serialskillu',8,0,0,false,false,null,'token-serialskillu'),
('','G','ilbau.wam',6,0,0,false,false,null,'token-ilbau-wam'),
('','GAME','createtokens',4,0,0,false,true,null,null),
('','GAS','createtokens',4,0,0,false,true,null,null),
('','GAY','serialskillu',8,0,0,false,false,null,'token-serialskillu'),
('','GAYWOLF','serialskillu',8,0,0,false,false,null,'token-serialskillu'),
('','GEM','gemlandcoins',0,0,0,false,false,null,'token-gemlandcoins'),
('','GG','picante.gm',8,0,0,false,false,null,'token-picante-gm'),
('','GGG','picante.gm',8,0,0,false,false,null,'token-picante-gm'),
('','GGZ','gildgearz.gm',8,0,0,false,false,null,'token-gildgearz-gm'),
('','GIGGITY','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','GLD','gemlandcoins',0,0,0,false,false,null,'token-gemlandcoins'),
('','GLE','gemlandcoins',0,0,0,false,false,null,'token-gemlandcoins'),
('','GLF','gemlandcoins',0,0,0,false,false,null,'token-gemlandcoins'),
('','GLG','gemlandcoins',0,0,0,false,false,null,'token-gemlandcoins'),
('','GLH','gemlandcoins',0,0,0,false,false,null,'token-gemlandcoins'),
('','GLW','gemlandcoins',0,0,0,false,false,null,'token-gemlandcoins'),
('','GOAT','serialskillu',8,0,0,false,false,null,'token-serialskillu'),
('','GOLD','blokchainrpg',8,0,0,false,false,null,'token-blokchainrpg'),
('','GOLD','waxdeerjc',4,0,0,false,false,null,'token-waxdeerjc'),
('','GOS','godstest1234',7,0,0,false,false,null,'token-godstest1234'),
('','GPKFIVE','packs.topps',0,0,0,false,false,null,'token-packs-topps'),
('','GPKMEGA','packs.topps',0,0,0,false,false,null,'token-packs-topps'),
('','GPKTWOA','packs.topps',0,0,0,false,false,null,'token-packs-topps'),
('','GPKTWOB','packs.topps',0,0,0,false,false,null,'token-packs-topps'),
('','GPKTWOC','packs.topps',0,0,0,false,false,null,'token-packs-topps'),
('','GRASS','waxdeerjc',4,0,0,false,false,null,'token-waxdeerjc'),
('','GRG','grggametoken',4,0,0,false,false,null,'token-grggametoken'),
('','GUDA','guda.guda',8,0,0,false,false,null,'token-guda-guda'),
('','GUM','hotwallet.gm',8,0,0,false,false,null,'token-hotwallet-gm'),
('','HELP','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','HELPP','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','HERPES','serialskillu',8,0,0,false,false,null,'token-serialskillu'),
('','HIPPO','xcryptohippo',4,0,0,false,false,null,'token-xcryptohippo'),
('','HODL','createtokens',4,0,0,false,true,null,null),
('','HPPOT','blokchainrpg',0,0,0,false,false,null,'token-blokchainrpg'),
('','IA','joshuanicsan',6,0,0,false,false,null,'token-joshuanicsan'),
('','IB','joshuanicsan',6,0,0,false,false,null,'token-joshuanicsan'),
('','IC','joshuanicsan',6,0,0,false,false,null,'token-joshuanicsan'),
('','ICE','hotwallet.gm',8,0,0,false,false,null,'token-hotwallet-gm'),
('','ID','joshuanicsan',6,0,0,false,false,null,'token-joshuanicsan'),
('','IE','joshuanicsan',7,0,0,false,false,null,'token-joshuanicsan'),
('','INCPT','terraformers',8,0,0,false,false,null,'token-terraformers'),
('','INDEX','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','INDICA','getweedtoken',4,0,0,false,true,null,null),
('','IRNWOOD','blokchainrpg',0,0,0,false,false,null,'token-blokchainrpg'),
('','JIZZ','serialskillu',8,0,0,false,false,null,'token-serialskillu'),
('','KAHEL','rupdud143143',2,0,0,false,false,null,'token-rupdud143143'),
('','KASU','thekasutoken',4,0,0,false,false,null,'token-thekasutoken'),
('','KEKLSWA','swap.taco',4,0,0,false,false,null,'taco-swap'),
('','KHANIJ','ahantravh.gm',8,0,0,false,false,null,'token-ahantravh-gm'),
('','KIGER','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','KJPJJP','lp.nefty',0,0,0,false,false,null,'token-lp-nefty'),
('','KKIGMA','tmoa4.c.wam',5,0,0,false,false,null,'token-tmoa4-c-wam'),
('','KLEE','kleeblatt.gm',4,0,0,false,false,null,'token-kleeblatt-gm'),
('','KOQ','kingofquotes',8,0,0,false,false,null,'token-kingofquotes'),
('','KOREY','serialskillu',8,0,0,false,false,null,'token-serialskillu'),
('','LAND','pack.worlds',0,0,0,false,false,null,'token-pack-worlds'),
('','LAPTOPA','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','LAPTOPB','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','LAPTOPC','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','LAPTOPD','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','LEMON','lemon11token',4,0,0,false,false,null,'token-lemon11token'),
('','LETTERA','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','LETTERB','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','LETTERC','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','LETTERD','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','LIGHT','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','LIGHT','machine.army',4,0,0,false,true,null,null),
('','LLIGMA','tmoa4.c.wam',5,0,0,false,false,null,'token-tmoa4-c-wam'),
('','LOGSMTH','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','LPBURNR','waxdaosynths',8,0,0,false,false,null,'token-waxdaosynths'),
('','LTBRXIO','waxdaosynths',8,0,0,false,false,null,'token-waxdaosynths'),
('','MCA','martiantoken',4,0,0,false,true,null,null),
('','MCB','martiantoken',4,0,0,false,true,null,null),
('','MCH','martiantoken',4,0,0,false,true,null,null),
('','MEME','createtokens',0,0,0,false,true,null,null),
('','MEME','ilbau.wam',6,0,0,false,false,null,'token-ilbau-wam'),
('','MILK','starcadiamlk',6,0,0,false,false,null,'token-starcadiamlk'),
('','MINUTE','waxdaosynths',8,0,0,false,false,null,'token-waxdaosynths'),
('','MLUMBER','msourcetoken',0,0,0,false,false,null,'token-msourcetoken'),
('','MMB','martaintoken',4,0,0,false,true,null,null),
('','MMC','martaintoken',4,0,0,false,true,null,null),
('','MMH','martaintoken',4,0,0,false,true,null,null),
('','MMO','tempestgame1',0,0,0,false,false,null,'token-tempestgame1'),
('','MONK','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','MOUSE','tokenizednft',4,0,0,false,false,null,'token-tokenizednft'),
('','MVCOIN','metavillagec',4,0,0,false,false,null,'token-metavillagec'),
('','MYTH','mammothtoken',4,0,0,false,false,null,'token-mammothtoken'),
('','NABLA','ptxdevtest23',8,0,0,false,false,null,'token-ptxdevtest23'),
('','NIGGA','ilbau.wam',8,0,0,false,false,null,'token-ilbau-wam'),
('','NIGGER','ilbau.wam',6,0,0,false,false,null,'token-ilbau-wam'),
('','NIGGERS','ilbau.wam',6,0,0,false,false,null,'token-ilbau-wam'),
('','NIKOAVA','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','NOKIA','waxthanhdat1',4,0,0,false,false,null,'token-waxthanhdat1'),
('','OBSRV','terraformers',8,0,0,false,false,null,'token-terraformers'),
('','OG','serialskillu',8,0,0,false,false,null,'token-serialskillu'),
('','OMG','serialskillu',8,0,0,false,false,null,'token-serialskillu'),
('','OUGA','ouganomicsxx',4,0,0,false,false,null,'token-ouganomicsxx'),
('','PAG','szzpyactoken',0,0,0,false,false,null,'token-szzpyactoken'),
('','PATRON','metatoken.gm',4,0,0,false,false,null,'token-metatoken-gm'),
('','PDA','pandatutoken',4,0,0,false,false,null,'token-pandatutoken'),
('','PEEL','banana.moon',4,0,0,false,false,null,'token-banana-moon'),
('','PELE','paquitotoken',4,0,0,false,false,null,'token-paquitotoken'),
('','PELT','blokchainrpg',0,0,0,false,false,null,'token-blokchainrpg'),
('','PELT','waxlord.gm',8,0,0,false,false,null,'token-waxlord-gm'),
('','PEPE','tokencreator',0,0,0,false,false,null,'token-tokencreator'),
('','PESOLAR','pesolargame1',6,0,0,false,false,null,'token-pesolargame1'),
('','PHEONIX','waxdaosynths',8,0,0,false,false,null,'token-waxdaosynths'),
('','PHX','newlive.gm',8,0,0,false,false,null,'token-newlive-gm'),
('','POINT','theopentoken',0,0,0,false,false,null,'token-theopentoken'),
('','POODICK','serialskillu',8,0,0,false,false,null,'token-serialskillu'),
('','POPCORN','hotwallet.gm',0,0,0,false,false,null,'token-hotwallet-gm'),
('','PORN','pornhubgames',4,0,0,false,true,null,null),
('','PRC','pixelrealmtk',4,0,0,false,false,null,'token-pixelrealmtk'),
('','PRF','pixelrealmtk',4,0,0,false,false,null,'token-pixelrealmtk'),
('','PRG','pixelrealmtk',4,0,0,false,false,null,'token-pixelrealmtk'),
('','PRO','token.rich',8,0,0,false,false,null,'token-token-rich'),
('','PROMO','pack.worlds',0,0,0,false,false,null,'token-pack-worlds'),
('','PRW','pixelrealmtk',4,0,0,false,false,null,'token-pixelrealmtk'),
('','PST','sailorstoken',4,0,0,false,false,null,'token-sailorstoken'),
('','PT','promoplanet1',4,0,0,false,false,null,'token-promoplanet1'),
('','QQQUSDC','agmxo.wam',8,0,0,false,false,null,'token-agmxo-wam'),
('','QQQWUF','agmxo.wam',8,0,0,false,false,null,'token-agmxo-wam'),
('','QUANT','unboundtoken',4,0,0,false,false,null,'token-unboundtoken'),
('','RAD','radiantxcoin',4,0,0,false,false,null,'token-radiantxcoin'),
('','RARE','pack.worlds',0,0,0,false,false,null,'token-pack-worlds'),
('','RBR','rangertokens',4,0,0,false,false,null,'token-rangertokens'),
('','RBTMEAT','blokchainrpg',0,0,0,false,false,null,'token-blokchainrpg'),
('','RDA','deadcitytokn',4,0,0,false,false,null,'token-deadcitytokn'),
('','REAL','serialskillu',8,0,0,false,false,null,'token-serialskillu'),
('','RED','visionfintec',0,0,0,false,false,null,'token-visionfintec'),
('','REVIVIE','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','RFT','reflecttoken',8,0,0,false,false,null,'token-reflecttoken'),
('','RHN','rangertokens',4,0,0,false,false,null,'token-rangertokens'),
('','RICH','token.rich',8,0,0,false,false,null,'token-token-rich'),
('','RIP','waxpmoonsoon',4,0,0,false,false,null,'token-waxpmoonsoon'),
('','RMS','rangertokens',4,0,0,false,false,null,'token-rangertokens'),
('','ROCK','serialskillu',8,0,0,false,false,null,'token-serialskillu'),
('','ROCKS','digdougrocks',0,0,0,false,false,null,'token-digdougrocks'),
('','ROOT','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','RRC','rorgametoken',4,0,0,false,false,null,'token-rorgametoken'),
('','RRR','rorgametoken',4,0,0,false,false,null,'token-rorgametoken'),
('','RRS','rorgametoken',4,0,0,false,false,null,'token-rorgametoken'),
('','RSTERR','nfterritoria',4,0,0,false,false,null,'token-nfterritoria'),
('','RUGZIO','swap.taco',4,0,0,false,false,null,'taco-swap'),
('','SALT','wnggtoken.gm',2,0,0,false,false,null,'token-wnggtoken-gm'),
('','SATAN','createtokens',0,0,0,false,true,null,null),
('','SCK','alexflycreat',8,0,0,false,false,null,'token-alexflycreat'),
('','SEI','tokenseeker1',8,0,0,false,false,null,'token-tokenseeker1'),
('','SHART','serialskillu',8,0,0,false,false,null,'token-serialskillu'),
('','SHE','metalwarmint',0,0,0,false,false,null,'token-metalwarmint'),
('','SHELL','blokchainrpg',0,0,0,false,false,null,'token-blokchainrpg'),
('','SHH','metalwarmint',0,0,0,false,false,null,'token-metalwarmint'),
('','SHS','metalwarmint',0,0,0,false,false,null,'token-metalwarmint'),
('','SLEEP','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','SLIME','blokchainrpg',0,0,0,false,false,null,'token-blokchainrpg'),
('','SNAKEX','itctokens321',8,0,0,false,false,null,'token-itctokens321'),
('','SONIC','serialskillu',8,0,0,false,false,null,'token-serialskillu'),
('','SOTONG','cilfunxtoken',9,0,0,false,false,null,'token-cilfunxtoken'),
('','SPC','spacedelcoin',4,0,0,false,false,null,'token-spacedelcoin'),
('','SPEED','machine.army',4,0,0,false,true,null,null),
('','SRE','saargametkns',4,0,0,false,false,null,'token-saargametkns'),
('','SRM','saargametkns',4,0,0,false,false,null,'token-saargametkns'),
('','SRS','saargametkns',4,0,0,false,false,null,'token-saargametkns'),
('','SRW','saargametkns',4,0,0,false,false,null,'token-saargametkns'),
('','STARS','onfederation',8,0,0,false,true,null,null),
('','STEEL','crazycarsgam',4,0,0,false,false,null,'token-crazycarsgam'),
('','STEP','superruncoin',4,0,0,false,true,null,null),
('','STEPN','superruncoin',4,0,0,false,true,null,null),
('','STONE','happykingdom',0,0,0,false,false,null,'token-happykingdom'),
('','SUCKDIK','ilbau.wam',8,0,0,false,false,null,'token-ilbau-wam'),
('','SWC','token.swiic',4,0,0,false,false,null,'token-token-swiic'),
('','TAINT','serialskillu',8,0,0,false,false,null,'token-serialskillu'),
('','TARUK','tarukofficer',0,0,0,false,false,null,'token-tarukofficer'),
('','TBUCKS','truckerbucks',4,0,0,false,false,null,'token-truckerbucks'),
('','TEA','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','TETRA','tetra',3,0,0,false,false,null,'token-tetra'),
('','THX','waxpmoonsoon',4,0,0,false,false,null,'token-waxpmoonsoon'),
('','TICKET','hotwallet.gm',8,0,0,false,false,null,'token-hotwallet-gm'),
('','TIGER','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','TMC','tempestgame1',6,0,0,false,false,null,'token-tempestgame1'),
('','TMP','tempestgame1',6,0,0,false,false,null,'token-tempestgame1'),
('','TNFD','parovparovpa',4,0,0,false,false,null,'token-parovparovpa'),
('','TNT','almightytokn',4,0,0,false,false,null,'token-almightytokn'),
('','TOP','newlive.gm',8,0,0,false,false,null,'token-newlive-gm'),
('','TREE','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','TRENCH','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','TRUMP','ilbau.wam',8,0,0,false,false,null,'token-ilbau-wam'),
('','TRUNK','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','TRX','waxbettokens',6,0,0,false,false,null,'token-waxbettokens'),
('','TWAX','parovparovpa',4,0,0,false,false,null,'token-parovparovpa'),
('','TWC','tycoonwtoken',4,0,0,false,false,null,'token-tycoonwtoken'),
('','USDT','waxbettokens',6,0,0,false,true,null,'token-waxbettokens'),
('','UUM','element.tfmw',0,0,0,false,false,null,'token-element-tfmw'),
('','VAL','cryptoartes1',8,0,0,false,false,null,'token-cryptoartes1'),
('','VCP','vendetttoken',4,0,0,false,false,null,'token-vendetttoken'),
('','VGT','vikingstoken',4,0,0,false,false,null,'token-vikingstoken'),
('','VLF','varialandstk',4,0,0,false,false,null,'token-varialandstk'),
('','VLG','varialandstk',4,0,0,false,false,null,'token-varialandstk'),
('','VLS','varialandstk',4,0,0,false,false,null,'token-varialandstk'),
('','VLW','varialandstk',4,0,0,false,false,null,'token-varialandstk'),
('','WAMT','waxmaftoken1',8,0,0,false,false,null,'token-waxmaftoken1'),
('','WAR','machine.army',4,0,0,false,true,null,null),
('','WAXBOY','waxw.gm',8,0,0,false,false,null,'token-waxw-gm'),
('','WAXCDX','lp.nefty',0,0,0,false,false,null,'token-lp-nefty'),
('','WAXCDXA','lp.nefty',0,0,0,false,false,null,'token-lp-nefty'),
('','WAXCUBE','alcorammswap',7,0,0,false,false,null,'token-alcorammswap'),
('','WAXKRYP','alcorammswap',7,0,0,false,false,null,'token-alcorammswap'),
('','WAXKYAN','alcorammswap',6,0,0,false,false,null,'token-alcorammswap'),
('','WAXPORN','alcorammswap',6,0,0,false,false,null,'token-alcorammswap'),
('','WAXUVOI','alcorammswap',5,0,0,false,false,null,'token-alcorammswap'),
('','WAXWAX','lp.nefty',0,0,0,false,false,null,'token-lp-nefty'),
('','WAXWINP','alcorammswap',8,0,0,false,false,null,'token-alcorammswap'),
('','WAXWINP','waxdaosynths',8,0,0,false,false,null,'token-waxdaosynths'),
('','WBTC','zksopskosuus',4,0,0,false,false,null,'token-zksopskosuus'),
('','WCF','worldcrashtk',4,0,0,false,false,null,'token-worldcrashtk'),
('','WCM','worldcrashtk',4,0,0,false,false,null,'token-worldcrashtk'),
('','WCP','worldcrashtk',4,0,0,false,false,null,'token-worldcrashtk'),
('','WCW','worldcrashtk',4,0,0,false,false,null,'token-worldcrashtk'),
('','WEAPON','sanguoztoken',0,0,0,false,false,null,'token-sanguoztoken'),
('','WEED','createtokens',4,0,0,false,true,null,null),
('','WEOSDT','weosdttokens',9,0,0,false,false,null,'token-weosdttokens'),
('','WHALE','serialskillu',8,0,0,false,false,null,'token-serialskillu'),
('','WIGER','dyoq4.c.wam',5,0,0,false,false,null,'token-dyoq4-c-wam'),
('','WINPWUF','waxdaosynths',8,0,0,false,false,null,'token-waxdaosynths'),
('','WNGBROK','waxdaosynths',8,0,0,false,false,null,'token-waxdaosynths'),
('','WPG','wareplaycoin',4,0,0,false,false,null,'token-wareplaycoin'),
('','WSFIVE','packs.ws',0,0,0,false,false,null,'token-packs-ws'),
('','WSMEGA','packs.ws',0,0,0,false,false,null,'token-packs-ws'),
('','WTFPOTI','yoyinsoly214',6,0,0,false,false,null,'token-yoyinsoly214'),
('','WTM','wrecktiumtok',0,0,0,false,false,null,'token-wrecktiumtok'),
('','XXX','createtokens',4,0,0,false,true,null,null),
('','XXXHODL','alcorammswap',4,0,0,false,false,null,'token-alcorammswap'),
('','ZILVER','bank.zos',2,0,0,false,false,null,'token-bank-zos'),
('','ZIOAQUA','waxdaosynths',8,0,0,false,false,null,'token-waxdaosynths'),
('','ZOOCO','zoocoinplntt',4,0,0,false,false,null,'token-zoocoinplntt'),
('','ZZCORE','agmxo.wam',4,0,0,false,false,null,'token-agmxo-wam'),
('','ZZSHIL','agmxo.wam',4,0,0,false,false,null,'token-agmxo-wam'),
('','ZZSWA','agmxo.wam',4,0,0,false,false,null,'token-agmxo-wam'),
('','ZZTLM','agmxo.wam',4,0,0,false,false,null,'token-agmxo-wam'),
('','ZZUSD','agmxo.wam',4,0,0,false,false,null,'token-agmxo-wam'),
('','ZZUSDA','agmxo.wam',4,0,0,false,false,null,'token-agmxo-wam'),
('','ZZUSDB','agmxo.wam',4,0,0,false,false,null,'token-agmxo-wam'),
('','ZZWAX','agmxo.wam',4,0,0,false,false,null,'token-agmxo-wam')
on conflict (id) do nothing;`;

    const JS_EXAMPLE = `// Exemple: insertion dans Supabase via REST (depuis ce HTML)
const SUPABASE_URL = 'https://YOUR_PROJECT.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR_ANON_KEY';

async function insertRows(table, rows) {
  const res = await fetch(\`\${SUPABASE_URL}/rest/v1/\${table}\`, {
    method: 'POST',
    headers: {
      'apikey': SUPABASE_ANON_KEY,
      'Authorization': \`Bearer \${SUPABASE_ANON_KEY}\`,
      'Content-Type': 'application/json',
      'Prefer': 'return=minimal'
    },
    body: JSON.stringify(rows)
  });
  if (!res.ok) throw new Error(await res.text());
  return true;
}

// Exemple: les snapshots oracle sont alimentés par les données réelles reçues ;
// aucune valeur fabriquée n'est utilisée.

// Exemple: lecture des projets
const projects = await fetch(\`\${SUPABASE_URL}/rest/v1/wax_projects?select=*&order=name.asc\`, {
  headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': \`Bearer \${SUPABASE_ANON_KEY}\` }
}).then(r => r.json());`;

    $('sqlBlock').textContent = SQL_SCHEMA;
    $('jsBlock').textContent = JS_EXAMPLE;
    $('copySql').addEventListener('click', () => copyText(SQL_SCHEMA, 'SQL Supabase copié.'));
    $('copyJs').addEventListener('click', () => copyText(JS_EXAMPLE, 'Exemple JS copié.'));

    // =========================
    // INIT
    // =========================
    function init() {
      renderProjectResults();
      loadSbConfig();
      refreshOracleForProject();
      loadQueryTemplate();
      runQuery();
      renderLendingMarkets();
      renderAnalyticsForProject();
      renderBridgeRoutes();
      renderChecklist();
      updateScanScore();
      renderRecommendations();
      refreshClaudePrompt();
      renderTokenPicker();
      renderProjectMeta();
      renderProjectPlan();
      renderTokenTable();
    }
    init();
  

