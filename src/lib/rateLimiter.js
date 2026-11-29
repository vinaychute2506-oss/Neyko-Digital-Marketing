import { isSupabaseConfigured } from "./supabaseServer.js";

/**
 * Shared Production Rate Limiter Module
 * 
 * Supports atomic, distributed rate limiting via PostgreSQL stored procedure 
 * `check_and_increment_rate_limit`, with a clearly-labelled in-memory development fallback
 * for local environments where remote database credentials are not present.
 */

const RATE_LIMIT_WINDOW_SECONDS = 900; // 15 minutes
const RATE_LIMIT_WINDOW_MS = RATE_LIMIT_WINDOW_SECONDS * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

// In-memory sliding window cache (Strictly development / mock test fallback)
const devMemoryStore = new Map();

/**
 * Evaluates whether an IP hash is within the development in-memory rate limit.
 * 
 * @param {string} ipHash - Salted SHA-256 hash of submitter IP
 * @returns {{ allowed: boolean, remaining: number, resetMs: number, isDevFallback: boolean }}
 */
export function checkDevRateLimit(ipHash) {
  const now = Date.now();
  const entry = devMemoryStore.get(ipHash);

  if (!entry || now > entry.resetAt) {
    devMemoryStore.set(ipHash, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS
    });

    return {
      allowed: true,
      remaining: RATE_LIMIT_MAX_REQUESTS - 1,
      resetMs: RATE_LIMIT_WINDOW_MS,
      isDevFallback: true
    };
  }

  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return {
      allowed: false,
      remaining: 0,
      resetMs: Math.max(0, entry.resetAt - now),
      isDevFallback: true
    };
  }

  entry.count += 1;
  return {
    allowed: true,
    remaining: RATE_LIMIT_MAX_REQUESTS - entry.count,
    resetMs: Math.max(0, entry.resetAt - now),
    isDevFallback: true
  };
}

/**
 * Evaluates rate limit using the shared PostgreSQL atomic stored procedure,
 * or safely delegates to development fallback when database is unconfigured.
 * 
 * @param {string} ipHash - Salted SHA-256 hash of submitter IP
 * @param {Object} [options]
 * @param {boolean} [options.allowDevFallback=true] - Allows dev fallback when DB is unconfigured
 * @returns {Promise<{ allowed: boolean, remaining: number, resetMs: number, isDevFallback: boolean, code?: string, error?: string }>}
 */
export async function checkRateLimit(ipHash, options = {}) {
  const configured = isSupabaseConfigured();

  if (!configured) {
    if (options.allowDevFallback !== false || process.env.TEST_PERSISTENCE_MOCK === "true") {
      return checkDevRateLimit(ipHash);
    }
    return {
      allowed: false,
      code: "RATE_LIMIT_UNAVAILABLE",
      remaining: 0,
      resetMs: 0,
      isDevFallback: false,
      error: "Rate limiting service is unconfigured."
    };
  }

  const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL).replace(/\/$/, "");
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  try {
    const endpoint = `${supabaseUrl}/rest/v1/rpc/check_and_increment_rate_limit`;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "apikey": serviceKey,
        "Authorization": `Bearer ${serviceKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        p_ip_hash: ipHash,
        p_window_seconds: RATE_LIMIT_WINDOW_SECONDS,
        p_max_requests: RATE_LIMIT_MAX_REQUESTS
      }),
      signal: AbortSignal.timeout(5000)
    });

    if (!response.ok) {
      console.error("[rateLimiter] PostgreSQL atomic rate limit check failed:", await response.text());
      return {
        allowed: false,
        code: "RATE_LIMIT_UNAVAILABLE",
        remaining: 0,
        resetMs: 0,
        isDevFallback: false,
        error: "Rate limiting service returned an error."
      };
    }

    const rows = await response.json();
    if (!Array.isArray(rows) || rows.length === 0) {
      return {
        allowed: false,
        code: "RATE_LIMIT_UNAVAILABLE",
        remaining: 0,
        resetMs: 0,
        isDevFallback: false,
        error: "Rate limiting procedure returned empty result."
      };
    }

    const result = rows[0];
    const resetAtTime = new Date(result.reset_at).getTime();
    const resetMs = Math.max(0, resetAtTime - Date.now());

    return {
      allowed: Boolean(result.allowed),
      remaining: Number(result.remaining) || 0,
      resetMs,
      isDevFallback: false
    };
  } catch (err) {
    console.error("[rateLimiter] Network/Fetch exception during rate limit check:", err);
    return {
      allowed: false,
      code: "RATE_LIMIT_UNAVAILABLE",
      remaining: 0,
      resetMs: 0,
      isDevFallback: false,
      error: "Connection to rate limiting service timed out or failed."
    };
  }
}

/**
 * Resets the in-memory cache (Useful for automated test suites).
 */
export function resetDevRateLimiter() {
  devMemoryStore.clear();
}
