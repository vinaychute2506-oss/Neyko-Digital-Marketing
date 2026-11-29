import { chromium } from "playwright";

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  const consoleErrors = [];
  page.on("console", msg => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });

  await page.goto("http://localhost:3001/contact", { waitUntil: "networkidle" });
  console.log("Page loaded successfully.");

  // Check form inputs
  const nameInput = await page.$("#lead-name");
  const companyInput = await page.$("#lead-company");
  const emailInput = await page.$("#lead-email");
  const honeypotInput = await page.$("#hp-company-field");

  console.log("Inputs found:", {
    name: Boolean(nameInput),
    company: Boolean(companyInput),
    email: Boolean(emailInput),
    honeypot: Boolean(honeypotInput)
  });

  // Check that honeypot is hidden
  const honeypotVisible = await honeypotInput.isVisible();
  console.log("Honeypot is visible to user:", honeypotVisible, "(Expected: false)");

  // Fill in form with valid parameters
  await page.fill("#lead-name", "Elena Rostova");
  await page.fill("#lead-company", "Quantum Retail");
  await page.fill("#lead-email", "elena@quantumretail.com");
  await page.fill("#lead-website", "https://quantumretail.com");

  // Click submit
  console.log("Submitting form...");
  await page.click("button[type='submit']");

  // Since Supabase is not configured with live credentials, the UI must honestly show the 503 error message
  await page.waitForSelector(".bg-rose-50", { timeout: 8000 });
  const errorText = await page.textContent(".bg-rose-50");
  console.log("Rendered error banner:", errorText.trim());

  console.log("Console errors during session:", consoleErrors);
  await browser.close();
  console.log("PLAYWRIGHT TEST COMPLETED SUCCESSFULLY.");
}

main().catch(err => {
  console.error("Playwright test failed:", err);
  process.exit(1);
});
