const FORM_ENDPOINT = 'https://formsubmit.co/ajax/dizitaleraa@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, message: 'Method not allowed.' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ success: false, message: 'Invalid JSON payload.' });
    }
  }

  if (!body || typeof body !== 'object') {
    return res.status(400).json({ success: false, message: 'Invalid request body.' });
  }

  // Honeypot spam trap
  if (body._honey) {
    return res.status(200).json({ success: true, message: 'Inquiry received.' });
  }

  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim();
  const phone = String(body.phone || '').trim() || 'Not provided';
  const company = String(body.company || '').trim() || 'Not provided';
  const service = String(body.service || '').trim() || 'General Inquiry';
  const message = String(body.message || '').trim();

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: 'Please fill in your name, email address, and project details.',
    });
  }

  if (!EMAIL_REGEX.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Please enter a valid email address.',
    });
  }

  const host =
    req.headers['x-forwarded-host'] || req.headers.host || 'aventiq-web-solution.vercel.app';
  const proto = req.headers['x-forwarded-proto'] || 'https';
  const siteOrigin = req.headers.origin || `${proto}://${host}`;
  const pageUrl = String(body._url || '').trim() || `${siteOrigin}/`;

  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: siteOrigin,
        Referer: pageUrl,
      },
      body: JSON.stringify({
        name,
        email,
        phone,
        company,
        service,
        message,
        _subject: `New Project Inquiry: ${service} - ${name}`,
        _url: pageUrl,
        _template: 'table',
        _captcha: 'false',
      }),
    });

    const data = await response.json().catch(() => null);
    const isSuccess =
      response.ok && data !== null && (data.success === true || data.success === 'true');

    if (!isSuccess) {
      return res.status(502).json({
        success: false,
        message: data?.message || 'Unable to deliver inquiry right now. Please try again.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'The form was submitted successfully.',
    });
  } catch (err) {
    console.error('Contact form relay error:', err);
    return res.status(502).json({
      success: false,
      message: 'Unable to reach email service right now. Please try again or chat on WhatsApp.',
    });
  }
}
