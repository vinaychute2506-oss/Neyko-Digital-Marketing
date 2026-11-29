import { 
  claimNextNotificationJob, 
  completeNotificationJob, 
  failNotificationJob 
} from "./supabaseServer.js";
import { 
  renderInternalLeadAlert, 
  renderVisitorAcknowledgment 
} from "./emailTemplates.js";
import { sendEmail } from "./resendServer.js";

/**
 * Executes delivery for a single claimed outbox notification job with claim token lease fencing.
 * 
 * @param {Object} job - Claimed record from public.lead_notifications (includes claim_token)
 * @param {Object} [options]
 * @param {boolean} [options.allowMock=false] - Explicit flag for automated test harness
 * @returns {Promise<{success: boolean, jobId: string, messageId?: string, error?: string, status?: string}>}
 */
export async function processSingleNotificationJob(job, options = {}) {
  if (!job || !job.id) {
    return { success: false, jobId: null, error: "Invalid job record provided." };
  }

  // 1. Select appropriate template based on notification category
  let rendered;
  if (job.notification_type === "internal_alert") {
    rendered = renderInternalLeadAlert(job.payload || {});
  } else if (job.notification_type === "visitor_receipt") {
    rendered = renderVisitorAcknowledgment(job.payload || {});
  } else {
    // Unrecognized type: Mark permanent failure to prevent blocking the queue
    console.error(`[outboxWorker] Unknown notification type '${job.notification_type}' for job ${job.id}`);
    await failNotificationJob(job, job.claim_token, `Unknown notification type: ${job.notification_type}`, false, options);
    return { success: false, jobId: job.id, error: "Unknown notification type" };
  }

  // 2. Dispatch email via Resend API using stable idempotency key across retries
  const dispatchResult = await sendEmail({
    to: job.recipient,
    subject: job.subject || rendered.subject,
    html: rendered.html,
    text: rendered.text,
    idempotencyKey: job.idempotency_key, // Stable key across retries!
    allowMock: options.allowMock
  });

  // 3. Update outbox record with claim token lease fencing
  if (dispatchResult.success) {
    const completeRes = await completeNotificationJob(job.id, job.claim_token, dispatchResult.messageId, options);
    if (!completeRes.success) {
      console.warn(`[outboxWorker] Late completion rejected for job ${job.id}: ${completeRes.error}`);
      return {
        success: false,
        jobId: job.id,
        error: completeRes.error || "STALE_LEASE"
      };
    }

    return {
      success: true,
      jobId: job.id,
      messageId: dispatchResult.messageId
    };
  }

  // Handle failure mode (transient vs permanent) with claim token lease fencing
  const failResult = await failNotificationJob(
    job, 
    job.claim_token,
    dispatchResult.error || "Provider error", 
    Boolean(dispatchResult.transient), 
    options
  );

  return {
    success: false,
    jobId: job.id,
    status: failResult.status,
    nextRetryAt: failResult.nextRetryAt,
    error: dispatchResult.error
  };
}

/**
 * Claims and processes a batch of pending/retry-scheduled outbox notification jobs.
 * 
 * Suitable for execution via scheduled cron endpoints or background worker sweeps.
 * 
 * @param {Object} [options]
 * @param {number} [options.limit=10] - Maximum jobs to process in one batch
 * @param {string} [options.workerId] - Unique worker process identifier
 * @param {boolean} [options.allowMock=false] - Explicit flag for automated test harness
 * @returns {Promise<{processed: number, succeeded: number, failed: number, results: Array}>}
 */
export async function processOutboxBatch({
  limit = 10,
  workerId = `worker_${process.pid || "node"}_${Date.now()}`,
  allowMock = false
} = {}) {
  let processed = 0;
  let succeeded = 0;
  let failed = 0;
  const results = [];

  for (let i = 0; i < limit; i++) {
    // Atomically claim the next eligible job (receives fresh claim_token UUID)
    const claimResult = await claimNextNotificationJob(workerId, 300, { allowTestMock: allowMock, allowMock });
    
    if (!claimResult.job) {
      // No more jobs currently pending or due
      break;
    }

    const jobOutcome = await processSingleNotificationJob(claimResult.job, { allowMock });
    processed++;

    if (jobOutcome.success) {
      succeeded++;
    } else {
      failed++;
    }

    results.push(jobOutcome);
  }

  return {
    processed,
    succeeded,
    failed,
    results
  };
}
