import "server-only";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const hasUpstashConfig =
  Boolean(process.env.UPSTASH_REDIS_REST_URL) &&
  Boolean(process.env.UPSTASH_REDIS_REST_TOKEN);

const enquiryLimiter = hasUpstashConfig
  ? new Ratelimit({
      redis: Redis.fromEnv(),
      limiter: Ratelimit.slidingWindow(3, "10 m"),
      prefix: "ratelimit:enquiry",
      analytics: true,
      timeout: 2000,
    })
  : null;

export type RateLimitResult = {
  success: boolean;
  remaining: number;
  reset: number;
};

/**
 * Check the enquiry rate limit for an identifier (client IP).
 *
 * Fails open: if Upstash is not configured or errors, the request is allowed so
 * a cache outage never takes the contact form down. Failures are logged.
 */
export async function checkEnquiryRateLimit(
  identifier: string,
): Promise<RateLimitResult> {
  if (!enquiryLimiter) {
    return { success: true, remaining: Number.POSITIVE_INFINITY, reset: 0 };
  }

  try {
    const { success, remaining, reset } = await enquiryLimiter.limit(identifier);
    return { success, remaining, reset };
  } catch (error) {
    console.error(
      "[RateLimit] Upstash error, allowing request:",
      error instanceof Error ? error.message : error,
    );
    return { success: true, remaining: 0, reset: 0 };
  }
}
