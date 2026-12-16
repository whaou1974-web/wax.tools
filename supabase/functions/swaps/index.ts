// Edge Function "swaps"
//  POST {account, tx_id} : relit la transaction sur la chaîne WAX et ne journalise que ce qui y est vérifié
//                          (transfert émis par ce compte vers un contrat de swap connu). Rien de déclaré
//                          par le navigateur n'est stocké.
//  GET ?account=xxx      : historique d'un compte (données publiques de la chaîne).
import {createClient} from "npm:@supabase/supabase-js@2";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

// Mets ton domaine : supabase secrets set ALLOWED_ORIGIN=https://wax.tools
const ORIGIN = Deno.env.get("ALLOWED_ORIGIN") ?? "*";
const cors = {
  "Access-Control-Allow-Origin": ORIGIN,
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Vary": "Origin",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {status, headers: {...cors, "Content-Type": "application/json"}});

const ACCOUNT = /^[a-z1-5.]{1,12}$/;
const TX = /^[0-9a-f]{64}$/;
const DEX_BY_CONTRACT: Record<string, string> = {"swap.alcor": "alcor", "swap.box": "defibox", "swap.taco": "taco"};
const HYPERION = ["https://api.waxsweden.org", "https://wax.eosusa.io"];

// Limite par IP (mémoire de l'instance, suffisant contre un script naïf) : 20 requêtes / minute
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const arr = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  arr.push(now); hits.set(ip, arr);
  if (hits.size > 5000) hits.clear();
  return arr.length > 20;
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
  if (req.method === "OPTIONS") return new Response(null, {headers: cors});
  const ip = (req.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();

  if (req.method === "GET") {
    const account = new URL(req.url).searchParams.get("account") ?? "";
    if (!ACCOUNT.test(account)) return json({error: "compte invalide"}, 400);
    const {data, error} = await db.from("swaps").select("tx_id,account,dex,token_in,amount_in,min_out,created_at")
      .eq("account", account).order("created_at", {ascending: false}).limit(50);
    return error ? json({error: "lecture impossible"}, 500) : json(data);
  }

  if (req.method === "POST") {
    if (limited(ip)) return json({error: "trop de requêtes"}, 429);
    let b: Record<string, unknown>;
    try { b = await req.json(); } catch { return json({error: "JSON invalide"}, 400); }
    const account = String(b.account), txId = String(b.tx_id);
    if (!ACCOUNT.test(account) || !TX.test(txId)) return json({error: "champs invalides"}, 400);

    // L'indexeur d'historique peut avoir quelques secondes de retard : 3 essais
    let actions = null;
    for (let i = 0; i < 3 && !actions; i++) {
      actions = await fetchTx(txId);
      if (!actions && i < 2) await new Promise((r) => setTimeout(r, 2500));
    }
    if (!actions) return json({status: "pending", note: "transaction introuvable pour l'instant"}, 202);

    // Cherche le transfert du compte vers un contrat de swap ; tout vient de la chaîne
    const a = actions.find((x: any) => x?.act?.name === "transfer" && x.act.data?.from === account &&
      DEX_BY_CONTRACT[x.act.data?.to] && /^[a-z1-5.]{1,12}$/.test(x.act.account ?? ""));
    if (!a) return json({error: "aucun swap de ce compte dans cette transaction"}, 422);
    const d = a.act.data;
    const quantity = String(d.quantity);
    const sym = quantity.split(" ")[1] ?? "";
    if (!/^[0-9]+(\.[0-9]+)? [A-Z]{1,7}$/.test(quantity)) return json({error: "quantité invalide"}, 422);

    const {error} = await db.from("swaps").upsert({
      tx_id: txId, account, dex: DEX_BY_CONTRACT[d.to],
      token_in: `${sym}@${a.act.account}`, amount_in: quantity,
      min_out: String(d.memo ?? "").slice(0, 64),
    }, {onConflict: "tx_id", ignoreDuplicates: true});
    return error ? json({error: "écriture impossible"}, 500) : json({ok: true, verified: true});
  }

  return json({error: "méthode non supportée"}, 405);
});
