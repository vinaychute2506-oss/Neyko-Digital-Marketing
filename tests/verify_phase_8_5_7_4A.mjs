import assert from "node:assert/strict";
import crypto from "node:crypto";
import { 
  insertLead, 
  claimNextNotificationJob, 
  completeNotificationJob, 
  failNotificationJob, 
  resetTestOutboxQueue, 
  getTestOutboxQueue,
  hashClientIp 
} from "../src/lib/supabaseServer.js";
import { 
  sendEmail, 
  resetMockIdempotencyStore 
} from "../src/lib/resendServer.js";
import { 
  processSingleNotificationJob, 
  processOutboxBatch 
} from "../src/lib/outboxWorker.js";
import { 
  checkRateLimit, 
  checkDevRateLimit, 
  resetDevRateLimiter 
} from "../src/lib/rateLimiter.js";

console.log("=== PHASE 8.5.7.4A VERIFICATION HARNESS ===");

// -----------------------------------------------------------------------------
// Test Suite 1: Atomic Lead & Outbox Creation
// -----------------------------------------------------------------------------
console.log("\n[1] Testing Atomic Lead & Outbox Creation...");
resetTestOutboxQueue();

const sampleLead = {
  full_name: "Elena Rostova",
  email: "elena@quantumretail.com",
  company: "Quantum Retail",
  industry: "e-commerce",
  service_interest: "ai-marketing",
  budget_tier: "₹1L–₹3L",
  primary_goal: "leads"
};

// 1.1 Successful lead insert automatically triggers 2 outbox jobs
const insertResult = await insertLead(sampleLead, { allowTestMock: true });
assert.equal(insertResult.success, true, "Lead insertion must succeed");
assert.ok(insertResult.leadId, "Must return confirmed UUID");

const initialQueue = getTestOutboxQueue();
assert.equal(initialQueue.length, 2, "Must automatically create exactly 2 outbox jobs");
const alertJob = initialQueue.find(j => j.notification_type === "internal_alert");
const receiptJob = initialQueue.find(j => j.notification_type === "visitor_receipt");

assert.ok(alertJob, "Internal alert job must exist");
assert.ok(receiptJob, "Visitor receipt job must exist");
assert.equal(alertJob.lead_id, insertResult.leadId);
assert.equal(receiptJob.lead_id, insertResult.leadId);
console.log("  ✓ Atomic enrollment: Inserting lead automatically created exactly 2 outbox records");

// 1.2 Insertion failure produces 0 jobs
resetTestOutboxQueue();
const failedInsert = await insertLead(sampleLead, { allowTestMock: false });
assert.equal(failedInsert.success, false, "Unconfigured insert without mock flag must fail");
assert.equal(getTestOutboxQueue().length, 0, "Failed insert must produce zero outbox jobs");
console.log("  ✓ Failure rollback: Failed lead insert creates zero outbox records");

// -----------------------------------------------------------------------------
// Test Suite 2: Worker Claim Token & Lease Fencing
// -----------------------------------------------------------------------------
console.log("\n[2] Testing Claim Token & Lease Fencing...");
resetTestOutboxQueue();
await insertLead(sampleLead, { allowTestMock: true });

// 2.1 Worker A claims job and receives unique claim token
const claimA = await claimNextNotificationJob("worker_A", 300, { allowTestMock: true });
assert.ok(claimA.job, "Worker A must claim job");
assert.ok(claimA.job.claim_token, "Claimed job must possess a cryptographic claim_token UUID");
const tokenA = claimA.job.claim_token;

// 2.2 Worker B cannot claim active unexpired job
const claimB1 = await claimNextNotificationJob("worker_B", 300, { allowTestMock: true });
// (Second job in queue is visitor_receipt, claim that)
assert.notEqual(claimB1.job.id, claimA.job.id, "Worker B receives distinct job");

// 2.3 Simulate Worker A hanging past lease expiration (> 300s)
const jobInQueue = getTestOutboxQueue().find(j => j.id === claimA.job.id);
jobInQueue.locked_at = new Date(Date.now() - 400 * 1000).toISOString();

// Worker B reclaims the expired job
const claimB2 = await claimNextNotificationJob("worker_B", 300, { allowTestMock: true });
assert.equal(claimB2.job.id, claimA.job.id, "Worker B reclaims stale job");
assert.ok(claimB2.job.claim_token, "Worker B receives new claim token");
const tokenB = claimB2.job.claim_token;
assert.notEqual(tokenA, tokenB, "Token B must be distinct from expired Token A");

// 2.4 Worker A attempts late completion using stale tokenA -> REJECTED
const staleComplete = await completeNotificationJob(claimA.job.id, tokenA, "resend_late_msg", { allowTestMock: true });
assert.equal(staleComplete.success, false, "Stale worker update must be rejected");
assert.ok(staleComplete.error.includes("STALE_LEASE"), "Rejection must specify STALE_LEASE");
console.log("  ✓ Fencing protection: Worker A's late update rejected with STALE_LEASE");

// 2.5 Worker B completes job using valid tokenB -> SUCCEEDS
const validComplete = await completeNotificationJob(claimB2.job.id, tokenB, "resend_valid_msg", { allowTestMock: true });
assert.equal(validComplete.success, true, "Active lease holder completion must succeed");
assert.equal(jobInQueue.status, "sent", "Outbox record status must be 'sent'");
console.log("  ✓ Active lease holder completion succeeded with valid claim token");

// 2.6 Reused worker identifier cannot bypass token fencing
const staleFail = await failNotificationJob(claimA.job, tokenA, "late error", true, { allowTestMock: true });
assert.equal(staleFail.success, false, "Reused worker ID with old token must be rejected");
console.log("  ✓ Token fencing cannot be bypassed by reusing worker ID strings");

// -----------------------------------------------------------------------------
// Test Suite 3: Resend Stable Idempotency & Crash Recovery
// -----------------------------------------------------------------------------
console.log("\n[3] Testing Resend Stable Idempotency & Deduplication...");
resetMockIdempotencyStore();

const stableKey = `${sampleLead.email}:test_job_1`;

// 3.1 First dispatch attempt
const send1 = await sendEmail({
  to: "test@example.com",
  subject: "Test 1",
  html: "<p>Hello</p>",
  idempotencyKey: stableKey,
  allowMock: true
});
assert.equal(send1.success, true);
assert.equal(send1.isDuplicate, false, "First call must not be a duplicate");
const originalMsgId = send1.messageId;

// 3.2 Simulated worker crash and retry using the SAME stable idempotency key
const send2 = await sendEmail({
  to: "test@example.com",
  subject: "Test 1 Retry",
  html: "<p>Hello</p>",
  idempotencyKey: stableKey, // EXACT SAME STABLE KEY!
  allowMock: true
});
assert.equal(send2.success, true);
assert.equal(send2.isDuplicate, true, "Retry with same key must be recognized as duplicate by provider");
assert.equal(send2.messageId, originalMsgId, "Must return existing message ID from provider");
console.log("  ✓ Provider idempotency: Retry reuses stable key and deduplicates with original message ID");

// 3.3 New logical job receives distinct key and creates fresh message ID
const send3 = await sendEmail({
  to: "test@example.com",
  subject: "Test 2",
  html: "<p>Hello</p>",
  idempotencyKey: `${sampleLead.email}:test_job_2`,
  allowMock: true
});
assert.notEqual(send3.messageId, originalMsgId, "Distinct logical job must generate fresh message ID");
console.log("  ✓ Distinct logical jobs receive distinct idempotency keys");

// -----------------------------------------------------------------------------
// Test Suite 4: PostgreSQL Atomic Rate Limiter
// -----------------------------------------------------------------------------
console.log("\n[4] Testing Rate Limiter (Atomic Stored Procedure Model & Fallback)...");
resetDevRateLimiter();

const testIpHashA = hashClientIp("198.51.100.10");
const testIpHashB = hashClientIp("198.51.100.20");

// 4.1 First 5 requests allowed
for (let i = 1; i <= 5; i++) {
  const check = await checkRateLimit(testIpHashA, { allowDevFallback: true });
  assert.equal(check.allowed, true, `Request ${i} should be allowed`);
  assert.equal(check.remaining, 5 - i, `Remaining count should be ${5 - i}`);
}

// 4.2 6th request rejected
const check6 = await checkRateLimit(testIpHashA, { allowDevFallback: true });
assert.equal(check6.allowed, false, "6th request within window must be rejected");
assert.equal(check6.remaining, 0, "Remaining requests must be 0");
console.log("  ✓ Rate limit threshold enforced: 5 requests allowed, 6th blocked");

// 4.3 Independent counters for different IP hashes
const checkOtherIp = await checkRateLimit(testIpHashB, { allowDevFallback: true });
assert.equal(checkOtherIp.allowed, true, "Different IP hash must have independent quota");
assert.equal(checkOtherIp.remaining, 4, "Other IP should have 4 remaining");
console.log("  ✓ Independent counters: Different IP hashes maintain isolated rate windows");

// 4.4 Fail-safe behavior when DB unconfigured and dev fallback disabled
const failSafeCheck = await checkRateLimit(testIpHashA, { allowDevFallback: false });
assert.equal(failSafeCheck.allowed, false, "Must fail closed if service unavailable");
assert.equal(failSafeCheck.code, "RATE_LIMIT_UNAVAILABLE");
console.log("  ✓ Fail-safe: Unconfigured production rate limiting safely fails with RATE_LIMIT_UNAVAILABLE");

// -----------------------------------------------------------------------------
// Test Suite 5: End-to-End Worker Batch with Fencing
// -----------------------------------------------------------------------------
console.log("\n[5] Testing End-to-End Worker Batch with Fencing...");
resetTestOutboxQueue();
resetMockIdempotencyStore();

// Insert 2 leads (triggers 4 outbox jobs)
await insertLead({ ...sampleLead, company: "Alpha Co" }, { allowTestMock: true });
await insertLead({ ...sampleLead, company: "Beta Co" }, { allowTestMock: true });
assert.equal(getTestOutboxQueue().length, 4, "Must hold 4 jobs");

// Run batch worker sweep
const batch = await processOutboxBatch({ limit: 10, allowMock: true });
assert.equal(batch.processed, 4, "Must process all 4 jobs");
assert.equal(batch.succeeded, 4, "All 4 jobs must succeed");
assert.equal(batch.failed, 0, "Zero failures");

const finalQueue = getTestOutboxQueue();
assert.equal(finalQueue.every(j => j.status === "sent"), true, "All jobs marked sent");
assert.equal(finalQueue.every(j => j.claim_token === null), true, "Claim tokens cleared upon completion");
console.log("  ✓ Batch worker sweep cleanly processed 4/4 jobs with claim token fencing");

console.log("\n=== ALL 5 TEST SUITES PASSED (100% SUCCESS) ===");
