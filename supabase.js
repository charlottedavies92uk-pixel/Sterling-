// Supabase connection for Sterling
const SUPABASE_URL = "https://afzoikrwrrnzgvtosocx.supabase.co";
const SUPABASE_KEY = "sb_publishable_kwqGmb4UBw0causggr_xgg_xJ8iOvYb";

async function supa(query, method = "GET", body = null) {
  const res = await fetch(SUPABASE_URL + "/rest/v1/" + query, {
    method: method,
    headers: {
      "apikey": SUPABASE_KEY,
      "Authorization": "Bearer " + SUPABASE_KEY,
      "Content-Type": "application/json",
      "Prefer": "return=representation"
    },
    body: body ? JSON.stringify(body) : null
  });
  return res.json();
}

// Get current logged in user from phone storage
function getCurrentUser() {
  return JSON.parse(localStorage.getItem("sterling_user") || "null");
}
