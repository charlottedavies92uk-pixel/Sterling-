// Auto check - credits AND debits - FIXED domain vtstack.ng + key from Home
export default async function handler(req, res){
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-admin-key');
  const acct = req.query.acct;
  const lastSeen = Number(req.query.lastSeen || 0);
  if(!acct) return res.json({ ok:false, newCredit:0, newDebit:0 });
  const key = req.headers['x-admin-key'] || req.query.key || process.env.VTSTACK_KEY || process.env.VTSTACK_SECRET_KEY;
  if(!key) return res.json({ ok:false, newCredit:0, newDebit:0, error:'No VTStack Key - set key for admin-vtstack.html' });
  const urls = [
    `https://vtstack.ng/api/virtual-accounts/${acct}/transactions`,
    `https://vtstack.ng/api/virtual-accounts/${acct}`,
    `https://vtstack.ng/api/virtual-accounts/transactions?accountNumber=${acct}`
  ];
  for(let url of urls){
    try{
      const r = await fetch(url, {
        headers:{ 'Authorization': `Bearer ${key}`, 'x-api-key': key, 'Content-Type':'application/json' }
      });
      let text = await r.text();
      let data; try{ data = JSON.parse(text); }catch{ continue; }
      let txs = data?.data?.transactions || data?.data || data?.transactions || [];
      if(!Array.isArray(txs)) continue;
      let newCredit = 0, newDebit = 0;
      for(let t of txs){
        let amt = Number(t.amount || t.credit || t.debit || 0);
        let time = new Date(t.createdAt || t.created_at || t.date || t.timestamp || Date.now()).getTime();
        if(time <= lastSeen || amt <= 0) continue;
        let type = (t.type || t.transactionType || t.status || '').toLowerCase();
        if(type.includes('credit') || t.credit > 0) newCredit += amt;
        else if(type.includes('debit') || t.debit > 0) newDebit += amt;
        else if(t.amount > 0 && type.includes('in')) newCredit += amt;
      }
      return res.json({ ok:true, newCredit, newDebit, now: Date.now(), usedUrl:url, rawCount:txs.length });
    }catch(e){ continue; }
  }
  return res.json({ ok:false, newCredit:0, newDebit:0, error:'No transactions endpoint found' });
}
