import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validations/enquiry";
import { appendEnquiryToSheet } from "@/services/google-sheets.service";
import { checkEnquiryRateLimit } from "@/lib/rate-limit";
import { getClientIp } from "@/lib/request-ip";

// Runs on the default Node.js runtime, which googleapis requires. The `runtime`
// segment config is not allowed when Cache Components is enabled.

export async function POST(req: Request) {
  // 1. Rate limit by IP (spoof-resistant extraction)
  const ip = getClientIp(req.headers);
  const { success: allowed, reset } = await checkEnquiryRateLimit(ip);

  if (!allowed) {
    const retryAfter = Math.max(0, Math.ceil((reset - Date.now()) / 1000));
    return NextResponse.json(
      { ok: false, message: "Too many requests. Please try again later." },
      { status: 429, headers: { "Retry-After": String(retryAfter) } },
    );
  }

  // 2. Read the body safely
  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request." },
      { status: 400 },
    );
  }

  // 3. Validate (includes length limits)
  const parsed = enquirySchema.safeParse(payload);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0]);
      if (!errors[field]) errors[field] = issue.message;
    }
    return NextResponse.json(
      { ok: false, message: "Please check the form and try again.", errors },
      { status: 400 },
    );
  }

  // 4. Honeypot: pretend success so bots don't retry
  const { website, ...data } = parsed.data;
  if (website) return NextResponse.json({ ok: true });

  // 5. Save to Google Sheet
  try {
    await appendEnquiryToSheet(data);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(
      "[Enquiry] Failed to append to Google Sheet:",
      error instanceof Error ? error.message : error,
    );
    return NextResponse.json(
      { ok: false, message: "Could not send your enquiry. Please try again." },
      { status: 500 },
    );
  }
}