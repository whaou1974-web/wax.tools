// Edge Function "swaps" : POST = journaliser un swap, GET ?account=xxx = historique d'un compte.
// Les données sont déclarées par le client et non vérifiées on-chain : à traiter comme un journal, pas comme une preuve.
import {createClient} from "npm:@supabase/supabase-js@2";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

const cors = {
  "Access-Control-Allow-Origin": Deno.env.get("ALLOWED_ORIGIN") ?? "*", // mets ton domaine en production
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {status, headers: {...cors, "Content-Type": "application/json"}});

const ACCOUNT = /^[a-z1-5.]{1,12}$/;
const TX = /^[0-9a-f]{64}$/;
const DEX = new Set(["alcor", "defibox", "taco"]);
const short = (v: unknown) => typeof v === "string" && v.length > 0 && v.length <= 64;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, {headers: cors});

  if (req.method === "GET") {
    const account = new URL(req.url).searchParams.get("account") ?? "";
    if (!ACCOUNT.test(account)) return json({error: "compte invalide"}, 400);
    const {data, error} = await db.from("swaps").select("*").eq("account", account)
      .order("created_at", {ascending: false}).limit(50);
    return error ? json({error: "lecture impossible"}, 500) : json(data);
  }

  if (req.method === "POST") {
    let b: Record<string, unknown>;
    try { b = await req.json(); } catch { return json({error: "JSON invalide"}, 400); }
    if (!ACCOUNT.test(String(b.account)) || !TX.test(String(b.tx_id)) || !DEX.has(String(b.dex)) ||
        !short(b.token_in) || !short(b.amount_in) || !short(b.min_out)) {
      return json({error: "champs invalides"}, 400);
    }
    // Limite : 10 entrées par minute et par compte
    const since = new Date(Date.now() - 60_000).toISOString();
    const {count} = await db.from("swaps").select("tx_id", {count: "exact", head: true})
      .eq("account", b.account as string).gte("created_at", since);
    if ((count ?? 0) >= 10) return json({error: "trop de requêtes"}, 429);

    const {error} = await db.from("swaps").upsert({
      tx_id: b.tx_id, account: b.account, dex: b.dex,
      token_in: b.token_in, amount_in: b.amount_in, min_out: b.min_out,
    }, {onConflict: "tx_id", ignoreDuplicates: true});
    return error ? json({error: "écriture impossible"}, 500) : json({ok: true});
  }

  return json({error: "méthode non supportée"}, 405);
});
