// Edge Function "ticks" : historique des prix des tokens WAX (prix en WAX et valeur du WAX en USD).
//  POST : relève les prix des 60 tokens les plus liquides depuis les pools Alcor (lecture de la chaîne).
//         Au plus un relevé réel toutes les 4 minutes, quel que soit le nombre d'appels.
//  GET ?token=sym-contrat&hours=24 : série de prix d'un token (données publiques).
import {createClient} from "npm:@supabase/supabase-js@2";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const ORIGIN = Deno.env.get("ALLOWED_ORIGIN") ?? "*";
const cors = {
  "Access-Control-Allow-Origin": ORIGIN,
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Vary": "Origin",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {status, headers: {...cors, "Content-Type": "application/json"}});

const RPC = "https://wax.greymass.com";
const SWAP = "swap.alcor";
const WAX = "wax-eosio.token";
const STABLES = new Set(["USDC", "WAXUSDC", "USDT"]);
const TOKEN = /^[a-z]{1,7}-[a-z1-5.]{1,12}$/;
const MIN_INTERVAL_MS = 4 * 60_000;
const TOP_N = 60;

const parse = (q: string) => {
  const [n, sym] = q.split(" ");
  return {amount: parseFloat(n), dec: (n.split(".")[1] ?? "").length, sym};
};
const key = (sym: string, contract: string) => `${sym}-${contract}`.toLowerCase();

async function allPools() {
  let rows: any[] = [], more = true, lower = "";
  while (more) {
    const r = await fetch(`${RPC}/v1/chain/get_table_rows`, {
      method: "POST", signal: AbortSignal.timeout(15000),
      body: JSON.stringify({code: SWAP, scope: SWAP, table: "pools", json: true, limit: 500, lower_bound: lower}),
    }).then((r) => r.json());
    if (!Array.isArray(r.rows)) throw new Error("lecture des pools impossible");
    rows = rows.concat(r.rows); more = !!r.more; lower = r.next_key;
  }
  return rows;
}

// Même calcul que dans le site : prix = (sqrtPriceX64 / 2^64)^2, corrigé des décimales
function computePrices(pools: any[]) {
  const bestWax = new Map<string, {wax: number; liq: number}>();
  const bestStable = new Map<string, {usd: number; liq: number}>();
  let waxUsd: {v: number; liq: number} | null = null;

  for (const p of pools) {
    if (p.active === false || !p.currSlot?.sqrtPriceX64) continue;
    const a = parse(p.tokenA.quantity), b = parse(p.tokenB.quantity);
    const ka = key(a.sym, p.tokenA.contract), kb = key(b.sym, p.tokenB.contract);
    const sp = Number(BigInt(p.currSlot.sqrtPriceX64)) / 2 ** 64;
    const bPerA = sp * sp * 10 ** (a.dec - b.dec);
    if (!(bPerA > 0) || !isFinite(bPerA)) continue;
    const dirs = [
      {kx: ka, ky: kb, y: b, price: bPerA},        // prix de A exprimé en B, liquidité = réserve de B
      {kx: kb, ky: ka, y: a, price: 1 / bPerA},    // prix de B exprimé en A, liquidité = réserve de A
    ];
    for (const d of dirs) {
      if (!(d.y.amount > 0)) continue;
      if (d.ky === WAX && d.y.amount >= 50) {
        const cur = bestWax.get(d.kx);
        if (!cur || d.y.amount > cur.liq) bestWax.set(d.kx, {wax: d.price, liq: d.y.amount});
      }
      if (STABLES.has(d.y.sym) && d.y.amount >= 10) {
        if (d.kx === WAX) { if (!waxUsd || d.y.amount > waxUsd.liq) waxUsd = {v: d.price, liq: d.y.amount}; }
        else {
          const cur = bestStable.get(d.kx);
          if (!cur || d.y.amount > cur.liq) bestStable.set(d.kx, {usd: d.price, liq: d.y.amount});
        }
      }
    }
  }
  const wu = waxUsd && waxUsd.v > 0.001 && waxUsd.v < 10 ? waxUsd.v : null;
  const out: {token: string; wax: number; liq: number}[] = [];
  for (const [k, v] of bestWax) if (k !== WAX && v.wax > 0) out.push({token: k, wax: v.wax, liq: v.liq});
  return {waxUsd: wu, tokens: out.sort((x, y) => y.liq - x.liq)};
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, {headers: cors});

  if (req.method === "GET") {
    const u = new URL(req.url);
    if (u.searchParams.get("latest") === "1") {
      const last = await db.from("price_ticks").select("ts").eq("token", WAX).order("ts", {ascending: false}).limit(1);
      const ts = last.data?.[0]?.ts;
      if (!ts) return json([]);
      const {data, error} = await db.from("price_ticks").select("token,price_wax,wax_usd").eq("ts", ts).limit(100);
      return error ? json({error: "lecture impossible"}, 500) : json(data);
    }
    const token = (u.searchParams.get("token") ?? "").toLowerCase();
    const hours = Math.min(720, Math.max(1, parseInt(u.searchParams.get("hours") ?? "24", 10) || 24));
    if (!TOKEN.test(token)) return json({error: "token invalide"}, 400);
    if (hours > 24) {
      // longues périodes : moyennes par tranche (30 min jusqu'à 7 j, 3 h au-delà) pour rester léger
      const {data, error} = await db.rpc("price_series", {p_token: token, p_hours: hours, p_bucket_minutes: hours <= 168 ? 30 : 180});
      return error ? json({error: "lecture impossible"}, 500) : json(data);
    }
    const since = new Date(Date.now() - hours * 3600_000).toISOString();
    const {data, error} = await db.from("price_ticks").select("ts,price_wax,wax_usd")
      .eq("token", token).gte("ts", since).order("ts", {ascending: true}).limit(1000);
    return error ? json({error: "lecture impossible"}, 500) : json(data);
  }

  if (req.method === "POST") {
    const last = await db.from("price_ticks").select("ts").eq("token", WAX).order("ts", {ascending: false}).limit(1);
    const lastTs = last.data?.[0]?.ts ? Date.parse(last.data[0].ts) : 0;
    if (Date.now() - lastTs < MIN_INTERVAL_MS) return json({skipped: true});

    let pools;
    try { pools = await allPools(); } catch { return json({error: "chaîne injoignable"}, 502); }
    const {waxUsd, tokens} = computePrices(pools);
    const ts = new Date().toISOString();
    const rows = tokens.slice(0, TOP_N).map((t) => ({token: t.token, ts, price_wax: t.wax, wax_usd: waxUsd}));
    rows.push({token: WAX, ts, price_wax: 1, wax_usd: waxUsd}); // sert aussi de marqueur de relevé
    if (!rows.length) return json({error: "aucun prix calculé"}, 502);
    const {error} = await db.from("price_ticks").upsert(rows, {onConflict: "token,ts", ignoreDuplicates: true});
    return error ? json({error: "écriture impossible"}, 500) : json({ok: true, tokens: rows.length, wax_usd: waxUsd});
  }

  return json({error: "méthode non supportée"}, 405);
});
