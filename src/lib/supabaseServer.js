import crypto from "crypto";

/**
 * Server-only Supabase Persistence Client
 * 
 * Interacts with Supabase PostgreSQL via the PostgREST API using native fetch.
 * Runs exclusively in Node.js server-side contexts (Route Handlers & Cron Workers).
 * 
 * SECURITY:
 * Never import this module into client components or browser code.
 * SUPABASE_SERVICE_ROLE_KEY must remain strictly server-side.
 */

// In-memory outbox store strictly for test harnesses and local mock runs
const testOutboxQueue = [];

export function resetTestOutboxQueue() {
  testOutboxQueue.length = 0;
}

export function getTestOutboxQueue() {
  return [...testOutboxQueue];
}

export function isSupabaseConfigured() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return Boolean(
    url && 
    url.trim() !== "" && 
    !url.includes("your-project-id") && 
    key && 
    key.trim() !== "" && 
    !key.includes("your-supabase-service-role")
  );
}

/**
 * Computes a salted SHA-256 hash of an IP address for privacy-preserving telemetry.
 * 
 * @param {string} ip - Client IP address
 * @returns {string} - Anonymized hex hash
 */
export function hashClientIp(ip) {
  if (!ip || typeof ip !== "string") return "unknown";
  const salt = process.env.RATE_LIMIT_HASH_SECRET || process.env.IP_HASH_SALT || "neyko-telemetry-salt-2026";
  return crypto.createHash("sha256").update(`${ip.trim()}:${salt}`).digest("hex");
}

/**
 * Persists a lead record into the public.leads table.
 * 
 * With migration 20261124000003, the PostgreSQL engine automatically enrolls
 * the required outbox notification jobs in the same transaction.
 * 
 * @param {Object} leadRecord - Structured lead attributes matching database schema
 * @param {Object} [options]
 * @param {boolean} [options.allowTestMock=false] - Explicit flag for automated test harness
 * @returns {Promise<{success: boolean, leadId?: string, data?: Object, code?: string, message: string, isTestMock?: boolean}>}
 */
export async function insertLead(leadRecord, options = {}) {
  const isConfigured = isSupabaseConfigured();

  // Test-only mock isolation: activated ONLY when explicitly enabled by test harness
  if (!isConfigured) {
    if (options.allowTestMock || process.env.TEST_PERSISTENCE_MOCK === "true") {
      const mockUuid = crypto.randomUUID();
      const mockData = {
        ...leadRecord,
        id: mockUuid,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      // In mock harness, simulate trigger behavior by automatically creating the 2 outbox jobs
      createNotificationJobs(mockData, { allowTestMock: true }).catch(() => {});

      return {
        success: true,
        leadId: mockUuid,
        data: mockData,
        isTestMock: true,
        message: "Lead persisted in test mock harness."
      };
    }

    return {
      success: false,
      code: "DATABASE_UNAVAILABLE",
      message: "Lead persistence service is not configured. Please contact the administrator directly."
    };
  }

  const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL).replace(/\/$/, "");
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  try {
    const endpoint = `${supabaseUrl}/rest/v1/leads`;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "apikey": serviceKey,
        "Authorization": `Bearer ${serviceKey}`,
        "Content-Type": "application/json",
        "Prefer": "return=representation"
      },
      body: JSON.stringify(leadRecord),
      signal: AbortSignal.timeout(8000)
    });

    if (!response.ok) {
      let errorDetails = "Unknown database error";
      try {
        const errJson = await response.json();
        errorDetails = errJson.message || errJson.details || JSON.stringify(errJson);
      } catch {
        errorDetails = await response.text();
      }

      console.error("[supabaseServer] PostgREST Insert Error:", {
        status: response.status,
        statusText: response.statusText,
        details: errorDetails
      });

      return {
        success: false,
        code: "PERSISTENCE_FAILED",
        message: "Failed to persist lead record in database."
      };
    }

    const insertedRows = await response.json();
    if (!Array.isArray(insertedRows) || insertedRows.length === 0 || !insertedRows[0]?.id) {
      console.error("[supabaseServer] Invalid PostgREST representation returned:", insertedRows);
      return {
        success: false,
        code: "INVALID_DB_RESPONSE",
        message: "Database accepted record but failed to return confirmation identifier."
      };
    }

    return {
      success: true,
      leadId: insertedRows[0].id,
      data: insertedRows[0],
      message: "Lead record successfully persisted."
    };
  } catch (err) {
    console.error("[supabaseServer] Network/Fetch Exception during lead insert:", err);
    return {
      success: false,
      code: "DB_CONNECTION_ERROR",
      message: "Database connection failed or timed out."
    };
  }
}

/**
 * Enrolls transactional notification jobs into the public.lead_notifications outbox.
 * (Note: When live trigger 20261124000003 is active in PostgreSQL, this is performed atomically by DB).
 * 
 * @param {Object} lead - Full persisted lead record including id
 * @param {Object} [options]
 * @param {boolean} [options.allowTestMock=false]
 * @returns {Promise<{success: boolean, jobsCreated: number, jobs?: Array, error?: string}>}
 */
export async function createNotificationJobs(lead, options = {}) {
  if (!lead?.id) {
    return { success: false, jobsCreated: 0, error: "Lead ID required to create notification jobs." };
  }

  const internalRecipient = process.env.LEAD_NOTIFICATION_RECIPIENT || "inbound-leads@neyko.com";
  const now = new Date().toISOString();

  const jobs = [
    {
      id: crypto.randomUUID(),
      lead_id: lead.id,
      notification_type: "internal_alert",
      recipient: internalRecipient,
      subject: `[Inbound Lead] ${lead.company || "Direct Individual"} - ${lead.service_interest || "General"}`,
      payload: lead,
      status: "pending",
      attempts: 0,
      max_attempts: 3,
      next_retry_at: now,
      idempotency_key: `${lead.id}:internal_alert`,
      claim_token: null,
      created_at: now,
      updated_at: now
    },
    {
      id: crypto.randomUUID(),
      lead_id: lead.id,
      notification_type: "visitor_receipt",
      recipient: lead.email,
      subject: "Confirmation: We received your inquiry | NEYKO",
      payload: lead,
      status: "pending",
      attempts: 0,
      max_attempts: 3,
      next_retry_at: now,
      idempotency_key: `${lead.id}:visitor_receipt`,
      claim_token: null,
      created_at: now,
      updated_at: now
    }
  ];

  if (!isSupabaseConfigured()) {
    if (options.allowTestMock || options.allowMock || process.env.TEST_PERSISTENCE_MOCK === "true") {
      testOutboxQueue.push(...jobs);
      return { success: true, jobsCreated: jobs.length, jobs };
    }
    return { success: false, jobsCreated: 0, error: "Database not configured for outbox jobs." };
  }

  const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL).replace(/\/$/, "");
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  try {
    const endpoint = `${supabaseUrl}/rest/v1/lead_notifications`;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "apikey": serviceKey,
        "Authorization": `Bearer ${serviceKey}`,
        "Content-Type": "application/json",
        "Prefer": "return=representation"
      },
      body: JSON.stringify(jobs),
      signal: AbortSignal.timeout(8000)
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("[supabaseServer] Outbox insert failed:", errText);
      return { success: false, jobsCreated: 0, error: errText };
    }

    const createdRows = await response.json();
    return { success: true, jobsCreated: createdRows.length, jobs: createdRows };
  } catch (err) {
    console.error("[supabaseServer] Exception creating outbox jobs:", err);
    return { success: false, jobsCreated: 0, error: err.message };
  }
}

/**
 * Atomically claims the next pending or retry-scheduled notification job.
 * Generates and assigns a fresh cryptographically secure claim_token UUID per claim.
 * 
 * @param {string} workerId - Unique worker process identifier
 * @param {number} [staleSeconds=300] - Lock duration before job is considered abandoned
 * @param {Object} [options]
 * @returns {Promise<{job: Object|null, error?: string}>}
 */
export async function claimNextNotificationJob(workerId, staleSeconds = 300, options = {}) {
  if (!isSupabaseConfigured()) {
    if (options.allowTestMock || options.allowMock || process.env.TEST_PERSISTENCE_MOCK === "true") {
      const now = Date.now();
      const staleThreshold = now - (staleSeconds * 1000);

      // Find first eligible job in test queue
      const candidateIndex = testOutboxQueue.findIndex(j => {
        const isPendingOrDue = (j.status === "pending" || j.status === "retry_scheduled") &&
          new Date(j.next_retry_at).getTime() <= now &&
          (!j.locked_at || new Date(j.locked_at).getTime() < staleThreshold);
        
        const isStaleProcessing = j.status === "processing" &&
          j.locked_at && new Date(j.locked_at).getTime() < staleThreshold;

        return isPendingOrDue || isStaleProcessing;
      });

      if (candidateIndex === -1) {
        return { job: null };
      }

      const job = testOutboxQueue[candidateIndex];
      const freshClaimToken = crypto.randomUUID();

      job.status = "processing";
      job.claim_token = freshClaimToken;
      job.locked_at = new Date().toISOString();
      job.locked_by = workerId;
      job.attempts = (job.attempts || 0) + 1;
      job.last_attempt_at = new Date().toISOString();
      job.updated_at = new Date().toISOString();

      return { job: { ...job } };
    }

    return { job: null, error: "Database not configured." };
  }

  const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL).replace(/\/$/, "");
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  try {
    const endpoint = `${supabaseUrl}/rest/v1/rpc/claim_next_notification_job`;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "apikey": serviceKey,
        "Authorization": `Bearer ${serviceKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        p_worker_id: workerId,
        p_stale_seconds: staleSeconds
      }),
      signal: AbortSignal.timeout(8000)
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("[supabaseServer] claim_next_notification_job RPC failed:", errText);
      return { job: null, error: errText };
    }

    const rows = await response.json();
    if (!Array.isArray(rows) || rows.length === 0) {
      return { job: null };
    }

    return { job: rows[0] };
  } catch (err) {
    console.error("[supabaseServer] Exception claiming notification job:", err);
    return { job: null, error: err.message };
  }
}

/**
 * Completes an outbox job with claim token lease fencing.
 * Rejects stale updates if the claim token does not match.
 * 
 * @param {string} jobId - UUID of the outbox job
 * @param {string} claimToken - Cryptographic token received during claim
 * @param {string} providerMessageId - Resend message ID
 * @param {Object} [options]
 * @returns {Promise<{success: boolean, error?: string}>}
 */
export async function completeNotificationJob(jobId, claimTokenOrProviderId, providerMessageIdOrOptions, maybeOptions = {}) {
  let claimToken, providerMessageId, options;
  if (typeof providerMessageIdOrOptions === "string") {
    claimToken = claimTokenOrProviderId;
    providerMessageId = providerMessageIdOrOptions;
    options = maybeOptions;
  } else {
    // Backward-compatible 3-arg signature: completeNotificationJob(jobId, providerMessageId, options)
    providerMessageId = claimTokenOrProviderId;
    options = providerMessageIdOrOptions || {};
    claimToken = null;
  }

  const updatePayload = {
    status: "sent",
    provider_message_id: providerMessageId,
    provider_error: null,
    claim_token: null,
    locked_at: null,
    locked_by: null,
    updated_at: new Date().toISOString()
  };

  if (!isSupabaseConfigured()) {
    if (options.allowMock || options.allowTestMock || process.env.TEST_PERSISTENCE_MOCK === "true") {
      const job = testOutboxQueue.find(j => {
        if (j.id !== jobId) return false;
        // If claimToken is provided, enforce token match; otherwise match job
        return claimToken ? j.claim_token === claimToken : true;
      });

      if (job) {
        Object.assign(job, updatePayload);
        return { success: true };
      }
      return { success: false, error: "STALE_LEASE: Job lease lost or reclaimed by another worker." };
    }
    return { success: false, error: "Database not configured." };
  }

  const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL).replace(/\/$/, "");
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  try {
    const endpoint = `${supabaseUrl}/rest/v1/rpc/complete_notification_job_fenced`;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "apikey": serviceKey,
        "Authorization": `Bearer ${serviceKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        p_job_id: jobId,
        p_claim_token: claimToken,
        p_provider_message_id: providerMessageId
      }),
      signal: AbortSignal.timeout(8000)
    });

    if (!response.ok) {
      return { success: false, error: await response.text() };
    }

    const isSuccess = await response.json();
    return { success: Boolean(isSuccess), error: isSuccess ? undefined : "STALE_LEASE" };
  } catch (err) {
    console.error("[supabaseServer] Exception completing job:", err);
    return { success: false, error: err.message };
  }
}

/**
 * Fails an outbox job with claim token lease fencing.
 * Rejects stale updates if the claim token does not match.
 * 
 * @param {Object} job - Outbox job record
 * @param {string} claimToken - Cryptographic token received during claim
 * @param {string} errorMessage - Provider error message
 * @param {boolean} isTransient - True if failure is temporary and retryable
 * @param {Object} [options]
 * @returns {Promise<{success: boolean, status: string, nextRetryAt?: string, error?: string}>}
 */
export async function failNotificationJob(job, claimTokenOrError, errorOrTransient, isTransientOrOptions, maybeOptions = {}) {
  let claimToken, errorMessage, isTransient, options;
  if (typeof isTransientOrOptions === "boolean") {
    claimToken = claimTokenOrError;
    errorMessage = String(errorOrTransient || "");
    isTransient = isTransientOrOptions;
    options = maybeOptions;
  } else {
    // Backward-compatible 4-arg signature: failNotificationJob(job, errorMessage, isTransient, options)
    errorMessage = String(claimTokenOrError || "");
    isTransient = Boolean(errorOrTransient);
    options = isTransientOrOptions || {};
    claimToken = job?.claim_token || null;
  }

  const attempts = job.attempts || 1;
  const maxAttempts = job.max_attempts || 3;
  const shouldRetry = isTransient && attempts < maxAttempts;

  // Bounded exponential backoff: 2^(attempts) * 60 seconds
  const backoffSeconds = Math.min(3600, Math.pow(2, attempts) * 60);
  const nextRetryAt = shouldRetry 
    ? new Date(Date.now() + (backoffSeconds * 1000)).toISOString()
    : null;

  const newStatus = shouldRetry ? "retry_scheduled" : "permanently_failed";

  const updatePayload = {
    status: newStatus,
    provider_error: errorMessage.slice(0, 500),
    claim_token: null,
    locked_at: null,
    locked_by: null,
    updated_at: new Date().toISOString()
  };

  if (nextRetryAt) {
    updatePayload.next_retry_at = nextRetryAt;
  }

  if (!isSupabaseConfigured()) {
    if (options.allowMock || options.allowTestMock || process.env.TEST_PERSISTENCE_MOCK === "true") {
      const target = testOutboxQueue.find(j => {
        if (j.id !== job.id) return false;
        return claimToken ? j.claim_token === claimToken : true;
      });

      if (target) {
        Object.assign(target, updatePayload);
        return { success: true, status: newStatus, nextRetryAt };
      }
      return { success: false, status: "STALE_LEASE", error: "STALE_LEASE: Worker lease expired." };
    }
    return { success: false, status: newStatus };
  }

  const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL).replace(/\/$/, "");
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  try {
    const endpoint = `${supabaseUrl}/rest/v1/rpc/fail_notification_job_fenced`;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "apikey": serviceKey,
        "Authorization": `Bearer ${serviceKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        p_job_id: job.id,
        p_claim_token: claimToken,
        p_error_message: errorMessage,
        p_is_transient: isTransient
      }),
      signal: AbortSignal.timeout(8000)
    });

    if (!response.ok) {
      return { success: false, status: newStatus, error: await response.text() };
    }

    const rows = await response.json();
    const result = Array.isArray(rows) && rows[0] ? rows[0] : {};
    return { 
      success: Boolean(result.success), 
      status: result.new_status || newStatus, 
      nextRetryAt: result.next_retry 
    };
  } catch (err) {
    console.error("[supabaseServer] Exception failing job:", err);
    return { success: false, status: newStatus, error: err.message };
  }
}
