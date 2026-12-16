// api/test-mele.js
export default async function handler(req, res) {
  try {
    const r = await fetch("https://api.meledata.ng/api/v1/developer/plans", {
      headers: { 'Authorization': `Bearer ${process.env.MELE_API_KEY}` }
    });
    const data = await r.json();
    return res.status(200).json({ mele_status: r.status, count: Array.isArray(data) ? data.length : 0, sample: Array.isArray(data) ? data.slice(0,2) : data });
  } catch(e) {
    return res.status(500).json({ error: e.message });
  }
}
