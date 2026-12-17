    const $ = (id) => document.getElementById(id);
    const palette = ['#7c5cff','#2ecc71','#ff6b4a','#3fa9ff','#f5b942','#e34f35','#00d4aa','#ff7ac6','#8bd450','#4dd0e1','#ffb74d','#ba68c8'];
    const colorOf = (sym) => { let h = 0; for (const c of sym) h = (h*31 + c.charCodeAt(0)) % 997; return palette[h % palette.length]; };
    const fmt = (v, d = 2) => Number(v || 0).toLocaleString('fr-FR', {minimumFractionDigits: d, maximumFractionDigits: d});
    const fmtPx = (v) => { if (!Number.isFinite(v) || v <= 0) return '—'; const d = v >= 1000 ? 2 : v >= 1 ? 4 : Math.min(12, Math.max(4, 3 - Math.floor(Math.log10(v)))); return v.toLocaleString('fr-FR', {maximumFractionDigits: d}); };
    const safeUrl = (u) => { try { const x = new URL(u); return x.protocol === 'https:' ? x.href : null; } catch (_) { return null; } };
    function el(tag, props = {}, ...kids) {
      const n = document.createElement(tag);
      for (const [k, v] of Object.entries(props)) { if (k === 'class') n.className = v; else if (k === 'style') n.style.cssText = v; else if (k === 'text') n.textContent = v; else n.setAttribute(k, v); }
      for (const c of kids) if (c != null) n.append(c);
      return n;
    }
    const logo = (sym) => { const s = el('span', {class: 'logo', style: 'background:' + colorOf(sym)}); s.textContent = sym.slice(0, 2); return s; };

    let state = {projects: [], tickers: []};
    let filter = 'all', query = '';
    const candlesCache = {};

    function sparkline(canvas, values) {
      if (!canvas || !values || values.length < 2) return;
      const ctx = canvas.getContext('2d'), dpr = window.devicePixelRatio || 1;
      const w = canvas.width = canvas.clientWidth * dpr, h = canvas.height = canvas.clientHeight * dpr;
      ctx.clearRect(0, 0, w, h);
      const min = Math.min(...values), max = Math.max(...values), span = (max - min) || 1;
      const up = values[values.length - 1] >= values[0];
      ctx.strokeStyle = up ? '#20c997' : '#ef4a5a'; ctx.lineWidth = 2 * dpr; ctx.beginPath();
      values.forEach((v, i) => { const x = i / (values.length - 1) * w, y = h - 4 - ((v - min) / span) * (h - 8); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); });
      ctx.stroke();
    }

    function rows() {
      const out = [];
      for (const p of state.projects) for (const tk of p.tokens) {
        const t = state.tickers.find((x) => x.pair === 'WAXP/' + tk.symbol) || {last: 0};
        out.push({project: p, token: tk, t});
      }
      return out;
    }

    function render() {
      const all = rows(), q = query.trim().toLowerCase();
      const list = all.filter((r) => {
        const hay = (r.project.name + ' ' + r.project.category + ' ' + r.token.symbol + ' ' + r.token.name).toLowerCase();
        if (q && !hay.includes(q)) return false;
        if (filter === 'up' && !(r.t.change != null && r.t.change >= 0)) return false;
        if (filter === 'down' && !(r.t.change != null && r.t.change < 0)) return false;
        return true;
      });
      const withHist = all.filter((r) => r.t.change != null);
      const ups = withHist.filter((r) => r.t.change >= 0).length;
      $('k-projects').textContent = state.projects.length;
      $('k-tokens').textContent = all.length;
      $('k-priced').textContent = all.filter((r) => r.t.last).length;
      $('k-movers').replaceChildren(el('span', {class: 'up', text: ups + ' ↑'}), ' / ', el('span', {class: 'down', text: (withHist.length - ups) + ' ↓'}));
      $('market-count').textContent = list.length + ' / ' + all.length;

      const tbody = $('markets'); tbody.replaceChildren();
      if (!list.length) { const td = el('td', {class: 'empty', colspan: '9', text: 'Aucun résultat'}); tbody.append(el('tr', {}, td)); }
      for (const r of list) {
        const t = r.t, up = t.change != null ? t.change >= 0 : null, cls = up == null ? '' : up ? 'up' : 'down';
        const tr = el('tr');
        tr.append(el('td', {}, el('div', {class: 'proj'}, logo(r.token.symbol),
          el('span', {}, el('span', {class: 'pname'}, r.project.name + ' ', el('span', {style: 'color:var(--muted);font-weight:600', text: '/ ' + r.token.symbol})), el('span', {class: 'psub', text: r.token.name})))));
        tr.append(el('td', {text: r.project.category}));
        tr.append(el('td', {}, el('code', {style: 'color:var(--muted)', text: r.token.contract})));
        tr.append(el('td', {class: cls, style: 'font-weight:700', text: t.last ? fmtPx(t.last) : '—'}));
        tr.append(el('td', {text: t.usd ? '$' + fmtPx(t.usd) : '—'}));
        tr.append(el('td', {}, t.change == null ? '—' : el('span', {class: 'chip ' + cls, text: (up ? '+' : '') + fmt(t.change, 2) + '%'})));
        tr.append(el('td', {text: t.high ? fmtPx(t.high) : '—'}));
        tr.append(el('td', {text: t.low ? fmtPx(t.low) : '—'}));
        const canvas = el('canvas', {class: 'spark'});
        tr.append(el('td', {}, canvas));
        tbody.append(tr);
        sparkline(canvas, candlesCache['WAXP/' + r.token.symbol]);
      }

      const cards = $('cards'); cards.replaceChildren();
      const groups = new Map();
      for (const r of list) { if (!groups.has(r.project.id)) groups.set(r.project.id, {project: r.project, items: []}); groups.get(r.project.id).items.push(r); }
      for (const g of groups.values()) {
        const site = safeUrl(g.project.website);
        const head = el('div', {class: 'card-head'}, logo(g.items[0].token.symbol),
          el('div', {}, el('h3', {text: g.project.name}), el('div', {class: 'cat', text: g.project.category + ' · ' + g.project.tokens.length + ' token(s)'})),
          site ? el('a', {class: 'link', href: site, target: '_blank', rel: 'noopener noreferrer', text: 'Site ↗'}) : null);
        const tb = el('tbody');
        for (const r of g.items) {
          const up = r.t.change != null ? r.t.change >= 0 : null, cls = up == null ? '' : up ? 'up' : 'down';
          tb.append(el('tr', {},
            el('td', {}, el('span', {class: 'tok'}, el('span', {class: 'dot', style: 'background:' + colorOf(r.token.symbol)}), r.token.symbol)),
            el('td', {class: cls, text: r.t.last ? fmtPx(r.t.last) : '—'}),
            el('td', {class: cls, text: r.t.change == null ? '—' : (up ? '+' : '') + fmt(r.t.change, 2) + '%'})));
        }
        const table = el('table', {}, el('thead', {}, el('tr', {}, el('th', {text: 'Token'}), el('th', {text: 'Prix (WAX)'}), el('th', {text: '24h'}))), tb);
        cards.append(el('div', {class: 'card'}, head, table));
      }
    }

    async function loadSparklines() {
      const toks = rows().filter((r) => r.t.last);
      let i = 0;
      await Promise.all(Array.from({length: 4}, async () => {
        while (i < toks.length) {
          const pair = 'WAXP/' + toks[i++].token.symbol;
          try {
            const res = await fetch('/api/candles/' + encodeURIComponent(pair)); if (!res.ok) continue;
            const list = ((await res.json()).candles || []).map((c) => Number(c.c));
            if (list.length > 1) candlesCache[pair] = list;
          } catch (_) { /* ignore */ }
        }
      }));
      render();
    }

    async function boot() {
      try {
        const res = await fetch('/api/state', {cache: 'no-store'});
        if (!res.ok) throw new Error('http ' + res.status);
        state = await res.json();
        const when = state.updatedAt ? new Date(state.updatedAt * 1000).toLocaleTimeString('fr-FR', {hour: '2-digit', minute: '2-digit'}) : '';
        $('live').textContent = state.status === 'error' ? 'Prix indisponibles' : 'Prix réels · ' + when;
        render(); loadSparklines();
        setInterval(async () => {
          if (document.hidden) return;
          try { const r = await fetch('/api/state', {cache: 'no-store'}); if (!r.ok) return; state = await r.json(); render(); }
          catch (_) { $('live').textContent = 'Reconnexion…'; }
        }, 60000);
      } catch (e) { $('live').textContent = 'Hors ligne'; }
    }

    $('q').addEventListener('input', (e) => { query = e.target.value; render(); });
    document.querySelectorAll('[data-filter]').forEach((btn) => btn.addEventListener('click', () => {
      filter = btn.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach((b) => b.classList.toggle('active', b === btn));
      render();
    }));
    boot();
  