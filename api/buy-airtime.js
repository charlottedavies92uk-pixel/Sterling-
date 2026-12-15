// api/data.js - REAL Mele with real Plan ID
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  if(req.method !== 'POST') return res.status(405).json({success:false, message:'Method not allowed'});
  try{
    let body = req.body;
    if(typeof body === 'string'){ try{ body = JSON.parse(body); }catch(e){} }
    let { phone, network, planId } = body || {};
    if(!phone || !network || !planId) return res.status(400).json({success:false, message:'Fill phone + network + plan'});
    let key = process.env.MELE_KEY;
    if(!key) return res.status(500).json({success:false, message:'MELE_KEY never set for Vercel'});
    let r = await fetch('https://api.meledata.ng/api/v1/developer/data', {
      method:'POST',
      headers:{ 'Content-Type':'application/json', 'Authorization':'Bearer '+key },
      body: JSON.stringify({ phone: String(phone), network: String(network).toLowerCase(), plan_id: Number(planId), planId: Number(planId) })
    });
    let d = await r.json().catch(()=>({}));
    console.log('Mele data:', d);
    if(r.ok && (d.success===true || d.status==='success')){
      return res.status(200).json({success:true, data:[STRIPPED]
    } else {
      return res.status(400).json({success:false, message: d.message || d.error || 'Mele rejected data. Check plan_id + wallet.', data:[STRIPPED]
    }
  }catch(e){ return res.status(500).json({success:false, message:e.message}); }
};
