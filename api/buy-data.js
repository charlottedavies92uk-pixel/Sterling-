// Sterling - Buy Data via MELE - YOUR VERSION + ADDS for Supplier/Chartie
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  // === ADDED ONLY: DRY RUN for Social Bundle test - no real Mele charge ===
  if (process.env.MELE_DRY_RUN === "true") {
    return res.status(200).json({ ok: true, dryRun: true, reference: 'DRY-' + Date.now(), mele: { status: 'dry_run' } });
  }

  try {
    // === ADDED ONLY: accept both supplier formats, no change to your logic ===
    // supplier.html sends { phone, network, planId, isFree }
    // buy-data.html sends { phone, network, plan_id }
    const body = req.body || {};
    const phone = body.phone;
    let plan_id = body.plan_id || body.planId;
    const network = body.network;
    const isFree = body.isFree === true;

    // === ADDED ONLY: FREE plans for Supplier - IDs only, NOT prices ===
    // Your prices/plans for recharge stay exactly as you set them
    const FREE_PLANS = { MTN: 530, AIRTEL: 592, GLO: 597, "9MOBILE": 630 };
    if (isFree && network) {
      plan_id = FREE_PLANS[String(network).toUpperCase()] || plan_id;
    }

    if (!phone || !plan_id) return res.status(400).json({ error: 'phone and plan_id required' });

    const token = process.env.MELE_API_KEY || process.env.MELE_SECRET_KEY || process.env.MELE_KEY;
    if (!token) return res.status(500).json({ error: 'MELE key not set in Vercel Env Vars' });

    // YOUR ORIGINAL netMap - untouched
    const netMap = { MTN: 1, AIRTEL: 2, GLO: 3, '9MOBILE': 4 };
    const networkId = netMap[String(network||'MTN').toUpperCase()] || 1;

    const reference = 'STL' + Date.now() + Math.floor(Math.random()*1000);

    const r = await fetch('https://api.meledata.ng/api/v1/developer/data', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ network: networkId, plan_id: Number(plan_id), phone, reference })
    });
    const d = await r.json().catch(()=>({}));
    if (!r.ok) return res.status(r.status).json({ error: d.message || d.error || 'MELE failed', raw: d });
    // === ADDED ONLY: return success + plan for supplier.html ===
    return res.status(200).json({ ok: true, success: true, plan: Number(plan_id), reference, mele: d });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
