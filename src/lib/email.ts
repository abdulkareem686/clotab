import type { StoredInquiry } from "@/lib/inquiries";
import { siteConfig } from "@/data/site";

const RESEND_ENDPOINT = "https://api.resend.com/emails";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function inquiryText(inquiry: StoredInquiry): string {
  return [
    `New project inquiry — ${siteConfig.name}`,
    "",
    `Name: ${inquiry.firstName} ${inquiry.lastName}`,
    `Email: ${inquiry.email}`,
    `Phone: ${inquiry.phone}`,
    `Service: ${inquiry.service ?? "Not specified"}`,
    `Timeline: ${inquiry.timeline ?? "Not specified"}`,
    `Received: ${inquiry.receivedAt}`,
    "",
    "Message:",
    inquiry.message,
    "",
    `Reference: ${inquiry.id}`,
  ].join("\n");
}

function inquiryHtml(inquiry: StoredInquiry): string {
  const row = (label: string, value: string) =>
    `<tr><td style="padding:6px 16px 6px 0;color:#6B6C80;font:14px/1.5 Arial,sans-serif;white-space:nowrap;vertical-align:top">${escapeHtml(
      label,
    )}</td><td style="padding:6px 0;color:#030303;font:14px/1.5 Arial,sans-serif">${escapeHtml(
      value,
    )}</td></tr>`;

  return `<!doctype html><html><body style="margin:0;padding:24px;background:#F8F9FF">
  <table role="presentation" width="100%" style="max-width:640px;margin:0 auto;background:#fff;border-radius:16px;border:1px solid #E7E8FA">
    <tr><td style="padding:24px 28px;border-bottom:1px solid #E7E8FA">
      <p style="margin:0;font:600 12px/1 Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#0A8F1C">Clotab · New inquiry</p>
    </td></tr>
    <tr><td style="padding:24px 28px">
      <table role="presentation" width="100%">
        ${row("Name", `${inquiry.firstName} ${inquiry.lastName}`)}
        ${row("Email", inquiry.email)}
        ${row("Phone", inquiry.phone)}
        ${row("Service", inquiry.service ?? "Not specified")}
        ${row("Timeline", inquiry.timeline ?? "Not specified")}
        ${row("Received", inquiry.receivedAt)}
      </table>
      <div style="margin-top:20px;padding:16px;background:#F8F9FF;border-radius:12px;color:#030303;font:15px/1.6 Arial,sans-serif;white-space:pre-wrap">${escapeHtml(
        inquiry.message,
      )}</div>
      <p style="margin:20px 0 0;color:#6B6C80;font:12px/1.5 Arial,sans-serif">Reference ${escapeHtml(
        inquiry.id,
      )}</p>
    </td></tr>
  </table>
</body></html>`;
}

export interface EmailResult {
  sent: boolean;
  skipped?: boolean;
  error?: string;
}

/**
 * Deliver the inquiry by transactional email (Resend REST API).
 * Returns `skipped` when no API key is configured — the caller must not report
 * success in that case unless another channel stored the inquiry.
 */
export async function sendInquiryEmail(inquiry: StoredInquiry): Promise<EmailResult> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return { sent: false, skipped: true };

  const to = process.env.CONTACT_INBOX ?? siteConfig.email;
  const from = process.env.CONTACT_FROM ?? "Clotab Website <no-reply@clotab.com>";

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: inquiry.email,
        subject: `New inquiry — ${inquiry.firstName} ${inquiry.lastName} (${inquiry.service ?? "general"})`,
        text: inquiryText(inquiry),
        html: inquiryHtml(inquiry),
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error("[contact] email delivery failed:", response.status, detail.slice(0, 400));
      return { sent: false, error: `Email provider responded ${response.status}` };
    }

    return { sent: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown email error";
    console.error("[contact] email delivery error:", message);
    return { sent: false, error: message };
  }
}

/** Optional CRM / automation webhook. */
export async function forwardToWebhook(inquiry: StoredInquiry): Promise<boolean> {
  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) return false;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(inquiry),
    });
    return response.ok;
  } catch (error) {
    console.error(
      "[contact] webhook forward failed:",
      error instanceof Error ? error.message : error,
    );
    return false;
  }
}
