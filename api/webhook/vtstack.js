// VTStack Webhook Catcher - Sterling
// VTStack go send POST here anytime money enter virtual account

export default function handler(req, res) {
  // Allow VTStack to call us
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-signature, x-api-key');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method === 'GET') return res.status(200).json({ ok: true, message: 'Sterling VTStack webhook is live ✅' });

  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const data = req.body || {};
    console.log('VTStack Webhook Received:', JSON.stringify(data));

    // VTStack fit send different formats - we try catch all
    const amount = data?.data?.amount || data?.amount || data?.data?.transactionAmount || 0;
    const accountNumber = data?.data?.accountNumber || data?.data?.account_number || data?.accountNumber || '';
    const reference = data?.data?.reference || data?.reference || '';
    const status = data?.data?.status || data?.status || '';

    console.log(`Payment: ${amount} to ${accountNumber} ref: ${reference} status: ${status}`);

    // TODO NEXT: Match accountNumber to user in DB and credit wallet
    // For now we just say OK so VTStack no go retry tire

    return res.status(200).json({ ok: true, received: true });
  } catch (e) {
    console.error(e);
    return res.status(200).json({ ok: true, error: e.message });
  }
}
