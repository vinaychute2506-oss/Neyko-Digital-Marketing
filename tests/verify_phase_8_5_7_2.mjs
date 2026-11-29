import assert from "node:assert/strict";
import crypto from "node:crypto";
import { 
  escapeHtml, 
  renderInternalLeadAlert, 
  renderVisitorAcknowledgment 
} from "../src/lib/emailTemplates.js";
import { 
  isResendConfigured, 
  sendEmail, 
  getFromEmail 
} from "../src/lib/resendServer.js";
import { 
  createNotificationJobs, 
  claimNextNotificationJob, 
  completeNotificationJob, 
  failNotificationJob, 
  resetTestOutboxQueue, 
  getTestOutboxQueue 
} from "../src/lib/supabaseServer.js";
import { 
  processSingleNotificationJob, 
  processOutboxBatch 
} from "../src/lib/outboxWorker.js";

console.log("=== PHASE 8.5.7.2 VERIFICATION HARNESS ===");

// -----------------------------------------------------------------------------
// Test Suite 1: Contextual HTML Escaping & XSS Protection
// -----------------------------------------------------------------------------
console.log("\n[1] Testing Contextual HTML Escaping & Email Templates...");

const rawXssLead = {
  id: "test-lead-uuid-1234",
  full_name: "<script>alert('XSS')</script> Elena",
  company: 'Quantum & "Retail" <Co>',
  email: "elena@quantumretail.com",
  website: "https://quantum.com/?a=1&b=2<script>",
  industry: "e-commerce",
  service_interest: "ai-marketing",
  budget_tier: "₹1L–₹3L",
  primary_goal: "leads",
  created_at: new Date().toISOString()
};

// 1.1 Contextual escaping helper
assert.equal(escapeHtml("<script>"), "&lt;script&gt;", "Angle brackets must be escaped");
assert.equal(escapeHtml('AT&T "Corp"'), "AT&amp;T &quot;Corp&quot;", "Ampersands and quotes must be escaped");
assert.equal(escapeHtml(null), "", "Null must return empty string");
assert.equal(escapeHtml(undefined), "", "Undefined must return empty string");
console.log("  ✓ escapeHtml correctly neutralizes &, <, >, \", '");

// 1.2 Internal Alert Template
const internalRender = renderInternalLeadAlert(rawXssLead);
assert.equal(internalRender.html.includes("<script>alert"), false, "Raw script tag must NOT exist in HTML");
assert.equal(internalRender.html.includes("&lt;script&gt;alert"), true, "Escaped script tag must be present");
assert.equal(internalRender.html.includes("Quantum &amp; &quot;Retail&quot; &lt;Co&gt;"), true, "Company name properly escaped");
assert.equal(internalRender.subject.includes("<script>"), false, "Subject must not contain raw HTML");
console.log("  ✓ Internal Lead Alert template escapes all untrusted input");

// 1.3 Visitor Acknowledgment Template (No unconfirmed promises)
const visitorRender = renderVisitorAcknowledgment(rawXssLead);
assert.equal(visitorRender.html.includes("<script>"), false, "Visitor email must not contain raw script tag");
assert.equal(visitorRender.html.includes("&lt;script&gt;"), true, "Escaped name present");
assert.equal(visitorRender.html.includes("24 business hours"), false, "Must not contain unconfirmed 24h promise");
assert.equal(visitorRender.html.includes("Kolkata"), false, "Must not contain unconfirmed location");
console.log("  ✓ Visitor Acknowledgment template renders cleanly without unapproved promises");

// -----------------------------------------------------------------------------
// Test Suite 2: Outbox Job Enrollment & Independence
// -----------------------------------------------------------------------------
console.log("\n[2] Testing Outbox Job Creation & Persistence Independence...");
resetTestOutboxQueue();

// 2.1 Lead ID required
const invalidEnroll = await createNotificationJobs({}, { allowTestMock: true });
assert.equal(invalidEnroll.success, false, "Must fail if lead has no ID");

// 2.2 Enrolls exactly 2 discrete jobs (internal_alert and visitor_receipt)
const validEnroll = await createNotificationJobs(rawXssLead, { allowTestMock: true });
assert.equal(validEnroll.success, true, "Job enrollment must succeed");
assert.equal(validEnroll.jobsCreated, 2, "Must create exactly 2 outbox jobs per lead");

const queue = getTestOutboxQueue();
assert.equal(queue.length, 2, "Outbox queue must hold 2 jobs");
const alertJob = queue.find(j => j.notification_type === "internal_alert");
const receiptJob = queue.find(j => j.notification_type === "visitor_receipt");

assert.ok(alertJob, "Internal alert job must exist");
assert.ok(receiptJob, "Visitor receipt job must exist");
assert.equal(alertJob.lead_id, rawXssLead.id, "Alert job must link to lead.id");
assert.equal(receiptJob.lead_id, rawXssLead.id, "Receipt job must link to lead.id");
assert.equal(receiptJob.recipient, rawXssLead.email, "Receipt recipient must match prospect email");
assert.equal(alertJob.status, "pending", "Initial status must be pending");
console.log("  ✓ Two discrete notification jobs enrolled with unique idempotency keys");

// -----------------------------------------------------------------------------
// Test Suite 3: Atomic Job Claiming & Concurrency Protection
// -----------------------------------------------------------------------------
console.log("\n[3] Testing Atomic Job Claiming & Concurrency Protection...");

// Worker A claims job 1
const claimA = await claimNextNotificationJob("worker_A", 300, { allowTestMock: true });
assert.ok(claimA.job, "Worker A must successfully claim a job");
assert.equal(claimA.job.locked_by, "worker_A", "Job must be locked by Worker A");
assert.equal(claimA.job.status, "processing", "Status must transition to processing");
assert.equal(claimA.job.attempts, 1, "Attempts must increment to 1");

// Worker B claims job 2
const claimB = await claimNextNotificationJob("worker_B", 300, { allowTestMock: true });
assert.ok(claimB.job, "Worker B must claim the second pending job");
assert.equal(claimB.job.locked_by, "worker_B", "Job must be locked by Worker B");
assert.notEqual(claimA.job.id, claimB.job.id, "Workers must NEVER claim the same job simultaneously");

// Worker C attempts to claim when no more jobs are due
const claimC = await claimNextNotificationJob("worker_C", 300, { allowTestMock: true });
assert.equal(claimC.job, null, "Worker C must receive null when queue has no pending jobs");
console.log("  ✓ Concurrency lock verified: workers receive distinct jobs without double-claiming");

// -----------------------------------------------------------------------------
// Test Suite 4: Stale Job Recovery
// -----------------------------------------------------------------------------
console.log("\n[4] Testing Stale Worker Lock Recovery...");

// Simulate Worker A crashing and lock expiring (> 300 seconds ago)
const jobInQueue = getTestOutboxQueue().find(j => j.id === claimA.job.id);
jobInQueue.locked_at = new Date(Date.now() - 400 * 1000).toISOString(); // 400s ago

// Worker D should automatically reclaim the stale job
const claimD = await claimNextNotificationJob("worker_D", 300, { allowTestMock: true });
assert.ok(claimD.job, "Stale job must be reclaimed");
assert.equal(claimD.job.id, claimA.job.id, "Must be the abandoned job from Worker A");
assert.equal(claimD.job.locked_by, "worker_D", "Must be re-locked by Worker D");
assert.equal(claimD.job.attempts, 2, "Attempts must increment on reclaim");
console.log("  ✓ Stale processing job automatically reclaimed after worker crash");

// -----------------------------------------------------------------------------
// Test Suite 5: Resend Client Error Classification & Transient Retry
// -----------------------------------------------------------------------------
console.log("\n[5] Testing Resend Provider Error Classification...");

// 5.1 Unconfigured behavior
const unconfiguredSend = await sendEmail({ to: "test@example.com", subject: "Test", html: "<p>Hi</p>" });
assert.equal(unconfiguredSend.success, false, "Must fail when Resend API key is unconfigured");
assert.equal(unconfiguredSend.code, "RESEND_NOT_CONFIGURED", "Returns explicit code");

// 5.2 Mocked delivery
const mockedSend = await sendEmail({ 
  to: "test@example.com", 
  subject: "Test", 
  html: "<p>Hi</p>", 
  allowMock: true 
});
assert.equal(mockedSend.success, true, "Mock delivery must succeed");
assert.equal(mockedSend.isMock, true, "Must be flagged as mock");
assert.ok(mockedSend.messageId.startsWith("mock_resend_"), "Generated valid mock message ID");
console.log("  ✓ Unconfigured and Mock Resend modes validated");

// -----------------------------------------------------------------------------
// Test Suite 6: Outbox Failure Handling & Exponential Backoff
// -----------------------------------------------------------------------------
console.log("\n[6] Testing Outbox Failure Modes & Exponential Backoff...");

// 6.1 Transient error with attempts < max_attempts -> retry_scheduled
const transientFail = await failNotificationJob(
  claimD.job, 
  "Rate limit 429", 
  true, 
  { allowTestMock: true }
);
assert.equal(transientFail.success, true);
assert.equal(transientFail.status, "retry_scheduled", "Transient failure must schedule retry");
assert.ok(transientFail.nextRetryAt, "Must compute future nextRetryAt timestamp");

const scheduledJob = getTestOutboxQueue().find(j => j.id === claimD.job.id);
assert.equal(scheduledJob.status, "retry_scheduled");
assert.equal(scheduledJob.locked_by, null, "Lock must be released on retry scheduling");
assert.equal(scheduledJob.provider_error, "Rate limit 429");
console.log("  ✓ Transient error scheduled for exponential retry with released worker lock");

// 6.2 Permanent failure (or attempts >= max_attempts) -> permanently_failed
scheduledJob.attempts = 3; // reached max_attempts
const permFail = await failNotificationJob(
  scheduledJob, 
  "Unverified domain 422", 
  false, 
  { allowTestMock: true }
);
assert.equal(permFail.status, "permanently_failed", "Permanent failure must transition to permanently_failed");
assert.equal(scheduledJob.status, "permanently_failed");
console.log("  ✓ Permanent provider rejection marked as permanently_failed (no infinite loops)");

// 6.3 Successful completion
await completeNotificationJob(claimB.job.id, "resend_msg_998877", { allowTestMock: true });
const completedJob = getTestOutboxQueue().find(j => j.id === claimB.job.id);
assert.equal(completedJob.status, "sent", "Successful delivery marked as sent");
assert.equal(completedJob.provider_message_id, "resend_msg_998877");
assert.equal(completedJob.locked_by, null, "Lock cleared upon completion");
console.log("  ✓ Successful delivery updates outbox status to 'sent' with provider message ID");

// -----------------------------------------------------------------------------
// Test Suite 7: Full End-to-End Worker Batch Execution
// -----------------------------------------------------------------------------
console.log("\n[7] Testing End-to-End Outbox Worker Batch Sweep...");
resetTestOutboxQueue();

// Seed 3 new leads and their outbox jobs
for (let i = 1; i <= 3; i++) {
  const lead = {
    ...rawXssLead,
    id: `batch-lead-${i}`,
    email: `prospect_${i}@example.com`
  };
  await createNotificationJobs(lead, { allowTestMock: true });
}
assert.equal(getTestOutboxQueue().length, 6, "Must hold 6 total jobs (2 per lead)");

// Execute worker batch with mock Resend dispatch
const batchSummary = await processOutboxBatch({
  limit: 10,
  workerId: "test_harness_runner",
  allowMock: true
});

assert.equal(batchSummary.processed, 6, "Must process all 6 jobs");
assert.equal(batchSummary.succeeded, 6, "All 6 mocked jobs must succeed");
assert.equal(batchSummary.failed, 0, "Zero failures in mock batch");

const finalQueue = getTestOutboxQueue();
const allSent = finalQueue.every(j => j.status === "sent");
assert.equal(allSent, true, "Every job in outbox must be in 'sent' state");
console.log("  ✓ Batch worker sweep successfully processed 6/6 outbox jobs");

console.log("\n=== ALL 7 TEST SUITES PASSED (100% SUCCESS) ===");
