// api/airtime.js - REAL Mele VTU Airtime
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  if(req.method !== 'POST') return res.status(405).json({success:false, message:'Method not allowed'});
  try{
    let body = req.body;
    if(typeof body === 'string'){ try{ body = JSON.parse(body); }catch(e){} }
    let { phone, network, amount } = body || {};
    if(!phone || !network || !amount) return res.status(400).json({success:false, message:'Fill phone + network + amount'});
    let key = process.env.MELE_KEY;
    if(!key) return res.status(500).json({success:false, message:'MELE_KEY never set for Vercel. Put Live Secret Key there.'});
    let r = await fetch('https://api.meledata.ng/api/v1/developer/airtime', {
      method:'POST',
      headers:{ 'Content-Type':'application/json', 'Authorization':'Bearer '+key },
      body: JSON.stringify({ phone: String(phone), network: String(network).toLowerCase(), amount: Number(amount) })
    });
    let d = await r.json().catch(()=>({}));
    if(r.ok && (d.success===true || d.status==='success' || d.data?.status==='success')){
      return res.status(200).json({success:true, data:[STRIPPED]
    } else {
      return res.status(400).json({success:false, message: d.message || d.error || 'Mele rejected airtime. Check Live Key + Mele wallet funded.', data:[STRIPPED]
    }
  }catch(e){ return res.status(500).json({success:false, message:e.message}); }
};
