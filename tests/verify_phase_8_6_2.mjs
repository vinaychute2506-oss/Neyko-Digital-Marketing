// tests/verify_phase_8_6_2.mjs
// Verification suite for Phase 8.6.2: Route Stability, Dynamic 404 Integrity & AI Solutions Runtime Reliability
import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const BASE_URL = 'http://localhost:3001';
const SCREENSHOT_DIR = path.resolve('evidence_8_6/phase_8_6_2/screenshots');

if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

async function runVerification() {
  const browser = await chromium.launch({ headless: true });
  const results = {
    timestamp: new Date().toISOString(),
    aiSolutions: {},
    dynamicRoutes: [],
    canonicalRoutes: [],
    phase861Regression: {},
    allPassed: false
  };

  const logTest = (category, name, passed, details) => {
    console.log(`[${passed ? 'PASS' : 'FAIL'}] [${category}] ${name}`);
    if (details) console.log('       ', JSON.stringify(details));
  };

  console.log('=== STARTING PHASE 8.6.2 COMPREHENSIVE VERIFICATION ===\n');

  // ==========================================
  // PART A: /ai-solutions Runtime & Font Verification
  // ==========================================
  console.log('--- PART A: /ai-solutions Troika Font & Canvas Runtime ---');
  const aiContext = await browser.newContext({
    viewport: { width: 1440, height: 900 }
  });
  const aiPage = await aiContext.newPage();
  await aiPage.addInitScript(() => {
    sessionStorage.setItem('neyko_intro_seen', 'true');
  });

  const aiErrors = [];
  const aiWarnings = [];
  const networkRequests = [];

  aiPage.on('console', msg => {
    if (msg.type() === 'error') aiErrors.push(msg.text());
    if (msg.type() === 'warning') aiWarnings.push(msg.text());
  });

  aiPage.on('pageerror', err => {
    aiErrors.push(`[UNCAUGHT] ${err.message}`);
  });

  aiPage.on('request', req => {
    networkRequests.push(req.url());
  });

  const startTime = Date.now();
  const response = await aiPage.goto(`${BASE_URL}/ai-solutions`, { waitUntil: 'load', timeout: 15000 });
  const loadDurationMs = Date.now() - startTime;
  const status = response.status();

  // Wait for canvas to mount and stabilize
  await aiPage.waitForTimeout(1500);

  // Check 3D canvas and elements
  const canvasInfo = await aiPage.evaluate(() => {
    const canvas = document.querySelector('canvas');
    return {
      hasCanvas: !!canvas,
      canvasWidth: canvas?.width,
      canvasHeight: canvas?.height
    };
  });

  // Verify font requests
  const localFontRequested = networkRequests.some(url => url.includes('geist-regular.ttf'));
  const externalGoogleFontsRequested = networkRequests.some(url => url.includes('fonts.gstatic.com') || url.includes('fonts.googleapis.com'));
  const jsdelivrRequested = networkRequests.some(url => url.includes('cdn.jsdelivr.net'));

  const aiPassed = status === 200 && aiErrors.length === 0 && loadDurationMs < 3000 && canvasInfo.hasCanvas && localFontRequested && !externalGoogleFontsRequested && !jsdelivrRequested;
  results.aiSolutions = {
    status,
    loadDurationMs,
    errors: aiErrors,
    warnings: aiWarnings,
    canvasInfo,
    localFontRequested,
    externalGoogleFontsRequested,
    jsdelivrRequested,
    passed: aiPassed
  };

  logTest('AI Solutions', 'Page HTTP Status 200', status === 200, { status });
  logTest('AI Solutions', 'Load Duration (<3s, was 15s in 8.6.0)', loadDurationMs < 3000, { loadDurationMs: `${loadDurationMs}ms` });
  logTest('AI Solutions', 'Zero Uncaught Console Errors', aiErrors.length === 0, { errorsCount: aiErrors.length, errors: aiErrors });
  logTest('AI Solutions', '3D WebGL Canvas Mounted', canvasInfo.hasCanvas, canvasInfo);
  logTest('AI Solutions', 'Local Font Requested & Zero Google/jsdelivr Requests', localFontRequested && !externalGoogleFontsRequested && !jsdelivrRequested, {
    localFontRequested,
    externalGoogleFontsRequested,
    jsdelivrRequested
  });

  // Screenshots: Desktop & Canvas
  await aiPage.screenshot({
    path: path.join(SCREENSHOT_DIR, 'ai-solutions-desktop-1440x900.png'),
    fullPage: true
  });

  // Mobile screenshot of AI Solutions
  const mobileAiContext = await browser.newContext({ viewport: { width: 375, height: 812 } });
  const mobileAiPage = await mobileAiContext.newPage();
  await mobileAiPage.addInitScript(() => sessionStorage.setItem('neyko_intro_seen', 'true'));
  await mobileAiPage.goto(`${BASE_URL}/ai-solutions`, { waitUntil: 'load' });
  await mobileAiPage.waitForTimeout(1000);
  await mobileAiPage.screenshot({
    path: path.join(SCREENSHOT_DIR, 'ai-solutions-mobile-375x812.png'),
    fullPage: true
  });
  await mobileAiPage.close();
  await mobileAiContext.close();

  await aiPage.close();
  await aiContext.close();

  // ==========================================
  // PART B: Dynamic Routes HTTP 404 Integrity
  // ==========================================
  console.log('\n--- PART B: Dynamic Route Soft-404 Elimination ---');
  const dynamicTestCases = [
    { type: 'Service', path: '/services/ai-marketing', expectedStatus: 200, isReal: true },
    { type: 'Service', path: '/services/invalid-test-slug', expectedStatus: 404, isReal: false },
    { type: 'Work', path: '/work/quantum-retail', expectedStatus: 200, isReal: true },
    { type: 'Work', path: '/work/invalid-test-slug', expectedStatus: 404, isReal: false },
    { type: 'Insights', path: '/insights/how-ai-changes-marketing', expectedStatus: 200, isReal: true },
    { type: 'Insights', path: '/insights/invalid-test-slug', expectedStatus: 404, isReal: false }
  ];

  for (const tc of dynamicTestCases) {
    const res = await fetch(`${BASE_URL}${tc.path}`);
    const passed = res.status === tc.expectedStatus;
    const body = await res.text();
    const isBranded404 = body.includes('404') && body.includes('Page Not Found');

    results.dynamicRoutes.push({
      type: tc.type,
      path: tc.path,
      expected: tc.expectedStatus,
      actual: res.status,
      passed,
      isBranded404: !tc.isReal ? isBranded404 : null
    });

    logTest('Dynamic 404', `${tc.type} ${tc.path}`, passed, {
      expected: tc.expectedStatus,
      actual: res.status,
      isBranded404: !tc.isReal ? isBranded404 : 'N/A (Valid Page)'
    });
  }

  // Capture screenshot of an invalid slug returning branded 404
  const notFoundContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const notFoundPage = await notFoundContext.newPage();
  await notFoundPage.goto(`${BASE_URL}/services/invalid-test-slug`, { waitUntil: 'load' });
  await notFoundPage.screenshot({
    path: path.join(SCREENSHOT_DIR, 'dynamic-404-services-invalid-1440x900.png')
  });
  await notFoundPage.close();
  await notFoundContext.close();

  // ==========================================
  // PART C: All 13 Canonical Routes Regression Check
  // ==========================================
  console.log('\n--- PART C: All 13 Canonical Routes Regression Check ---');
  const CANONICAL_ROUTES = [
    '/',
    '/about',
    '/services',
    '/services/ai-marketing',
    '/work',
    '/work/quantum-retail',
    '/ai-solutions',
    '/contact',
    '/insights',
    '/insights/how-ai-changes-marketing',
    '/careers',
    '/privacy',
    '/terms'
  ];

  const regContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  for (const routePath of CANONICAL_ROUTES) {
    const page = await regContext.newPage();
    await page.addInitScript(() => sessionStorage.setItem('neyko_intro_seen', 'true'));
    
    let resStatus = 0;
    const errs = [];
    page.on('console', msg => { if (msg.type() === 'error') errs.push(msg.text()); });
    page.on('pageerror', err => { errs.push(`[UNCAUGHT] ${err.message}`); });

    try {
      const resp = await page.goto(`${BASE_URL}${routePath}`, { waitUntil: 'load', timeout: 10000 });
      resStatus = resp.status();
    } catch (e) {
      errs.push(e.message);
    }

    const routePassed = resStatus === 200 && errs.length === 0;
    results.canonicalRoutes.push({
      route: routePath,
      status: resStatus,
      errors: errs,
      passed: routePassed
    });

    logTest('Route Regression', routePath, routePassed, {
      status: resStatus,
      errorsCount: errs.length
    });

    await page.close();
  }
  await regContext.close();

  // ==========================================
  // PART D: Phase 8.6.1 Features Regression Check
  // ==========================================
  console.log('\n--- PART D: Phase 8.6.1 Features Regression Check ---');
  const p861Context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p861Page = await p861Context.newPage();
  await p861Page.addInitScript(() => sessionStorage.setItem('neyko_intro_seen', 'true'));
  await p861Page.goto(`${BASE_URL}/`, { waitUntil: 'load' });
  await p861Page.waitForTimeout(1000);

  // 1. Hero Images loaded via Next.js Image
  const heroImgsLoaded = await p861Page.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll('img[alt*="Partner Avatar"]'));
    return imgs.length === 5 && imgs.every(i => i.naturalWidth > 0 && i.naturalHeight > 0);
  });
  logTest('8.6.1 Regression', 'Hero Avatars (Next.js Image)', heroImgsLoaded, { count: 5 });

  // 2. Focus Rings
  const startBtn = p861Page.locator('a[href="/contact"] button').first();
  await startBtn.focus();
  const ctaFocusClass = await startBtn.getAttribute('class');
  const hasFocusVisible = ctaFocusClass.includes('focus-visible:ring-[#3545EE]');
  logTest('8.6.1 Regression', 'High-Contrast #3545EE Focus Ring', hasFocusVisible, { class: ctaFocusClass });

  await p861Page.close();
  await p861Context.close();

  // Close browser and record results
  await browser.close();

  const allTestsPassed = results.aiSolutions.passed &&
    results.dynamicRoutes.every(r => r.passed) &&
    results.canonicalRoutes.every(r => r.passed) &&
    heroImgsLoaded && hasFocusVisible;

  results.allPassed = allTestsPassed;
  fs.writeFileSync('evidence_8_6/phase_8_6_2/verification_results.json', JSON.stringify(results, null, 2));

  console.log(`\n=== FINAL VERIFICATION RESULT: ${allTestsPassed ? 'ALL TESTS PASSED' : 'FAILURES DETECTED'} ===`);
  return allTestsPassed;
}

runVerification().then(success => {
  process.exit(success ? 0 : 1);
}).catch(err => {
  console.error('Verification failed with exception:', err);
  process.exit(1);
});
