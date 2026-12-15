// api/cable.js - REAL Mele Cable TV
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  if(req.method !== 'POST') return res.status(405).json({success:false, message:'Method not allowed'});
  try{
    let body = req.body;
    if(typeof body === 'string'){ try{ body = JSON.parse(body); }catch(e){} }
    let { provider, smartcard, plan } = body || {};
    if(!provider || !smartcard || !plan) return res.status(400).json({success:false, message:'Fill provider + smartcard + plan'});
    let key = process.env.MELE_KEY;
    if(!key) return res.status(500).json({success:false, message:'MELE_KEY never set for Vercel'});
    let r = await fetch('https://api.meledata.ng/api/v1/developer/cable', {
      method:'POST',
      headers:{ 'Content-Type':'application/json', 'Authorization':'Bearer '+key },
      body: JSON.stringify({ provider: String(provider).toLowerCase(), smartcardNumber: String(smartcard), plan: String(plan) })
    });
    let d = await r.json().catch(()=>({}));
    if(r.ok && (d.success===true || d.status==='success')){
      return res.status(200).json({success:true, data: d.data || d, message: d.message || 'Cable success'});
    } else {
      return res.status(400).json({success:false, message: d.message || 'Mele rejected cable', data: d});
    }
  }catch(e){ return res.status(500).json({success:false, message:e.message}); }
};
