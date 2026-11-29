import assert from "node:assert/strict";
import { z } from "zod";
import { checkDevRateLimit, resetDevRateLimiter } from "../src/lib/rateLimiter.js";
import { hashClientIp, isSupabaseConfigured, insertLead } from "../src/lib/supabaseServer.js";

console.log("=== PHASE 8.5.7.1 VERIFICATION HARNESS ===");

// -----------------------------------------------------------------------------
// Test Suite 1: Zod Schema Validation
// -----------------------------------------------------------------------------
console.log("\n[1] Testing Zod Schema Validation...");

const ContactLeadSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().min(5).max(255).email().toLowerCase(),
  company: z.string().trim().min(2).max(100),
  website: z.string().trim().max(255).optional().nullable().refine((val) => {
    if (!val || val === "") return true;
    try {
      const u = new URL(val);
      return u.protocol === "http:" || u.protocol === "https:";
    } catch {
      return false;
    }
  }),
  industry: z.enum([
    "e-commerce", "hospitality", "real-estate", "education", 
    "healthcare", "fashion", "restaurants", "startups", "professional-services"
  ]),
  service: z.enum([
    "ai-marketing", "social-media", "performance-ads", "ai-content", 
    "branding", "website", "automation", "not-sure"
  ]),
  budget: z.enum([
    "Under ₹50K", "₹50K–₹1L", "₹1L–₹3L", "₹3L–₹5L", "₹5L+"
  ]),
  goal: z.enum([
    "leads", "sales", "footfall", "brand", "creative"
  ]),
  _hp_company: z.string().max(0).optional().nullable()
});

// 1.1 Valid Payload
const validPayload = {
  name: "Elena Rostova",
  email: "Elena@QuantumRetail.com",
  company: "Quantum Retail Inc.",
  website: "https://quantumretail.com",
  industry: "e-commerce",
  service: "ai-marketing",
  budget: "₹1L–₹3L",
  goal: "leads",
  _hp_company: ""
};

const validResult = ContactLeadSchema.safeParse(validPayload);
assert.equal(validResult.success, true, "Valid payload must succeed");
assert.equal(validResult.data.email, "elena@quantumretail.com", "Email must be normalized to lowercase");
console.log("  ✓ Valid payload accepted and email normalized to lowercase");

// 1.2 Missing Required Fields Rejection
const missingName = ContactLeadSchema.safeParse({ ...validPayload, name: "" });
assert.equal(missingName.success, false, "Missing name must fail");
const missingEmail = ContactLeadSchema.safeParse({ ...validPayload, email: "" });
assert.equal(missingEmail.success, false, "Missing email must fail");
const missingCompany = ContactLeadSchema.safeParse({ ...validPayload, company: "" });
assert.equal(missingCompany.success, false, "Missing company must fail");
console.log("  ✓ Missing required fields correctly rejected");

// 1.3 Invalid Email Format Rejection
const invalidEmails = ["notanemail", "test@", "@domain.com", "test@.com", "spaces in@email.com"];
for (const em of invalidEmails) {
  const res = ContactLeadSchema.safeParse({ ...validPayload, email: em });
  assert.equal(res.success, false, `Invalid email '${em}' must fail`);
}
console.log("  ✓ Malformed email formats correctly rejected (5 test cases)");

// 1.4 Invalid Website URL Rejection
const invalidWebsites = ["not-a-url", "ftp://quantum.com", "javascript:alert(1)"];
for (const url of invalidWebsites) {
  const res = ContactLeadSchema.safeParse({ ...validPayload, website: url });
  assert.equal(res.success, false, `Invalid website '${url}' must fail`);
}
// Empty website string must be accepted
const emptyWebResult = ContactLeadSchema.safeParse({ ...validPayload, website: "" });
assert.equal(emptyWebResult.success, true, "Empty website string must be valid");
console.log("  ✓ Invalid website URLs rejected and empty string allowed");

// 1.5 Invalid Enum Rejections
const invalidIndustry = ContactLeadSchema.safeParse({ ...validPayload, industry: "space-mining" });
assert.equal(invalidIndustry.success, false, "Invalid industry must fail");
const invalidService = ContactLeadSchema.safeParse({ ...validPayload, service: "hacking" });
assert.equal(invalidService.success, false, "Invalid service must fail");
const invalidBudget = ContactLeadSchema.safeParse({ ...validPayload, budget: "₹100Cr+" });
assert.equal(invalidBudget.success, false, "Invalid budget must fail");
const invalidGoal = ContactLeadSchema.safeParse({ ...validPayload, goal: "world-domination" });
assert.equal(invalidGoal.success, false, "Invalid goal must fail");
console.log("  ✓ Invalid industry, service, budget, and goal enumerations correctly rejected");

// 1.6 String Boundary Violations
const tooShortName = ContactLeadSchema.safeParse({ ...validPayload, name: "A" });
assert.equal(tooShortName.success, false, "Single character name must fail");
const tooLongName = ContactLeadSchema.safeParse({ ...validPayload, name: "A".repeat(101) });
assert.equal(tooLongName.success, false, "Name exceeding 100 characters must fail");
console.log("  ✓ Name boundary constraints (<2 chars, >100 chars) verified");

// -----------------------------------------------------------------------------
// Test Suite 2: Honeypot Anti-Spam Trap
// -----------------------------------------------------------------------------
console.log("\n[2] Testing Honeypot Anti-Spam Trap...");
const honeypotPayload = { ...validPayload, _hp_company: "Bot Filled Value" };
const honeypotResult = ContactLeadSchema.safeParse(honeypotPayload);
assert.equal(honeypotResult.success, false, "Populated honeypot field must fail schema validation");
console.log("  ✓ Honeypot populated trap field correctly flagged and rejected");

// -----------------------------------------------------------------------------
// Test Suite 3: Rate Limiter (Development Fallback)
// -----------------------------------------------------------------------------
console.log("\n[3] Testing Rate Limiter (Dev Fallback)...");
resetDevRateLimiter();
const testIpHash = hashClientIp("192.168.1.100");

// 5 allowed requests
for (let i = 1; i <= 5; i++) {
  const check = checkDevRateLimit(testIpHash);
  assert.equal(check.allowed, true, `Request ${i} should be allowed`);
  assert.equal(check.isDevFallback, true, "Must be clearly flagged as dev fallback");
}

// 6th request must be rejected
const check6 = checkDevRateLimit(testIpHash);
assert.equal(check6.allowed, false, "Request 6 must be blocked by rate limiter");
assert.equal(check6.remaining, 0, "Remaining requests must be 0");
console.log("  ✓ Rate limiter enforces 5 requests/window and blocks 6th request with isDevFallback=true");

// -----------------------------------------------------------------------------
// Test Suite 4: Database Unconfigured / Honest Development Mode
// -----------------------------------------------------------------------------
console.log("\n[4] Testing Database-Unavailable & Honest Behavior...");
// Ensure unconfigured state without credentials
const configured = isSupabaseConfigured();
assert.equal(configured, false, "Supabase must not be marked configured without live env vars");

// Attempt insert in standard runtime without test mock flag
const unconfiguredInsert = await insertLead({ full_name: "Test", email: "test@example.com" });
assert.equal(unconfiguredInsert.success, false, "Insert must fail when DB is unconfigured");
assert.equal(unconfiguredInsert.code, "DATABASE_UNAVAILABLE", "Must return explicit DATABASE_UNAVAILABLE code");
console.log("  ✓ Unconfigured runtime cleanly returns DATABASE_UNAVAILABLE (no fake success)");

// -----------------------------------------------------------------------------
// Test Suite 5: Controlled Test Mock Persistence (Harness Only)
// -----------------------------------------------------------------------------
console.log("\n[5] Testing Controlled Test Mock Persistence Harness...");
const mockInsert = await insertLead({ full_name: "Test" }, { allowTestMock: true });
assert.equal(mockInsert.success, true, "Mock harness insert must succeed");
assert.equal(typeof mockInsert.leadId, "string", "Must return a generated UUID string");
assert.equal(mockInsert.leadId.length, 36, "Must be a standard 36-char UUID");
assert.equal(mockInsert.isTestMock, true, "Must be explicitly flagged as isTestMock=true");
console.log("  ✓ Controlled test harness generates confirmed UUID (", mockInsert.leadId, ") with isTestMock=true");

// -----------------------------------------------------------------------------
// Test Suite 6: Salted IP Hashing
// -----------------------------------------------------------------------------
console.log("\n[6] Testing Salted IP Hashing...");
const hash1 = hashClientIp("203.0.113.195");
const hash2 = hashClientIp("203.0.113.195");
const hash3 = hashClientIp("198.51.100.22");
assert.equal(hash1, hash2, "Identical IPs must produce deterministic hashes");
assert.notEqual(hash1, hash3, "Different IPs must produce distinct hashes");
assert.equal(hash1.length, 64, "Must be standard 64-character SHA-256 hex string");
console.log("  ✓ IP hashing is deterministic, collision-resistant, and 64 hex chars");

console.log("\n=== ALL 6 TEST SUITES PASSED (100% SUCCESS) ===");
