// Edge Function "ticks" : historique des prix des tokens WAX (prix en WAX et valeur du WAX en USD).
//  POST : relève les prix des 60 tokens les plus liquides depuis les pools Alcor (lecture de la chaîne).
//         Au plus un relevé réel toutes les 4 minutes, quel que soit le nombre d'appels (limite en base).
//  GET ?token=sym-contrat&hours=24 : série de prix d'un token (données publiques).
// Sécurité : origines autorisées + limitation de débit partagée entre tous les isolats.
import {createClient} from "npm:@supabase/supabase-js@2";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

const ORIGINS = (Deno.env.get("ALLOWED_ORIGIN") ?? "https://waxtools.vercel.app")
  .split(",").map((s) => s.trim()).filter(Boolean);

const baseHeaders = (req: Request) => {
  const o = req.headers.get("origin");
  return {
    "Access-Control-Allow-Origin": o && ORIGINS.includes(o) ? o : (ORIGINS[0] ?? "null"),
    "Access-Control-Allow-Headers": "authorization, apikey, content-type",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Vary": "Origin",
  };
};
const forbiddenOrigin = (req: Request) => {
  const o = req.headers.get("origin");
  return !!o && !ORIGINS.includes(o);
};
const json = (req: Request, body: unknown, status = 200, cache = "no-store") =>
  new Response(JSON.stringify(body), {status, headers: {
    ...baseHeaders(req), "Content-Type": "application/json", "Cache-Control": cache,
  }});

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

const clientIp = (req: Request) => {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) {
    const parts = xff.split(",").map((s) => s.trim()).filter(Boolean);
    if (parts.length) return parts[parts.length - 1];
  }
  return req.headers.get("x-real-ip")?.trim() || "unknown";
};
const fingerprint = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0).toString(16);
};
async function rateLimit(keyName: string, limit: number, windowSeconds: number) {
  const {data, error} = await db.rpc("rate_limit_check", {
    p_key: keyName.slice(0, 200), p_limit: limit, p_window_seconds: windowSeconds,
  });
  // Si la migration n'est pas encore appliquée (ou la base indisponible), on ne bloque pas
  // le recueil des prix : la limitation se réactive automatiquement dès que le RPC répond.
  if (error) { console.error("rate_limit_check:", error.message); return true; }
  return data === true;
}

async function allPools() {
  const rows: any[] = [], seen = new Set<string>();
  let more = true, lower = "";
  // Garde-fou : une réponse "more" sans next_key valide ne doit jamais boucler indéfiniment.
  for (let page = 0; more && page < 100; page++) {
    const r = await fetch(`${RPC}/v1/chain/get_table_rows`, {
      method: "POST", signal: AbortSignal.timeout(15000),
      body: JSON.stringify({code: SWAP, scope: SWAP, table: "pools", json: true, limit: 500, lower_bound: lower}),
    }).then((r) => r.json());
    if (!Array.isArray(r.rows)) throw new Error("lecture des pools impossible");
    rows.push(...r.rows);
    if (!r.more || typeof r.next_key !== "string" || !r.next_key || r.next_key === lower || seen.has(r.next_key)) break;
    seen.add(r.next_key); lower = r.next_key;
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
      if (!(d.y.amount > 0) || !isFinite(d.price)) continue;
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
  for (const [k, v] of bestWax) if (k !== WAX && v.wax > 0 && isFinite(v.wax)) out.push({token: k, wax: v.wax, liq: v.liq});
  return {waxUsd: wu, tokens: out.sort((x, y) => y.liq - x.liq)};
}

Deno.serve(async (req) => {
  if (forbiddenOrigin(req)) {
    return new Response(JSON.stringify({error: "origine non autorisée"}), {
      status: 403, headers: {"Content-Type": "application/json", "Cache-Control": "no-store"},
    });
  }
  if (req.method === "OPTIONS") return new Response(null, {headers: baseHeaders(req)});
  const ip = fingerprint(clientIp(req));

  if (req.method === "GET") {
    // 600 lectures/min au total, 120 par empreinte réseau. Données publiques : cache court.
    if (!await rateLimit("tk:get:all", 600, 60) ||
        !await rateLimit(`tk:get:ip:${ip}`, 120, 60)) {
      return json(req, {error: "trop de requêtes"}, 429);
    }
    const u = new URL(req.url);
    if (u.searchParams.get("latest") === "1") {
      const last = await db.from("price_ticks").select("ts").eq("token", WAX).order("ts", {ascending: false}).limit(1);
      const ts = last.data?.[0]?.ts;
      if (!ts) return json(req, [], 200, "public, max-age=60");
      const {data, error} = await db.from("price_ticks").select("token,price_wax,wax_usd").eq("ts", ts).limit(100);
      return error ? json(req, {error: "lecture impossible"}, 500) : json(req, data, 200, "public, max-age=60");
    }
    const token = (u.searchParams.get("token") ?? "").toLowerCase();
    const hours = Math.min(720, Math.max(1, parseInt(u.searchParams.get("hours") ?? "24", 10) || 24));
    if (!TOKEN.test(token)) return json(req, {error: "token invalide"}, 400);
    if (hours > 24) {
      // longues périodes : moyennes par tranche (30 min jusqu'à 7 j, 3 h au-delà) pour rester léger
      const {data, error} = await db.rpc("price_series", {p_token: token, p_hours: hours, p_bucket_minutes: hours <= 168 ? 30 : 180});
      return error ? json(req, {error: "lecture impossible"}, 500) : json(req, data, 200, "public, max-age=300");
    }
    const since = new Date(Date.now() - hours * 3600_000).toISOString();
    const {data, error} = await db.from("price_ticks").select("ts,price_wax,wax_usd")
      .eq("token", token).gte("ts", since).order("ts", {ascending: true}).limit(1000);
    return error ? json(req, {error: "lecture impossible"}, 500) : json(req, data, 200, "public, max-age=60");
  }

  if (req.method === "POST") {
    // Un seul relevé réel par fenêtre de 4 min, quel que soit l'appelant (pg_cron ou tiers).
    if (!await rateLimit("tk:post:all", 1, 240)) return json(req, {skipped: true});
    const last = await db.from("price_ticks").select("ts").eq("token", WAX).order("ts", {ascending: false}).limit(1);
    const lastTs = last.data?.[0]?.ts ? Date.parse(last.data[0].ts) : 0;
    if (Date.now() - lastTs < MIN_INTERVAL_MS) return json(req, {skipped: true});

    let pools;
    try { pools = await allPools(); } catch { return json(req, {error: "chaîne injoignable"}, 502); }
    const {waxUsd, tokens} = computePrices(pools);
    const ts = new Date().toISOString();
    const rows = tokens.slice(0, TOP_N).map((t) => ({token: t.token, ts, price_wax: t.wax, wax_usd: waxUsd}));
    rows.push({token: WAX, ts, price_wax: 1, wax_usd: waxUsd}); // sert aussi de marqueur de relevé
    if (!rows.length) return json(req, {error: "aucun prix calculé"}, 502);
    const {error} = await db.from("price_ticks").upsert(rows, {onConflict: "token,ts", ignoreDuplicates: true});
    return error ? json(req, {error: "écriture impossible"}, 500) : json(req, {ok: true, tokens: rows.length, wax_usd: waxUsd});
  }

  return json(req, {error: "méthode non supportée"}, 405);
});
