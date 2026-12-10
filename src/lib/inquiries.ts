import { createHash, randomUUID } from "node:crypto";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

import type { ContactInput } from "@/lib/validation";

export interface StoredInquiry extends Omit<ContactInput, "consent" | "companyWebsite"> {
  id: string;
  receivedAt: string;
  ipHash: string;
  userAgent: string;
}

export interface PersistResult {
  stored: boolean;
  channel: "postgres" | "file" | "none";
  error?: string;
}

/**
 * Hash the client IP so abuse can be traced without retaining an address.
 * Raw IPs are never written to storage or included in emails.
 */
export function hashIp(ip: string): string {
  const salt = process.env.CONTACT_HASH_SALT ?? "clotab-contact";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 32);
}

export function buildInquiry(
  input: ContactInput,
  context: { ip: string; userAgent: string },
): StoredInquiry {
  return {
    id: randomUUID(),
    receivedAt: new Date().toISOString(),
    firstName: input.firstName,
    lastName: input.lastName,
    email: input.email,
    phone: input.phone,
    service: input.service,
    timeline: input.timeline,
    message: input.message,
    ipHash: hashIp(context.ip),
    userAgent: context.userAgent.slice(0, 300),
  };
}

/**
 * Persist an inquiry.
 *
 * 1. If DATABASE_URL is set, insert into `contact_inquiries` (schema in db/schema.sql).
 * 2. Otherwise append to .data/inquiries.jsonl — a durable local store for a
 *    single-instance deployment or self-hosted container.
 *
 * Failures are reported, never hidden: the API only claims successful delivery
 * when at least one store accepted the record.
 */
export async function persistInquiry(inquiry: StoredInquiry): Promise<PersistResult> {
  const databaseUrl = process.env.DATABASE_URL;

  if (databaseUrl) {
    try {
      const { default: postgres } = await import("postgres");
      const sql = postgres(databaseUrl, { max: 1, idle_timeout: 5, connect_timeout: 10 });
      try {
        await sql`
          insert into contact_inquiries (
            id, received_at, first_name, last_name, email, phone,
            service, timeline, message, ip_hash, user_agent
          ) values (
            ${inquiry.id}, ${inquiry.receivedAt}, ${inquiry.firstName}, ${inquiry.lastName},
            ${inquiry.email}, ${inquiry.phone}, ${inquiry.service ?? null},
            ${inquiry.timeline ?? null}, ${inquiry.message}, ${inquiry.ipHash},
            ${inquiry.userAgent}
          )
        `;
      } finally {
        await sql.end({ timeout: 5 });
      }
      return { stored: true, channel: "postgres" };
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown database error";
      console.error("[contact] database persistence failed:", message);
      // Fall through to the file store so an inquiry is not lost.
    }
  }

  try {
    const dir = path.join(process.cwd(), ".data");
    await mkdir(dir, { recursive: true });
    await appendFile(
      path.join(dir, "inquiries.jsonl"),
      `${JSON.stringify(inquiry)}\n`,
      "utf8",
    );
    return { stored: true, channel: "file" };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown filesystem error";
    console.error("[contact] local persistence failed:", message);
    return { stored: false, channel: "none", error: message };
  }
}
