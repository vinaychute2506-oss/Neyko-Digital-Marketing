/**
 * Secure Email Templates Module
 * 
 * Contextually escapes all user-provided data to prevent HTML/XSS injection in email clients.
 * Separates presentation logic from API handlers and database clients.
 */

/**
 * Escapes characters with special meaning in HTML contexts.
 * 
 * @param {any} val - Input value to escape
 * @returns {string} - HTML-safe escaped string
 */
export function escapeHtml(val) {
  if (val === null || val === undefined) return "";
  const str = String(val);
  const htmlEntities = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  };
  return str.replace(/[&<>"']/g, (char) => htmlEntities[char] || char);
}

/**
 * Renders the internal team alert when a qualified commercial lead is captured.
 * 
 * @param {Object} lead - Sanitized lead record from public.leads
 * @returns {{ subject: string, html: string, text: string }}
 */
export function renderInternalLeadAlert(lead) {
  const company = escapeHtml(lead.company || "Direct Individual");
  const name = escapeHtml(lead.full_name);
  const email = escapeHtml(lead.email);
  const website = lead.website ? escapeHtml(lead.website) : "Not specified";
  const industry = escapeHtml(lead.industry || "General");
  const service = escapeHtml(lead.service_interest || "Unspecified");
  const budget = escapeHtml(lead.budget_tier || "Unspecified");
  const goal = escapeHtml(lead.primary_goal || "Unspecified");
  const leadId = escapeHtml(lead.id || "N/A");
  const submittedAt = escapeHtml(lead.created_at || new Date().toISOString());

  const subject = `[Inbound Lead] ${company} - ${service} (${budget})`;

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${subject}</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #F8F9FA; margin: 0; padding: 24px; color: #10111A;">
  <div style="max-width: 600px; margin: 0 auto; background: #FFFFFF; border-radius: 12px; border: 1px solid #E5E7EB; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
    <div style="background: #10111A; padding: 20px 24px;">
      <h2 style="color: #FFFFFF; margin: 0; font-size: 18px; font-weight: 700; letter-spacing: 0.5px;">
        NEYKO // Inbound Prospect Notification
      </h2>
      <span style="color: #9CA3AF; font-size: 11px; text-transform: uppercase; letter-spacing: 1px;">
        Commercial Pipeline Capture
      </span>
    </div>
    
    <div style="padding: 24px;">
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tr style="border-bottom: 1px solid #F3F4F6;">
          <td style="padding: 10px 0; color: #6B7280; width: 140px; font-weight: 600;">Prospect Name:</td>
          <td style="padding: 10px 0; color: #111827; font-weight: 600;">${name}</td>
        </tr>
        <tr style="border-bottom: 1px solid #F3F4F6;">
          <td style="padding: 10px 0; color: #6B7280; font-weight: 600;">Corporate Email:</td>
          <td style="padding: 10px 0; color: #4F46E5;">
            <a href="mailto:${email}" style="color: #4F46E5; text-decoration: none;">${email}</a>
          </td>
        </tr>
        <tr style="border-bottom: 1px solid #F3F4F6;">
          <td style="padding: 10px 0; color: #6B7280; font-weight: 600;">Company:</td>
          <td style="padding: 10px 0; color: #111827;">${company}</td>
        </tr>
        <tr style="border-bottom: 1px solid #F3F4F6;">
          <td style="padding: 10px 0; color: #6B7280; font-weight: 600;">Website:</td>
          <td style="padding: 10px 0; color: #111827;">${website}</td>
        </tr>
        <tr style="border-bottom: 1px solid #F3F4F6;">
          <td style="padding: 10px 0; color: #6B7280; font-weight: 600;">Industry:</td>
          <td style="padding: 10px 0; color: #111827;">${industry}</td>
        </tr>
        <tr style="border-bottom: 1px solid #F3F4F6;">
          <td style="padding: 10px 0; color: #6B7280; font-weight: 600;">Service Interest:</td>
          <td style="padding: 10px 0; color: #111827; font-weight: 600;">${service}</td>
        </tr>
        <tr style="border-bottom: 1px solid #F3F4F6;">
          <td style="padding: 10px 0; color: #6B7280; font-weight: 600;">Monthly Budget:</td>
          <td style="padding: 10px 0; color: #059669; font-weight: 700;">${budget}</td>
        </tr>
        <tr style="border-bottom: 1px solid #F3F4F6;">
          <td style="padding: 10px 0; color: #6B7280; font-weight: 600;">Primary Goal:</td>
          <td style="padding: 10px 0; color: #111827;">${goal}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; color: #6B7280; font-weight: 600;">Record UUID:</td>
          <td style="padding: 10px 0; color: #6B7280; font-family: monospace; font-size: 12px;">${leadId}</td>
        </tr>
      </table>
    </div>

    <div style="background: #F9FAFB; padding: 14px 24px; border-top: 1px solid #E5E7EB; font-size: 12px; color: #6B7280;">
      Timestamp: ${submittedAt} &bull; Stored in Supabase public.leads
    </div>
  </div>
</body>
</html>
`.trim();

  const text = `
=== NEW INBOUND LEAD ===
Prospect Name: ${lead.full_name}
Corporate Email: ${lead.email}
Company: ${lead.company || "N/A"}
Website: ${lead.website || "N/A"}
Industry: ${lead.industry}
Service Interest: ${lead.service_interest}
Monthly Budget: ${lead.budget_tier}
Primary Goal: ${lead.primary_goal}
Record UUID: ${lead.id}
Timestamp: ${lead.created_at || new Date().toISOString()}
`.trim();

  return { subject, html, text };
}

/**
 * Renders the formal acknowledgement sent to the visitor.
 * 
 * NOTE: Strictly avoids unconfirmed turnaround promises or unconfirmed physical locations.
 * 
 * @param {Object} lead - Sanitized lead record from public.leads
 * @returns {{ subject: string, html: string, text: string }}
 */
export function renderVisitorAcknowledgment(lead) {
  const name = escapeHtml(lead.full_name);
  const company = escapeHtml(lead.company || "your brand");
  const service = escapeHtml(lead.service_interest || "strategic growth");
  const leadId = escapeHtml(lead.id || "N/A");

  const subject = `Confirmation: We received your inquiry | NEYKO`;

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${subject}</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #F8F9FA; margin: 0; padding: 24px; color: #10111A;">
  <div style="max-width: 580px; margin: 0 auto; background: #FFFFFF; border-radius: 12px; border: 1px solid #E5E7EB; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
    <div style="background: #10111A; padding: 24px; text-align: left;">
      <h2 style="color: #FFFFFF; margin: 0; font-size: 20px; font-weight: 700;">
        NEYKO
      </h2>
      <span style="color: #9CA3AF; font-size: 11px; text-transform: uppercase; letter-spacing: 1px;">
        Digital Intelligence & Strategic Operations
      </span>
    </div>
    
    <div style="padding: 28px; line-height: 1.6; font-size: 14px; color: #374151;">
      <p style="margin-top: 0; font-size: 15px; font-weight: 600; color: #111827;">
        Hello ${name},
      </p>
      <p>
        Thank you for reaching out. We have securely registered your inquiry and project parameters for <strong>${company}</strong>.
      </p>
      <p>
        Our team reviews incoming briefs to align strategic resources with your requested focus area: <strong>${service}</strong>.
      </p>
      <div style="margin: 20px 0; padding: 14px; background: #F9FAFB; border-left: 3px solid #6366F1; border-radius: 4px; font-size: 12px; font-family: monospace; color: #4B5563;">
        Confirmation Reference: ${leadId}
      </div>
      <p style="margin-bottom: 0;">
        If you have supplementary documentation or assets to share in advance, you may reply directly to this message.
      </p>
    </div>

    <div style="background: #F9FAFB; padding: 16px 28px; border-top: 1px solid #E5E7EB; font-size: 12px; color: #9CA3AF;">
      &copy; ${new Date().getFullYear()} NEYKO. All rights reserved.
    </div>
  </div>
</body>
</html>
`.trim();

  const text = `
Hello ${lead.full_name},

Thank you for reaching out. We have securely registered your inquiry and project parameters for ${lead.company || "your brand"}.

Our team reviews incoming briefs to align strategic resources with your requested focus area: ${lead.service_interest}.

Confirmation Reference: ${lead.id}

If you have supplementary documentation or assets to share in advance, you may reply directly to this message.

Regards,
NEYKO Team
`.trim();

  return { subject, html, text };
}
