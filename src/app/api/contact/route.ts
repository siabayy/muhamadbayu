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

async function fetchWithTimeout(
  url: string,
  options: RequestInit,
  timeoutMs: number
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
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
  const recipientEmail = (
    process.env.CONTACT_RECIPIENT_EMAIL || TARGET_EMAIL
  ).trim();

  // 1. Direct Gmail SMTP (Recommended for Vercel: instant, zero third-party activation)
  if (gmailPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        connectionTimeout: 8000,
        greetingTimeout: 8000,
        socketTimeout: 10000,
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
          error:
            "Gmail SMTP authentication failed. Please check GMAIL_APP_PASSWORD in Vercel.",
        },
        { status: 500 }
      );
    }
  }

  // 2. Resend API (Optional alternative)
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    try {
      const resendRes = await fetchWithTimeout(
        "https://api.resend.com/emails",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from:
              process.env.RESEND_FROM_EMAIL ||
              "Portfolio <onboarding@resend.dev>",
            to: [recipientEmail],
            reply_to: email,
            subject: `[Monopoly Portfolio] Direct Message from ${name}`,
            text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
          }),
        },
        9000
      );

      if (resendRes.ok) {
        return Response.json({ ok: true, provider: "resend" });
      }
    } catch (err) {
      console.error("Resend send failed:", err);
    }
  }

  // 3. Web3Forms API (Optional alternative)
  const web3Key = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  if (web3Key) {
    try {
      const w3Res = await fetchWithTimeout(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: web3Key,
            name,
            email,
            subject: `[Monopoly Portfolio] Direct Message from ${name}`,
            message,
          }),
        },
        9000
      );
      const w3Data = (await w3Res.json().catch(() => ({}))) as {
        success?: boolean;
      };
      if (w3Res.ok && w3Data.success) {
        return Response.json({ ok: true, provider: "web3forms" });
      }
    } catch (err) {
      console.error("Web3Forms send failed:", err);
    }
  }

  // 4. Server-side FormSubmit proxy (avoids browser CORS / tracking-blocker issues)
  const formTarget = (
    process.env.FORMSUBMIT_ID ||
    process.env.NEXT_PUBLIC_FORMSUBMIT_ID ||
    recipientEmail
  ).trim();
  const originHeader =
    request.headers.get("origin") || "https://muhamadbayu.vercel.app";
  const refererHeader =
    request.headers.get("referer") || `${originHeader}/`;

  try {
    const fsRes = await fetchWithTimeout(
      `https://formsubmit.co/ajax/${encodeURIComponent(formTarget)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: originHeader,
          Referer: refererHeader,
        },
        body: JSON.stringify({
          name,
          email,
          _replyto: email,
          _subject: `[Monopoly Portfolio] Direct Message from ${name}`,
          _template: "table",
          message,
        }),
      },
      15000
    );

    const fsData = (await fsRes.json().catch(() => ({}))) as {
      success?: string | boolean;
      message?: string;
    };

    if (fsRes.ok && (fsData.success === "true" || fsData.success === true)) {
      return Response.json({ ok: true, provider: "formsubmit" });
    }

    if (
      typeof fsData.message === "string" &&
      fsData.message.toLowerCase().includes("activat")
    ) {
      return Response.json({
        ok: false,
        needsActivation: true,
        message: fsData.message,
      });
    }

    return Response.json({
      ok: false,
      error:
        fsData.message ||
        "Direct mail server is not configured yet (set GMAIL_APP_PASSWORD in Vercel or activate the latest FormSubmit email).",
    });
  } catch (err) {
    console.error("Server FormSubmit proxy failed:", err);
    return Response.json({
      ok: false,
      error:
        "Email service timed out. Set GMAIL_APP_PASSWORD in Vercel for instant delivery, or use the Email App button below.",
    });
  }
}
