// api/payout.js - REAL VTStack Payout - Key dey for Vercel Env only
const crypto = require('crypto');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  if(req.method === 'OPTIONS') return res.status(200).end();
  if(req.method !== 'POST') return res.status(405).json({success:false, message:'Method not allowed'});

  try{
    let body = req.body;
    if(typeof body === 'string'){ try{ body = JSON.parse(body); }catch(e){} }
    let { amount, account, accountNumber, name, accountName, bankCode, narration } = body || {};
    let toAcct = String(accountNumber || account || '').trim();
    let toName = accountName || name || 'Sterling User';
    let code = String(bankCode || '999').trim();
    let amt = Number(amount);

    if(!toAcct || !amt || amt <= 0) return res.status(400).json({success:false, message:'Fill account + amount'});

    // KEY FROM VERCEL ONLY - never hardcode am here
    let secret = process.env.VTSTACK_PAYOUT_SECRET;
    if(!secret) return res.status(500).json({success:false, message:'Payout key never set for Vercel. Go Vercel > Settings > Env > Add VTSTACK_PAYOUT_SECRET'});

    let amountKobo = Math.round(amt * 100);
    let payload = { amount: amountKobo, bankCode: code, accountNumber: toAcct, accountName: toName, narration: narration || 'Sterling Transfer' };
    let bodyStr = JSON.stringify(payload);
    let timestamp = Date.now().toString();
    let signature = crypto.createHmac('sha256', secret).update(timestamp + bodyStr).digest('hex');
    let idem = 'sterling-' + Date.now() + '-' + Math.random().toString(36).slice(2,8);

    let r = await fetch('https://api.vtstack.ng/v1/payout/secure/request', {
      method:'POST',
      headers:{ 'Content-Type':'application/json', 'Authorization':'Bearer '+secret, 'X-Timestamp':timestamp, 'X-Signature':signature, 'X-Idempotency-Key':idem },
      body: bodyStr
    });
    let d = await r.json().catch(()=>({}));

    if(r.ok && (d.success === true || d.status === 'success' || d.data?.status === 'success')){
      return res.status(200).json({success:true, data:d});
    } else {
      return res.status(400).json({success:false, message: d.message || d.error || d.data?.message || 'VTStack rejected payout', data:d});
    }
  }catch(e){
    return res.status(500).json({success:false, message:'Server error: '+e.message});
  }
};
