/**
 * Production Lead Submission Client Helper
 * 
 * Replaces simulated in-memory lead submission with an HTTP POST request to the 
 * Next.js server-side Route Handler at `/api/contact`.
 * 
 * Verifies that the server returns a durable persistence confirmation (UUID) 
 * before resolving with success.
 * 
 * @param {Object} formData - The lead qualification form details.
 * @param {string} formData.name - Visitor's name
 * @param {string} formData.company - Visitor's company
 * @param {string} formData.email - Corporate email address
 * @param {string} [formData.website] - Website URL (optional)
 * @param {string} formData.industry - Selected industry
 * @param {string} formData.service - Service required
 * @param {string} formData.budget - Monthly budget tier
 * @param {string} formData.goal - Primary marketing goal
 * @param {string} [formData._hp_company] - Invisible honeypot trap field
 * @returns {Promise<{success: boolean, leadId?: string, isTestMock?: boolean, message: string, errors?: Object, code?: string}>}
 */
export async function submitLead(formData) {
  // 1. Client-side pre-flight presence validation
  if (!formData.name?.trim() || !formData.email?.trim() || !formData.company?.trim()) {
    return {
      success: false,
      code: "MISSING_REQUIRED_FIELDS",
      message: "Please fill in all required fields: Name, Corporate Email, and Company."
    };
  }

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        company: formData.company,
        website: formData.website || "",
        industry: formData.industry,
        service: formData.service,
        budget: formData.budget,
        goal: formData.goal,
        _hp_company: formData._hp_company || ""
      })
    });

    let data;
    try {
      data = await response.json();
    } catch {
      return {
        success: false,
        code: "INVALID_SERVER_RESPONSE",
        message: "The server returned an unparseable response. Please try again."
      };
    }

    if (!response.ok || !data.success) {
      return {
        success: false,
        code: data.code || `HTTP_${response.status}`,
        message: data.message || "An operational error occurred while submitting your parameters.",
        errors: data.errors
      };
    }

    // Zero Silent Data Loss guarantee: success strictly requires confirmed leadId
    if (!data.leadId) {
      return {
        success: false,
        code: "UNCONFIRMED_PERSISTENCE",
        message: "Server completed request but did not confirm a durable record identifier."
      };
    }

    return {
      success: true,
      leadId: data.leadId,
      isTestMock: Boolean(data.isTestMock),
      message: data.message || "Your parameters have been securely captured."
    };
  } catch (err) {
    console.error("[submitLead] Client network error:", err);
    return {
      success: false,
      code: "NETWORK_ERROR",
      message: "Network connection error. Please verify your internet connection and try again."
    };
  }
}
