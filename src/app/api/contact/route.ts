import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

type ContactPayload = {
  name?: string;
  email?: string;
  /** optional: the home page consultation form sends it */
  phone?: string;
  company?: string;
  website?: string;
  service?: string;
  budget?: string;
  message?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const URL_RE   = /^(https?:\/\/)?[^\s.]+\.\S{2,}$/i;
const PHONE_RE = /^[+()\d\s.-]{7,25}$/;

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function validate(p: ContactPayload) {
  const errors: Record<string, string> = {};
  const name = (p.name ?? "").trim();
  const email = (p.email ?? "").trim();
  const message = (p.message ?? "").trim();
  const website = (p.website ?? "").trim();
  const phone = (p.phone ?? "").trim();

  if (!name) errors.name = "Full name is required.";
  else if (name.length < 2) errors.name = "Name must be at least 2 characters.";
  else if (name.length > 80) errors.name = "Name is too long.";

  if (!email) errors.email = "Email is required.";
  else if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email.";
  else if (email.length > 120) errors.email = "Email is too long.";

  if (!message) errors.message = "Please tell us about your goals.";
  else if (message.length < 10) errors.message = "Please add a bit more detail (10+ characters).";
  else if (message.length > 4000) errors.message = "Message is too long (4000 character limit).";

  if (phone && !PHONE_RE.test(phone)) errors.phone = "Please enter a valid phone number.";

  if (website && !URL_RE.test(website)) errors.website = "Please enter a valid website URL.";

  return errors;
}

const SITE_URL = "https://www.rizingmetrics.com";
const LOGO_LIGHT = `${SITE_URL}/logo-white.svg`;

function buildHtml(p: Required<ContactPayload>, meta: { ip: string; ua: string; ts: string }) {
  const safe = {
    name: escapeHtml(p.name),
    email: escapeHtml(p.email),
    phone: escapeHtml(p.phone || "-"),
    company: escapeHtml(p.company || "-"),
    website: escapeHtml(p.website || "-"),
    service: escapeHtml(p.service || "-"),
    budget: escapeHtml(p.budget || "-"),
    message: escapeHtml(p.message).replace(/\n/g, "<br />"),
    ip: escapeHtml(meta.ip),
    ua: escapeHtml(meta.ua),
    ts: escapeHtml(meta.ts),
  };

  const websiteHref = p.website
    ? (p.website.startsWith("http") ? p.website : "https://" + p.website)
    : "";
  const websiteLink = p.website
    ? `<a href="${escapeHtml(websiteHref)}" style="color:#FD5E02;text-decoration:none;font-weight:600;">${safe.website}</a>`
    : `<span style="color:#A8A39B;">-</span>`;

  const firstName = escapeHtml((p.name.split(" ")[0] || p.name).trim());
  const replySubject = encodeURIComponent(`Re: Your AI Visibility Audit Request`);
  const preheaderBits = [p.service, p.budget].filter(Boolean).join(" · ");
  const preheader = `${firstName} just requested an AI Visibility audit${preheaderBits ? ` - ${preheaderBits}` : ""}.`;

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<meta name="color-scheme" content="light" />
<meta name="supported-color-schemes" content="light" />
<title>New AI Visibility Audit Request</title>
</head>
<body style="margin:0;padding:0;background:#F1F2F4;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0F0F0F;-webkit-font-smoothing:antialiased;">
  <!-- Preheader (hidden inbox preview) -->
  <div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;color:#F1F2F4;">${escapeHtml(preheader)}</div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F1F2F4;padding:40px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;width:100%;background:#FFFFFF;border-radius:20px;overflow:hidden;box-shadow:0 1px 2px rgba(15,15,15,0.04),0 8px 30px rgba(15,15,15,0.06);">

          <!-- Header: brand teal w/ logo + status pill -->
          <tr>
            <td style="background-color:#161616;background-image:linear-gradient(135deg,#161616 0%,#012530 100%);padding:36px 36px 32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td valign="middle">
                    <a href="${SITE_URL}" style="text-decoration:none;display:inline-block;">
                      <img src="${LOGO_LIGHT}" alt="Rizing Metrics" width="148" height="47" style="display:block;border:0;outline:none;text-decoration:none;width:148px;height:auto;" />
                    </a>
                  </td>
                  <td valign="middle" align="right">
                    <span style="display:inline-block;font-size:10px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;background:rgba(253,94,2,0.18);color:#FFB07A;padding:7px 14px;border-radius:999px;border:1px solid rgba(253,94,2,0.35);">● New Lead</span>
                  </td>
                </tr>
              </table>

              <div style="font-family:Georgia,'Times New Roman',serif;font-size:13px;font-style:italic;color:rgba(245,240,232,0.7);margin-top:32px;letter-spacing:0.02em;">A new audit request just landed -</div>
              <h1 style="margin:6px 0 0;font-size:26px;font-weight:600;line-height:1.18;color:#F5F0E8;letter-spacing:-0.02em;">From <span style="color:#FD5E02;">${safe.name}</span></h1>
              <div style="font-size:13px;color:rgba(245,240,232,0.6);margin-top:10px;">${safe.ts}</div>
            </td>
          </tr>

          <!-- Quick reply CTA, top of fold -->
          <tr>
            <td style="padding:28px 36px 4px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td>
                    <a href="mailto:${safe.email}?subject=${replySubject}"
                       style="display:inline-block;background:#FD5E02;color:#FFFFFF;font-weight:600;font-size:14px;padding:13px 24px;border-radius:999px;text-decoration:none;letter-spacing:-0.01em;">
                      Reply to ${firstName} →
                    </a>
                    ${p.website ? `<a href="${escapeHtml(websiteHref)}" style="display:inline-block;margin-left:8px;color:#0F0F0F;font-weight:500;font-size:14px;padding:13px 22px;border-radius:999px;text-decoration:none;border:1px solid #E6E1D9;">Visit site</a>` : ""}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Contact card -->
          <tr>
            <td style="padding:28px 36px 4px;">
              <div style="font-size:10px;font-weight:600;letter-spacing:1.8px;text-transform:uppercase;color:#71717A;margin-bottom:14px;">- Contact</div>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F1F2F4;border-radius:14px;">
                <tr>
                  <td style="padding:18px 20px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td style="padding:7px 0;font-size:12px;color:#71717A;width:110px;letter-spacing:0.02em;">Name</td>
                        <td style="padding:7px 0;font-size:14px;font-weight:600;color:#0F0F0F;">${safe.name}</td>
                      </tr>
                      <tr>
                        <td style="padding:7px 0;font-size:12px;color:#71717A;letter-spacing:0.02em;">Email</td>
                        <td style="padding:7px 0;font-size:14px;"><a href="mailto:${safe.email}" style="color:#FD5E02;text-decoration:none;font-weight:600;">${safe.email}</a></td>
                      </tr>
                      <tr>
                        <td style="padding:7px 0;font-size:12px;color:#71717A;letter-spacing:0.02em;">Phone</td>
                        <td style="padding:7px 0;font-size:14px;font-weight:${p.phone ? "600" : "400"};color:${p.phone ? "#0F0F0F" : "#A8A39B"};">${safe.phone}</td>
                      </tr>
                      <tr>
                        <td style="padding:7px 0;font-size:12px;color:#71717A;letter-spacing:0.02em;">Company</td>
                        <td style="padding:7px 0;font-size:14px;font-weight:${p.company ? "600" : "400"};color:${p.company ? "#0F0F0F" : "#A8A39B"};">${safe.company}</td>
                      </tr>
                      <tr>
                        <td style="padding:7px 0;font-size:12px;color:#71717A;letter-spacing:0.02em;">Website</td>
                        <td style="padding:7px 0;font-size:14px;">${websiteLink}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Project pills -->
          <tr>
            <td style="padding:24px 36px 4px;">
              <div style="font-size:10px;font-weight:600;letter-spacing:1.8px;text-transform:uppercase;color:#71717A;margin-bottom:14px;">- Project</div>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td width="50%" valign="top" style="padding-right:6px;">
                    <div style="background:#FFF7F0;border:1px solid rgba(253,94,2,0.22);border-radius:14px;padding:16px 18px;">
                      <div style="font-size:10px;font-weight:600;letter-spacing:1.6px;text-transform:uppercase;color:#B84200;margin-bottom:6px;">Service</div>
                      <div style="font-size:15px;font-weight:600;color:#0F0F0F;letter-spacing:-0.01em;line-height:1.3;">${safe.service}</div>
                    </div>
                  </td>
                  <td width="50%" valign="top" style="padding-left:6px;">
                    <div style="background:#F0F6F8;border:1px solid rgba(22,22,22,0.18);border-radius:14px;padding:16px 18px;">
                      <div style="font-size:10px;font-weight:600;letter-spacing:1.6px;text-transform:uppercase;color:#161616;margin-bottom:6px;">Budget</div>
                      <div style="font-size:15px;font-weight:600;color:#0F0F0F;letter-spacing:-0.01em;line-height:1.3;">${safe.budget}</div>
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Message blockquote -->
          <tr>
            <td style="padding:24px 36px 4px;">
              <div style="font-size:10px;font-weight:600;letter-spacing:1.8px;text-transform:uppercase;color:#71717A;margin-bottom:14px;">- Goals &amp; Message</div>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#FFFFFF;border:1px solid #E6E1D9;border-radius:14px;">
                <tr>
                  <td style="padding:0;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td width="4" style="background:#FD5E02;border-top-left-radius:14px;border-bottom-left-radius:14px;font-size:0;line-height:0;">&nbsp;</td>
                        <td style="padding:20px 22px;font-family:Georgia,'Times New Roman',serif;font-size:15px;line-height:1.65;color:#0F0F0F;">${safe.message}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Meta -->
          <tr>
            <td style="padding:28px 36px 32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px dashed #E6E1D9;">
                <tr>
                  <td style="padding-top:18px;font-size:11px;color:#A8A39B;line-height:1.7;letter-spacing:0.02em;">
                    <div><span style="color:#71717A;font-weight:600;">Submitted&nbsp;·</span> ${safe.ts}</div>
                    <div><span style="color:#71717A;font-weight:600;">IP&nbsp;·</span> ${safe.ip}</div>
                    <div style="word-break:break-all;"><span style="color:#71717A;font-weight:600;">UA&nbsp;·</span> ${safe.ua}</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer: brand teal w/ logo -->
          <tr>
            <td style="background:#161616;padding:32px 36px;text-align:center;">
              <a href="${SITE_URL}" style="text-decoration:none;display:inline-block;">
                <img src="${LOGO_LIGHT}" alt="Rizing Metrics" width="120" height="38" style="display:inline-block;border:0;outline:none;text-decoration:none;width:120px;height:auto;" />
              </a>
              <div style="font-size:12px;color:rgba(245,240,232,0.6);margin-top:14px;letter-spacing:0.04em;">AI Visibility &middot; SEO &middot; AEO &amp; GEO</div>
              <div style="font-size:11px;color:rgba(245,240,232,0.4);margin-top:8px;">This is an automated notification from <a href="${SITE_URL}/contact" style="color:rgba(245,240,232,0.7);text-decoration:underline;">your contact form</a>.</div>
            </td>
          </tr>

        </table>

        <div style="font-size:11px;color:#A8A39B;margin-top:16px;letter-spacing:0.04em;">© ${new Date().getFullYear()} Rizing Metrics &middot; <a href="${SITE_URL}" style="color:#71717A;text-decoration:none;">rizingmetrics.com</a></div>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildText(p: Required<ContactPayload>, meta: { ip: string; ua: string; ts: string }) {
  return `NEW AI VISIBILITY AUDIT REQUEST
================================

Submitted: ${meta.ts}

CONTACT
-------
Name:     ${p.name}
Email:    ${p.email}
Phone:    ${p.phone || "-"}
Company:  ${p.company || "-"}
Website:  ${p.website || "-"}

PROJECT
-------
Service:  ${p.service || "-"}
Budget:   ${p.budget || "-"}

GOALS & MESSAGE
---------------
${p.message}

META
----
IP:         ${meta.ip}
User Agent: ${meta.ua}
`;
}

function clientIp(req: NextRequest): string {
  const p = req.headers.get("x-vercel-forwarded-for") ?? req.headers.get("x-real-ip");
  return p ? p.split(",")[0].trim() : "unknown";
}

export async function POST(req: NextRequest) {
  // Speed bump against scripted floods (in-memory, per instance; see lib/rate-limit.ts).
  const limited = rateLimit(`contact:${clientIp(req)}`, { limit: 5, windowMs: 10 * 60_000 });
  if (!limited.ok) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429, headers: { "retry-after": String(limited.retryAfterSec) } },
    );
  }

  let body: ContactPayload & { hp?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // Honeypot: the forms include a hidden "hp" field real visitors never fill in.
  // Bots do. Pretend success so they get no signal, and send nothing.
  if (typeof body.hp === "string" && body.hp.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const errors = validate(body);
  if (Object.keys(errors).length) {
    return NextResponse.json({ error: "Validation failed", fieldErrors: errors }, { status: 400 });
  }

  const apiKey    = process.env.RESEND_API_KEY;
  // The Resend sandbox sender is for local development only; in production
  // CONTACT_FROM must be an address on a verified domain.
  const fromEmail =
    process.env.CONTACT_FROM ||
    (process.env.NODE_ENV === "production" ? "" : "Rizing Metrics <onboarding@resend.dev>");

  if (!apiKey || !fromEmail) {
    console.error("Contact email is not configured: set RESEND_API_KEY and CONTACT_FROM.");
    return NextResponse.json(
      { error: "Email is not configured. Please contact us another way." },
      { status: 503 },
    );
  }

  const recipients = ["support@rizingmetrics.com", "tech@rizingmetrics.com"];

  const fwd = req.headers.get("x-forwarded-for") || "";
  const ip = fwd.split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  const ua = req.headers.get("user-agent") || "unknown";
  const ts = new Date().toLocaleString("en-US", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "UTC",
  }) + " UTC";

  const payload: Required<ContactPayload> = {
    name: body.name!.trim(),
    email: body.email!.trim(),
    phone: (body.phone ?? "").trim(),
    company: (body.company ?? "").trim(),
    website: (body.website ?? "").trim(),
    service: (body.service ?? "").trim(),
    budget: (body.budget ?? "").trim(),
    message: body.message!.trim(),
  };

  const html = buildHtml(payload, { ip, ua, ts });
  const text = buildText(payload, { ip, ua, ts });

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: recipients,
      replyTo: `${payload.name} <${payload.email}>`,
      subject: `New Audit Request: ${payload.name}${payload.company ? ` (${payload.company})` : ""}`,
      text,
      html,
    });
    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ error: "Failed to send email. Please try again later." }, { status: 502 });
    }
  } catch (err) {
    console.error("Contact email send failed:", err);
    return NextResponse.json({ error: "Failed to send email. Please try again later." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
