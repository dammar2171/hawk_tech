import "server-only";

type HeaderSource = {
  get(name: string): string | null;
};

/**
 * Resolve the client IP in a way that is not trivially spoofable.
 *
 * We ignore the left-most `x-forwarded-for` entry because the client controls
 * it. Instead we prefer headers set by the platform edge (`x-real-ip`,
 * `cf-connecting-ip`) and fall back to the right-most `x-forwarded-for` value,
 * which is appended by the closest trusted proxy.
 */
export function getClientIp(headers: HeaderSource): string {
  const realIp = headers.get("x-real-ip");
  if (realIp?.trim()) return realIp.trim();

  const cfIp = headers.get("cf-connecting-ip");
  if (cfIp?.trim()) return cfIp.trim();

  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const parts = forwarded.split(",");
    const last = parts[parts.length - 1]?.trim();
    if (last) return last;
  }

  return "unknown";
}
