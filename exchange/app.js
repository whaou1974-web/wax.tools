// WAX Project Exchange — front-end local (aucune dépendance).
const API = '';
let state = null;
let pair = '';
let side = 'buy';
let interval = '1h';
let candleData = [];
let series = [];
let search = '';
let toastTimer = null;

const $ = (id) => document.getElementById(id);
const fmt = (v, d = 4) => Number(v || 0).toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d });
const usd = (v) => '≈ $' + fmt(v, 2);
const token = (sym) => state?.tokens?.[sym] || { name: sym, color: '#7c5cff' };
const colorOf = (sym) => token(sym).color;
const nameOf = (sym) => token(sym).name;
const timeOf = (t) => new Date(t * 1000).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
const pairTokens = (p) => { const [a, b] = (p || '').split('/'); return { base: a, quote: b }; };

function toast(msg, isErr = false) {
  const el = $('toast'); el.textContent = msg; el.style.borderColor = isErr ? 'var(--red)' : 'var(--green)';
  el.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => (el.hidden = true), 4200);
}
async function api(path, opts) {
  const res = await fetch(API + path, opts);
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

function logoHtml(sym, cls = '') {
  const t = token(sym);
  const letter = (sym || '?').slice(0, 2).toUpperCase();
  return `<span class="logo ${cls}" style="background:${t.color}" title="${nameOf(sym)}">${letter}</span>`;
}

function renderProjects() {
  const q = search.trim().toLowerCase();
  const list = $('project-list');
  const projects = state.projects.filter((p) => {
    if (!q) return true;
    if (p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)) return true;
    return p.tokens.some((t) => t.symbol.toLowerCase().includes(q) || t.name.toLowerCase().includes(q));
  });
  $('project-total').textContent = projects.length + ' / ' + state.projects.length;
  list.innerHTML = projects.length ? '' : '<div class="empty">Aucun projet trouvé</div>';
  for (const p of projects) {
    const activeProject = token(pairTokens(pair).quote).projectId === p.id;
    const group = document.createElement('div');
    group.className = 'project-group';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'project-btn' + (activeProject ? ' active' : '');
    const first = p.tokens[0];
    btn.innerHTML = `${logoHtml(first.symbol)}<span><span class="pname">${p.name}</span><span class="psub">${p.category}</span></span><span class="ptokens">${p.tokens.length}</span>`;
    btn.onclick = () => {
      // ouvrir le projet et sélectionner son premier token
      pair = 'WAXP/' + p.tokens[0].symbol;
      side = 'buy';
      refreshAll();
      renderProjects();
    };
    group.appendChild(btn);

    const sub = document.createElement('div');
    sub.className = 'token-sublist' + (activeProject ? ' open' : '');
    for (const tk of p.tokens) {
      const pkey = 'WAXP/' + tk.symbol;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'token-subbtn' + (pair === pkey ? ' active' : '');
      b.innerHTML = `<span class="dot" style="background:${colorOf(tk.symbol)}"></span><span>${tk.symbol}</span><span style="margin-left:auto;color:var(--dim)">${tk.name}</span>`;
      b.onclick = () => { pair = pkey; side = 'buy'; refreshAll(); renderProjects(); };
      sub.appendChild(b);
    }
    group.appendChild(sub);
    list.appendChild(group);
  }
}

function renderPairHead() {
  const t = state.tickers.find((x) => x.pair === pair);
  if (!t) return;
  const { quote } = pairTokens(pair);
  const meta = token(quote);
  $('pair-name').textContent = pair;
  $('pair-project').textContent = meta.project + ' · ' + (meta.category || '');
  $('pair-logos').innerHTML = logoHtml('WAXP') + logoHtml(quote);
  $('last-price').textContent = fmt(t.last, t.last > 100 ? 2 : t.last > 1 ? 4 : 6);
  $('last-price').className = 'price-main ' + (t.change >= 0 ? 'up' : 'down');
  const ch = $('change-24h'); ch.textContent = (t.change >= 0 ? '+' : '') + fmt(t.change, 2) + '%';
  ch.className = 'chg ' + (t.change >= 0 ? 'up' : 'down');
  $('high-24h').textContent = fmt(t.high, 6); $('low-24h').textContent = fmt(t.low, 6);
  $('vol-24h').textContent = fmt(t.volume, 0);
  $('project-meta').innerHTML = `
    <span>Projet : <strong style="color:var(--text)">${meta.project}</strong></span>
    <span>Token : <strong style="color:var(--text)">${quote}</strong> (${meta.name})</span>
    <span>Contrat : <code>${meta.contract || '—'}</code></span>
    ${meta.website ? `<span><a href="${meta.website}" target="_blank" rel="noopener noreferrer">Site du projet ↗</a></span>` : ''}
  `;
}

function renderBalances() {
  const { quote } = pairTokens(pair);
  const wrap = $('balances'); wrap.innerHTML = '';
  // afficher WAXP + tokens du projet actif + les plus gros soldes
  const activeSyms = new Set(['WAXP', quote]);
  const projectId = token(quote).projectId;
  for (const p of state.projects) if (p.id === projectId) for (const tk of p.tokens) activeSyms.add(tk.symbol);
  const entries = Object.keys(state.balances).filter((s) => activeSyms.has(s) || (state.balances[s] || 0) > 0).slice(0, 18);
  for (const sym of entries) {
    const div = document.createElement('div'); div.className = 'bal';
    div.innerHTML = `<small>${nameOf(sym)}</small><strong>${fmt(state.balances[sym], sym === 'WAXP' ? 2 : 4)} ${sym}</strong>`;
    wrap.appendChild(div);
  }
  const paySym = side === 'buy' ? 'WAXP' : quote;
  const recvSym = side === 'buy' ? quote : 'WAXP';
  $('pay-balance').textContent = 'Solde : ' + fmt(state.balances[paySym] || 0, 4);
  $('recv-balance').textContent = 'Solde : ' + fmt(state.balances[recvSym] || 0, 4);
  $('pay-logo').textContent = paySym.slice(0,2); $('pay-logo').style.background = colorOf(paySym); $('pay-sym').textContent = paySym;
  $('recv-logo').textContent = recvSym.slice(0,2); $('recv-logo').style.background = colorOf(recvSym); $('recv-sym').textContent = recvSym;
  $('swap-btn').textContent = side === 'buy' ? `Acheter ${quote}` : `Vendre ${quote}`;
  $('swap-btn').className = 'primary' + (side === 'sell' ? ' sell' : '');
  $('rate-label').textContent = `1 ${paySym} =`;
}

function recalc() {
  const t = state.tickers.find((x) => x.pair === pair); if (!t) return;
  const amt = parseFloat(($('pay-amount').value || '0').replace(',', '.')) || 0;
  const { quote } = pairTokens(pair);
  const gross = side === 'buy' ? (t.last === 0 ? 0 : amt / t.last) : amt * t.last; // attention: prix = WAXP par 1 token? non: last = prix du token en WAXP
  // Convention: last = X WAXP pour 1 <quote>? Non, dans notre serveur last = prix (unité WAXP par token) ? on a utilisé "prix en WAXP" de façon simple:
  // Dans ce modèle: 1 quote-token coûte "last" WAXP? Pour DOVX on avait ~18 (WAXP/DOVX) => 1 WAXP = 18 DOVX => last est "DOVX par WAXP".
  // Gardons la convention du premier exchange: WAXP/DOVX last=18 => 1 WAXP = 18 DOVX.
  const net = side === 'buy' ? amt * t.last * 0.9978 : (t.last === 0 ? 0 : (amt / t.last) * 0.9978);
  $('recv-amount').textContent = fmt(net, net > 100 ? 2 : 6);
  $('pay-usd').textContent = usd(side === 'buy' ? amt * 0.62 : amt * t.last * 0.62);
  $('recv-usd').textContent = usd(side === 'buy' ? net * t.last * 0.62 : net * 0.62);
  $('rate-value').textContent = side === 'buy' ? `${fmt(t.last * 0.9978, 6)} ${quote}` : `${fmt((1 / (t.last * 1.0022)), 8)} WAXP`;
}

function renderBook(book) {
  const maxBid = Math.max(...book.bids.map((x) => x.total), 1);
  const maxAsk = Math.max(...book.asks.map((x) => x.total), 1);
  const row = (x, max, cls) => `<tr class="${cls}"><td class="price">${fmt(x.price, 6)}</td><td>${fmt(x.size, 4)}</td>
    <td>${fmt(x.total, 2)}<div class="depth ${cls==='ask'?'a':'b'}"><i style="width:${Math.min(100,x.total/max*100)}%"></i></div></td></tr>`;
  $('asks').innerHTML = [...book.asks].reverse().map((x) => row(x, maxAsk, 'ask')).join('');
  $('bids').innerHTML = book.bids.map((x) => row(x, maxBid, 'bid')).join('');
  const spread = ((book.asks[0].price - book.bids[0].price) / ((book.asks[0].price + book.bids[0].price) / 2) * 100);
  $('spread-label').textContent = 'Spread ' + fmt(spread, 3) + '%';
  $('mid-price').textContent = fmt((book.asks[0].price + book.bids[0].price) / 2, 6);
}

function renderTrades(data) {
  $('trade-count').textContent = data.trades.length + ' récents';
  $('trades').innerHTML = data.trades.map((t) => `<tr><td>${timeOf(t.time)}</td><td class="${t.side==='buy'?'up':'down'}">${fmt(t.price,6)}</td><td>${fmt(t.size,4)}</td><td class="${t.side==='buy'?'up':'down'}">${t.side==='buy'?'Achat':'Vente'}</td></tr>`).join('');
}
function renderMyTrades() {
  const mine = state.myTrades.filter((x) => x.pair === pair);
  $('my-trades').innerHTML = mine.length ? mine.map((x) => `<tr><td>${timeOf(x.time)}</td><td>${x.pair}</td><td class="${x.side==='buy'?'up':'down'}">${x.side==='buy'?'Achat':'Vente'}</td><td>${fmt(x.price,6)}</td><td>${fmt(x.amount,6)}</td><td>${fmt(x.total,4)}</td></tr>`).join('')
    : '<tr><td colspan="6" style="text-align:center;color:var(--dim)">Aucun échange sur cette paire</td></tr>';
}

// --- Graphique ------------------------------------------------------------
function resizeChart() {
  const c = $('chart'); const r = c.getBoundingClientRect(); const dpr = window.devicePixelRatio || 1;
  c.width = Math.max(1, Math.floor(r.width * dpr)); c.height = Math.max(1, Math.floor(r.height * dpr));
  const ctx = c.getContext('2d'); ctx.setTransform(dpr,0,0,dpr,0,0); return { ctx, w: r.width, h: r.height };
}
function aggregate(data) {
  if (interval === '1h') return data;
  const n = interval === '4h' ? 4 : 24; const out = [];
  for (let i=0;i<data.length;i+=n){ const g=data.slice(i,i+n); if(!g.length) continue; const last=g[g.length-1];
    out.push({t:last.t,o:g[0].o,h:Math.max(...g.map(x=>x.h)),l:Math.min(...g.map(x=>x.l)),c:last.c,v:g.reduce((s,x)=>s+x.v,0)}); }
  return out;
}
function drawChart(data) {
  const {ctx,w,h}=resizeChart(); ctx.clearRect(0,0,w,h); series=aggregate(data); if(!series.length) return;
  const pad={l:8,r:62,t:18,b:24}; const cw=w-pad.l-pad.r,ch=h-pad.t-pad.b;
  const hi=Math.max(...series.map(x=>x.h)), lo=Math.min(...series.map(x=>x.l)); const span=hi-lo||1;
  const y=(v)=>pad.t+(hi-v)/span*ch; const step=cw/series.length; const bw=Math.max(2,Math.min(9,step*0.6));
  ctx.strokeStyle='rgba(132,146,173,.10)'; ctx.lineWidth=1; ctx.font='10px Inter, sans-serif'; ctx.fillStyle='#5d6b85'; ctx.textAlign='left';
  for(let i=0;i<=4;i++){ const yy=pad.t+ch/4*i; ctx.beginPath(); ctx.moveTo(pad.l,yy); ctx.lineTo(pad.l+cw,yy); ctx.stroke(); ctx.fillText(fmt(hi-span/4*i,hi>100?1:4),pad.l+cw+7,yy+3); }
  series.forEach((c,i)=>{ const x=pad.l+step*i+step/2; const up=c.c>=c.o; ctx.strokeStyle=ctx.fillStyle=up?'#20c997':'#ef4a5a'; ctx.beginPath(); ctx.moveTo(x,y(c.h)); ctx.lineTo(x,y(c.l)); ctx.stroke(); const top=y(Math.max(c.o,c.c)),bot=y(Math.min(c.o,c.c)); ctx.fillRect(x-bw/2,top,bw,Math.max(1,bot-top)); });
  const maxV=Math.max(...series.map(x=>x.v),1); series.forEach((c,i)=>{ const x=pad.l+step*i+step/2; const vh=(c.v/maxV)*(ch*0.16); ctx.fillStyle=c.c>=c.o?'rgba(32,201,151,.18)':'rgba(239,74,90,.18)'; ctx.fillRect(x-bw/2,h-pad.b-vh,bw,vh); });
  ctx.fillStyle='#5d6b85'; ctx.textAlign='center'; for(let i=0;i<series.length;i+=Math.max(1,Math.floor(series.length/6))){ ctx.fillText(timeOf(series[i].t),pad.l+step*i+step/2,h-6); }
  const first=series[0], last=series[series.length-1]; $('chart-legend').textContent=`O ${fmt(first.o,4)}  H ${fmt(hi,4)}  B ${fmt(lo,4)}  C ${fmt(last.c,4)}  · ${interval}`;
}

// --- Interaction ----------------------------------------------------------
function openTokenMenu(anchor, which) {
  document.querySelector('.token-menu')?.remove();
  const menu = document.createElement('div'); menu.className = 'token-menu';
  const r = anchor.getBoundingClientRect(); menu.style.top = (r.bottom + 6) + 'px'; menu.style.left = Math.min(r.left, window.innerWidth - 260) + 'px';
  const { quote } = pairTokens(pair);
  const current = which === 'pay' ? (side === 'buy' ? 'WAXP' : quote) : (side === 'buy' ? quote : 'WAXP');
  const choices = ['WAXP', ...state.projects.flatMap((p) => p.tokens.map((t) => t.symbol))];
  // limiter aux tokens du projet actif + WAXP pour rester lisible
  const projectId = token(quote).projectId;
  const projectSyms = new Set(['WAXP']); for (const p of state.projects) if (p.id === projectId) for (const t of p.tokens) projectSyms.add(t.symbol);
  for (const sym of choices) {
    if (!projectSyms.has(sym)) continue;
    const b = document.createElement('button'); b.type='button'; b.className = sym===current?'selected':'';
    b.innerHTML = `${logoHtml(sym,'sm')}<span>${sym}</span><small>${nameOf(sym)}</small>`;
    b.onclick = () => {
      menu.remove();
      if (sym !== 'WAXP') pair = 'WAXP/' + sym;
      side = (sym === 'WAXP') === (which === 'recv') ? 'sell' : 'buy';
      refreshAll(); renderProjects();
    };
    menu.appendChild(b);
  }
  document.body.appendChild(menu);
  setTimeout(() => { const close = (e) => { if (!menu.contains(e.target) && e.target !== anchor) { menu.remove(); document.removeEventListener('pointerdown', close); } }; document.addEventListener('pointerdown', close); }, 0);
}

function bind() {
  $('project-search').addEventListener('input', (e) => { search = e.target.value; renderProjects(); });
  $('pay-amount').addEventListener('input', recalc);
  $('flip').addEventListener('click', () => { side = side === 'buy' ? 'sell' : 'buy'; renderBalances(); recalc(); });
  $('pay-token').addEventListener('click', (e) => openTokenMenu(e.currentTarget, 'pay'));
  $('recv-token').addEventListener('click', (e) => openTokenMenu(e.currentTarget, 'recv'));
  $('swap-btn').addEventListener('click', doSwap);
  $('wallet-btn').addEventListener('click', (e) => { const b=e.currentTarget; const on=b.classList.toggle('connected'); b.textContent = on ? 'Anchor · démo' : 'Connecter Anchor'; toast(on?'Portefeuille de démonstration connecté':'Déconnecté'); });
  $('interval-group').addEventListener('click', (e) => { const b=e.target.closest('button[data-int]'); if(!b) return; interval=b.dataset.int; [...e.currentTarget.children].forEach(x=>x.classList.toggle('active',x===b)); drawChart(candleData); });
  window.addEventListener('resize', () => drawChart(candleData));
}

async function refreshMarket() {
  if (!state || !pair) return;
  try {
    const [book, trades, candles] = await Promise.all([
      api(`/api/book/${encodeURIComponent(pair)}`),
      api(`/api/trades/${encodeURIComponent(pair)}`),
      api(`/api/candles/${encodeURIComponent(pair)}`),
    ]);
    renderBook(book.book); renderTrades(trades); candleData = candles.candles; drawChart(candleData);
  } catch (e) { /* silencieux, retry au prochain tick */ }
}

async function refreshAll() {
  if (!state) return;
  if (!pair) pair = 'WAXP/' + state.projects[0].tokens[0].symbol;
  renderPairHead(); renderBalances(); renderMyTrades(); recalc(); renderProjects();
  await refreshMarket();
}

async function doSwap() {
  const amt = parseFloat(($('pay-amount').value || '0').replace(',', '.')) || 0;
  const note = $('tx-note');
  if (amt <= 0) { note.hidden=false; note.className='tx-note err'; note.textContent='Saisissez un montant supérieur à zéro.'; return; }
  try {
    const res = await api('/api/swap', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ pair, side, amount: amt }) });
    state.balances = res.balances; state.myTrades.unshift(res.trade);
    note.hidden=false; note.className='tx-note'; note.textContent=`✓ Ordre exécuté — ${fmt(res.trade.amount,6)} → ${res.trade.tx}`;
    toast('Échange enregistré'); renderBalances(); renderMyTrades(); recalc();
  } catch (e) { let msg=e.message; try{ msg=JSON.parse(msg).error||msg }catch(_){ } note.hidden=false; note.className='tx-note err'; note.textContent='✗ '+msg; }
}

function normalizeState(s) {
  // PowerShell 5.1 peut sérialiser les tableaux racine en {value:[...], Count:n}
  if (s.projects && !Array.isArray(s.projects) && Array.isArray(s.projects.value)) s.projects = s.projects.value;
  if (s.tickers && !Array.isArray(s.tickers) && Array.isArray(s.tickers.value)) s.tickers = s.tickers.value;
  if (s.myTrades && !Array.isArray(s.myTrades) && Array.isArray(s.myTrades.value)) s.myTrades = s.myTrades.value;
  if (!Array.isArray(s.myTrades)) s.myTrades = [];
  return s;
}

async function boot() {
  bind();
  try {
    state = normalizeState(await api('/api/state'));
    $('live-label').textContent = 'Marché simulé';
    $('project-count').textContent = state.projects.length + ' projets';
    $('token-count').textContent = (Object.keys(state.tokens).length - 1) + ' tokens';
    pair = 'WAXP/' + state.projects[0].tokens[0].symbol; // Dawn of Victory / DOVX par défaut
    await refreshAll();
    setInterval(async () => {
      try {
        const fresh = normalizeState(await api('/api/state'));
        state.tickers = fresh.tickers; state.myTrades = fresh.myTrades; state.balances = fresh.balances;
        renderPairHead(); renderBalances(); renderMyTrades(); recalc();
        await refreshMarket();
      } catch (_) { $('live-label').textContent = 'Reconnexion…'; }
    }, 2600);
  } catch (e) {
    $('live-label').textContent = 'Hors ligne';
    $('project-list').innerHTML = '<div class="empty">Impossible de charger les projets.</div>';
  }
}
boot();
