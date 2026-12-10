import { NextResponse } from "next/server";

import { buildInquiry, persistInquiry } from "@/lib/inquiries";
import { forwardToWebhook, sendInquiryEmail } from "@/lib/email";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { contactSchema, fieldErrorsFrom, sanitiseText } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function tooMany(result: ReturnType<typeof rateLimit>) {
  return NextResponse.json(
    {
      ok: false,
      message:
        "Too many inquiries from this connection. Please wait a few minutes, or contact us directly by email or WhatsApp.",
    },
    {
      status: 429,
      headers: { "Retry-After": String(result.retryAfterSeconds) },
    },
  );
}

export async function POST(request: Request) {
  const limit = rateLimit(`contact:${clientKey(request.headers)}`);
  if (!limit.ok) return tooMany(limit);

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "The request could not be read. Please try again." },
      { status: 400 },
    );
  }

  if (typeof payload !== "object" || payload === null) {
    return NextResponse.json(
      { ok: false, message: "The request could not be read. Please try again." },
      { status: 400 },
    );
  }

  const raw = payload as Record<string, unknown>;

  // Honeypot: silently accept and discard obvious bot submissions.
  if (typeof raw.companyWebsite === "string" && raw.companyWebsite.trim().length > 0) {
    return NextResponse.json({ ok: true, reference: null });
  }

  const candidate = {
    firstName: sanitiseText(raw.firstName),
    lastName: sanitiseText(raw.lastName),
    email: sanitiseText(raw.email).toLowerCase(),
    phone: sanitiseText(raw.phone),
    service: raw.service === undefined || raw.service === "" ? undefined : sanitiseText(raw.service),
    timeline:
      raw.timeline === undefined || raw.timeline === "" ? undefined : sanitiseText(raw.timeline),
    message: sanitiseText(raw.message),
    consent: raw.consent === true,
  };

  const parsed = contactSchema.safeParse(candidate);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please check the highlighted fields and try again.",
        errors: fieldErrorsFrom(parsed.error),
      },
      { status: 422 },
    );
  }

  const inquiry = buildInquiry(parsed.data, {
    ip: clientKey(request.headers),
    userAgent: request.headers.get("user-agent") ?? "unknown",
  });

  const [persisted, email, webhook] = await Promise.all([
    persistInquiry(inquiry),
    sendInquiryEmail(inquiry),
    forwardToWebhook(inquiry),
  ]);

  const delivered = persisted.stored || email.sent || webhook;

  if (!delivered) {
    console.error("[contact] inquiry was not stored or delivered", {
      reference: inquiry.id,
      persistence: persisted.channel,
      persistenceError: persisted.error,
      emailError: email.error,
    });

    return NextResponse.json(
      {
        ok: false,
        message:
          "Your inquiry could not be delivered right now. Nothing was submitted — please try again shortly, or contact us directly by email or WhatsApp.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({
    ok: true,
    reference: inquiry.id,
    delivery: {
      stored: persisted.channel,
      emailed: email.sent,
      webhook,
    },
  });
}

export async function GET() {
  return NextResponse.json(
    { ok: false, message: "Use POST to submit an inquiry." },
    { status: 405, headers: { Allow: "POST" } },
  );
}
