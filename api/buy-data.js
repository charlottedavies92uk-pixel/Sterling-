// Sterling - Buy Data via MELE
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { phone, plan_id, network } = req.body || {};
    if (!phone || !plan_id) return res.status(400).json({ error: 'phone and plan_id required' });

    const token = process.env.MELE_API_KEY || process.env.MELE_SECRET_KEY || process.env.MELE_KEY;
    if (!token) return res.status(500).json({ error: 'MELE key not set in Vercel Env Vars' });

    // Map network name to Mele network ID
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
    return res.status(200).json({ ok: true, reference, mele: d });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
                                                        }
