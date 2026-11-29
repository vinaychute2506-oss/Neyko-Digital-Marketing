// tests/test_mobile_drawer_playwright.mjs
import { chromium } from 'playwright';

async function testDrawer() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 375, height: 812 }
  });
  const page = await context.newPage();
  
  // Set sessionStorage to bypass intro loader for fast testing
  await page.addInitScript(() => {
    sessionStorage.setItem('neyko_intro_seen', 'true');
  });

  await page.goto('http://localhost:3001/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  const toggleBtn = page.locator('button[aria-label="Toggle navigation menu"]');
  console.log('Toggle button count:', await toggleBtn.count());
  console.log('Toggle button isVisible:', await toggleBtn.isVisible());

  if (await toggleBtn.isVisible()) {
    await toggleBtn.click();
    await page.waitForTimeout(500);

    const drawer = page.locator('#mobile-navigation-drawer');
    console.log('Drawer visible after click:', await drawer.isVisible());

    // Check focused element inside drawer
    const focusedTag = await page.evaluate(() => document.activeElement ? `${document.activeElement.tagName} (${document.activeElement.innerText || document.activeElement.className})` : 'none');
    console.log('Active element after opening drawer:', focusedTag);

    // Test Escape key
    await page.keyboard.press('Escape');
    await page.waitForTimeout(500);
    console.log('Drawer visible after Escape:', await drawer.isVisible());
  }

  await browser.close();
}

testDrawer().catch(console.error);
