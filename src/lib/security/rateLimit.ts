interface RateLimitRecord {
  count: number;
  resetAt: number;
}

const cache = new Map<string, RateLimitRecord>();

export interface RateLimitOptions {
  limit?: number;
  windowMs?: number;
}

/**
 * Development/local fallback rate limiter.
 *
 * Production must use a distributed limiter (for example Upstash Redis)
 * before the application is deployed to multiple instances. This module is
 * intentionally kept as a small adapter so that the storage implementation
 * can be replaced without changing the API route.
 */
export function checkRateLimit(
  identifier: string,
  options: RateLimitOptions = {}
): { allowed: boolean; remaining: number; resetTime: number } {
  const limit = options.limit ?? 5;
  const windowMs = options.windowMs ?? 60 * 1000;
  const now = Date.now();
  const currentRecord = cache.get(identifier);

  if (!currentRecord || now >= currentRecord.resetAt) {
    const resetAt = now + windowMs;
    cache.set(identifier, { count: 1, resetAt });
    return { allowed: true, remaining: Math.max(0, limit - 1), resetTime: resetAt };
  }

  if (currentRecord.count >= limit) {
    return { allowed: false, remaining: 0, resetTime: currentRecord.resetAt };
  }

  currentRecord.count += 1;
  return {
    allowed: true,
    remaining: Math.max(0, limit - currentRecord.count),
    resetTime: currentRecord.resetAt,
  };
}
