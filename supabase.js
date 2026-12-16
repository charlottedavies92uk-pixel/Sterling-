// supabase.js - Sterling - FINAL WITH YOUR REAL VALUES
const SUPABASE_URL = "https://afzoikrwrrnzgvtosocx.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_kwqGmb4UBw0causggr_xgg_xJ8iOvYb";
async function supa(path, method="GET", body=null){
  const r = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    method,
    headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}`, "Content-Type": "application/json", Prefer: "return=representation" },
    body: body ? JSON.stringify(body) : null
  });
  const t = await r.text(); try { return JSON.parse(t); } catch(e){ return t; }
}
