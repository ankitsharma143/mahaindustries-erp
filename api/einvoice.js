// Vercel Serverless Relay for GST E-Invoice (NIC / GSP)
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const targetUrl = process.env.GSP_EINVOICE_URL || '';
  if (!targetUrl) {
    return res.status(400).json({
      error: 'GSP_EINVOICE_URL not configured in Vercel Environment Variables. Configure your GSP (ClearTax/MastersIndia/Sandbox) endpoint or use Download NIC JSON v1.1.'
    });
  }
  try {
    const r = await fetch(targetUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': req.headers['x-gsp-key'] || process.env.GSP_CLIENT_ID || '',
        'x-api-secret': req.headers['x-gsp-secret'] || process.env.GSP_CLIENT_SECRET || '',
        'gstin': req.headers['gstin'] || ''
      },
      body: JSON.stringify(req.body)
    });
    const data = await r.json();
    return res.status(r.status).json(data);
  } catch (e) {
    return res.status(500).json({ error: e.message || 'Relay error' });
  }
}
