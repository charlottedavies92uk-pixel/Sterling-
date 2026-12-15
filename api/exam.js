// api/exam.js - REAL Mele Exam Pins
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  if(req.method !== 'POST') return res.status(405).json({success:false, message:'Method not allowed'});
  try{
    let body = req.body;
    if(typeof body === 'string'){ try{ body = JSON.parse(body); }catch(e){} }
    let { provider, quantity } = body || {};
    if(!provider || !quantity) return res.status(400).json({success:false, message:'Fill exam + quantity'});
    let key = process.env.MELE_KEY;
    if(!key) return res.status(500).json({success:false, message:'MELE_KEY never set for Vercel'});
    let r = await fetch('https://api.meledata.ng/api/v1/developer/exam', {
      method:'POST',
      headers:{ 'Content-Type':'application/json', 'Authorization':'Bearer '+key },
      body: JSON.stringify({ exam: String(provider).toLowerCase(), quantity: Number(quantity) })
    });
    let d = await r.json().catch(()=>({}));
    if(r.ok && (d.success===true || d.status==='success')){
      return res.status(200).json({success:true, data: d.data || d, message: d.message || 'Exam pin success'});
    } else {
      return res.status(400).json({success:false, message: d.message || 'Mele rejected exam pin', data: d});
    }
  }catch(e){ return res.status(500).json({success:false, message:e.message}); }
};
