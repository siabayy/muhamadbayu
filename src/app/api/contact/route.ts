import nodemailer from "nodemailer";

interface ContactPayload {
  name?: string;
  email?: string;
  message?: string;
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TARGET_EMAIL = "mbayuk0108@gmail.com";

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return Response.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const message = (body.message ?? "").trim();

  if (name.length < 2 || !EMAIL_REGEX.test(email) || message.length < 3) {
    return Response.json(
      {
        ok: false,
        error: "Please fill in your name, a valid email address, and a message.",
      },
      { status: 400 }
    );
  }

  const gmailPass = process.env.GMAIL_APP_PASSWORD?.replaceAll(" ", "").trim();
  const gmailUser = (process.env.GMAIL_USER || TARGET_EMAIL).trim();
  const recipientEmail = (process.env.CONTACT_RECIPIENT_EMAIL || TARGET_EMAIL).trim();

  if (gmailPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        auth: {
          user: gmailUser,
          pass: gmailPass,
        },
      });

      const safeName = escapeHtml(name);
      const safeEmail = escapeHtml(email);
      const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

      await transporter.sendMail({
        from: `"Portfolio Contact · ${name}" <${gmailUser}>`,
        to: recipientEmail,
        replyTo: email,
        subject: `[Monopoly Portfolio] Direct Message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 2px solid #141A17; border-radius: 12px; overflow: hidden;">
            <div style="background: #D92B2B; color: #FFFFFF; padding: 16px 20px; font-weight: bold; font-size: 16px;">
              NEW MESSAGE FROM PORTFOLIO (MONOPOLY EDITION)
            </div>
            <div style="padding: 20px; background: #FAF6EB; color: #141A17; line-height: 1.6;">
              <p style="margin: 0 0 8px;"><strong>Sender Name:</strong> ${safeName}</p>
              <p style="margin: 0 0 16px;"><strong>Sender Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
              <div style="background: #FFFFFF; border: 1px solid #D6CEBC; border-radius: 8px; padding: 14px;">
                ${safeMessage}
              </div>
              <p style="margin: 16px 0 0; font-size: 12px; color: #435249;">
                Hit <strong>Reply</strong> directly in Gmail to respond to ${safeName}.
              </p>
            </div>
          </div>
        `,
      });

      return Response.json({ ok: true, provider: "gmail" });
    } catch (err) {
      console.error("Gmail SMTP send failed:", err);
      return Response.json(
        {
          ok: false,
          error: "Email server configuration error. Falling back to alternate delivery.",
          needsProviderFallback: true,
        },
        { status: 200 }
      );
    }
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
          to: [recipientEmail],
          reply_to: email,
          subject: `[Monopoly Portfolio] Direct Message from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        }),
      });

      if (resendRes.ok) {
        return Response.json({ ok: true, provider: "resend" });
      }
    } catch (err) {
      console.error("Resend send failed:", err);
    }
  }

  return Response.json({
    ok: false,
    needsProviderFallback: true,
  });
}
