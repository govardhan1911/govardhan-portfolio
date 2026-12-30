import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email address is too long."),
  subject: z
    .string()
    .trim()
    .min(3, "Please enter a subject (at least 3 characters).")
    .max(150, "Subject must be 150 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Please write a message of at least 10 characters.")
    .max(4000, "Message must be 4,000 characters or fewer."),
  website: z.string().optional(), // honeypot
});

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildHtmlBody(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  return `
    <div style="font-family:Inter,Arial,sans-serif;background:#030712;color:#f8fafc;padding:28px;border-radius:12px;">
      <h2 style="margin:0 0 12px;color:#22d3ee;">New Portfolio Inquiry</h2>
      <p style="margin:0 0 20px;color:#94a3b8;font-size:14px;">Submitted through GOVARDHAN.DEV contact form.</p>
      <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">
        <tr><td style="padding:8px 0;color:#94a3b8;width:90px;">Name</td><td style="padding:8px 0;color:#f8fafc;"><strong>${escapeHtml(data.name)}</strong></td></tr>
        <tr><td style="padding:8px 0;color:#94a3b8;">Email</td><td style="padding:8px 0;color:#38bdf8;">${escapeHtml(data.email)}</td></tr>
        <tr><td style="padding:8px 0;color:#94a3b8;">Subject</td><td style="padding:8px 0;color:#f8fafc;">${escapeHtml(data.subject)}</td></tr>
      </table>
      <div style="padding:16px;background:#0f172a;border:1px solid #1e293b;border-radius:8px;white-space:pre-wrap;line-height:1.6;color:#e2e8f0;">
${escapeHtml(data.message)}
      </div>
    </div>
  `;
}

async function sendTwilioMessage(params: {
  accountSid: string;
  authToken: string;
  from: string;
  to: string;
  body: string;
}): Promise<boolean> {
  const credentials = Buffer.from(
    `${params.accountSid}:${params.authToken}`
  ).toString("base64");

  const formBody = new URLSearchParams({
    From: params.from,
    To: params.to,
    Body: params.body,
  });

  const res = await fetch(
    `https://api.twilio.com/2010-04-01/Accounts/${encodeURIComponent(
      params.accountSid
    )}/Messages.json`,
    {
      method: "POST",
      headers: {
        Authorization: `Basic ${credentials}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: formBody.toString(),
    }
  );

  if (!res.ok) {
    console.error("Twilio message failed:", res.status, await res.text());
    return false;
  }
  return true;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        ok: false,
        error: "Please fix the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const { name, email, subject, message, website } = parsed.data;

  if (website && website.trim().length > 0) {
    return NextResponse.json(
      { ok: false, error: "Submission rejected." },
      { status: 400 }
    );
  }

  const toEmail =
    process.env.CONTACT_TO_EMAIL || "govardhanjadhav1911@gmail.com";
  const textBody = `New message from ${name} <${email}>\nSubject: ${subject}\n\n${message}`;
  const htmlBody = buildHtmlBody({ name, email, subject, message });
  const shortAlert = `New Portfolio Enquiry\nFrom: ${name} (${email})\nSubject: ${subject}\n\n${message}`;

  const deliveredChannels: string[] = [];
  let anyProviderConfigured = false;
  let hadProviderFailure = false;

  // 1. Email Delivery (Resend / SMTP / Web3Forms)
  if (process.env.RESEND_API_KEY) {
    anyProviderConfigured = true;
    try {
      const fromEmail =
        process.env.RESEND_FROM_EMAIL ||
        "Portfolio Contact <onboarding@resend.dev>";

      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: textBody,
          html: htmlBody,
        }),
      });

      if (res.ok) {
        deliveredChannels.push("email");
      } else {
        hadProviderFailure = true;
        console.error("Resend delivery failed:", res.status, await res.text());
      }
    } catch (err) {
      hadProviderFailure = true;
      console.error("Resend error:", err);
    }
  } else if (
    process.env.SMTP_HOST &&
    process.env.SMTP_USER &&
    process.env.SMTP_PASS
  ) {
    anyProviderConfigured = true;
    try {
      const port = Number(process.env.SMTP_PORT || "587");
      const secure = process.env.SMTP_SECURE === "true" || port === 465;

      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port,
        secure,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: `"${name}" <${process.env.SMTP_USER}>`,
        to: toEmail,
        replyTo: email,
        subject: `[Portfolio] ${subject}`,
        text: textBody,
        html: htmlBody,
      });

      deliveredChannels.push("email");
    } catch (err) {
      hadProviderFailure = true;
      console.error("SMTP delivery error:", err);
    }
  } else if (process.env.WEB3FORMS_ACCESS_KEY) {
    anyProviderConfigured = true;
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: process.env.WEB3FORMS_ACCESS_KEY,
          from_name: "GOVARDHAN.DEV Portfolio",
          name,
          email,
          subject: `[Portfolio] ${subject}`,
          message,
        }),
      });
      const data = (await res.json()) as { success?: boolean };
      if (res.ok && data.success) {
        deliveredChannels.push("email");
      } else {
        hadProviderFailure = true;
        console.error("Web3Forms delivery failed:", data);
      }
    } catch (err) {
      hadProviderFailure = true;
      console.error("Web3Forms error:", err);
    }
  }

  // 2. WhatsApp Notification (CallMeBot or Twilio WhatsApp)
  if (process.env.CALLMEBOT_PHONE && process.env.CALLMEBOT_API_KEY) {
    anyProviderConfigured = true;
    try {
      const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(
        process.env.CALLMEBOT_PHONE
      )}&text=${encodeURIComponent(shortAlert)}&apikey=${encodeURIComponent(
        process.env.CALLMEBOT_API_KEY
      )}`;
      const res = await fetch(url);
      if (res.ok) {
        deliveredChannels.push("whatsapp");
      } else {
        hadProviderFailure = true;
        console.error("CallMeBot WhatsApp failed:", res.status);
      }
    } catch (err) {
      hadProviderFailure = true;
      console.error("CallMeBot error:", err);
    }
  } else if (
    process.env.TWILIO_ACCOUNT_SID &&
    process.env.TWILIO_AUTH_TOKEN &&
    process.env.TWILIO_WHATSAPP_FROM &&
    process.env.TWILIO_WHATSAPP_TO
  ) {
    anyProviderConfigured = true;
    try {
      const ok = await sendTwilioMessage({
        accountSid: process.env.TWILIO_ACCOUNT_SID,
        authToken: process.env.TWILIO_AUTH_TOKEN,
        from: process.env.TWILIO_WHATSAPP_FROM,
        to: process.env.TWILIO_WHATSAPP_TO,
        body: shortAlert,
      });
      if (ok) deliveredChannels.push("whatsapp");
      else hadProviderFailure = true;
    } catch (err) {
      hadProviderFailure = true;
      console.error("Twilio WhatsApp error:", err);
    }
  }

  // 3. Mobile SMS Notification (Twilio SMS)
  if (
    process.env.TWILIO_ACCOUNT_SID &&
    process.env.TWILIO_AUTH_TOKEN &&
    process.env.TWILIO_SMS_FROM &&
    process.env.TWILIO_SMS_TO
  ) {
    anyProviderConfigured = true;
    try {
      const ok = await sendTwilioMessage({
        accountSid: process.env.TWILIO_ACCOUNT_SID,
        authToken: process.env.TWILIO_AUTH_TOKEN,
        from: process.env.TWILIO_SMS_FROM,
        to: process.env.TWILIO_SMS_TO,
        body: shortAlert.slice(0, 1500),
      });
      if (ok) deliveredChannels.push("sms");
      else hadProviderFailure = true;
    } catch (err) {
      hadProviderFailure = true;
      console.error("Twilio SMS error:", err);
    }
  }

  if (deliveredChannels.length > 0) {
    return NextResponse.json({
      ok: true,
      channels: deliveredChannels,
      message:
        "Your message has been sent successfully. Govardhan will get back to you soon.",
    });
  }

  if (anyProviderConfigured && hadProviderFailure) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Notification delivery failed via the configured provider. Please use the WhatsApp or Email button below.",
      },
      { status: 502 }
    );
  }

  // Honest response when no provider is configured yet — NEVER fake success.
  return NextResponse.json(
    {
      ok: false,
      configured: false,
      error:
        "Automatic server notification isn't configured yet. Send your enquiry directly via WhatsApp or your Email app below.",
    },
    { status: 503 }
  );
}
