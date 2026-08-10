interface RateLimitRecord {
  count: number;
  resetAt: number;
}

const cache = new Map<string, RateLimitRecord>();

export interface RateLimitOptions {
  limit?: number; // max requests per window
  windowMs?: number; // window size in milliseconds
}

export function checkRateLimit(
  identifier: string,
  options: RateLimitOptions = {}
): { allowed: boolean; remaining: number; resetTime: number } {
  const limit = options.limit || 5; // default 5 submissions
  const windowMs = options.windowMs || 60 * 1000; // default 1 minute window
  const now = Date.now();

  const currentRecord = cache.get(identifier);

  if (!currentRecord || now > currentRecord.resetAt) {
    const newRecord: RateLimitRecord = {
      count: 1,
      resetAt: now + windowMs,
    };
    cache.set(identifier, newRecord);
    return { allowed: true, remaining: limit - 1, resetTime: newRecord.resetAt };
  }

  if (currentRecord.count >= limit) {
    return { allowed: false, remaining: 0, resetTime: currentRecord.resetAt };
  }

  currentRecord.count += 1;
  cache.set(identifier, currentRecord);
  return { allowed: true, remaining: limit - currentRecord.count, resetTime: currentRecord.resetAt };
}

// Cleanup expired cache entries periodically
if (typeof setInterval !== 'undefined') {
  setInterval(() => {
    const now = Date.now();
    for (const [key, record] of cache.entries()) {
      if (now > record.resetAt) {
        cache.delete(key);
      }
    }
  }, 5 * 60 * 1000);
}
