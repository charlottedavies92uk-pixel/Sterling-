import { kv } from '@vercel/kv';
export default async function handler(req, res){
  res.setHeader('Access-Control-Allow-Origin','*');
  if(req.method!=='POST') return res.json({ok:true});
  try{
    const b = req.body || {};
    const d = b.data || b.payload || b;
    const acct = String(d.accountNumber || d.account_number || d.virtualAccountNumber || d.acct || '');
    const amt = Number(d.amount || d.credit || 0);
    if(acct && amt>0){
      await kv.rpush(`tx:${acct}`, JSON.stringify({amount:amt, time:Date.now(), type:'credit'}));
    }
    return res.json({ok:true, received:true});
  }catch(e){ return res.json({ok:true}); }
}
