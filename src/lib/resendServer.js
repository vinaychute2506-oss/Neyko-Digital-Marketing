/**
 * Server-only Resend API Client
 * 
 * Interacts with the Resend Transactional Email REST API using native fetch.
 * Runs exclusively in server-side Node.js environments.
 * 
 * SECURITY:
 * Never import this module into client components or browser code.
 * RESEND_API_KEY must remain strictly server-side.
 */

// Mock provider idempotency cache strictly for automated test suites
const mockIdempotencyStore = new Map();

export function resetMockIdempotencyStore() {
  mockIdempotencyStore.clear();
}

export function isResendConfigured() {
  const key = process.env.RESEND_API_KEY;
  return Boolean(
    key && 
    key.trim() !== "" && 
    !key.includes("your_api_key_here") &&
    !key.includes("re_your_api_key")
  );
}

/**
 * Returns the configured default sender address.
 * 
 * Defaults to "onboarding@resend.dev" unless explicitly customized via RESEND_FROM_EMAIL.
 * 
 * @returns {string}
 */
export function getFromEmail() {
  return process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
}

/**
 * Dispatches a transactional email through Resend API.
 * 
 * Supports the documented `Idempotency-Key` header for provider-level deduplication.
 * Categorizes errors into transient (retryable) vs permanent (non-retryable).
 * 
 * @param {Object} options
 * @param {string|string[]} options.to - Recipient email address(es)
 * @param {string} options.subject - Email subject
 * @param {string} options.html - HTML body
 * @param {string} [options.text] - Plain text fallback body
 * @param {string} [options.from] - Custom from address (defaults to getFromEmail())
 * @param {string} [options.idempotencyKey] - Stable unique key (passed in Idempotency-Key header)
 * @param {boolean} [options.allowMock=false] - Explicit flag for automated test harness
 * @returns {Promise<{success: boolean, messageId?: string, code?: string, transient?: boolean, error?: string, isMock?: boolean, isDuplicate?: boolean}>}
 */
export async function sendEmail({
  to,
  subject,
  html,
  text,
  from,
  idempotencyKey,
  allowMock = false
}) {
  const configured = isResendConfigured();

  // Test-only mock isolation: active ONLY when explicitly enabled by test harness
  if (!configured) {
    if (allowMock || process.env.TEST_RESEND_MOCK === "true") {
      // Check mock idempotency store to simulate provider deduplication
      if (idempotencyKey && mockIdempotencyStore.has(idempotencyKey)) {
        const existingId = mockIdempotencyStore.get(idempotencyKey);
        return {
          success: true,
          messageId: existingId,
          isMock: true,
          isDuplicate: true
        };
      }

      const mockId = `mock_resend_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
      if (idempotencyKey) {
        mockIdempotencyStore.set(idempotencyKey, mockId);
      }

      return {
        success: true,
        messageId: mockId,
        isMock: true,
        isDuplicate: false
      };
    }

    return {
      success: false,
      code: "RESEND_NOT_CONFIGURED",
      transient: false,
      error: "Resend API key is not configured in environment variables."
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const sender = from || getFromEmail();
  const recipientList = Array.isArray(to) ? to : [to];

  const payload = {
    from: sender,
    to: recipientList,
    subject,
    html,
    text: text || ""
  };

  const headers = {
    "Authorization": `Bearer ${apiKey}`,
    "Content-Type": "application/json"
  };

  // Provider documented idempotency header
  if (idempotencyKey) {
    headers["Idempotency-Key"] = idempotencyKey;
    headers["X-Entity-Ref-ID"] = idempotencyKey;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
      // 8-second timeout for outbound email API
      signal: AbortSignal.timeout(8000)
    });

    if (response.ok) {
      const data = await response.json();
      return {
        success: true,
        messageId: data.id || "resend_dispatched"
      };
    }

    let errorData = {};
    try {
      errorData = await response.json();
    } catch {
      errorData = { message: await response.text() };
    }

    const status = response.status;
    const errorMessage = errorData.message || `Resend HTTP ${status}`;

    // Categorize failure modes: Transient vs Permanent
    if (status === 429) {
      // Rate limited: Transient, highly retryable
      return {
        success: false,
        code: "RATE_LIMITED",
        transient: true,
        error: errorMessage
      };
    }

    if (status >= 500) {
      // Provider internal error: Transient
      return {
        success: false,
        code: "PROVIDER_SERVER_ERROR",
        transient: true,
        error: errorMessage
      };
    }

    // Status 400, 401, 403, 422: Authentication, invalid email, unverified domain: Permanent
    return {
      success: false,
      code: "PERMANENT_REJECTION",
      transient: false,
      error: errorMessage
    };

  } catch (err) {
    if (err.name === "TimeoutError" || err.name === "AbortError") {
      return {
        success: false,
        code: "TIMEOUT",
        transient: true,
        error: "Resend API request timed out."
      };
    }

    return {
      success: false,
      code: "NETWORK_ERROR",
      transient: true,
      error: err.message || "Failed to reach Resend API."
    };
  }
}
