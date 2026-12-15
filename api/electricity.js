// api/electricity.js - REAL Mele Electricity
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  if(req.method !== 'POST') return res.status(405).json({success:false, message:'Method not allowed'});
  try{
    let body = req.body;
    if(typeof body === 'string'){ try{ body = JSON.parse(body); }catch(e){} }
    let { disco, meter, meterType, amount } = body || {};
    if(!disco || !meter || !amount) return res.status(400).json({success:false, message:'Fill disco + meter + amount'});
    let key = process.env.MELE_KEY;
    if(!key) return res.status(500).json({success:false, message:'MELE_KEY never set for Vercel'});
    let r = await fetch('https://api.meledata.ng/api/v1/developer/electricity', {
      method:'POST',
      headers:{ 'Content-Type':'application/json', 'Authorization':'Bearer '+key },
      body: JSON.stringify({ disco: String(disco).toLowerCase(), meterNumber: String(meter), meterType: meterType||'prepaid', amount: Number(amount) })
    });
    let d = await r.json().catch(()=>({}));
    if(r.ok && (d.success===true || d.status==='success')){
      return res.status(200).json({success:true, data:[STRIPPED]
    } else {
      return res.status(400).json({success:false, message: d.message || 'Mele rejected electricity', data:[STRIPPED]
    }
  }catch(e){ return res.status(500).json({success:false, message:e.message}); }
};
