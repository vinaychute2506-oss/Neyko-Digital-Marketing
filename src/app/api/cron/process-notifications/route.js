import { NextResponse } from "next/server";
import crypto from "crypto";
import { processOutboxBatch } from "@/lib/outboxWorker";

/**
 * Validates the CRON_SECRET authorization header using timing-safe comparison.
 * 
 * @param {Request} request 
 * @returns {boolean}
 */
function verifyCronAuth(request) {
  const configuredSecret = process.env.CRON_SECRET;

  if (!configuredSecret || configuredSecret.trim() === "") {
    // If no secret is configured, allow only in explicit local test environments
    return process.env.NODE_ENV !== "production" || process.env.TEST_PERSISTENCE_MOCK === "true";
  }

  const authHeader = request.headers.get("authorization");
  const providedToken = authHeader?.startsWith("Bearer ") 
    ? authHeader.slice(7).trim() 
    : (request.headers.get("x-cron-secret") || "").trim();

  if (!providedToken) {
    return false;
  }

  try {
    const a = Buffer.from(providedToken);
    const b = Buffer.from(configuredSecret.trim());
    if (a.length !== b.length) return false;
    return crypto.timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

/**
 * Read-only health check endpoint.
 * 
 * NOTE: Strictly read-only! Never claims or processes queue jobs.
 * Prevents search engine crawlers, link prefetchers, or ping monitors from mutating state.
 */
export async function GET() {
  return NextResponse.json({
    status: "ready",
    service: "outbox_worker_cron",
    processingMethod: "POST",
    timestamp: new Date().toISOString()
  });
}

/**
 * Primary state-changing queue execution endpoint.
 * 
 * Invoked periodically via HTTP POST by authenticated schedulers (e.g. Vercel Cron).
 * Protected by CRON_SECRET bearer token.
 */
export async function POST(request) {
  if (!verifyCronAuth(request)) {
    return NextResponse.json(
      { success: false, error: "Unauthorized: Invalid or missing cron secret." },
      { status: 401 }
    );
  }

  try {
    // Bounded batch execution (max 25 jobs per sweep)
    const summary = await processOutboxBatch({
      limit: 25,
      workerId: `cron_${Date.now()}`
    });

    return NextResponse.json({
      success: true,
      timestamp: new Date().toISOString(),
      summary: {
        processed: summary.processed,
        succeeded: summary.succeeded,
        failed: summary.failed
      }
    });
  } catch (err) {
    console.error("[cron/process-notifications] Exception during worker sweep:", err);
    return NextResponse.json(
      { success: false, error: "Worker sweep encountered an internal operational error." },
      { status: 500 }
    );
  }
}
