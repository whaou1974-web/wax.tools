// Edge Function "swaps"
//  POST {account, tx_id} : relit la transaction sur la chaîne WAX et ne journalise que ce qui y est vérifié
//                          (transfert émis par ce compte vers un contrat de swap connu). Rien de déclaré
//                          par le navigateur n'est stocké.
//  GET ?account=xxx      : historique d'un compte (données publiques de la chaîne).
// Sécurité : origines autorisées + limitation de débit en base (partagée entre tous les isolats).
import {createClient} from "npm:@supabase/supabase-js@2";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

// Domaines autorisés à appeler la fonction depuis un navigateur.
// supabase secrets set ALLOWED_ORIGIN=https://waxtools.vercel.app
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
const json = (req: Request, body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {status, headers: {
    ...baseHeaders(req), "Content-Type": "application/json", "Cache-Control": "no-store",
  }});

const ACCOUNT = /^[a-z1-5.]{1,12}$/;
const TX = /^[0-9a-f]{64}$/;
const DEX_BY_CONTRACT: Record<string, string> = {"swap.alcor": "alcor", "swap.box": "defibox", "swap.taco": "taco", "alcordexmain": "alcormarket"};
const HYPERION = ["https://api.waxsweden.org", "https://wax.eosusa.io"];

// L'en-tête x-forwarded-for peut être forgé par un client : on n'en garde qu'une empreinte,
// et la vraie protection est la limite globale en base (non contournable par rotation d'en-têtes).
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

// Limite partagée par tous les isolats (postgres), atomique. Échec = refus.
async function rateLimit(key: string, limit: number, windowSeconds: number) {
  const {data, error} = await db.rpc("rate_limit_check", {
    p_key: key.slice(0, 200), p_limit: limit, p_window_seconds: windowSeconds,
  });
  // Si la migration n'est pas encore appliquée (ou la base indisponible), on ne bloque pas
  // le service : la limitation se réactive automatiquement dès que le RPC répond.
  if (error) { console.error("rate_limit_check:", error.message); return true; }
  return data === true;
}

async function fetchTx(id: string) {
  for (const base of HYPERION) {
    try {
      const r = await fetch(`${base}/v2/history/get_transaction?id=${id}`, {signal: AbortSignal.timeout(6000)});
      if (!r.ok) continue;
      const j = await r.json();
      if (j?.executed && Array.isArray(j.actions)) return j.actions;
    } catch { /* essaie le nœud suivant */ }
  }
  return null;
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
    const account = new URL(req.url).searchParams.get("account") ?? "";
    if (!ACCOUNT.test(account)) return json(req, {error: "compte invalide"}, 400);
    // 30 lectures/min/compte, 300 au total, 60 par empreinte réseau
    if (!await rateLimit(`sw:get:${account}`, 30, 60) ||
        !await rateLimit("sw:get:all", 300, 60) ||
        !await rateLimit(`sw:get:ip:${ip}`, 60, 60)) {
      return json(req, {error: "trop de requêtes"}, 429);
    }
    const {data, error} = await db.from("swaps").select("tx_id,account,dex,token_in,amount_in,min_out,created_at")
      .eq("account", account).order("created_at", {ascending: false}).limit(50);
    return error ? json(req, {error: "lecture impossible"}, 500) : json(req, data);
  }

  if (req.method === "POST") {
    // Limites globales avant tout travail coûteux : elles ne dépendent pas d'un en-tête forgé.
    if (!await rateLimit("sw:post:all", 120, 60) ||
        !await rateLimit(`sw:post:ip:${ip}`, 20, 60)) {
      return json(req, {error: "trop de requêtes"}, 429);
    }
    let b: Record<string, unknown>;
    try { b = await req.json(); } catch { return json(req, {error: "JSON invalide"}, 400); }
    const account = String(b.account), txId = String(b.tx_id);
    if (!ACCOUNT.test(account) || !TX.test(txId)) return json(req, {error: "champs invalides"}, 400);
    if (!await rateLimit(`sw:post:${account}`, 20, 60)) return json(req, {error: "trop de requêtes"}, 429);

    // L'indexeur d'historique peut avoir quelques secondes de retard : 3 essais
    let actions = null;
    for (let i = 0; i < 3 && !actions; i++) {
      actions = await fetchTx(txId);
      if (!actions && i < 2) await new Promise((r) => setTimeout(r, 2500));
    }
    if (!actions) return json(req, {status: "pending", note: "transaction introuvable pour l'instant"}, 202);

    // Cherche le transfert du compte vers un contrat de swap ; tout vient de la chaîne
    const a = actions.find((x: any) => x?.act?.name === "transfer" && x.act.data?.from === account &&
      DEX_BY_CONTRACT[x.act.data?.to] && /^[a-z1-5.]{1,12}$/.test(x.act.account ?? ""));
    if (!a) return json(req, {error: "aucun swap de ce compte dans cette transaction"}, 422);
    const d = a.act.data;
    const quantity = String(d.quantity);
    const sym = quantity.split(" ")[1] ?? "";
    if (!/^[0-9]+(\.[0-9]+)? [A-Z]{1,7}$/.test(quantity)) return json(req, {error: "quantité invalide"}, 422);

    // Le mémo vient de la chaîne : on retire les caractères de contrôle avant stockage.
    const memo = String(d.memo ?? "").replace(/[\u0000-\u001f\u007f]/g, "").slice(0, 64);
    const {error} = await db.from("swaps").upsert({
      tx_id: txId, account, dex: DEX_BY_CONTRACT[d.to],
      token_in: `${sym}@${a.act.account}`, amount_in: quantity, min_out: memo,
    }, {onConflict: "tx_id", ignoreDuplicates: true});
    return error ? json(req, {error: "écriture impossible"}, 500) : json(req, {ok: true, verified: true});
  }

  return json(req, {error: "méthode non supportée"}, 405);
});
