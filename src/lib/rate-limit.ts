/**
 * Small in-process sliding-window rate limiter.
 *
 * Adequate for a single Node instance or a low-traffic deployment. On
 * multi-instance serverless platforms, replace the store with Redis or a
 * platform rate-limiting service — the interface stays the same.
 */

export interface RateLimitResult {
  ok: boolean;
  remaining: number;
  limit: number;
  retryAfterSeconds: number;
}

interface Bucket {
  hits: number[];
}

const buckets = new Map<string, Bucket>();
const MAX_KEYS = 5000;

function prune(now: number, windowMs: number) {
  for (const [key, bucket] of buckets) {
    bucket.hits = bucket.hits.filter((at) => now - at < windowMs);
    if (bucket.hits.length === 0) buckets.delete(key);
  }
}

export function rateLimit(
  key: string,
  options?: { limit?: number; windowMs?: number },
): RateLimitResult {
  const limit = options?.limit ?? Number(process.env.CONTACT_RATE_LIMIT_MAX ?? 5);
  const windowMs =
    options?.windowMs ?? Number(process.env.CONTACT_RATE_LIMIT_WINDOW_SECONDS ?? 600) * 1000;
  const now = Date.now();

  if (buckets.size > MAX_KEYS) prune(now, windowMs);

  const bucket = buckets.get(key) ?? { hits: [] };
  bucket.hits = bucket.hits.filter((at) => now - at < windowMs);

  const allowed = bucket.hits.length < limit;
  if (allowed) bucket.hits.push(now);
  buckets.set(key, bucket);

  const oldest = bucket.hits[0] ?? now;
  const retryAfterSeconds = Math.max(
    1,
    Math.ceil((windowMs - (now - oldest)) / 1000),
  );

  return {
    ok: allowed,
    remaining: Math.max(0, limit - bucket.hits.length),
    limit,
    retryAfterSeconds,
  };
}

/** Best-effort client identity for rate limiting behind a proxy. */
export function clientKey(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  const ip =
    forwarded?.split(",")[0]?.trim() ||
    headers.get("x-real-ip") ||
    headers.get("cf-connecting-ip") ||
    "unknown";
  return ip;
}
