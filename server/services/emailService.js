import nodemailer from 'nodemailer';

/**
 * Creates a Nodemailer transporter using environment SMTP settings when configured,
 * or falls back to a safe JSON stream transport for local development without credentials.
 */
const createTransporter = () => {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS } = process.env;
  if (SMTP_HOST && SMTP_USER && SMTP_PASS) {
    return nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT) || 587,
      secure: SMTP_SECURE === 'true',
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
  }
  return nodemailer.createTransport({ jsonTransport: true });
};

export const sendInquiryNotification = async (inquiry) => {
  const transporter = createTransporter();
  const from = process.env.EMAIL_FROM || 'Herman Photography <her.man@hermanphotos.com>';
  const to = process.env.INQUIRY_NOTIFY_EMAIL || 'her.man@hermanphotos.com';

  const htmlBody = `
    <div style="font-family: Georgia, serif; color: #0d0d0d; max-width: 600px; margin: 0 auto; padding: 24px;">
      <h2 style="font-family: Arial, sans-serif; text-transform: uppercase; letter-spacing: 0.08em; border-bottom: 1px solid #0d0d0d; padding-bottom: 12px;">
        New Inquiry — Herman Photography
      </h2>
      <p><strong>Name:</strong> ${inquiry.name}</p>
      <p><strong>Email:</strong> ${inquiry.email}</p>
      <p><strong>Phone:</strong> ${inquiry.phone || 'Not provided'}</p>
      <p><strong>Event Type:</strong> ${inquiry.eventType || 'Wedding Photography'}</p>
      <p><strong>Wedding Date:</strong> ${inquiry.weddingDate || 'Not specified'}</p>
      <p><strong>Wedding Location:</strong> ${inquiry.location || 'Not specified'}</p>
      <p><strong>Package Interest:</strong> ${inquiry.packageInterest || 'General Inquiry'}</p>
      <hr style="border: 0; border-top: 1px solid #e4e1db; margin: 20px 0;" />
      <p><strong>Message:</strong></p>
      <p style="white-space: pre-wrap;">${inquiry.message}</p>
    </div>
  `;

  const info = await transporter.sendMail({
    from,
    to,
    replyTo: inquiry.email,
    subject: `New Photography Inquiry from ${inquiry.name}${inquiry.weddingDate ? ` (${inquiry.weddingDate})` : ''}`,
    html: htmlBody,
  });

  return {
    delivered: Boolean(process.env.SMTP_HOST && process.env.SMTP_USER),
    messageId: info.messageId || 'local-preview',
  };
};
