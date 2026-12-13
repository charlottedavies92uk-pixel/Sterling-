// Vercel backend - hides your MELE key
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST' });
  const { phone, phone_number, plan_id, network, reference } = req.body || {};
  const finalPhone = phone || phone_number;
  if (!finalPhone || !plan_id) return res.status(400).json({ error: 'phone + plan_id needed' });

  // MELE network: allow MTN/Airtel/Glo/9mobile or 1/2/3/4
  let net = network;
  if (typeof net === 'string') {
    const n = net.toLowerCase();
    if (n.includes('mtn')) net = 1;
    else if (n.includes('airtel')) net = 2;
    else if (n.includes('glo')) net = 3;
    else if (n.includes('9mobile') || n.includes('etisalat')) net = 4;
    else net = Number(net) || 1;
  }
  if (!net) net = 1;

  const ref = reference || ('STERLING-' + Date.now());

  try {
    const r = await fetch('https://api.meledata.ng/api/v1/developer/data', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.MELE_API_KEY}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        phone: String(finalPhone).trim(),
        phone_number: String(finalPhone).trim(),
        plan_id: Number(plan_id),
        network: net,
        reference: ref
      })
    });
    const data = await r.json();
    return res.status(r.status).json(data);
  } catch (e) {
    return res.status(500).json({ error: 'MELE call failed', details: String(e) });
  }
}
