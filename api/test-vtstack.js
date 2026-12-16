// api/test-vtstack.js
export default async function handler(req, res) {
  try {
    const r = await fetch("https://api.vtstack.ng/api/v1/plans", {
      headers: { 'Authorization': `Bearer ${process.env.VTSTACK_KEY}` }
    });
    const t = await r.text();
    return res.status(200).json({ vtstack_status: r.status, body: t.slice(0,500) });
  } catch(e) {
    return res.status(500).json({ error: e.message });
  }
}
