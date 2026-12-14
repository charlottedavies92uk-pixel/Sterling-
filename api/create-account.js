// Sterling - Create VTStack Account (Backend Proxy to fix CORS)
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });

  try {
    const { fullName, email, bvn } = req.body;
    // Admin key dey for env? For now we use the key you saved - user go send am? 
    // Better: Put key for Vercel Env later. For now we fetch from request header
    const key = req.headers['x-admin-key'] || process.env.VTSTACK_KEY;
    if (!key) return res.status(400).json({ error: 'No VTStack Key set for server' });

    const r = await fetch('https://api.vtstack.ng/api/virtual-accounts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-api-key': key },
      body: JSON.stringify({ fullName, email, bvn, accountName: fullName })
    });
    const data = await r.json();
    return res.status(r.status).json(data);
  } catch(e) {
    return res.status(500).json({ error: e.message });
  }
}
