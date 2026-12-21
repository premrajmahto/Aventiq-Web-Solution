import nodemailer from 'nodemailer';

const TO_EMAIL = process.env.CONTACT_TO_EMAIL || 'dizitaleraa@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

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
  const pageUrl = String(body._url || '').trim();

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

  const gmailUser = (process.env.GMAIL_USER || TO_EMAIL).trim();
  const gmailPass = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');

  if (!gmailUser || !gmailPass) {
    console.error('Missing GMAIL_APP_PASSWORD environment variable.');
    return res.status(500).json({
      success: false,
      message: 'Email service is not configured yet. Please add GMAIL_APP_PASSWORD in Vercel.',
    });
  }

  const subject = `New Project Inquiry: ${service} - ${name}`;

  const textLines = [
    'New Project Inquiry from Aventiq Website',
    '----------------------------------------',
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Company: ${company}`,
    `Service: ${service}`,
    '',
    'Project Details:',
    message,
    ...(pageUrl ? ['', `Submitted from: ${pageUrl}`] : []),
  ];

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #111827;">
      <h2 style="margin: 0 0 16px; padding-bottom: 12px; border-bottom: 2px solid #4563FF; color: #080B16;">
        New Project Inquiry
      </h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
        <tr>
          <td style="padding: 10px 12px; border: 1px solid #e5e7eb; background: #f9fafb; font-weight: 600; width: 150px;">Name</td>
          <td style="padding: 10px 12px; border: 1px solid #e5e7eb;">${escapeHtml(name)}</td>
        </tr>
        <tr>
          <td style="padding: 10px 12px; border: 1px solid #e5e7eb; background: #f9fafb; font-weight: 600;">Email</td>
          <td style="padding: 10px 12px; border: 1px solid #e5e7eb;">
            <a href="mailto:${escapeHtml(email)}" style="color: #4563FF;">${escapeHtml(email)}</a>
          </td>
        </tr>
        <tr>
          <td style="padding: 10px 12px; border: 1px solid #e5e7eb; background: #f9fafb; font-weight: 600;">Phone</td>
          <td style="padding: 10px 12px; border: 1px solid #e5e7eb;">${escapeHtml(phone)}</td>
        </tr>
        <tr>
          <td style="padding: 10px 12px; border: 1px solid #e5e7eb; background: #f9fafb; font-weight: 600;">Company</td>
          <td style="padding: 10px 12px; border: 1px solid #e5e7eb;">${escapeHtml(company)}</td>
        </tr>
        <tr>
          <td style="padding: 10px 12px; border: 1px solid #e5e7eb; background: #f9fafb; font-weight: 600;">Service Required</td>
          <td style="padding: 10px 12px; border: 1px solid #e5e7eb;">${escapeHtml(service)}</td>
        </tr>
        <tr>
          <td style="padding: 10px 12px; border: 1px solid #e5e7eb; background: #f9fafb; font-weight: 600; vertical-align: top;">Project Details</td>
          <td style="padding: 10px 12px; border: 1px solid #e5e7eb; white-space: pre-wrap;">${escapeHtml(message)}</td>
        </tr>
      </table>
      ${
        pageUrl
          ? `<p style="font-size: 12px; color: #6b7280; margin: 0;">Submitted from: <a href="${escapeHtml(pageUrl)}" style="color: #4563FF;">${escapeHtml(pageUrl)}</a></p>`
          : ''
      }
    </div>
  `;

  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    });

    await transporter.sendMail({
      from: `"Aventiq Website" <${gmailUser}>`,
      to: TO_EMAIL,
      replyTo: `"${name.replace(/["\r\n]/g, '')}" <${email}>`,
      subject,
      text: textLines.join('\n'),
      html,
    });

    return res.status(200).json({
      success: true,
      message: 'The form was submitted successfully.',
    });
  } catch (err) {
    console.error('Gmail SMTP send error:', err);
    return res.status(502).json({
      success: false,
      message: 'Unable to send email right now. Please verify Gmail SMTP settings in Vercel.',
    });
  }
}
