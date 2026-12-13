// Vercel backend - hides your MELE key
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST' });
  const { phone, plan_id } = req.body;
  if (!phone || !plan_id) return res.status(400).json({ error: 'phone + plan_id needed' });

  try {
    const r = await fetch('https://api.meledata.ng/api/v1/developer/data', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.MELE_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ phone, plan_id: Number(plan_id), reference: 'STERLING-' + Date.now() })
    });
    const data = await r.json();
    return res.status(r.status).json(data);
  } catch (e) {
    return res.status(500).json({ error: 'MELE call failed', details: String(e) });
  }
                            }
