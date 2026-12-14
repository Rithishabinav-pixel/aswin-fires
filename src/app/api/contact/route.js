import nodemailer from "nodemailer";
import { validateContactSubmission } from "@/lib/contactValidation";

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

function buildEmailHtml({ name, email, phone, location, message }) {
  const row = (label, value) =>
    value ? `<tr><td style="padding:8px 16px;color:#6b6b6b;font:600 12px/1.4 sans-serif;white-space:nowrap;vertical-align:top;">${label}</td><td style="padding:8px 16px;color:#1a1a1a;font:400 14px/1.6 sans-serif;">${escapeHtml(value)}</td></tr>` : "";
  return `<!DOCTYPE html>
<html>
  <body style="margin:0;background:#f4f4f4;padding:24px 0;font-family:sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      <tr>
        <td align="center">
          <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:8px;overflow:hidden;">
            <tr><td style="background:#2b2b2b;padding:20px 24px;color:#ffffff;font:600 18px/1.4 sans-serif;">New website enquiry</td></tr>
            <tr><td style="padding:8px 0;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                ${row("Name", name)}
                ${row("Email", email)}
                ${row("Phone", phone)}
                ${row("Location", location)}
              </table>
            </td></tr>
            <tr><td style="padding:0 24px 24px;">
              <div style="color:#6b6b6b;font:600 12px/1.4 sans-serif;margin-bottom:6px;">Message</div>
              <div style="color:#1a1a1a;font:400 14px/1.7 sans-serif;white-space:pre-wrap;">${escapeHtml(message)}</div>
            </td></tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const { ok, errors, data } = validateContactSubmission(body ?? {});
  if (!ok) {
    return Response.json({ ok: false, errors }, { status: 422 });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_TO_EMAIL) {
    console.error("Contact form: missing SMTP configuration.");
    return Response.json({ ok: false, error: "Email is not configured on the server." }, { status: 500 });
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: SMTP_SECURE === "true",
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  try {
    await transporter.sendMail({
      from: CONTACT_FROM_EMAIL || SMTP_USER,
      to: CONTACT_TO_EMAIL,
      replyTo: data.email,
      subject: `Website enquiry from ${data.name}`,
      html: buildEmailHtml(data),
      text: `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nLocation: ${data.location}\n\n${data.message}`,
    });
  } catch (err) {
    console.error("Contact form: failed to send email.", err);
    return Response.json({ ok: false, error: "Could not send the message. Please try again later." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
