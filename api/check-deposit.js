// Auto check - credits AND debits - both sides
export default async function handler(req, res){
  const acct = req.query.acct;
  const lastSeen = Number(req.query.lastSeen || 0);
  if(!acct) return res.json({ ok:false, newCredit:0, newDebit:0 });
  const key = process.env.VTSTACK_SECRET_KEY || process.env.VTSTACK_KEY;
  try{
    const r = await fetch(`https://api.vtstack.com/api/v1/virtual-accounts/${acct}/transactions`, {
      headers:{ Authorization:`Bearer ${key}` }
    });
    const data = await r.json();
    let txs = data?.data || data?.transactions || [];
    let newCredit = 0, newDebit = 0;
    for(let t of txs){
      let amt = Number(t.amount || t.credit || t.debit || 0);
      let time = new Date(t.createdAt || t.date || Date.now()).getTime();
      if(time <= lastSeen || amt <= 0) continue;
      let type = (t.type || t.transactionType || '').toLowerCase();
      if(type.includes('credit') || t.credit > 0) newCredit += amt;
      else if(type.includes('debit') || t.debit > 0) newDebit += amt;
    }
    return res.json({ ok:true, newCredit, newDebit, now: Date.now() });
  }catch(e){
    return res.json({ ok:false, newCredit:0, newDebit:0, error:e.message });
  }
}
