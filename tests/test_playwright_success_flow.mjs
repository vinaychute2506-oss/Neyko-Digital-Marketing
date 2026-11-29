import { chromium } from "playwright";

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  // Intercept /api/contact to return a confirmed UUID
  await page.route("**/api/contact", async route => {
    await new Promise(r => setTimeout(r, 400));
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        success: true,
        leadId: "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
        isTestMock: true,
        message: "Parameters captured."
      })
    });
  });

  await page.goto("http://localhost:3001/contact", { waitUntil: "networkidle" });
  await page.fill("#lead-name", "Elena Rostova");
  await page.fill("#lead-company", "Quantum Retail");
  await page.fill("#lead-email", "elena@quantumretail.com");

  // Submit and wait for transition
  await page.click("button[type='submit']");

  // Wait for success screen
  await page.waitForSelector(".bg-amber-50, .bg-emerald-50", { timeout: 6000 });
  const bodyText = await page.textContent("body");
  
  const hasRef = bodyText.includes("a1b2c3d4-e5f6-7890");
  const hasStatus = bodyText.includes("TEST HARNESS // MOCK PERSISTED");
  
  console.log("Success UI Verification:");
  console.log("- Confirmed Lead UUID reference rendered in DOM:", hasRef);
  console.log("- Mock test badge correctly rendered:", hasStatus);

  if (!hasRef || !hasStatus) {
    throw new Error("UI did not properly render UUID confirmation or status badge");
  }

  await browser.close();
  console.log("CONTROLLED SUCCESS UI FLOW VERIFIED.");
}

main().catch(err => {
  console.error("Test failed:", err);
  process.exit(1);
});
