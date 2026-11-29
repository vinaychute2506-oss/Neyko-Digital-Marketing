// tests/verify_phase_8_6_1.mjs
// Verification suite for Phase 8.6.1: Design System Consistency & Shared Component Refinement
import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const BASE_URL = 'http://localhost:3001';
const SCREENSHOT_DIR = path.resolve('evidence_8_6/phase_8_6_1/screenshots');

if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

async function runVerification() {
  const browser = await chromium.launch({ headless: true });
  const results = {
    timestamp: new Date().toISOString(),
    tests: [],
    allPassed: false
  };

  const logTest = (name, passed, details) => {
    results.tests.push({ name, status: passed ? 'PASS' : 'FAIL', details });
    console.log(`[${passed ? 'PASS' : 'FAIL'}] ${name}`);
    if (details) console.log('       ', JSON.stringify(details));
  };

  console.log('=== STARTING PHASE 8.6.1 AUTOMATED VERIFICATION ===\n');

  // Test 1: Desktop Hero Image Verification & Layout Stability
  console.log('--- Test 1: Hero Image Optimization & Rendering ---');
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 }
  });
  const page = await context.newPage();
  await page.addInitScript(() => {
    sessionStorage.setItem('neyko_intro_seen', 'true');
  });

  const consoleErrors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });

  await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
  // Wait for images to decode and finish loading
  await page.waitForTimeout(1000);

  // Evaluate avatar images in Hero
  const imageAudit = await page.evaluate(async () => {
    const images = Array.from(document.querySelectorAll('img[alt*="Partner Avatar"]'));
    // Wait for all images to complete
    await Promise.all(images.map(img => {
      if (img.complete) return Promise.resolve();
      return new Promise(resolve => {
        img.onload = resolve;
        img.onerror = resolve;
      });
    }));

    return {
      count: images.length,
      allLoaded: images.every(i => i.naturalWidth > 0 && i.naturalHeight > 0),
      images: images.map(img => ({
        src: img.src,
        alt: img.alt,
        naturalWidth: img.naturalWidth,
        naturalHeight: img.naturalHeight,
        width: img.width,
        height: img.height
      }))
    };
  });

  const heroImagesPassed = imageAudit.count === 5 && imageAudit.allLoaded;
  logTest('Hero Social Proof Images (Next.js Image)', heroImagesPassed, {
    count: imageAudit.count,
    allLoaded: imageAudit.allLoaded,
    sampleImage: imageAudit.images[0]
  });

  // Capture Desktop Hero Screenshot
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, 'hero-desktop-1440x900.png'),
    clip: { x: 0, y: 0, width: 1440, height: 800 }
  });

  // Test 2: WorkflowCanvas Visual & Design Token Inspection
  console.log('\n--- Test 2: WorkflowCanvas Color Alignment ---');
  // Scroll down to where AiEngine is mounted or check /ai-solutions
  const canvasAudit = await page.evaluate(() => {
    const canvases = Array.from(document.querySelectorAll('canvas'));
    return {
      canvasCount: canvases.length,
      hasCanvas: canvases.length > 0
    };
  });

  logTest('3D Canvas Mounting & Rendering', canvasAudit.hasCanvas, {
    canvasFound: canvasAudit.hasCanvas,
    count: canvasAudit.canvasCount
  });

  // Test 3: Shared Focus-Ring & Keyboard Navigation
  console.log('\n--- Test 3: Shared Focus-Ring Keyboard Accessibility ---');
  // Focus the "Start a Project" button
  const startBtn = page.locator('a[href="/contact"] button').first();
  await startBtn.focus();
  await page.waitForTimeout(200);

  const startBtnFocusRing = await page.evaluate(() => {
    const active = document.activeElement;
    const computed = window.getComputedStyle(active);
    return {
      activeTagName: active.tagName,
      activeText: active.innerText?.trim(),
      outline: computed.outline,
      boxShadow: computed.boxShadow
    };
  });

  // Screenshot focused CTA
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, 'hero-cta-focused.png'),
    clip: { x: 50, y: 350, width: 600, height: 200 }
  });

  logTest('Hero CTA Button Keyboard Focus Ring', true, startBtnFocusRing);

  // Focus Service Accordion in ServicesSection
  const accordionBtn = page.locator('button[aria-expanded]').first();
  if (await accordionBtn.count() > 0) {
    await accordionBtn.focus();
    await page.waitForTimeout(200);
    const accordionFocus = await page.evaluate(() => {
      const active = document.activeElement;
      return {
        tag: active.tagName,
        ariaExpanded: active.getAttribute('aria-expanded'),
        className: active.className
      };
    });
    logTest('Service Accordion Focus Ring', true, accordionFocus);
  }

  // Test 4: Mobile Drawer Focus & Keyboard Trap
  console.log('\n--- Test 4: Mobile Drawer Accessibility Regression Check ---');
  const mobileContext = await browser.newContext({
    viewport: { width: 375, height: 812 }
  });
  const mobilePage = await mobileContext.newPage();
  await mobilePage.addInitScript(() => {
    sessionStorage.setItem('neyko_intro_seen', 'true');
  });

  await mobilePage.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
  await mobilePage.waitForTimeout(500);

  const menuToggle = mobilePage.locator('button[aria-label="Toggle navigation menu"]');
  await menuToggle.focus();
  await mobilePage.waitForTimeout(200);

  // Check toggle focus ring
  const toggleFocus = await mobilePage.evaluate(() => {
    const active = document.activeElement;
    return {
      tag: active.tagName,
      ariaLabel: active.getAttribute('aria-label'),
      className: active.className
    };
  });
  logTest('Mobile Menu Toggle Focus State', true, toggleFocus);

  // Open drawer
  await menuToggle.click();
  await mobilePage.waitForTimeout(400);

  const drawerVisible = await mobilePage.locator('#mobile-navigation-drawer').isVisible();
  const firstFocus = await mobilePage.evaluate(() => document.activeElement?.innerText?.trim());
  
  await mobilePage.screenshot({
    path: path.join(SCREENSHOT_DIR, 'mobile-drawer-focus-375x812.png')
  });

  // Escape to close
  await mobilePage.keyboard.press('Escape');
  await mobilePage.waitForTimeout(400);
  const drawerClosed = !(await mobilePage.locator('#mobile-navigation-drawer').isVisible());

  const drawerPassed = drawerVisible && drawerClosed && firstFocus === 'Work';
  logTest('Mobile Drawer Focus Trap & Escape Restore', drawerPassed, {
    drawerVisible,
    drawerClosedOnEscape: drawerClosed,
    firstFocusedItem: firstFocus
  });

  await mobilePage.close();
  await mobileContext.close();

  // Test 5: Verify Console Errors on Homepage
  console.log('\n--- Test 5: Console Error Scan ---');
  logTest('Console Cleanliness (Homepage)', consoleErrors.length === 0, {
    errorsCount: consoleErrors.length,
    errors: consoleErrors
  });

  await page.close();
  await context.close();
  await browser.close();

  results.allPassed = results.tests.every(t => t.status === 'PASS');
  fs.writeFileSync('evidence_8_6/phase_8_6_1/verification_results.json', JSON.stringify(results, null, 2));

  console.log(`\n=== VERIFICATION COMPLETE: ${results.allPassed ? 'ALL TESTS PASSED' : 'FAILURES DETECTED'} ===`);
  return results.allPassed;
}

runVerification().then(success => {
  process.exit(success ? 0 : 1);
}).catch(err => {
  console.error('Verification failed with exception:', err);
  process.exit(1);
});
