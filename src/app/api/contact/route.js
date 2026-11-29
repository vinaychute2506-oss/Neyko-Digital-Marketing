import { NextResponse } from "next/server";
import { z } from "zod";
import { insertLead, hashClientIp } from "@/lib/supabaseServer";
import { checkRateLimit } from "@/lib/rateLimiter";
import { processOutboxBatch } from "@/lib/outboxWorker";

// Strict Zod schema for Contact Form leads
const ContactLeadSchema = z.object({
  name: z.string({ required_error: "Full Name is required." })
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(100, "Name cannot exceed 100 characters."),
  
  email: z.string({ required_error: "Corporate Email is required." })
    .trim()
    .min(5, "Email is too short.")
    .max(255, "Email cannot exceed 255 characters.")
    .email("Please provide a valid corporate email address.")
    .toLowerCase(),
  
  company: z.string({ required_error: "Company Name is required." })
    .trim()
    .min(2, "Company name must be at least 2 characters.")
    .max(100, "Company name cannot exceed 100 characters."),
  
  website: z.string()
    .trim()
    .max(255, "Website URL cannot exceed 255 characters.")
    .optional()
    .nullable()
    .refine((val) => {
      if (!val || val === "") return true;
      try {
        const u = new URL(val);
        return u.protocol === "http:" || u.protocol === "https:";
      } catch {
        return false;
      }
    }, "Website must be a valid HTTP or HTTPS URL."),
  
  industry: z.enum([
    "e-commerce", "hospitality", "real-estate", "education", 
    "healthcare", "fashion", "restaurants", "startups", "professional-services"
  ], { errorMap: () => ({ message: "Please select a valid industry sector." }) }),
  
  service: z.enum([
    "ai-marketing", "social-media", "performance-ads", "ai-content", 
    "branding", "website", "automation", "not-sure"
  ], { errorMap: () => ({ message: "Please select a valid service required." }) }),
  
  budget: z.enum([
    "Under ₹50K", "₹50K–₹1L", "₹1L–₹3L", "₹3L–₹5L", "₹5L+"
  ], { errorMap: () => ({ message: "Please select a valid monthly budget tier." }) }),
  
  goal: z.enum([
    "leads", "sales", "footfall", "brand", "creative"
  ], { errorMap: () => ({ message: "Please select a valid primary objective." }) }),

  // Honeypot field: must be empty
  _hp_company: z.string().max(0, "Automated submission detected.").optional().nullable()
});

export async function POST(request) {
  // 1. Safe JSON parsing
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, code: "MALFORMED_JSON", message: "Invalid JSON payload received." },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { success: false, code: "INVALID_BODY", message: "Request body must be a valid JSON object." },
      { status: 400 }
    );
  }

  // 2. Anti-Abuse Honeypot check
  if (body._hp_company && typeof body._hp_company === "string" && body._hp_company.trim().length > 0) {
    console.warn("[api/contact] Bot submission trapped via honeypot.");
    return NextResponse.json(
      { success: false, code: "BOT_DETECTED", message: "Automated submission rejected." },
      { status: 400 }
    );
  }

  // 3. Client IP extraction and rate-limit check (Shared PostgreSQL atomic + dev fallback)
  const forwardedFor = request.headers.get("x-forwarded-for");
  const rawIp = forwardedFor ? forwardedFor.split(",")[0].trim() : (request.headers.get("x-real-ip") || "127.0.0.1");
  const ipHash = hashClientIp(rawIp);

  const rateCheck = await checkRateLimit(ipHash);
  if (!rateCheck.allowed) {
    if (rateCheck.code === "RATE_LIMIT_UNAVAILABLE") {
      return NextResponse.json(
        {
          success: false,
          code: "RATE_LIMIT_UNAVAILABLE",
          message: "Rate limit verification is temporarily unavailable. Please try again shortly."
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        code: "RATE_LIMIT_EXCEEDED",
        message: "Too many submission attempts. Please wait before submitting another inquiry."
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(Math.ceil(rateCheck.resetMs / 1000))
        }
      }
    );
  }

  // 4. Server-Side Schema Validation with Zod
  const validationResult = ContactLeadSchema.safeParse(body);
  if (!validationResult.success) {
    const formattedErrors = {};
    for (const issue of validationResult.error.issues) {
      const field = issue.path[0] || "form";
      formattedErrors[field] = issue.message;
    }

    return NextResponse.json(
      {
        success: false,
        code: "VALIDATION_ERROR",
        message: "Form validation failed. Please check your submitted parameters.",
        errors: formattedErrors
      },
      { status: 400 }
    );
  }

  const validData = validationResult.data;

  // 5. Input Normalization without destructive character manipulation
  const leadRecord = {
    submission_type: "contact_form",
    full_name: validData.name.trim(),
    email: validData.email.trim().toLowerCase(),
    company: validData.company.trim(),
    website: validData.website && validData.website.trim() !== "" ? validData.website.trim() : null,
    industry: validData.industry,
    service_interest: validData.service,
    budget_tier: validData.budget,
    primary_goal: validData.goal,
    ip_hash: ipHash,
    user_agent: request.headers.get("user-agent")?.slice(0, 500) || "unknown",
    metadata: {
      origin: "contact_form",
      submitted_at: new Date().toISOString()
    }
  };

  // 6. Durable Supabase Persistence (Outbox jobs created atomically by PostgreSQL trigger 20261124000003)
  const persistenceResult = await insertLead(leadRecord);

  if (!persistenceResult.success) {
    if (persistenceResult.code === "DATABASE_UNAVAILABLE") {
      return NextResponse.json(
        {
          success: false,
          code: "DATABASE_UNAVAILABLE",
          message: "Lead persistence service is currently unconfigured. Please email us directly."
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        code: persistenceResult.code || "PERSISTENCE_FAILED",
        message: "We encountered an operational error persisting your details. Please try again or reach out directly."
      },
      { status: 500 }
    );
  }

  // 7. Opportunistic worker sweep: attempt immediate delivery without blocking lead response
  // If worker fails or network drops, outbox job remains safely queued for scheduled cron retry
  processOutboxBatch({
    limit: 2,
    workerId: `api_inline_${Date.now()}`,
    allowMock: Boolean(persistenceResult.isTestMock)
  }).catch(err => {
    console.warn("[api/contact] Opportunistic outbox worker sweep warning:", err);
  });

  // 8. Success: Guaranteed durable persistence confirmed with real UUID
  return NextResponse.json(
    {
      success: true,
      leadId: persistenceResult.leadId,
      isTestMock: Boolean(persistenceResult.isTestMock),
      message: "Parameters captured. Your strategic audit inquiry has been securely persisted."
    },
    { status: 200 }
  );
}
